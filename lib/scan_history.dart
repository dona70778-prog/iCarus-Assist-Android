import 'dart:convert';
import 'dart:io';

import 'package:path_provider/path_provider.dart';

/// Voce dello storico delle scansioni della targhetta.
///
/// Conserva solo metadati (origine, esito, lunghezza del testo, breve
/// motivo): NON il testo riconosciuto, per non persistere dati personali
/// (targhe, seriali) oltre al minimo necessario alla diagnostica.
class ScanRecord {
  ScanRecord({
    required this.timestamp,
    required this.source,
    required this.success,
    required this.textLength,
    this.note,
  });

  final int timestamp; // ms da epoch
  final String source; // 'camera' | 'gallery'
  final bool success;
  final int textLength; // lunghezza del testo riconosciuto (0 se fallimento)
  final String? note; // breve motivo di errore o tag

  Map<String, dynamic> toJson() {
    final String? noteValue = note;
    return {
      't': timestamp,
      'src': source,
      'ok': success,
      'len': textLength,
      if (noteValue != null && noteValue.isNotEmpty) 'note': noteValue,
    };
  }

  static ScanRecord? fromJson(Map<String, dynamic> j) {
    final t = j['t'] as int?;
    final src = j['src'] as String?;
    final ok = j['ok'] as bool?;
    if (t == null || src == null || ok == null) return null;
    return ScanRecord(
      timestamp: t,
      source: src,
      success: ok,
      textLength: (j['len'] as int?) ?? 0,
      note: j['note'] as String?,
    );
  }
}

/// Storico locale delle scansioni, persistente tra gli avvii dell'app.
///
/// I file vivono nella directory documenti dell'app (stessa cartella della
/// cache PDF). Tiene al massimo [maxEntries] esiti, i più recenti. Qualsiasi
/// errore di I/O viene ignorato: lo storico non deve mai bloccare la scansione.
class ScanHistory {
  static const int maxEntries = 50;
  static const String fileName = 'scan_history.json';

  ScanHistory._(this.file) : _records = [];

  final File file;
  final List<ScanRecord> _records;

  static ScanHistory? _instance;

  /// Apre (o crea) lo storico, caricando gli esiti già salvati in locale.
  static Future<ScanHistory> open() async {
    final cached = _instance;
    if (cached != null) return cached;
    final base = await getApplicationDocumentsDirectory();
    final file = File('${base.path}/$fileName');
    final history = ScanHistory._(file);
    try {
      if (await file.exists()) {
        final list = jsonDecode(await file.readAsString()) as List<dynamic>;
        for (final item in list) {
          final rec = ScanRecord.fromJson(item as Map<String, dynamic>);
          if (rec != null) history._records.add(rec);
        }
      }
    } catch (_) {
      // File corrotto o assente: si riparte da uno storico vuoto.
    }
    _instance = history;
    return history;
  }

  /// Registra un esito e mantiene al massimo [maxEntries] voci (le più recenti).
  Future<void> add(ScanRecord record) async {
    _records.add(record);
    while (_records.length > maxEntries) {
      _records.removeAt(0);
    }
    await _save();
  }

  /// Ultimi [n] esiti, dal più recente al più vecchio.
  List<ScanRecord> recent(int n) => _records.reversed.take(n).toList();

  /// Svuota lo storico e cancella il file locale.
  Future<void> clear() async {
    _records.clear();
    await _save();
  }

  Future<void> _save() async {
    try {
      final list = _records.map((r) => r.toJson()).toList();
      await file.writeAsString(jsonEncode(list));
    } catch (_) {
      // Lo storico non deve mai bloccare la scansione.
    }
  }
}
