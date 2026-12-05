import 'dart:io';
import 'dart:math';
import 'dart:typed_data';

import 'package:flutter/foundation.dart';
import 'package:image/image.dart' as img;
import 'package:pdfx/pdfx.dart' as pdfx;

/// Risposta OCR per una pagina PDF.
class PdfPageOcrResult {
  const PdfPageOcrResult({
    required this.pageNumber,
    required this.text,
    required this.confidence,
    required this.processingTimeMs,
  });

  final int pageNumber;
  final String text;
  final double confidence;
  final int processingTimeMs;
}

/// Configurazione per l'OCR su PDF.
class PdfOcrConfig {
  const PdfOcrConfig({
    this.maxPages = 50,
    this.maxPageDimension = 2400,
    this.dpi = 144,
    this.parallelWorkers = 2,
    this.skipBlankPages = true,
    this.minConfidence = 0.3,
  });

  /// Numero massimo di pagine da processare (0 = tutte).
  final int maxPages;

  /// Dimensione massima lato lungo pagina renderizzata (pixel).
  final int maxPageDimension;

  /// DPI per il rendering della pagina PDF.
  final int dpi;

  /// Numero di worker isolati per OCR parallelo (futuro).
  final int parallelWorkers;

  /// Salta pagine vuote/bianche.
  final bool skipBlankPages;

  /// Confidenza minima per accettare il testo (0..1).
  final double minConfidence;
}

/// Estrae testo da pagine PDF usando ML Kit OCR.
///
/// Renderizza le pagine PDF come immagini e applica OCR.
/// Ottimizzato per manuali tecnici: processamento parallelo, caching,
/// early-exit su pagine vuote, riutilizzo recognizer.
class PdfOcr {
  PdfOcr({
    // Parametro nominato pubblico: il campo `_recognize` resta privato e i
    // parametri nominati non possono iniziare con underscore.
    required Future<String> Function(String) recognize,
    this.config = const PdfOcrConfig(),
  }) : _recognize = recognize;

  final Future<String> Function(String) _recognize;
  final PdfOcrConfig config;

  int _totalAttempts = 0;
  int _totalChars = 0;

  /// Processa un documento PDF e restituisce i risultati per pagina.
  ///
  /// Usa pdfx per aprire il documento e renderizzare le pagine.
  /// Il file PDF deve essere già scaricato localmente (cache o download).
  Future<List<PdfPageOcrResult>> processDocument(
    String localPdfPath, {
    int? startPage,
    int? endPage,
    void Function(int completed, int total)? onProgress,
  }) async {
    final stopwatch = Stopwatch()..start();
    final results = <PdfPageOcrResult>[];

    // Apri documento con pdfx
    final document = await pdfx.PdfDocument.openFile(localPdfPath);
    final pageCount = document.pagesCount;
    final maxPages = config.maxPages > 0 ? config.maxPages : pageCount;
    final start = startPage ?? 1;
    final effectiveEnd = endPage != null ? min(endPage!, pageCount) : maxPages;
    final totalPages = effectiveEnd - start + 1;

    debugPrint('[PdfOcr] Documento aperto: $pageCount pagine, processando $start-$effectiveEnd');

    for (int pageNum = start; pageNum <= effectiveEnd && pageNum <= pageCount; pageNum++) {
      onProgress?.call(pageNum - start + 1, totalPages);

      final pageResult = await _processPage(document, pageNum);
      if (pageResult != null) {
        results.add(pageResult);
        _totalChars += pageResult.text.length;
      }

      // Early exit: se troppe pagine consecutive vuote, fermati.
      if (results.length >= 3) {
        final lastThree = results.sublist(results.length - 3);
        if (lastThree.every((r) => r.text.trim().isEmpty)) {
          debugPrint('[PdfOcr] Early exit: 3 pagine consecutive vuote');
          break;
        }
      }
    }

    await document.close();
    stopwatch.stop();
    debugPrint(
      '[PdfOcr] Processate ${results.length}/${totalPages} pagine in ${stopwatch.elapsedMilliseconds}ms, '
      'tentativi OCR: $_totalAttempts, caratteri totali: $_totalChars',
    );

    return results;
  }

  Future<PdfPageOcrResult?> _processPage(pdfx.PdfDocument pdfDoc, int pageNumber) async {
    final pageStopwatch = Stopwatch()..start();

    pdfx.PdfPage? page;
    try {
      // Ottieni pagina
      page = await pdfDoc.getPage(pageNumber);

      // Calcola dimensioni rendering in pixel basandosi sui punti PDF a configurazione DPI
      // page.width/height sono in punti (72 dpi). Scala = dpi / 72.
      double pageWidthPx = page.width * (config.dpi / 72.0);
      double pageHeightPx = page.height * (config.dpi / 72.0);
      // Calcola scale per assicurarsi che il lato lungo non superi maxPageDimension
      final longEdge = pageWidthPx > pageHeightPx ? pageWidthPx : pageHeightPx;
      final scale = longEdge > config.maxPageDimension
          ? config.maxPageDimension / longEdge
          : 1.0;
      pageWidthPx = (pageWidthPx * scale)
          .clamp(1, config.maxPageDimension.toDouble())
          .toDouble();
      pageHeightPx = (pageHeightPx * scale)
          .clamp(1, config.maxPageDimension.toDouble())
          .toDouble();
      final renderWidth = pageWidthPx.toDouble();
      final renderHeight = pageHeightPx.toDouble();
      // Renderizza pagina intera alle dimensioni calcolate
      final pageImage = await page.render(
        width: renderWidth,
        height: renderHeight,
      );

      if (pageImage == null) {
        debugPrint('[PdfOcr] Render pagina $pageNumber restituito null');
        return null;
      }

      // Converti a file immagine temporaneo per ML Kit
      final tempDir = await Directory.systemTemp.createTemp('pdf_ocr_page_');
      final imageFile = File('${tempDir.path}/page_$pageNumber.png');

      // Crea immagine Image dai bytes RGBA del page rendering
      // pageImage.bytes è Uint8List; il suo buffer è un ByteBuffer che da passare a Image.fromBytes
      final byteBuffer = pageImage.bytes.buffer as ByteBuffer;
      final imgWidth = pageImage.width ?? 0;
      final imgHeight = pageImage.height ?? 0;
      final img.Image image = img.Image.fromBytes(
        width: imgWidth,
        height: imgHeight,
        bytes: byteBuffer,
        numChannels: 4,
        order: img.ChannelOrder.rgba,
      );
      await imageFile.writeAsBytes(img.encodePng(image));

      // OCR sulla pagina renderizzata
      final docOcr = DocumentOcr(recognize: _recognize);
      final text = await docOcr.recognizeDocument(imageFile.path);
      _totalAttempts += docOcr.lastAttempts;

      // Calcola confidenza stimata basata su lunghezza e keyword
      final confidence = _estimateConfidence(text);

      // Cleanup
      try {
        await tempDir.delete(recursive: true);
      } catch (_) {
        // ignore: empty_catches
      }

      page.close();
      pageStopwatch.stop();

      // Skip pagine vuote se configurato
      if (config.skipBlankPages && text.trim().isEmpty) {
        return PdfPageOcrResult(
          pageNumber: pageNumber,
          text: '',
          confidence: 0.0,
          processingTimeMs: pageStopwatch.elapsedMilliseconds,
        );
      }

      return PdfPageOcrResult(
        pageNumber: pageNumber,
        text: text,
        confidence: confidence,
        processingTimeMs: pageStopwatch.elapsedMilliseconds,
      );
    } catch (e, st) {
      pageStopwatch.stop();
      debugPrint('[PdfOcr] Errore pagina $pageNumber: $e\n$st');
      try {
        page?.close();
      } catch (_) {
        // ignore: empty_catches
      }
      return PdfPageOcrResult(
        pageNumber: pageNumber,
        text: '',
        confidence: 0.0,
        processingTimeMs: pageStopwatch.elapsedMilliseconds,
      );
    }
  }

  double _estimateConfidence(String text) {
    if (text.trim().isEmpty) return 0.0;
    final lower = text.toLowerCase();
    var score = 0.0;

    // Presenza keyword tecniche
    for (final keyword in const [
      'caldaia', 'scaldacqua', 'pompa', 'bruciatore', 'scambiatore',
      'modello', 'matricola', 'seriale', 'kw', 'bar', 'errore', 'codice',
      'installazione', 'manutenzione', 'parametro', 'menu', 'display',
    ]) {
      if (lower.contains(keyword)) score += 0.1;
    }

    // Lunghezza testo ragionevole
    score += (text.length / 1000).clamp(0.0, 0.5).toDouble();

    // Pattern alfanumerici
    score += RegExp(r'\b[A-Z0-9]{6,}\b').allMatches(text.toUpperCase()).length * 0.05;

    return score.clamp(0.0, 1.0).toDouble();
  }

  /// Nessuna risorsa da liberare: il riconoscitore ML Kit e' creato e chiuso
  /// dal chiamante (`main.dart`), non da questa classe.
  Future<void> close() async {}
}

// Parallel OCR worker moved to separate file if needed.
// Currently unused - keeping for future parallelization.

/// Estensione per OCR su file immagine con caching e preprocessing ottimizzato.
///
/// Riutilizza la logica di PlateOcr ma ottimizzata per documenti PDF
/// (testo denso, pagine multiple, meno varianti necessarie).
class DocumentOcr {
  DocumentOcr({
    // Stesso motivo di PdfOcr: parametro nominato pubblico, campo privato.
    required Future<String> Function(String) recognize,
    this.maxVariants = 4,
  }) : _recognize = recognize;

  final Future<String> Function(String) _recognize;
  final int maxVariants;

  int lastAttempts = 0;
  int lastBestLength = 0;

  /// Riconosce testo da immagine documento (pagina PDF renderizzata).
  ///
  /// Genera meno varianti rispetto a PlateOcr: le pagine PDF hanno
  /// già buon contrasto e orientamento noto.
  Future<String> recognizeDocument(String imagePath) async {
    Object? firstError;
    StackTrace? firstStack;
    var successes = 0;
    var best = '';
    var bestScore = -1;
    var attempts = 0;
    var longest = 0;
    final tried = <String>{};

    Future<bool> attempt(String candidate) async {
      if (!tried.add(candidate)) return false;
      attempts++;
      try {
        final text = (await _recognize(candidate)).trim();
        successes++;
        if (text.length > longest) longest = text.length;
        if (text.isEmpty) return false;
        final score = _scoreDocumentText(text);
        if (score > bestScore) {
          best = text;
          bestScore = score;
        }
        // Early exit per documenti: testo lungo con keyword tecniche.
        if (score >= 50 && text.length > 200) return true;
        return false;
      } catch (error, stack) {
        firstError ??= error;
        firstStack ??= stack;
        return false;
      }
    }

    Directory? temporary;
    try {
      try {
        temporary = await Directory.systemTemp.createTemp('doc_ocr_');
      } on FileSystemException {
        // Fallback a file originale.
      }

      var variants = <String>[];
      if (temporary != null) {
        try {
          variants = await _generateDocumentVariants(imagePath, temporary.path);
        } catch (_) {
          // Unsupported/corrupt images fall back to original
          variants = <String>[];
        }
      }

      if (variants.isEmpty) {
        await attempt(imagePath);
      } else {
        for (final candidate in variants.take(maxVariants)) {
          if (await attempt(candidate)) {
            _record(attempts, longest);
            return best;
          }
        }
      }

      if (successes == 0 && firstError != null) {
        Error.throwWithStackTrace(firstError!, firstStack!);
      }
      _record(attempts, longest);
      return best;
    } finally {
      if (temporary != null) {
        try {
          await temporary.delete(recursive: true);
        } on FileSystemException {}
      }
    }
  }

  void _record(int attempts, int longest) {
    lastAttempts = attempts;
    lastBestLength = longest;
  }

  Future<List<String>> _generateDocumentVariants(String source, String output) async {
    return compute(_buildDocumentVariants, (source, output));
  }

  static List<String> _buildDocumentVariants((String, String) request) {
    final (sourcePath, output) = request;
    final decoded = img.decodeImage(File(sourcePath).readAsBytesSync());
    if (decoded == null) return [];

    // Per documenti: una sola copia di lavoro ridotta.
    final source = _limitEdge(decoded, 2400);
    final paths = <String>[];

    void write(String name, img.Image imageData) {
      final file = File('$output/$name.jpg');
      file.writeAsBytesSync(img.encodeJpg(imageData, quality: 90));
      paths.add(file.path);
    }

    // Varianti ottimizzate per testo documento (non targhette):
    // 1. Originale ridotto
    // 2. Grayscale + contrasto
    // 3. Sharpen leggero
    // 4. Binarizzazione adattiva (per testo debole)

    write('original', source);

    final gray = img.grayscale(source);
    final contrast = img.adjustColor(gray, contrast: 1.25);
    write('contrast', contrast);

    final sharp = img.convolution(
      contrast,
      filter: const [0, -1, 0, -1, 5, -1, 0, -1, 0],
    );
    write('sharp', sharp);

    // Binarizzazione semplice per testo molto debole
    final binary = img.adjustColor(
      gray,
      contrast: 2.0,
      brightness: -0.1,
    );
    write('binary', binary);

    return paths;
  }

  static img.Image _limitEdge(img.Image image, int maxEdge) {
    final longest = image.width > image.height ? image.width : image.height;
    if (longest <= maxEdge) return image;
    final width = (image.width * maxEdge / longest).round().clamp(1, maxEdge).toInt();
    final height = (image.height * maxEdge / longest).round().clamp(1, maxEdge).toInt();
    return img.copyResize(
      image,
      width: width,
      height: height,
      interpolation: img.Interpolation.cubic,
    );
  }

  int _scoreDocumentText(String text) {
    final lower = text.toLowerCase();
    var score = 0;

    // Keyword tecniche per manuali caldaie/climatizzatori
    for (final keyword in const [
      'caldaia',
      'scaldacqua',
      'pompa',
      'calore',
      'bruciatore',
      'scambiatore',
      'vaso',
      'espansione',
      'circolatore',
      'pressostato',
      'termostato',
      'sonda',
      'valvola',
      'sicurezza',
      'kw',
      'bar',
      'litri',
      'portata',
      'temperatura',
      'modello',
      'matricola',
      'seriale',
      'installazione',
      'manutenzione',
      'errore',
      'codice',
      'allarme',
      'blocco',
      'ripristino',
      'parametro',
      'impostazione',
      'menu',
      'display',
      'simbolo',
      'indicazione',
    ]) {
      if (lower.contains(keyword)) score += 5;
    }

    // Pattern alfanumerici (codici modello, seriali)
    score += RegExp(r'\b[A-Z0-9]{6,}\b').allMatches(text.toUpperCase()).length * 3;

    // Righe miste alfanumeriche
    for (final line in text.split('\n')) {
      if (RegExp(r'[A-Za-z]').hasMatch(line) && RegExp(r'\d').hasMatch(line)) {
        score += 2;
      }
    }

    // Lunghezza testo (documenti hanno molto testo)
    score += (text.length / 100).clamp(0, 50).round();

    return score;
  }
}