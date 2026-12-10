import 'dart:convert';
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

  static const _installChannel = MethodChannel('carm_install');
  final http.Client _client;
  final Future<Directory> Function() _cacheDirectory;
  final Duration _timeout;

  UpdateService({
    http.Client? client,
    Future<Directory> Function()? cacheDirectory,
    Duration timeout = const Duration(seconds: 30),
  }) : _client = client ?? http.Client(),
       _cacheDirectory = cacheDirectory ?? getTemporaryDirectory,
       _timeout = timeout;

  static Future<String> installedVersion() async {
    final version = await _installChannel.invokeMethod<String>('versionName');
    if (version == null || version.isEmpty) {
      throw StateError('Versione Android non disponibile.');
    }
    return version;
  }

  /// Ritorna i metadati della release più recente, oppure null se non esiste.
  Future<ReleaseInfo?> fetchLatestRelease() async {
    try {
      final resp = await _client
          .get(
            Uri.parse(latestReleaseApi()),
            headers: const {'User-Agent': 'CarmAssistApp'},
          )
          .timeout(_timeout);
      if (resp.statusCode != HttpStatus.ok)
        throw HttpException('GitHub: HTTP ');

      final body = jsonDecode(resp.body) as Map<String, dynamic>;
      final tag = (body['tag_name'] ?? '').toString();
      final assets =
          (body['assets'] as List?)?.cast<Map<String, dynamic>>() ?? const [];

      String? apkUrl;
      int? apkSize;
      for (final asset in assets) {
        final name = (asset['name'] ?? '').toString().toLowerCase();
        if (name.endsWith('.apk')) {
          apkUrl = (asset['browser_download_url'] ?? '').toString();
          apkSize = asset['size'] is int ? asset['size'] as int : null;
          break;
        }
      }

      return ReleaseInfo(
        tag: tag,
        versionName: _parseVersionName(tag),
        apkUrl: apkUrl ?? '',
        apkSize: apkSize,
        notes: (body['body'] ?? '').toString(),
      );
    } on Exception catch (e) {
      debugPrint('UpdateService.fetchLatestRelease: $e');
      rethrow;
    }
  }

  /// "v3.4.121+121" -> "3.4.121"
  String _parseVersionName(String tag) {
    final base = tag.startsWith('v') ? tag.substring(1) : tag;
    return base.split('+').first;
  }

  /// Scarica nella cache interna /update, la sola area esposta da FileProvider.
  Future<String> downloadApk(
    ReleaseInfo info, {
    void Function(double)? onProgress,
  }) async {
    final uri = Uri.tryParse(info.apkUrl);
    if (uri == null ||
        uri.scheme != 'https' ||
        uri.host != 'github.com' ||
        !uri.path.startsWith('/$owner/$repoName/releases/download/') ||
        !RegExp(r'^v?\d+\.\d+\.\d+(?:\+\d+)?$').hasMatch(info.tag)) {
      throw const FormatException('Nessun APK ufficiale disponibile.');
    }
    final cache = await _cacheDirectory();
    final dir = await Directory('${cache.path}/update').create(recursive: true);
    final target = File('${dir.path}/update-${info.tag}.apk');
    final partial = File('${target.path}.part');
    RandomAccessFile? sink;
    try {
      final response = await _client
          .send(http.Request('GET', uri))
          .timeout(_timeout);
      if (response.statusCode != HttpStatus.ok) {
        throw HttpException(
          'Download APK: HTTP ${response.statusCode}',
          uri: uri,
        );
      }
      final total = response.contentLength ?? info.apkSize;
      if (total != null &&
          (total <= 0 || (info.apkSize != null && total != info.apkSize))) {
        throw const FormatException('Dimensione APK non valida.');
      }
      var downloaded = 0;
      var lastPercent = -1;
      final output = await partial.open(mode: FileMode.write);
      sink = output;
      await for (final chunk in response.stream.timeout(_timeout)) {
        await output.writeFrom(chunk);
        downloaded += chunk.length;
        if (total != null) {
          if (downloaded > total)
            throw const FormatException('Dimensione APK non valida.');
          final percent = (100 * downloaded) ~/ total;
          if (percent > lastPercent && percent < 100) {
            lastPercent = percent;
            onProgress?.call(downloaded / total);
          }
        }
      }
      if (downloaded == 0 || (total != null && downloaded != total)) {
        throw const FormatException('Download APK incompleto.');
      }
      await output.close();
      sink = null;
      final completed = await partial.rename(target.path);
      onProgress?.call(1);
      return completed.path;
    } catch (_) {
      try {
        await sink?.close();
      } on FileSystemException {}
      try {
        if (await partial.exists()) await partial.delete();
      } on FileSystemException {}
      rethrow;
    }
  }

  /// Invia al bridge nativo la richiesta di installare l'APK scaricato.
  Future<bool> installDownloaded(String path) async {
    try {
      // Canale Dart → Kotlin (MainActivity.configureFlutterEngine), che apre
      // l'installer Android nativo via FileProvider.
      await _installChannel.invokeMethod('installApk', <String, String?>{
        'path': path,
      });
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
  final String tag; // "v3.4.121+121"
  final String versionName; // "3.4.121"
  final String apkUrl; // browser_download_url dell'asset APK
  final int? apkSize;
  final String notes; // corpo della release (changelog)

  ReleaseInfo({
    required this.tag,
    required this.versionName,
    required this.apkUrl,
    this.apkSize,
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
    return [
      int.parse(m.group(1)!),
      int.parse(m.group(2) ?? '0'),
      int.parse(m.group(3) ?? '0'),
    ];
  }

  @override
  String toString() => '$tag (apkUrl=$apkUrl)';
}
