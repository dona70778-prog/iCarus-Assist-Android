import 'dart:io';

import 'package:carm_assist/pdf_cache.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('put, lookup e remove con impronta', () async {
    final dir = await Directory.systemTemp.createTemp('carm_cache_test_');
    addTearDown(() => dir.delete(recursive: true));
    final cache = PdfCache.at(dir);

    final src = File('${dir.path}/src.pdf');
    await src.writeAsBytes(List<int>.filled(1000, 7));
    await cache.put('https://example.com/a.pdf', src, etag: '"abc-1"');
    expect(await src.exists(), isFalse, reason: 'il file viene spostato');

    final entry = await cache.lookup('https://example.com/a.pdf');
    expect(entry, isNotNull);
    expect(entry!.length, 1000);
    expect(entry.etag, '"abc-1"');
    expect(await File(entry.filePath).exists(), isTrue);

    // URL diverso: nessuna voce.
    expect(await cache.lookup('https://example.com/b.pdf'), isNull);

    await cache.remove('https://example.com/a.pdf');
    expect(await cache.lookup('https://example.com/a.pdf'), isNull);
  });

  test('cacheQuery restituisce solo le voci presenti', () async {
    final dir = await Directory.systemTemp.createTemp('carm_cache_test_');
    addTearDown(() => dir.delete(recursive: true));
    final cache = PdfCache.at(dir);

    final src = File('${dir.path}/src.pdf');
    await src.writeAsBytes(List<int>.filled(500, 3));
    await cache.put('https://example.com/x.pdf', src);

    final state = await cache.query([
      'https://example.com/x.pdf',
      'https://example.com/y.pdf',
    ]);
    expect(state['https://example.com/x.pdf']!['cached'], isTrue);
    expect(state.containsKey('https://example.com/y.pdf'), isFalse);
  });

  test('limite LRU: le voci più vecchie vengono eliminate', () async {
    final dir = await Directory.systemTemp.createTemp('carm_cache_test_');
    addTearDown(() => dir.delete(recursive: true));
    final cache = PdfCache.at(dir, limitBytes: 2000);

    Future<void> putOne(String url) async {
      final src = File('${dir.path}/src.pdf');
      await src.writeAsBytes(List<int>.filled(1000, 9));
      await cache.put(url, src);
      await Future<void>.delayed(const Duration(milliseconds: 5));
    }

    await putOne('https://example.com/old.pdf');
    await putOne('https://example.com/mid.pdf');
    await putOne('https://example.com/new.pdf');

    // Totale 3000 > limite 2000: la più vecchia (old.pdf) è stata eliminata.
    expect(await cache.lookup('https://example.com/old.pdf'), isNull);
    expect(await cache.lookup('https://example.com/mid.pdf'), isNotNull);
    expect(await cache.lookup('https://example.com/new.pdf'), isNotNull);

    // Toccando mid.pdf diventa la più recente: la prossima eviction
    // colpirà new.pdf.
    await cache.lookup('https://example.com/mid.pdf');
    await Future<void>.delayed(const Duration(milliseconds: 5));
    final src = File('${dir.path}/src.pdf');
    await src.writeAsBytes(List<int>.filled(1000, 4));
    await cache.put('https://example.com/last.pdf', src);
    expect(await cache.lookup('https://example.com/new.pdf'), isNull);
    expect(await cache.lookup('https://example.com/mid.pdf'), isNotNull);
    expect(await cache.lookup('https://example.com/last.pdf'), isNotNull);
  });
}
