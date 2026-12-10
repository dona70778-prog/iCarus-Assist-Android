import 'dart:convert';
import 'dart:typed_data';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:http/http.dart' as http;
import 'package:path_provider/path_provider.dart';

/// Servizio OTA per le app Android.
///
/// Flusso completo, avviato dal sito embedded con il messaggio JS:
/// `window.CarmAndroid.postMessage(JSON.stringify({action:'checkUpdate'}))`
///
/// 1. `fetchLatestRelease()` legge la release più recente da GitHub Releases.
/// 2. `downloadApk(...)` scarica l'APK nuovo in cache esterna a chunk,
///    notificando il progresso (0.0–1.0) tramite callback.
/// 3. Il bridge nativo `CarmAndroid` apre l'installer Android sul file APK.
class UpdateService {
  // ── Configurazione: repo GitHub pubblico che ospita gli APK ───────
  static const String owner = 'dona70778-prog';
  static const String repoName = 'iCarus-Assist-Android';

  /// URL della release "latest" (tag `v<version>+<build>`, es. v3.4.121+121).
  static String latestReleaseApi() =>
      'https://api.github.com/repos/$owner/$repoName/releases/latest';

  final http.Client _client = http.Client();

  /// Ritorna i metadati della release più recente, oppure null se non esiste.
  Future<ReleaseInfo?> fetchLatestRelease() async {
    try {
      final resp = await _client.get(Uri.parse(latestReleaseApi()),
          headers: const {'User-Agent': 'CarmAssistApp'});
      if (resp.statusCode != HttpStatus.ok) return null;

      final body = jsonDecode(resp.body) as Map<String, dynamic>;
      final tag = (body['tag_name'] ?? '').toString();
      final assets = (body['assets'] as List?)?.cast<Map<String, dynamic>>() ?? const [];

      String? apkUrl;
      for (final asset in assets) {
        final name = (asset['name'] ?? '').toString().toLowerCase();
        if (name.endsWith('.apk')) {
          apkUrl = (asset['browser_download_url'] ?? '').toString();
        }
      }

      return ReleaseInfo(
        tag: tag,
        versionName: _parseVersionName(tag),
        apkUrl: apkUrl ?? '',
        notes: (body['body'] ?? '').toString(),
      );
    } on Exception catch (e) {
      debugPrint('UpdateService.fetchLatestRelease: $e');
      return null;
    }
  }

  /// "v3.4.121+121" -> "3.4.121"
  String _parseVersionName(String tag) {
    final base = tag.startsWith('v') ? tag.substring(1) : tag;
    return base.split('+').first;
  }

  /// Scarica l'APK a chunk in cache esterna (fallback: cache interna).
  /// [onProgress] riceve un valore 0.0–1.0 via callback opzionale.
  Future<String?> downloadApk(
    ReleaseInfo info, {
    void Function(double)? onProgress,
  }) async {
    if (info.apkUrl.isEmpty) return null;

    final dirs = await getExternalCacheDirectories();
    final dir = (dirs != null && dirs.isNotEmpty) ? dirs.first : await getTemporaryDirectory();
    final target = File('${dir.path}/update-${info.tag}.apk');

    int downloaded = 0;
    final request = http.Request('GET', Uri.parse(info.apkUrl));
    final streamed = await _client.send(request);
    if (streamed.statusCode != HttpStatus.ok) {
      debugPrint('UpdateService.downloadApk: HTTP ${streamed.statusCode}');
      return null;
    }

    final total = streamed.contentLength ?? -1;
    final IOSink sink = target.openWrite(mode: FileMode.append);
    await for (final Uint8List chunk in streamed.stream.cast<Uint8List>()) {
      sink.add(chunk);
      downloaded += chunk.length;
      if (onProgress != null && total > 0) onProgress(downloaded / total);
    }
    await sink.flush();
    await sink.close();

    debugPrint('UpdateService.downloadApk: OK (${downloaded} byte -> ${target.path})');
    return target.path;
  }

  /// Invia al bridge nativo la richiesta di installare l'APK scaricato.
  Future<bool> installDownloaded(String path) async {
    try {
      // Canale Dart → Kotlin (MainActivity.configureFlutterEngine), che apre
      // l'installer Android nativo via FileProvider.
      await MethodChannel('carm_install')
          .invokeMethod('installApk', <String, String?>{'path': path});
      return true;
    } on PlatformException catch (e) {
      debugPrint('UpdateService.installDownloaded: ${e.code} ${e.message}');
      return false;
    }
  }

  void dispose() => _client.close();
}

/// Info della release GitHub più recente.
class ReleaseInfo {
  final String tag;          // "v3.4.121+121"
  final String versionName;  // "3.4.121"
  final String apkUrl;       // browser_download_url dell'asset APK
  final String notes;        // corpo della release (changelog)

  ReleaseInfo({
    required this.tag,
    required this.versionName,
    required this.apkUrl,
    this.notes = '',
  });

  /// true se la tag GitHub è più nuova della build installata.
  bool isNewerThan(String currentVersionName) {
    final a = _parseInts(versionName);
    final b = _parseInts(currentVersionName);
    if (a == null || b == null) return false;
    for (int i = 0; i < a.length; i++) {
      if (i >= b.length) return true; // più segmenti => nuovo
      if (a[i] != b[i]) return a[i] > b[i];
    }
    return false;
  }

  static List<int>? _parseInts(String v) {
    final m = RegExp(r'^(\d+)(?:\.(\d+))?(?:\.(\d+))?').firstMatch(v);
    if (m == null) return null;
    return [int.parse(m.group(1)!), int.parse(m.group(2) ?? '0'), int.parse(m.group(3) ?? '0')];
  }

  @override
  String toString() => '$tag (apkUrl=$apkUrl)';
}
