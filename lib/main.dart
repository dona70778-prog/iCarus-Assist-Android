import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'scan_camera.dart';
import 'plate_ocr.dart';
import 'pdf_viewer.dart';
import 'pdf_cache.dart';
import 'scan_history.dart';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:google_mlkit_text_recognition/google_mlkit_text_recognition.dart';
import 'package:image_picker/image_picker.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:webview_flutter/webview_flutter.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Color(0xFF0B1220),
      statusBarIconBrightness: Brightness.light,
      systemNavigationBarColor: Color(0xFF0B1220),
      systemNavigationBarIconBrightness: Brightness.light,
    ),
  );
  runApp(const CarmAssistApp());
}

class CarmAssistApp extends StatelessWidget {
  const CarmAssistApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'iCarus Assist',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF1F6FEB),
          brightness: Brightness.dark,
        ),
        scaffoldBackgroundColor: const Color(0xFF0B1220),
      ),
      home: const WebViewPage(),
    );
  }
}

class WebViewPage extends StatefulWidget {
  const WebViewPage({super.key});

  @override
  State<WebViewPage> createState() => _WebViewPageState();
}

class _WebViewPageState extends State<WebViewPage> {
  static const String _homeAsset = 'assets/carm-assist/index.html';

  late final WebViewController _controller;
  int _progress = 0;
  bool _hasError = false;
  bool _firstPageLoaded = false;
  final ImagePicker _picker = ImagePicker();
  bool _scanning = false;

  @override
  void initState() {
    super.initState();
    _controller =
        WebViewController(
            onPermissionRequest: (request) async {
              if (request.types.contains(
                WebViewPermissionResourceType.camera,
              )) {
                final status = await Permission.camera.request();
                if (status.isGranted) {
                  await request.grant();
                } else {
                  await request.deny();
                }
                return;
              }
              await request.grant();
            },
          )
          ..setJavaScriptMode(JavaScriptMode.unrestricted)
          ..setBackgroundColor(const Color(0xFF0B1220))
          // Ottimizzazioni performance per WebView con contenuto pesante
          ..enableZoom(false)
          ..setUserAgent('Mozilla/5.0 (Linux; Android 10; iCarus Assist) AppleWebKit/537.36')
          ..setNavigationDelegate(
            NavigationDelegate(
              onProgress: (value) {
                if (mounted) setState(() => _progress = value);
              },
              onPageStarted: (_) {
                if (mounted) {
                  setState(() {
                    _hasError = false;
                    _progress = 0;
                  });
                }
              },
              onPageFinished: (_) {
                if (mounted) {
                  setState(() {
                    _progress = 100;
                    _firstPageLoaded = true;
                  });
                }
              },
              onWebResourceError: (error) {
                if ((error.isForMainFrame ?? true) && mounted) {
                  setState(() => _hasError = true);
                }
              },
              onNavigationRequest: (request) {
                final url = request.url;
                if (url.startsWith('file:///android_asset/')) {
                  return NavigationDecision.navigate;
                }
                if (url.startsWith('http://') || url.startsWith('https://')) {
                  _openExternal(url);
                  return NavigationDecision.prevent;
                }
                return NavigationDecision.navigate;
              },
            ),
          )
          ..addJavaScriptChannel(
            'CarmAndroid',
            onMessageReceived: (message) {
              try {
                final data =
                    jsonDecode(message.message) as Map<String, dynamic>;
                final action = data['action'] as String?;
                if (action == 'scanCamera' || action == 'scanGallery') {
                  _scanPlate(fromCamera: action == 'scanCamera');
                  return;
                }
                if (action == 'cacheQuery') {
                  final urls = (data['urls'] as List).cast<String>();
                  PdfCache.open()
                      .then((cache) => cache.query(urls))
                      .then((result) {
                        if (mounted) {
                          _controller.runJavaScript(
                            'window.carmCacheResult(${jsonEncode(result)});',
                          );
                        }
                      })
                      .catchError((Object _) {});
                  return;
                }
                final url = data['url'] as String?;
                if (url == null) return;
                if (action == 'openPdf') {
                  if (!mounted) return;
                  Navigator.of(context).push(
                    MaterialPageRoute(
                      builder: (_) => PdfViewerPage(
                        url: url,
                        title: (data['title'] as String?) ?? 'Documento PDF',
                      ),
                    ),
                  );
                } else if (action == 'openExternal') {
                  _openExternal(url);
                }
              } catch (_) {
                // Ignora messaggi non validi.
              }
            },
          )
          ..loadFlutterAsset(_homeAsset);
  }

  Future<void> _openExternal(String url) async {
    final uri = Uri.tryParse(url);
    if (uri == null) return;
    await launchUrl(uri, mode: LaunchMode.externalApplication);
  }

  /// Fotocamera guidata (o di sistema come ripiego) + OCR offline multi-passaggio.
  /// Il testo riconosciuto torna alla pagina scanner tramite `carmScanText`.
  Future<void> _scanPlate({required bool fromCamera}) async {
    if (_scanning) return;
    _scanning = true;
    try {
      if (fromCamera) {
        // Permetti fotocamera (e storage quando serve, es. salvataggio immagine).
        final camStatus = await Permission.camera.request();
        if (!camStatus.isGranted) {
          await _scanJs(
            'carmScanError',
            camStatus.isPermanentlyDenied
                ? 'Permesso fotocamera negato. Abilitalo dalle impostazioni di Android e riprova.'
                : 'Permesso fotocamera negato: puoi scegliere una foto dalla galleria.',
          );
          return;
        }

        await _scanJs(
          'carmScanStatus',
          'Fotocamera pronta. Riempi la cornice con la targhetta.',
        );
        if (!mounted) return;
        ScanCameraResult? result;
        try {
          result = await Navigator.of(context).push<ScanCameraResult>(
            MaterialPageRoute(builder: (_) => const ScanCameraPage()),
          );
        } catch (e) {
          await _scanJs('carmScanError', 'Errore apertura fotocamera: $e');
          return;
        }
        if (!mounted) return;

        if (result == null) {
          await _scanJs('carmScanStatus', 'Nessuna foto scattata.');
          return;
        }
        if (result.useSystemCamera) {
          await _scanJs('carmScanStatus', 'Apertura fotocamera di sistema…');
          final fallback = await _picker.pickImage(
            source: ImageSource.camera,
            preferredCameraDevice: CameraDevice.rear,
            imageQuality: 95,
            maxWidth: 2600,
            maxHeight: 2600,
            requestFullMetadata: false,
          );
          if (fallback == null) {
            await _scanJs('carmScanStatus', 'Nessuna foto scattata.');
            return;
          }
          // Verifica che il file esista prima di lanciare l'OCR.
          final fbFile = File(fallback.path);
          if (!fbFile.existsSync()) {
            await _scanJs(
              'carmScanError',
              'Foto scattata ma non disponibile. Riprova.',
            );
            return;
          }
          await _processPlate(fbFile.path, source: 'system');
          return;
        }
        final photo = result.file;
        if (photo == null) {
          await _scanJs('carmScanStatus', 'Nessuna foto scattata.');
          return;
        }
        // Verifica che il file esista prima di lanciare l'OCR.
        final picFile = File(photo.path);
        if (!picFile.existsSync()) {
          await _scanJs(
            'carmScanError',
            'Foto scattata ma non disponibile. Ricontrolla i permessi di memorizzazione.',
          );
          return;
        }
        await _processPlate(picFile.path, crop: result.crop, source: 'camera');
        return;
      }

      // Il selettore di sistema concede accesso alla singola foto scelta:
      // non bloccarlo in base ai permessi di accesso all'intera galleria.
      final photo = await _picker.pickImage(
        source: ImageSource.gallery,
        // Più dettaglio rispetto al limite precedente di 2600, senza elaborare
        // foto enormi che possono esaurire la memoria durante i ritagli.
        maxWidth: 4096,
        maxHeight: 4096,
        imageQuality: 100,
        requestFullMetadata: false,
      );
      if (photo == null) {
        await _scanJs('carmScanStatus', 'Nessuna foto selezionata.');
        return;
      }
      await _processPlate(photo.path, source: 'gallery');
    } on PlatformException catch (error) {
      await _scanJs(
        'carmScanError',
        'Impossibile aprire o leggere la foto (${error.code}). Selezionala di nuovo.',
      );
    } catch (e) {
      await _scanJs(
        'carmScanError',
        'Impossibile caricare la foto. Selezionala di nuovo o usa il testo manuale.',
      );
    } finally {
      _scanning = false;
    }
  }

  /// Feedback tattile + registrazione nello storico per un esito di scansione.
  /// Lo storico e la vibrazione non devono mai bloccare né fallire la scansione.
  Future<void> _scanOutcome({required bool success, String source = 'camera', int textLength = 0, String? note}) async {
    try {
      final history = await ScanHistory.open();
      await history.add(ScanRecord(
        timestamp: DateTime.now().millisecondsSinceEpoch,
        source: source,
        success: success,
        textLength: textLength,
        note: note,
      ));
    } catch (_) { /* lo storico non deve bloccare la scansione */ }
    try {
      if (success) {
        HapticFeedback.mediumImpact();
      } else {
        HapticFeedback.lightImpact();
      }
    } catch (_) {}
  }

  Future<void> _processPlate(String path, {PlateCrop? crop, String source = 'camera'}) async {
    final photo = File(path);
    if (!await photo.exists() || await photo.length() == 0) {
      await _scanJs(
        'carmScanError',
        'Foto non disponibile o vuota. Selezionala di nuovo.',
      );
      return;
    }
    await _scanJs(
      'carmScanStatus',
      'Foto caricata. Verifica del motore OCR...',
    );

    TextRecognizer? recognizer;

    /// OCR su un file. Un'istanza chiusa o in errore non si riprende da sola:
    /// viene ricreata una volta prima di dichiarare il guasto del motore.
    Future<String> recognizeFile(String filePath) async {
      PlatformException? lastError;
      for (var attempt = 0; attempt < 2; attempt++) {
        try {
          recognizer ??= TextRecognizer(script: TextRecognitionScript.latin);
          final result = await recognizer!.processImage(
            InputImage.fromFilePath(filePath),
          );
          return result.text.trim();
        } on PlatformException catch (error) {
          lastError = error;
          final broken = recognizer;
          recognizer = null;
          if (broken != null) {
            try {
              await broken.close();
            } on PlatformException {
              // L'istanza rotta non deve mascherare l'errore originale.
            }
          }
          if (attempt == 1) rethrow;
        }
      }
      throw lastError!;
    }

    // Autodiagnosi su un'immagine generata: distingue un motore guasto da una
    // foto difficile, e permette di dare un messaggio utile in entrambi i casi.
    var probe = '';
    PlatformException? probeError;
    try {
      probe = await plateEngineSelfTest(recognizeFile);
    } on PlatformException catch (error) {
      probeError = error;
    } catch (error) {
      // Un problema di file temporanei non deve impedire la scansione.
      debugPrint('[Scanner] Autodiagnosi non eseguibile: $error');
    }
    debugPrint(
      '[Scanner] Prova motore OCR: ${probe.isNotEmpty ? 'ok ("${probe.replaceAll('\n', ' ')}")' : probeError == null ? 'nessun testo' : 'errore ${probeError.code} ${probeError.message}'}',
    );

    try {
      await _scanJs(
        'carmScanStatus',
        'Riconoscimento in corso...',
      );
      final ocr = PlateOcr(recognize: recognizeFile);
      final text = await ocr.recognize(path, crop: crop);
      if (text.isEmpty) {
        debugPrint(
          '[Scanner] Nessun testo: ${ocr.lastAttempts} tentativi, '
          'testo più lungo ${ocr.lastBestLength} caratteri',
        );
        if (probe.isEmpty) {
          final detail = _ocrDetail(probeError);
          await _scanJs(
            'carmScanError',
            'Il motore OCR non riesce a leggere nemmeno un\'immagine di prova'
            '${detail.isEmpty ? '' : ' ($detail)'}: su questo telefono il '
            'riconoscimento automatico non è utilizzabile '
            '(${ocr.lastAttempts} tentativi sulla foto). '
            'Inserisci il testo manualmente e segnala questo messaggio.',
          );
          await _scanOutcome(success: false, source: source, note: 'motore OCR non disponibile');
          return;
        }
        await _scanJs(
          'carmScanError',
          'Foto elaborata, ma nessun testo leggibile '
              '(${ocr.lastAttempts} tentativi). Ritaglia la sola targhetta, '
              'evita riflessi e riprova. Puoi anche inserire il testo manualmente.',
        );
        await _scanOutcome(success: false, source: source, note: 'nessun testo leggibile');
        return;
      }
      await _scanJs('carmScanText', text);
      await _scanOutcome(success: true, source: source, textLength: text.length);
    } on PlatformException catch (error) {
      debugPrint('[Scanner] OCR platform error: ${error.code} ${error.message}');
      final detail = _ocrDetail(error);
      final probeNote = probe.isNotEmpty
          ? 'Il test interno del motore ha funzionato: il problema è questa foto.'
          : 'Anche il test interno del motore è fallito'
                '${probeError == null ? '' : ' (${_ocrDetail(probeError)})'}.';
      await _scanJs(
        'carmScanError',
        'Motore OCR non disponibile ($detail). $probeNote '
        'Chiudi e riapri l\'app, poi riprova; se persiste, segnala questo '
        'messaggio. Puoi intanto inserire il testo manualmente.',
      );
      await _scanOutcome(success: false, source: source, note: 'errore motore OCR');
    } catch (error) {
      debugPrint('[Scanner] OCR failure: ${error.runtimeType} $error');
      await _scanJs(
        'carmScanError',
        'Impossibile elaborare questa immagine. Prova una foto JPEG o PNG, oppure inserisci il testo manualmente.',
      );
      await _scanOutcome(success: false, source: source, note: 'errore di elaborazione');
    } finally {
      final done = recognizer;
      recognizer = null;
      if (done != null) {
        try {
          await done.close();
        } on PlatformException {
          // La chiusura non deve nascondere il risultato del riconoscimento.
        }
      }
    }
  }

  /// Codice e inizio del messaggio di un errore del plugin OCR: il solo codice
  /// non basta a distinguere le cause (modello, memoria, file non leggibile).
  String _ocrDetail(PlatformException? error) {
    if (error == null) return '';
    final message = (error.message ?? '').replaceAll(RegExp(r'\s+'), ' ').trim();
    if (message.isEmpty) return error.code;
    final short = message.length > 120
        ? '${message.substring(0, 120)}…'
        : message;
    return '${error.code}: $short';
  }

  Future<void> _scanJs(String function, String value) async {
    if (!mounted) {
      debugPrint('[Scanner] _scanJs skipped: not mounted, function=$function');
      return;
    }
    try {
      final js = 'window.$function(${jsonEncode(value)});';
      await _controller.runJavaScript(js);
      debugPrint('[Scanner] JS executed successfully');
    } catch (e, st) {
      debugPrint('[Scanner] JS execution error for $function: $e\n$st');
      // Se runJavaScript fallisce, prova a ricaricare e riprovare
      await Future.delayed(const Duration(milliseconds: 500));
      if (mounted) {
        try {
          await _controller.runJavaScript(
            'window.$function(${jsonEncode(value)});',
          );
        } catch (e2) {
          debugPrint('[Scanner] Retry also failed: $e2');
        }
      }
    }
  }

  void _reload() {
    setState(() {
      _hasError = false;
      _progress = 0;
    });
    _controller.loadFlutterAsset(_homeAsset);
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, result) async {
        if (didPop) return;
        if (await _controller.canGoBack()) {
          await _controller.goBack();
        } else {
          await SystemNavigator.pop();
        }
      },
      child: Scaffold(
        backgroundColor: const Color(0xFF0B1220),
        // Nessuna app bar: la WebView occupa tutto lo schermo.
        appBar: null,
        body: SafeArea(
          child: Stack(
            children: [
              WebViewWidget(controller: _controller),
              // Schermata di avvio con il logo iCarus Assist: resta visibile
              // finché la prima pagina del sito non è pronta, poi sfuma.
              AnimatedOpacity(
                opacity: _firstPageLoaded ? 0 : 1,
                duration: const Duration(milliseconds: 300),
                child: IgnorePointer(
                  ignoring: _firstPageLoaded,
                  child: Container(
                    color: const Color(0xFF0B1220),
                    alignment: Alignment.center,
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        ClipRRect(
                          borderRadius: BorderRadius.circular(20),
                          child: Image.asset(
                            'assets/icon.png',
                            width: 130,
                            height: 130,
                            fit: BoxFit.contain,
                          ),
                        ),
                        const SizedBox(height: 24),
                      ],
                    ),
                  ),
                ),
              ),
              if (_progress < 100 && !_hasError)
                Positioned(
                  top: 0,
                  left: 0,
                  right: 0,
                  child: LinearProgressIndicator(
                    value: _progress / 100,
                    minHeight: 3,
                    backgroundColor: const Color(0xFF16233A),
                    color: const Color(0xFF38BDF8),
                  ),
                ),
              if (_hasError)
                Container(
                  color: const Color(0xFF0B1220),
                  alignment: Alignment.center,
                  padding: const EdgeInsets.all(28),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(
                        Icons.error_outline,
                        size: 48,
                        color: Color(0xFF38BDF8),
                      ),
                      const SizedBox(height: 14),
                      const Text(
                        'Impossibile caricare l\'app',
                        style: TextStyle(
                          color: Colors.white,
                          fontSize: 18,
                          fontWeight: FontWeight.w600,
                        ),
                        textAlign: TextAlign.center,
                      ),
                      const SizedBox(height: 8),
                      const Text(
                        'Riprova. Se il problema persiste, reinstalla l’app.',
                        style: TextStyle(color: Color(0xFF93A6BF)),
                        textAlign: TextAlign.center,
                      ),
                      const SizedBox(height: 18),
                      FilledButton(
                        onPressed: _reload,
                        child: const Text('Riprova'),
                      ),
                    ],
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}

