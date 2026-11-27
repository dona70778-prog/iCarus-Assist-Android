// Standalone HTTP regression executable; console output is intentional.
// ignore_for_file: avoid_print
import 'dart:io';
import 'dart:convert';
import 'package:carm_assist/pdf_document.dart';

Future<void> main() async {
  final data = utf8.encode('%PDF-1.7\n${'0123456789' * 100000}');
  var served = 0;
  final server = await HttpServer.bind(InternetAddress.loopbackIPv4, 0);
  server.listen((request) async {
    if (request.uri.path == '/bad') {
      request.response.write('<html>not PDF</html>');
      await request.response.close();
      return;
    }
    final range = request.headers.value(HttpHeaders.rangeHeader);
    if (range != null && request.uri.queryParameters['norange'] != '1') {
      final m = RegExp(r'bytes=(\d+)-(\d*)').firstMatch(range);
      final begin = int.parse(m!.group(1)!);
      final end = m.group(2)!.isEmpty
          ? data.length
          : (int.parse(m.group(2)!) + 1).clamp(0, data.length);
      final slice = data.sublist(begin, end);
      served += slice.length;
      request.response.statusCode = HttpStatus.partialContent;
      request.response.headers.set(
        HttpHeaders.contentRangeHeader,
        'bytes $begin-${end - 1}/${data.length}',
      );
      request.response.add(slice);
    } else {
      served += data.length;
      request.response.add(data);
    }
    await request.response.close();
  });
  void check(bool ok) { if (!ok) throw StateError('Test failed'); }

  // 1. Server con Range: caricamento pigro, niente download completo.
  final lazy = PdfDocument();
  try {
    served = 0;
    await lazy.load(Uri.parse('http://127.0.0.1:${server.port}/pdf'));
    check(lazy.length == data.length);
    check(served < data.length);
    for (final begin in [0, 524288, data.length - 100]) {
      check(begin + 100 <= data.length);
      final bytes = await lazy.read(begin, begin + 100);
      check(bytes.join(',') == data.sublist(begin, begin + 100).join(','));
    }
    var rejected = false;
    try { await lazy.read(-1, 100); } catch (_) { rejected = true; }
    check(rejected);
    await lazy.close();
    rejected = false;
    try { await lazy.read(0, 10); } catch (_) { rejected = true; }
    check(rejected);
    print('PASS range: caricamento pigro, letture casuali, limiti, chiusura');
  } finally {
    await lazy.close();
  }

  // 2. Server senza Range: scarica tutto e poi legge da disco.
  final full = PdfDocument();
  try {
    served = 0;
    await full.load(Uri.parse('http://127.0.0.1:${server.port}/pdf?norange=1'));
    check(full.length == data.length);
    check(served >= data.length);
    final bytes = await full.read(1000, 1100);
    check(bytes.join(',') == data.sublist(1000, 1100).join(','));
    print('PASS no-range: download completo e lettura locale');
  } finally {
    await full.close();
  }

  // 3. Documento non PDF.
  final invalid = PdfDocument();
  var rejected = false;
  try {
    await invalid.load(Uri.parse('http://127.0.0.1:${server.port}/bad'));
  } catch (_) {
    rejected = true;
  } finally {
    await invalid.close();
    await server.close(force: true);
  }
  check(rejected);
  print('PASS: risposta non PDF rifiutata');
}
