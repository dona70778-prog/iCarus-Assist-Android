import 'dart:io';

import 'package:carm_assist/plate_ocr.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:image/image.dart' as img;

void main() {
  late Directory directory;
  late File source;
  late Uint8List original;
  late List<String> calls;

  String nameOf(String path) => path.split(RegExp(r'[\\/]')).last;

  setUp(() async {
    directory = await Directory.systemTemp.createTemp('plate_test_');
    source = File('${directory.path}/source.png');
    original = img.encodePng(img.Image(width: 12, height: 8));
    await source.writeAsBytes(original);
    calls = [];
  });

  tearDown(() async {
    expect(await source.readAsBytes(), original);
    for (final path in calls.where((path) => path != source.path)) {
      expect(File(path).existsSync(), isFalse);
      expect(File(path).parent.existsSync(), isFalse);
    }
    await directory.delete(recursive: true);
  });

  test('prepared variants are recognized before the untouched photo', () async {
    String? temp;
    final pipeline = PlateOcr(
      recognize: (path) async {
        calls.add(path);
        return nameOf(path) == 'fake.jpg' ? 'model ABC123 24 kW' : 'label';
      },
      generateVariants: (path, output, rotations, crop) async {
        expect(path, source.path);
        expect(rotations, isFalse);
        expect(crop, isNull);
        temp = output;
        return ['$output/fake.jpg'];
      },
    );
    expect(await pipeline.recognize(source.path), 'model ABC123 24 kW');
    // The original file was never needed, and the temp folder is gone.
    expect(calls, ['$temp/fake.jpg']);
    expect(Directory(temp!).existsSync(), isFalse);
  });

  test('strong variant result skips rotations and remaining variants', () async {
    const text = 'modello ABC123 matricola XYZ987 24 kW anno 2024';
    final pipeline = PlateOcr(
      recognize: (path) async {
        calls.add(path);
        return text;
      },
      generateVariants: (_, output, rotations, _) async {
        if (rotations) fail('Rotations must not be needed');
        return ['$output/a.jpg', '$output/b.jpg'];
      },
    );
    expect(await pipeline.recognize(source.path), text);
    expect(calls.length, 1);
    expect(pipeline.lastAttempts, 1);
  });

  test('real image: framed variants first, JPEG output, best text wins',
      () async {
    final pipeline = PlateOcr(
      recognize: (path) async {
        calls.add(path);
        final bytes = await File(path).readAsBytes();
        expect(bytes.take(2), [0xff, 0xd8]);
        switch (nameOf(path)) {
          case 'frame.jpg':
            final image = img.decodeJpg(bytes)!;
            expect([image.width, image.height], [12, 8]);
            return 'label';
          case 'plate_contrast.jpg':
            return 'model ABC123 24 kW';
          default:
            return '';
        }
      },
    );
    expect(await pipeline.recognize(source.path), 'model ABC123 24 kW');
    expect(calls.first, endsWith('frame.jpg'));
    // 6 variants, no rotations: the unrotated result was usable.
    expect(calls.length, 6);
    expect(pipeline.lastBestLength, 'model ABC123 24 kW'.length);
  });

  test('framed crop is honoured, enlarged and paired with contrast versions',
      () async {
    original = img.encodePng(img.Image(width: 800, height: 600));
    await source.writeAsBytes(original);

    // 40% x 50% of the frame, with the 10% margin added by the pipeline.
    const crop = (left: 0.30, top: 0.20, width: 0.40, height: 0.50);
    final pipeline = PlateOcr(
      recognize: (path) async {
        calls.add(path);
        final name = nameOf(path);
        final image = img.decodeJpg(await File(path).readAsBytes())!;
        if (name == 'plate.jpg') {
          expect(image.width, closeTo(352, 3));
          expect(image.height, closeTo(330, 3));
        }
        if (name == 'plate_zoom.jpg') {
          expect(image.width, 880);
          expect(image.height, closeTo(880 * 330 / 352, 4));
        }
        return name == 'plate_contrast.jpg' ? 'serial ABC123' : '';
      },
    );

    expect(
      await pipeline.recognize(source.path, crop: crop),
      'serial ABC123',
    );
    expect(calls.length, 6);
    expect(pipeline.lastBestLength, 'serial ABC123'.length);
  });

  test('empty normal passes recover on rotations only once', () async {
    final pipeline = PlateOcr(
      recognize: (path) async {
        calls.add(path);
        final name = nameOf(path);
        if (name.startsWith('rotate_')) {
          final image = img.decodeJpg(await File(path).readAsBytes())!;
          // Gallery rotations keep the entire image, including off-centre text.
          expect(
            [image.width, image.height],
            name == 'rotate_180.jpg' ? [12, 8] : [8, 12],
          );
        }
        return name == 'rotate_270.jpg' ? 'serial ABC123' : ' \n ';
      },
    );
    expect(await pipeline.recognize(source.path), 'serial ABC123');
    // 6 variants + 3 rotations.
    expect(calls.length, 9);
    expect(calls.toSet().length, calls.length);
    expect(calls[6], endsWith('rotate_90.jpg'));
  });

  test('a partial reading is retried and stops after a strong rotation', () async {
    const recovered = 'modello ABC123 matricola XYZ987 24 kW anno 2024';
    final pipeline = PlateOcr(
      recognize: (path) async {
        calls.add(path);
        return switch (nameOf(path)) {
          'straight.jpg' => '24 kW',
          'rotate_90.jpg' => recovered,
          _ => throw StateError('Should stop after the strong reading'),
        };
      },
      generateVariants: (_, output, rotations, _) async => rotations
          ? ['$output/rotate_90.jpg', '$output/rotate_180.jpg']
          : ['$output/straight.jpg'],
    );
    expect(await pipeline.recognize(source.path), recovered);
    expect(calls.map(nameOf), ['straight.jpg', 'rotate_90.jpg']);
    expect(pipeline.lastAttempts, 2);
  });

  test('keeps the original reading if rotation cannot improve it', () async {
    final pipeline = PlateOcr(
      recognize: (path) async {
        calls.add(path);
        return nameOf(path) == 'straight.jpg' ? '24 kW' : 'ABC';
      },
      generateVariants: (_, output, rotations, _) async => rotations
          ? ['$output/rotate_90.jpg']
          : ['$output/straight.jpg'],
    );
    expect(await pipeline.recognize(source.path), '24 kW');
    expect(calls.map(nameOf), ['straight.jpg', 'rotate_90.jpg']);
  });

  test('all failures preserve the original PlatformException and clean up',
      () async {
    final originalError = PlatformException(code: 'original');
    final pipeline = PlateOcr(
      recognize: (path) async {
        calls.add(path);
        throw originalError;
      },
    );
    await expectLater(
      pipeline.recognize(source.path),
      throwsA(same(originalError)),
    );
    expect(calls.length, 9);
  });

  test('one successful empty call distinguishes empty from total failure',
      () async {
    final pipeline = PlateOcr(
      recognize: (path) async {
        calls.add(path);
        if (nameOf(path) == 'frame.jpg') return '';
        throw StateError('recognizer unavailable');
      },
    );
    expect(await pipeline.recognize(source.path), '');
    expect(calls.length, 9);
  });

  test('all successful empty results return empty', () async {
    final pipeline = PlateOcr(
      recognize: (path) async {
        calls.add(path);
        return '';
      },
    );
    expect(await pipeline.recognize(source.path), '');
    expect(calls.length, 9);
    expect(pipeline.lastBestLength, 0);
  });

  test('undecodable file falls back to the untouched photo', () async {
    original = Uint8List.fromList(List<int>.generate(64, (i) => i * 3 % 256));
    await source.writeAsBytes(original);
    final pipeline = PlateOcr(
      recognize: (path) async {
        calls.add(path);
        return 'model ABC123';
      },
    );
    expect(await pipeline.recognize(source.path), 'model ABC123');
    expect(calls, [source.path]);
    expect(pipeline.lastAttempts, 1);
  });

  test('engine self-test sends a readable synthetic image and cleans up',
      () async {
    String? folder;
    final text = await plateEngineSelfTest((path) async {
      final file = File(path);
      expect(file.existsSync(), isTrue);
      final bytes = await file.readAsBytes();
      expect(bytes.take(4), [0x89, 0x50, 0x4e, 0x47]);
      final image = img.decodePng(bytes)!;
      expect([image.width, image.height], [1000, 320]);
      folder = file.parent.path;
      return 'ABC 123 S/N 4567 24 kW';
    });
    expect(text, 'ABC 123 S/N 4567 24 kW');
    expect(Directory(folder!).existsSync(), isFalse);
  });

  test('engine self-test reports the engine error and still cleans up',
      () async {
    String? folder;
    final error = PlatformException(
      code: 'TextRecognizerError',
      message: 'engine unavailable',
    );
    await expectLater(
      plateEngineSelfTest((path) async {
        folder = File(path).parent.path;
        throw error;
      }),
      throwsA(same(error)),
    );
    expect(Directory(folder!).existsSync(), isFalse);
  });

  test('EXIF is baked into the reduced full frame', () async {
    final image = img.Image(width: 12, height: 8);
    image.exif.imageIfd.orientation = 6;
    original = img.encodeJpg(image);
    await source.writeAsBytes(original);
    // image 4.12 applies JPEG EXIF orientation during decoding itself.
    expect([img.decodeJpg(original)!.width, img.decodeJpg(original)!.height],
        [8, 12]);
    final pipeline = PlateOcr(
      recognize: (path) async {
        calls.add(path);
        if (nameOf(path) == 'full_contrast.jpg') {
          final reduced = img.decodeJpg(await File(path).readAsBytes())!;
          expect([reduced.width, reduced.height], [8, 12]);
          expect(reduced.exif.imageIfd.orientation ?? 1, 1);
          return 'model ABC123';
        }
        return '';
      },
    );
    expect(await pipeline.recognize(source.path), 'model ABC123');
    expect(calls.length, 6);
  });
}
