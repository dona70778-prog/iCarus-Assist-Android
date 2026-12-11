import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:image/image.dart' as img;

/// Regione della foto, in coordinate normalizzate 0..1, che corrisponde alla
/// cornice guida mostrata durante lo scatto. È un record (non un `Rect`)
/// perché deve poter essere inviato all'isolate di preprocessamento.
typedef PlateCrop = ({double left, double top, double width, double height});

/// Produces paths inside [outputDirectory]. The last argument carries the
/// framed plate area; `rotations` requests only full rotations of that area.
typedef PlateVariantGenerator = Future<List<String>> Function(
  String sourcePath,
  String outputDirectory,
  bool rotations,
  PlateCrop? crop,
);

/// Offline OCR with an injected recognizer (for example, on-device ML Kit).
class PlateOcr {
  PlateOcr({
    required Future<String> Function(String) recognize,
    PlateVariantGenerator? generateVariants,
    // Keep the public callback argument distinct from the recognize method.
    // ignore: prefer_initializing_formals
  }) : _recognize = recognize,
       _generateVariants = generateVariants ?? _computeVariants;

  final Future<String> Function(String) _recognize;
  final PlateVariantGenerator _generateVariants;

  /// Number of OCR calls performed by the last [recognize] (diagnostics).
  int lastAttempts = 0;

  /// Length of the longest non-empty text read by the last [recognize].
  int lastBestLength = 0;

  /// Sends the reduced, cropped images to the recognizer before the untouched
  /// photo: a 12 MP file is exactly what makes ML Kit fail on low-memory
  /// phones. The original file is used only when preprocessing is impossible.
  /// Returns the highest scoring text, or empty if any OCR call succeeded but
  /// none found text. If every OCR call failed, rethrows the first error.
  Future<String> recognize(String path, {PlateCrop? crop}) async {
    Object? firstError;
    StackTrace? firstStack;
    var successes = 0;
    var best = '';
    var bestScore = -1;
    var attempts = 0;
    var longest = 0;
    final tried = <String>{};

    /// Returns true when the text just read is strong enough to stop early.
    Future<bool> attempt(String candidate) async {
      if (!tried.add(candidate)) return false;
      attempts++;
      try {
        final text = (await _recognize(candidate)).trim();
        successes++;
        if (text.length > longest) longest = text.length;
        if (text.isEmpty) return false;
        final score = _scorePlateText(text);
        if (score > bestScore) {
          best = text;
          bestScore = score;
        }
        final lower = text.toLowerCase();
        return score >= 38 &&
            (lower.contains('s/n') || lower.contains('matricola')) &&
            lower.contains('kw');
      } catch (error, stack) {
        firstError ??= error;
        firstStack ??= stack;
        return false;
      }
    }

    Directory? temporary;
    try {
      try {
        temporary = await Directory.systemTemp.createTemp('plate_ocr_');
      } on FileSystemException {
        // The original file remains usable when temporary storage is full.
      }

      var variants = <String>[];
      if (temporary != null) {
        try {
          variants = await _generateVariants(
            path,
            temporary.path,
            false,
            crop,
          );
        } catch (_) {
          // Unsupported/corrupt images fall back to the untouched photo.
          variants = <String>[];
        }
      }

      if (variants.isEmpty) {
        await attempt(path);
      } else {
        for (final candidate in variants) {
          if (await attempt(candidate)) {
            _record(attempts, longest);
            return best;
          }
        }
        // A short fragment (e.g. "24 kW") is not enough to rule out a
        // rotated plate. Keep it as a fallback if no rotation reads better.
        const usableScore = 15;
        if (bestScore < usableScore) {
          List<String> rotations;
          try {
            rotations = await _generateVariants(
              path,
              temporary!.path,
              true,
              crop,
            );
          } catch (_) {
            rotations = <String>[];
          }
          for (final candidate in rotations) {
            if (await attempt(candidate)) break;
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
        } on FileSystemException {
          // Cleanup must not replace recognized text or the original OCR error.
        }
      }
    }
  }

  void _record(int attempts, int longest) {
    lastAttempts = attempts;
    lastBestLength = longest;
  }
}

/// Renders a small image with known text, sends it to [recognize] and returns
/// what the engine read. An empty result (or a thrown error) proves the OCR
/// engine itself is unusable, which is different from a difficult photo.
Future<String> plateEngineSelfTest(
  Future<String> Function(String) recognize,
) async {
  Directory? temporary;
  try {
    temporary = await Directory.systemTemp.createTemp('plate_selftest_');
    final file = File('${temporary.path}/self_test.png');
    file.writeAsBytesSync(_selfTestImage());
    return (await recognize(file.path)).trim();
  } finally {
    if (temporary != null) {
      try {
        await temporary.delete(recursive: true);
      } on FileSystemException {
        // Diagnostics must never fail because of temporary storage.
      }
    }
  }
}

Uint8List _selfTestImage() {
  final image = img.Image(width: 1000, height: 320);
  img.fill(image, color: img.ColorRgb8(255, 255, 255));
  final black = img.ColorRgb8(0, 0, 0);
  img.drawString(image, 'ABC 123', font: img.arial48, x: 48, y: 60, color: black);
  img.drawString(
    image,
    'S/N 4567 24 kW',
    font: img.arial48,
    x: 48,
    y: 170,
    color: black,
  );
  return img.encodePng(image);
}

/// Processa varianti in parallelo usando più isolate per velocità.
///
/// Suddivide le varianti in batch e le processa concorrentemente,
/// riducendo il tempo totale su dispositivi multi-core.
Future<List<String>> _computeVariants(
  String source,
  String output,
  bool rotations,
  PlateCrop? crop,
) async {
  final variants = await compute(_buildVariants, (source, output, rotations, crop));
  return variants;
}

// Parallel variant generator - future implementation for multi-core devices.
// Currently unused; keeping for future optimization.

List<String> _buildVariants((String, String, bool, PlateCrop?) request) {
  final (sourcePath, output, rotations, crop) = request;
  final decoded = img.decodeImage(File(sourcePath).readAsBytesSync());
  if (decoded == null) return [];

  // A single reduced working copy keeps peak memory low on 12 MP photos: every
  // crop, rotation and filter below is derived from this one.
  final source = _limitEdge(img.bakeOrientation(decoded), 2400);
  final paths = <String>[];
  void write(String name, img.Image image) {
    final file = File('$output/$name.jpg');
    file.writeAsBytesSync(img.encodeJpg(image, quality: 92));
    paths.add(file.path);
  }

  // The framed area: what the user actually saw inside the guide. Without a
  // crop (gallery pick), assume the plate is roughly centred.
  final frame = crop != null
      ? _cropNormalized(source, crop, pad: 0.10)
      : _cropNormalized(
          source,
          (left: 0.20, top: 0.25, width: 0.60, height: 0.45),
          pad: 0.0,
        );
  final plate = _limitEdge(frame, 1600);

  if (rotations) {
    // Gallery images have no guide: rotating a centre crop can miss an
    // off-centre plate, so use the entire reduced image in that case.
    final rotationSource = crop == null ? _limitEdge(source, 1800) : plate;
    for (final angle in [90, 180, 270]) {
      write('rotate_$angle', img.copyRotate(rotationSource, angle: angle));
    }
    return paths;
  }

  final full = _limitEdge(source, 1800);

  // The plate first: the text is much larger relative to the image, which is
  // what makes detection reliable. A gallery photo has no known plate area,
  // so the full frame goes first there.
  if (crop == null) {
    write('frame', full);
    write('plate', plate);
    write('plate_zoom', _upscale(frame, 1600));
  } else {
    write('plate', plate);
    write('plate_zoom', _upscale(frame, 1600));
    write('frame', full);
  }

  // Engraved, low-contrast or reflective plates: grayscale, more contrast and
  // a light sharpening pass.
  final gray = img.adjustColor(
    img.grayscale(img.Image.from(plate)),
    contrast: 1.35,
  );
  write('plate_contrast', gray);
  write(
    'plate_sharp',
    img.convolution(
      img.Image.from(gray),
      filter: const [0, -1, 0, -1, 5, -1, 0, -1, 0],
    ),
  );
  // Whole frame in grayscale, as a last attempt on a different field of view.
  write(
    'full_contrast',
    img.adjustColor(img.grayscale(img.Image.from(full)), contrast: 1.3),
  );
  return paths;
}

/// Crops [crop] (normalized) out of [source], adding [pad] relative margin.
img.Image _cropNormalized(
  img.Image source,
  PlateCrop crop, {
  required double pad,
}) {
  final grow = 1 + pad;
  final w = (crop.width * grow).clamp(0.02, 1.0).toDouble();
  final h = (crop.height * grow).clamp(0.02, 1.0).toDouble();
  final left = (crop.left - (w - crop.width) / 2).clamp(0.0, 1.0 - w).toDouble();
  final top = (crop.top - (h - crop.height) / 2).clamp(0.0, 1.0 - h).toDouble();

  final x = (left * source.width).floor();
  final y = (top * source.height).floor();
  final width = (w * source.width).round().clamp(2, source.width - x).toInt();
  final height = (h * source.height).round().clamp(2, source.height - y).toInt();
  return img.copyCrop(
    source,
    x: x,
    y: y,
    width: width,
    height: height,
  );
}

img.Image _limitEdge(img.Image image, int maxEdge) {
  final longest = image.width > image.height ? image.width : image.height;
  if (longest <= maxEdge) return image;
  final width = (image.width * maxEdge / longest).round().clamp(1, maxEdge).toInt();
  return img.copyResize(
    image,
    width: width,
    interpolation: img.Interpolation.cubic,
  );
}

img.Image _upscale(img.Image image, int minWidth) {
  // Do not blow up tiny crops: beyond ~2.5× interpolation adds no real detail.
  if (image.width >= minWidth || image.width < 320) return image;
  final doubled = (image.width * 2.5).round();
  final target = doubled < minWidth ? doubled : minWidth;
  return img.copyResize(
    image,
    width: target,
    interpolation: img.Interpolation.cubic,
  );
}

int _scorePlateText(String text) {
  final lower = text.toLowerCase();
  var score = 0;
  for (final keyword in const [
    's/n',
    'serial',
    'matricola',
    'modello',
    'model',
    'tipo',
    'kw',
    'anno',
    'year',
    'caldaia',
    'scaldacqua',
  ]) {
    if (lower.contains(keyword)) score += 10;
  }
  score +=
      RegExp(r'\b[A-Z0-9]{6,}\b').allMatches(text.toUpperCase()).length * 2;
  for (final line in text.split('\n')) {
    if (RegExp(r'[A-Za-z]').hasMatch(line) && RegExp(r'\d').hasMatch(line)) {
      score += 3;
    }
  }
  return score + (text.length / 30).clamp(0, 20).round();
}
