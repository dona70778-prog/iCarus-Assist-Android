import 'dart:convert';
import 'dart:io';

import 'package:path_provider/path_provider.dart';

/// Voce della cache PDF su disco.
class PdfCacheEntry {
  PdfCacheEntry({
    required this.url,
    required this.filePath,
    required this.length,
    this.etag,
    this.lastModified,
    required this.savedAt,
    required this.lastAccess,
  });

  final String url;
  String filePath;
  final int length;
  final String? etag;
  final String? lastModified;
  final int savedAt;
  int lastAccess;

  Map<String, dynamic> toJson() => {
    'url': url,
    'length': length,
    'etag': etag,
    'lastModified': lastModified,
    'savedAt': savedAt,
    'lastAccess': lastAccess,
  };

  static PdfCacheEntry? fromJson(String key, Map<String, dynamic> json) {
    final url = json['url'] as String?;
    final length = json['length'] as int?;
    final savedAt = json['savedAt'] as int?;
    final lastAccess = json['lastAccess'] as int?;
    if (url == null || length == null || savedAt == null) return null;
    return PdfCacheEntry(
      url: url,
      filePath: '$key.pdf',
      length: length,
      etag: json['etag'] as String?,
      lastModified: json['lastModified'] as String?,
      savedAt: savedAt,
      lastAccess: lastAccess ?? savedAt,
    );
  }
}

/// Cache dei manuali PDF su disco, persistente tra gli avvii.
///
/// Ogni URL diventa una coppia `<key>.pdf` + `<key>.json` (metadati con
/// impronta: lunghezza, ETag, Last-Modified). Le voci meno usate di recente
/// vengono eliminate quando il totale supera [limitBytes] (LRU).
class PdfCache {
  static const int defaultLimitBytes = 300 * 1024 * 1024;
  static const String folderName = 'pdf_cache';

  PdfCache._(this.directory) : limitBytes = defaultLimitBytes;

  /// Costruttore con directory nota (test): la cache resta LRU con il
  /// limite indicato.
  PdfCache.at(this.directory, {this.limitBytes = defaultLimitBytes});

  final Directory directory;

  /// Dimensione massima totale della cache: le voci meno usate vengono
  /// eliminate per prime.
  final int limitBytes;

  static PdfCache? _instance;

  static Future<PdfCache> open() async {
    final cached = _instance;
    if (cached != null) return cached;
    final base = await getApplicationDocumentsDirectory();
    final dir = Directory('${base.path}/$folderName');
    await dir.create(recursive: true);
    final cache = PdfCache._(dir);
    _instance = cache;
    return cache;
  }

  /// Nome file senza percorso: FNV-1a 64-bit dell'URL (nessuna collisione
  /// pratica, nessun carattere da codificare).
  static String keyOf(String url) {
    var h = 0xcbf29ce484222325;
    for (final byte in utf8.encode(url)) {
      h ^= byte;
      h = (h * 0x100000001b3) & 0xFFFFFFFFFFFFFFFF;
    }
    return h.toRadixString(16).padLeft(16, '0');
  }

  File _dataFile(String key) => File('${directory.path}/$key.pdf');
  File _metaFile(String key) => File('${directory.path}/$key.json');

  /// Cerca una voce completa per [url]. Se il file o i metadati non tornano
  /// la voce viene eliminata e si restituisce null.
  Future<PdfCacheEntry?> lookup(String url) async {
    final key = keyOf(url);
    try {
      final metaFile = _metaFile(key);
      if (!await metaFile.exists()) return null;
      final json =
          jsonDecode(await metaFile.readAsString()) as Map<String, dynamic>;
      final entry = PdfCacheEntry.fromJson(key, json);
      if (entry == null || entry.url != url) {
        await remove(url);
        return null;
      }
      final file = File('${directory.path}/${entry.filePath}');
      if (!await file.exists() || await file.length() != entry.length) {
        await remove(url);
        return null;
      }
      entry.lastAccess = DateTime.now().millisecondsSinceEpoch;
      entry.filePath = file.path;
      await _writeMeta(entry);
      return entry;
    } catch (_) {
      await remove(url);
      return null;
    }
  }

  /// Sposta [source] nella cache (atomica per il filesystem) e salva i
  /// metadati. Poi applica il limite LRU.
  Future<void> put(
    String url,
    File source, {
    String? etag,
    String? lastModified,
  }) async {
    final key = keyOf(url);
    final target = _dataFile(key);
    try {
      if (await target.exists()) await target.delete();
      if (await source.exists()) {
        await source.rename(target.path);
      }
    } on FileSystemException {
      // Rinominare può fallire tra filesystem diversi: copia e poi elimina.
      if (await source.exists()) {
        await source.copy(target.path);
        try {
          await source.delete();
        } catch (_) {}
      }
    }
    if (!await target.exists()) return;
    final now = DateTime.now().millisecondsSinceEpoch;
    final entry = PdfCacheEntry(
      url: url,
      filePath: target.path,
      length: await target.length(),
      etag: etag,
      lastModified: lastModified,
      savedAt: now,
      lastAccess: now,
    );
    await _writeMeta(entry);
    await enforceLimit();
  }

  Future<void> remove(String url) async {
    final key = keyOf(url);
    try {
      final meta = _metaFile(key);
      if (await meta.exists()) await meta.delete();
      final data = _dataFile(key);
      if (await data.exists()) await data.delete();
    } catch (_) {}
  }

  Future<void> _writeMeta(PdfCacheEntry entry) async {
    final key = keyOf(entry.url);
    final tmp = File('${_metaFile(key).path}.tmp');
    await tmp.writeAsString(jsonEncode(entry.toJson()), flush: true);
    if (await _metaFile(key).exists()) await _metaFile(key).delete();
    await tmp.rename(_metaFile(key).path);
  }

  /// Elimina le voci meno usate finché il totale non rientra nel limite.
  Future<void> enforceLimit() async {
    try {
      final entries = <PdfCacheEntry>[];
      var total = 0;
      await for (final f in directory.list()) {
        if (f is! File || !f.path.endsWith('.json')) continue;
        try {
          final json =
              jsonDecode(await f.readAsString()) as Map<String, dynamic>;
          final entry = PdfCacheEntry.fromJson(
            f.path
                .replaceAll(RegExp(r'\.json$'), '')
                .split(Platform.pathSeparator)
                .last,
            json,
          );
          if (entry == null) {
            continue;
          }
          final dataFile = File('${directory.path}/${entry.filePath}');
          if (!await dataFile.exists()) {
            await f.delete();
            continue;
          }
          final size = await dataFile.length();
          if (size != entry.length) {
            await f.delete();
            await dataFile.delete();
            continue;
          }
          total += size;
          entries.add(entry);
        } catch (_) {}
      }
      entries.sort((a, b) => a.lastAccess.compareTo(b.lastAccess));
      var index = 0;
      while (total > limitBytes && index < entries.length) {
        final victim = entries[index];
        index++;
        total -= victim.length;
        await remove(victim.url);
      }
    } catch (_) {
      // Il limite è una pulizia opportunistica: gli errori non bloccano.
    }
  }

  /// Stato delle voci per [urls], per l'indicatore "disponibile offline".
  Future<Map<String, Map<String, dynamic>>> query(List<String> urls) async {
    final out = <String, Map<String, dynamic>>{};
    for (final url in urls) {
      final entry = await lookup(url);
      if (entry != null) {
        out[url] = {'cached': true, 'size': entry.length};
      }
    }
    return out;
  }
}
