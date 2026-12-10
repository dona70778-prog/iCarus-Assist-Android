import 'dart:async';
import 'dart:io';

import 'package:carm_assist/update_service.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';

void main() {
  late Directory cache;
  setUp(() async => cache = await Directory.systemTemp.createTemp('ota-test-'));
  tearDown(() async => cache.delete(recursive: true));

  final info = ReleaseInfo(
    tag: 'v3.4.124+124',
    versionName: '3.4.124',
    apkUrl: 'https://github.com/dona70778-prog/iCarus-Assist-Android/releases/download/v3.4.124%2B124/app.apk',
    apkSize: 4,
  );

  UpdateService service(
    http.StreamedResponse Function() response, {
    Duration timeout = const Duration(seconds: 1),
  }) {
    final svc = UpdateService(
      client: MockClient.streaming((request, _) async {
        expect(request.url, Uri.parse(info.apkUrl));
        return response();
      }),
      cacheDirectory: () async => cache,
      timeout: timeout,
    );
    addTearDown(svc.dispose);
    return svc;
  }

  test('reports real progress and replaces old bytes on retry', () async {
    final dir = await Directory('${cache.path}/update').create();
    final old = File('${dir.path}/update-v3.4.124+124.apk');
    await old.writeAsBytes([99, 99, 99, 99, 99]);
    await File('${old.path}.part').writeAsBytes([88, 88, 88, 88, 88]);
    final svc = service(
      () => http.StreamedResponse(
        Stream.fromIterable([
          [1, 2],
          [3, 4],
        ]),
        200,
        contentLength: 4,
      ),
    );
    final progress = <double>[];
    final result = await svc.downloadApk(info, onProgress: progress.add);
    expect(File(result).path, old.path);
    expect(await File(result).readAsBytes(), [1, 2, 3, 4]);
    expect(progress, [.5, 1]);
    expect(File('${result}.part').existsSync(), isFalse);
  });

  test('detects an incomplete body with no content-length header', () async {
    final svc = service(() => http.StreamedResponse(Stream.value([1, 2]), 200));
    await expectLater(svc.downloadApk(info), throwsFormatException);
    expect(Directory('${cache.path}/update').listSync(), isEmpty);
  });

  test('HTTP error never produces an installable file', () async {
    final svc = service(() => http.StreamedResponse(Stream.value([1, 2]), 503));
    await expectLater(svc.downloadApk(info), throwsA(isA<HttpException>()));
    expect(Directory('${cache.path}/update').listSync(), isEmpty);
  });

  test('a stalled response times out and removes the partial file', () async {
    final incoming = StreamController<List<int>>();
    final svc = service(
      () => http.StreamedResponse(incoming.stream, 200),
      timeout: const Duration(milliseconds: 80),
    );
    incoming.add([1]);
    await expectLater(svc.downloadApk(info), throwsA(isA<TimeoutException>()));
    unawaited(incoming.close());
    expect(Directory('${cache.path}/update').listSync(), isEmpty);
  });

  test('does not offer the same or older release', () {
    expect(info.isNewerThan('3.4.123'), isTrue);
    expect(info.isNewerThan('3.4.124'), isFalse);
    expect(info.isNewerThan('3.4.125'), isFalse);
  });
}
