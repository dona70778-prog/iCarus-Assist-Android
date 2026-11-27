import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:webview_flutter/webview_flutter.dart';

import 'pdf_document.dart';
import 'pdf_cache.dart';

class PdfViewerPage extends StatefulWidget {
  const PdfViewerPage({super.key, required this.url, required this.title});

  final String url;
  final String title;

  @override
  State<PdfViewerPage> createState() => _PdfViewerPageState();
}

class _PdfViewerPageState extends State<PdfViewerPage> {
  late final WebViewController _controller;
  bool _firstPage = false;
  bool _started = false;
  PdfDocument? _document;
  Timer? _watchdog;
  bool _hasError = false;
  String? _errorMessage;

  @override
  void initState() {
    super.initState();
    _controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(const Color(0xFF525659))
      ..setNavigationDelegate(
        NavigationDelegate(
          onNavigationRequest: (request) {
            final uri = Uri.tryParse(request.url);
            if (uri?.scheme == 'file' &&
                uri!.path.startsWith(
                  '/android_asset/flutter_assets/assets/carm-assist/pdfjs/web/',
                )) {
              return NavigationDecision.navigate;
            }
            if (uri != null && ['https', 'http'].contains(uri.scheme)) {
              launchUrl(uri, mode: LaunchMode.externalApplication);
            }
            return NavigationDecision.prevent;
          },
          onPageFinished: (_) => _startCarmBridge(),
          onWebResourceError: (error) {
            if (mounted && (error.isForMainFrame ?? true)) {
              setState(() {
                _hasError = true;
                _errorMessage =
                    'Errore caricamento viewer: ${error.description}';
              });
            }
          },
        ),
      )
      ..addJavaScriptChannel(
        'CarmAndroid',
        onMessageReceived: (message) => _handleMessage(message.message),
      )
      // Carica il viewer SENZA parametro file; il ponte lo aprirà via pdfjsStart
      ..loadFlutterAsset('assets/carm-assist/pdfjs/web/viewer.html');
  }

  Future<void> _fail(Object error) async {
    _watchdog?.cancel();
    if (!mounted) return;
    setState(() {
      _hasError = true;
      _errorMessage = error.toString();
    });
  }

  static const _maxMessageBytes = 4 * 1024; // 4 KB — più che sufficiente per un comando
  static const Set<String> _allowedActions = {
    'pdfFetch', 'pdfRange', 'pdfRendered', 'pdfError',
  };

  Future<void> _handleMessage(String message) async {
    if (message.length > _maxMessageBytes) return; // anti-DoS: scarta messaggi anomali
    try {
      final data = jsonDecode(message) as Map<String, dynamic>;
      final action = data['action'];
      if (action is! String || !_allowedActions.contains(action)) return;
      switch (data['action']) {
        case 'pdfFetch':
          if (_document != null) return;
          final document = PdfDocument();
          _document = document;
          PdfCache? cache;
          try {
            cache = await PdfCache.open();
          } catch (_) {}
          if (!mounted) return;
          final entry = await cache?.lookup(widget.url);
          if (!mounted) return;
          if (entry != null) {
            await document.loadLocal(File(entry.filePath), entry.length);
          } else {
            if (cache != null) {
              final storage = cache;
              document.onComplete = (file, length, etag, modified) => storage
                  .put(widget.url, file, etag: etag, lastModified: modified);
            }
            await document.load(Uri.parse(widget.url));
          }
          if (!mounted) return;
          await _controller.runJavaScript(
            'window.pdfjsBridgeReady(${document.length}, ${entry != null});',
          );
          break;
        case 'pdfRange':
          final document = _document;
          if (document == null) {
            throw const FormatException('Documento non pronto');
          }
          final begin = data['begin'] as int;
          final end = data['end'] as int;
          if (end - begin > 4 * 1024 * 1024) {
            throw const FormatException('Intervallo troppo grande');
          }
          final bytes = await document.read(begin, end);
          for (var offset = 0; offset < bytes.length; offset += 65536) {
            if (!mounted || _hasError) return;
            final stop = (offset + 65536).clamp(0, bytes.length);
            final encoded = base64Encode(bytes.sublist(offset, stop));
            await _controller.runJavaScript(
              'window.pdfjsBridgeRange($begin, $end, ${begin + offset}, ${jsonEncode(encoded)});',
            );
          }
          break;
        case 'pdfRendered':
          _watchdog?.cancel();
          if (mounted) setState(() => _firstPage = true);
          _document?.warm();
          break;
        case 'pdfError':
          await _fail(data['message'] ?? 'Impossibile leggere il documento');
          break;
      }
    } catch (error) {
      await _fail(error);
    }
  }

  Future<void> _startCarmBridge() async {
    if (_started || !mounted) return;
    _started = true;
    _watchdog = Timer(
      const Duration(seconds: 90),
      () => _fail(
        'Il server non risponde. Riprova o apri il documento originale.',
      ),
    );
    try {
      await _controller.runJavaScript(
        'window.pdfjsStart(${jsonEncode(widget.url)});',
      );
    } catch (error) {
      await _fail(error);
    }
  }

  void _retry() {
    Navigator.of(context).pushReplacement(
      MaterialPageRoute<void>(
        builder: (_) => PdfViewerPage(url: widget.url, title: widget.title),
      ),
    );
  }

  @override
  void dispose() {
    _watchdog?.cancel();
    _document?.close();
    super.dispose();
  }

  Future<void> _openOriginal() async {
    final uri = Uri.tryParse(widget.url);
    if (uri != null) {
      await launchUrl(uri, mode: LaunchMode.externalApplication);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF525659),
      appBar: AppBar(
        backgroundColor: const Color(0xFF0B1220),
        foregroundColor: Colors.white,
        title: Row(
          children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(6),
              child: Image.asset(
                'assets/icon.png',
                width: 26,
                height: 26,
                fit: BoxFit.contain,
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Text(
                widget.title,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(fontSize: 16),
              ),
            ),
          ],
        ),
        actions: [
          IconButton(
            tooltip: 'Apri originale',
            onPressed: _openOriginal,
            icon: const Icon(Icons.open_in_new),
          ),
        ],
      ),
      body: Stack(
        children: [
          WebViewWidget(controller: _controller),
          if (!_firstPage && !_hasError)
            Positioned(
              top: 0,
              left: 0,
              right: 0,
              child: LinearProgressIndicator(
                minHeight: 3,
                backgroundColor: const Color(0xFF525659),
                color: const Color(0xFF38BDF8),
              ),
            ),
          if (_hasError)
            Container(
              color: const Color(0xFF525659),
              alignment: Alignment.center,
              padding: const EdgeInsets.all(24),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  const Icon(
                    Icons.error_outline,
                    size: 48,
                    color: Color(0xFF38BDF8),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    _errorMessage ?? 'Impossibile aprire il PDF',
                    style: const TextStyle(color: Colors.white, fontSize: 16),
                    textAlign: TextAlign.center,
                  ),
                  const SizedBox(height: 8),
                  const Text(
                    'Verifica la connessione e riprova, oppure apri il documento originale.',
                    style: TextStyle(color: Color(0xFF93A6BF), fontSize: 13),
                    textAlign: TextAlign.center,
                  ),
                  const SizedBox(height: 16),
                  FilledButton(onPressed: _retry, child: const Text('Riprova')),
                  const SizedBox(height: 8),
                  TextButton(
                    onPressed: _openOriginal,
                    child: const Text('Apri originale'),
                  ),
                ],
              ),
            ),
        ],
      ),
    );
  }
}
