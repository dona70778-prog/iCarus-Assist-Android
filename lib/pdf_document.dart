import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:math';
import 'dart:typed_data';

import 'package:flutter/foundation.dart' show kReleaseMode;

/// PDF letto a intervalli.
///
/// Il file non viene scaricato per intero prima dell'apertura: si conosce
/// solo la dimensione (Content-Range) e ogni lettura richiesta da pdf.js
/// diventa una richiesta HTTP Range. In parallelo parte un download di
/// riscaldamento in background: man mano che i byte arrivano su disco le
/// letture diventano locali, quindi lo scorrimento non dipende dalla rete.
/// Se il server non supporta gli intervalli si scarica tutto una volta sola.
class PdfDocument {
  static const maxBytes = 100 * 1024 * 1024;
  static const _timeout = Duration(seconds: 30);

  final HttpClient _client = HttpClient()
    ..connectionTimeout = const Duration(seconds: 20)
    ..idleTimeout = const Duration(seconds: 30);

  Directory? _directory;
  File? _file;
  Uri? _uri;
  bool _lazy = false;
  bool _closed = false;
  int length = 0;

  /// Byte già presenti su disco (prefisso sequenziale del file).
  int _localBytes = 0;
  bool _warming = false;
  Future<void>? _warmTask;
  Future<void>? _closing;
  Future<void> _reads = Future<void>.value();

  /// Impronta del documento, salvata con la cache per la ri-validazione.
  String? _etag;
  String? _lastModified;
  bool _movedToCache = false;

  /// Chiamata con il file completo alla chiusura: la cache lo sposta su
  /// disco in modo che la prossima apertura non riscarichi nulla.
  Future<void> Function(
    File file,
    int length,
    String? etag,
    String? lastModified,
  )?
  onComplete;

  Future<void> load(Uri uri) async {
    if (_closed) throw const HttpException('Documento chiuso');
    if (!['http', 'https'].contains(uri.scheme)) {
      throw const FormatException('URL non valido');
    }
    // In produzione si richiede HTTPS (dati sensibili: documenti caldaia, targhe).
    // HTTP consentito solo in modalità debug per il locale dev server.
    assert(
      !kReleaseMode || uri.scheme == 'https',
      'In release solo URL HTTPS sono ammessi',
    );
    _uri = uri;
    final directory = await Directory.systemTemp.createTemp('carm_pdf_');
    _directory = directory;
    if (_closed) {
      await directory.delete();
      throw const HttpException('Documento chiuso');
    }
    try {
      if (_closed) throw const HttpException('Documento chiuso');

      final request = await _client.getUrl(uri).timeout(_timeout);
      request.headers.set(HttpHeaders.rangeHeader, 'bytes=0-1023');
      final response = await request.close().timeout(_timeout);
      _etag = response.headers.value(HttpHeaders.etagHeader);
      _lastModified = response.headers.value(HttpHeaders.lastModifiedHeader);

      if (response.statusCode == HttpStatus.partialContent) {
        final total = _total(
          response.headers.value(HttpHeaders.contentRangeHeader),
        );
        if (total == null || total <= 0 || total > maxBytes) {
          throw const HttpException('PDF troppo grande o non leggibile');
        }
        final head = await _collect(response, 1024);
        if (!_isPdf(head)) {
          throw const FormatException('La risposta non è un PDF');
        }
        length = total;
        _lazy = true;
        // Priorità alla prima pagina: il download completo parte dopo il render.
        return;
      }

      if (response.statusCode == HttpStatus.ok) {
        // Server senza Range: download completo su disco, poi letture locali.
        final file = File('${directory.path}/document.pdf');
        await _download(response, file);
        if (!_isPdf(await _readFile(file, 0, min(length, 1024)))) {
          throw const FormatException('La risposta non è un PDF');
        }
        return;
      }

      throw HttpException('Risposta HTTP ${response.statusCode}');
    } catch (_) {
      await close();
      rethrow;
    }
  }

  /// Apre un file già scaricato (cache offline): niente rete, solo letture
  /// locali. Alla chiusura il file NON viene eliminato.
  Future<void> loadLocal(File file, int size) async {
    if (size <= 0 || size > maxBytes) {
      throw const FormatException('PDF locale non valido');
    }
    if (!await file.exists() || await file.length() != size) {
      throw const FormatException('PDF in cache danneggiato');
    }
    _file = file;
    _localBytes = size;
    length = size;
    _lazy = false;
    _uri = null;
    _movedToCache = true;
  }

  /// Scarica il file in background su disco: le letture passano da HTTP
  /// a locale man mano che i byte arrivano. Gli errori sono silenziosi:
  /// le letture restano HTTP.
  void warm() {
    if (_closed || !_lazy) return;
    final directory = _directory;
    final uri = _uri;
    if (directory == null || uri == null || _warming) return;
    _warming = true;
    _file = File('${directory.path}/document.pdf');
    // Il risultato è lasciato girare in background (fire-and-forget):
    // se fallisce, le letture restano HTTP.
    // ignore: unawaited_futures
    _warmTask = _warm(uri);
  }

  Future<void> _warm(Uri uri) async {
    try {
      final request = await _client.getUrl(uri).timeout(_timeout);
      final response = await request.close().timeout(_timeout);
      if (response.statusCode != HttpStatus.ok) {
        await response.drain<void>();
        return;
      }
      final file = _file;
      if (file == null) return;
      final output = await file.open(mode: FileMode.write);
      try {
        await for (final chunk in response.timeout(_timeout)) {
          if (_closed || _localBytes + chunk.length > length) {
            return;
          }
          await output.writeFrom(chunk);
          _localBytes += chunk.length;
        }
      } finally {
        await output.close();
      }
    } catch (_) {
      // Download di riscaldamento interrotto: le letture restano HTTP.
    }
  }

  Future<Uint8List> read(int begin, int end) async {
    if (_closed || begin < 0 || end <= begin || end > length) {
      throw const FormatException('Intervallo PDF non valido');
    }
    final file = _file;
    if (file != null && end <= _localBytes) {
      return _readFile(file, begin, end);
    }
    if (_lazy && _uri != null) {
      // Serialise remote reads so a server dropping Range cannot start
      // competing downloads into the same file.
      final result = _reads.then((_) async {
        if (_closed) throw const HttpException('Documento chiuso');
        if (_file != null && end <= _localBytes) {
          return _readFile(_file!, begin, end);
        }
        return _readRange(begin, end);
      });
      _reads = result.then<void>((_) {}, onError: (Object _) {});
      return result;
    }
    if (file != null) return _readFile(file, begin, end);
    throw const FormatException('PDF non disponibile');
  }

  Future<Uint8List> _readFile(File file, int begin, int end) async {
    final input = await file.open();
    try {
      await input.setPosition(begin);
      final bytes = await input.read(end - begin);
      if (bytes.length != end - begin) {
        throw const FormatException('PDF incompleto');
      }
      return bytes;
    } finally {
      await input.close();
    }
  }

  Future<Uint8List> _readRange(int begin, int end) async {
    final uri = _uri!;
    final request = await _client.getUrl(uri).timeout(_timeout);
    request.headers.set(HttpHeaders.rangeHeader, 'bytes=$begin-${end - 1}');
    final response = await request.close().timeout(_timeout);

    if (response.statusCode == HttpStatus.partialContent) {
      final start = _start(
        response.headers.value(HttpHeaders.contentRangeHeader),
      );
      if (start != begin ||
          _total(response.headers.value(HttpHeaders.contentRangeHeader)) !=
              length) {
        throw const HttpException('Intervallo PDF inatteso');
      }
      final bytes = await _collect(response, end - begin);
      if (bytes.length != end - begin) {
        throw const HttpException('PDF incompleto');
      }
      return bytes;
    }

    if (response.statusCode == HttpStatus.ok) {
      // Il server ha ignorato Range: si scarica tutto una volta e si riusa.
      final directory = _directory;
      if (directory == null) {
        throw const HttpException('Cartella temporanea assente');
      }
      if (_warmTask != null) await _warmTask;
      if (_closed) throw const HttpException('Documento chiuso');
      if (_localBytes == length && _file != null) {
        await response.drain<void>();
        return _readFile(_file!, begin, end);
      }
      final file = File('${directory.path}/fallback.pdf');
      length = 0;
      _lazy = false;
      await _download(response, file);
      if (length < end) throw const HttpException('PDF incompleto');
      _file = file;          // punta al file appena scaricato
      _localBytes = length;  // byte disponibili localmente
      return _readFile(file, begin, end);
    }

    throw HttpException('Risposta HTTP ${response.statusCode}');
  }

  Future<void> _download(HttpClientResponse response, File file) async {
    if (response.contentLength > maxBytes) {
      throw const HttpException('Download non valido o troppo grande');
    }
    final output = await file.open(mode: FileMode.write);
    try {
      await for (final chunk in response.timeout(_timeout)) {
        if (_closed || length + chunk.length > maxBytes) {
          throw const HttpException('Download interrotto o troppo grande');
        }
        await output.writeFrom(chunk);
        length += chunk.length;
      }
    } finally {
      await output.close();
    }
    _file = file;
    _localBytes = length;
  }

  Future<Uint8List> _collect(HttpClientResponse response, int limit) async {
    final out = BytesBuilder(copy: false);
    await for (final chunk in response.timeout(_timeout)) {
      final room = limit - out.length;
      if (room <= 0) break;
      out.add(room >= chunk.length ? chunk : chunk.sublist(0, room));
    }
    return out.takeBytes();
  }

  bool _isPdf(Uint8List head) => latin1.decode(head).contains('%PDF-');

  /// "bytes 0-1023/123456" -> 123456
  int? _total(String? header) {
    if (header == null) return null;
    final slash = header.lastIndexOf('/');
    if (slash < 0) return null;
    return int.tryParse(header.substring(slash + 1).trim());
  }

  /// "bytes 0-1023/123456" -> 0
  int? _start(String? header) {
    if (header == null) return null;
    final m = RegExp(r'bytes\s+(\d+)-').firstMatch(header);
    if (m == null) return null;
    return int.tryParse(m.group(1)!);
  }

  Future<void> close() => _closing ??= _close();

  Future<void> _close() async {
    _closed = true;
    _client.close(force: true);
    await _warmTask;
    // Se il riscaldamento è arrivato in fondo, consegna il file alla cache
    // persistente prima di cancellare la cartella temporanea.
    final file = _file;
    if (!_movedToCache &&
        file != null &&
        _localBytes == length &&
        length > 0 &&
        onComplete != null) {
      try {
        _movedToCache = true;
        await onComplete!(file, length, _etag, _lastModified);
      } catch (_) {
        _movedToCache = false;
      }
    }
    final directory = _directory;
    if (directory != null) {
      try {
        if (await directory.exists()) await directory.delete(recursive: true);
      } on FileSystemException {
        // A pending download/read closes its handle and retries cleanup.
      }
    }
  }
}
