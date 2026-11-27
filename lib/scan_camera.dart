import 'dart:async';
import 'dart:io';

import 'package:camera/camera.dart';
import 'package:flutter/material.dart';

import 'plate_ocr.dart';

/// Risultato della fotocamera guidata.
/// - [file] valorizzato: foto scattata.
/// - [crop] valorizzato: area della foto (0..1) che corrisponde alla cornice
///   guida. La foto è a piena risoluzione e mostra più campo di quanto
///   l'anteprima lasci intendere, quindi l'OCR deve partire da qui.
/// - [useSystemCamera] vero: la fotocamera in-app non è disponibile,
///   il chiamante deve aprire la fotocamera di sistema.
class ScanCameraResult {
  const ScanCameraResult({
    this.file,
    this.crop,
    this.useSystemCamera = false,
  });

  final XFile? file;
  final PlateCrop? crop;
  final bool useSystemCamera;
}

/// Fotocamera con cornice guida per la targhetta.
/// La foto resta a piena risoluzione: il ritaglio e i passaggi OCR
/// aggiuntivi vengono fatti dopo, in [ScanCameraResult].
class ScanCameraPage extends StatefulWidget {
  const ScanCameraPage({super.key});

  @override
  State<ScanCameraPage> createState() => _ScanCameraPageState();
}

class _ScanCameraPageState extends State<ScanCameraPage>
    with WidgetsBindingObserver {
  CameraController? _controller;
  bool _starting = true;
  bool _initializing = false;
  String? _error;
  bool _torch = false;
  bool _taking = false;
  XFile? _photo;
  double _zoom = 1;
  double _maxZoom = 4;
  double _zoomStart = 1;
  bool _disposed = false;

  // Geometria dell'anteprima, serve per sapere quale parte della foto
  // corrisponde davvero alla cornice guida.
  Size _previewBox = Size.zero;
  double _previewAspect = 0.75;
  double _previewScale = 1;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _start();
  }

  @override
  void dispose() {
    _disposed = true;
    WidgetsBinding.instance.removeObserver(this);
    _controller?.dispose();
    super.dispose();
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (_disposed) return;
    if (state == AppLifecycleState.inactive ||
        state == AppLifecycleState.paused) {
      final controller = _controller;
      _controller = null;
      controller?.dispose();
      if (mounted) setState(() => _starting = true);
    } else if (state == AppLifecycleState.resumed &&
        _controller == null &&
        _photo == null) {
      _start();
    }
  }

  Future<void> _start() async {
    if (_disposed || _initializing) return;
    _initializing = true;
    if (mounted) {
      setState(() {
        _starting = true;
        _error = null;
        _torch = false;
        _zoom = 1;
      });
    }
    try {
      final cameras = await availableCameras();
      if (cameras.isEmpty) {
        throw CameraException('noCamera', 'Nessuna fotocamera disponibile.');
      }
      final back = cameras.firstWhere(
        (c) => c.lensDirection == CameraLensDirection.back,
        orElse: () => cameras.first,
      );

      CameraController? controller;
      for (final preset in <ResolutionPreset>[
        ResolutionPreset.veryHigh,
        ResolutionPreset.high,
      ]) {
        final candidate = CameraController(
          back,
          preset,
          enableAudio: false,
          imageFormatGroup: ImageFormatGroup.jpeg,
        );
        try {
          await candidate.initialize();
          controller = candidate;
          break;
        } catch (_) {
          try {
            await candidate.dispose();
          } catch (_) {}
        }
      }
      if (controller == null) {
        throw CameraException('init', 'Fotocamera non inizializzabile.');
      }

      try {
        await controller.setFocusMode(FocusMode.auto);
      } catch (_) {}
      try {
        await controller.setFlashMode(FlashMode.off);
      } catch (_) {}

      double maxZoom = 4;
      try {
        maxZoom = await controller.getMaxZoomLevel();
      } catch (_) {}

      if (_disposed) {
        await controller.dispose();
        return;
      }
      if (!mounted) {
        await controller.dispose();
        return;
      }
      setState(() {
        _controller = controller;
        _maxZoom = maxZoom.clamp(1.0, 10.0).toDouble();
        _starting = false;
      });
    } catch (_) {
      if (_disposed || !mounted) return;
      setState(() {
        _starting = false;
        _error =
            'Fotocamera non disponibile. Controlla il permesso fotocamera e riprova.';
      });
    } finally {
      _initializing = false;
    }
  }

  Future<void> _toggleTorch() async {
    final controller = _controller;
    if (controller == null || !controller.value.isInitialized) return;
    try {
      final next = !_torch;
      await controller.setFlashMode(next ? FlashMode.torch : FlashMode.off);
      if (mounted) setState(() => _torch = next);
    } catch (_) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Torcia non disponibile su questo dispositivo.')),
      );
    }
  }

  Future<void> _capture() async {
    if (_taking) return;
    final controller = _controller;
    if (controller == null || !controller.value.isInitialized) return;
    setState(() => _taking = true);
    try {
      final file = await controller.takePicture();
      if (!mounted) return;
      setState(() {
        _photo = file;
        _taking = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() => _taking = false);
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Scatto non riuscito. Riprova.')),
      );
    }
  }

  void _retake() {
    setState(() => _photo = null);
    if (_controller == null) _start();
  }

  void _usePhoto() {
    final photo = _photo;
    if (photo == null) return;
    Navigator.of(context).pop(
      ScanCameraResult(file: photo, crop: _framedCrop()),
    );
  }

  /// Regione della foto (coordinate normalizzate) coperta dalla cornice guida.
  ///
  /// L'anteprima è centrata e scalata per riempire lo schermo, mentre la foto
  /// contiene tutto il sensore: senza questa mappa il testo della targhetta
  /// arriva all'OCR molto più piccolo di quanto appare all'utente.
  PlateCrop? _framedCrop() {
    final box = _previewBox;
    if (box.width <= 0 || box.height <= 0) return null;
    final aspect = _previewAspect > 0 ? _previewAspect : 0.75;
    final scale = _previewScale > 0 ? _previewScale : 1.0;

    // Dimensioni dell'anteprima non scalata, come la dispone CameraPreview
    // (AspectRatio dentro il box disponibile).
    final double previewW;
    final double previewH;
    if (box.width * aspect <= box.height) {
      previewW = box.width;
      previewH = box.width * aspect;
    } else {
      previewH = box.height;
      previewW = box.height / aspect;
    }
    final displayedW = previewW * scale;
    final displayedH = previewH * scale;

    // _GuidePainter usa una cornice larga l'86% del box e alta 1/1.5.
    final frameW = box.width * 0.86;
    final frameH = frameW / 1.5;
    const margin = 1.15; // un po' di respiro attorno ai bordi

    final width = (frameW * margin / displayedW)
        .clamp(0.05, 1.0)
        .toDouble();
    final height = (frameH * margin / displayedH)
        .clamp(0.05, 1.0)
        .toDouble();
    return (
      left: (1 - width) / 2,
      top: (1 - height) / 2,
      width: width,
      height: height,
    );
  }

  void _useSystemCamera() {
    Navigator.of(context).pop(const ScanCameraResult(useSystemCamera: true));
  }

  void _onScaleStart(ScaleStartDetails details) {
    _zoomStart = _zoom;
  }

  void _onScaleUpdate(ScaleUpdateDetails details) {
    final controller = _controller;
    if (controller == null || !controller.value.isInitialized || _photo != null) {
      return;
    }
    final next = (_zoomStart * details.scale).clamp(1.0, _maxZoom).toDouble();
    if ((next - _zoom).abs() < 0.05) return;
    setState(() => _zoom = next);
    _applyZoom(next);
  }

  Future<void> _applyZoom(double zoom) async {
    try {
      await _controller?.setZoomLevel(zoom);
    } catch (_) {}
  }

  @override
  Widget build(BuildContext context) {
    final controller = _controller;
    return Scaffold(
      backgroundColor: Colors.black,
      body: SafeArea(
        child: Stack(
          children: [
            Positioned.fill(child: _body(controller)),
            Positioned(top: 6, left: 6, right: 6, child: _topBar()),
            if (_photo == null &&
                controller != null &&
                !_starting &&
                _error == null)
              Positioned(left: 0, right: 0, bottom: 0, child: _shutterBar()),
            if (_photo != null)
              Positioned(left: 0, right: 0, bottom: 0, child: _reviewBar()),
          ],
        ),
      ),
    );
  }

  Widget _body(CameraController? controller) {
    if (_photo != null) {
      return Container(
        color: Colors.black,
        alignment: Alignment.center,
        child: Image.file(File(_photo!.path), fit: BoxFit.contain),
      );
    }
    if (_starting) {
      return const Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            CircularProgressIndicator(color: Color(0xFF7FB2FF)),
            SizedBox(height: 14),
            Text('Apertura fotocamera…',
                style: TextStyle(color: Colors.white70)),
          ],
        ),
      );
    }
    if (_error != null || controller == null) {
      return _errorView();
    }
    return GestureDetector(
      behavior: HitTestBehavior.opaque,
      onScaleStart: _onScaleStart,
      onScaleUpdate: _onScaleUpdate,
      onDoubleTap: () {
        setState(() => _zoom = 1);
        _applyZoom(1);
      },
      child: Stack(
        fit: StackFit.expand,
        children: [
          _preview(controller),
          const IgnorePointer(child: CustomPaint(painter: _GuidePainter())),
        ],
      ),
    );
  }

  Widget _preview(CameraController controller) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final previewAspect = controller.value.aspectRatio;
        final previewHeight = constraints.maxWidth * previewAspect;
        final scale =
            (constraints.maxHeight / previewHeight).clamp(1.0, 2.5).toDouble();
        // Memorizza la geometria mostrata: la foto scattata contiene molto più
        // campo di quanto l'anteprima lasci vedere.
        _previewBox = Size(constraints.maxWidth, constraints.maxHeight);
        _previewAspect = previewAspect;
        _previewScale = scale;
        return ClipRect(
          child: Transform.scale(
            scale: scale,
            child: Center(child: CameraPreview(controller)),
          ),
        );
      },
    );
  }

  Widget _topBar() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
      decoration: BoxDecoration(
        color: Colors.black.withValues(alpha: 0.35),
        borderRadius: BorderRadius.circular(16),
      ),
      child: Row(
        children: [
          IconButton(
            icon: const Icon(Icons.close),
            color: Colors.white,
            tooltip: 'Chiudi',
            onPressed: () => Navigator.of(context).pop(),
          ),
          const Expanded(
            child: Text(
              'Targhetta',
              textAlign: TextAlign.center,
              style: TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.w600,
                fontSize: 16,
              ),
            ),
          ),
          if (_photo == null && _controller != null)
            IconButton(
              icon: Icon(_torch ? Icons.flash_on : Icons.flash_off),
              color: _torch ? const Color(0xFFFFD166) : Colors.white,
              tooltip: _torch ? 'Spegni torcia' : 'Accendi torcia',
              onPressed: _toggleTorch,
            )
          else
            const SizedBox(width: 48),
        ],
      ),
    );
  }

  Widget _shutterBar() {
    return Container(
      padding: const EdgeInsets.fromLTRB(24, 24, 24, 24),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [
            Colors.transparent,
            Colors.black.withValues(alpha: 0.8),
          ],
        ),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          const Text(
            'Riempi la cornice con la targhetta',
            textAlign: TextAlign.center,
            style: TextStyle(color: Colors.white70, fontSize: 13),
          ),
          const SizedBox(height: 6),
          Text(
            _zoom > 1.05 ? '${_zoom.toStringAsFixed(1)}×' : 'Pizzica per zoom',
            style: const TextStyle(color: Colors.white60, fontSize: 12),
          ),
          const SizedBox(height: 10),
          GestureDetector(
            onTap: _capture,
            child: Container(
              width: 78,
              height: 78,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                border: Border.all(color: Colors.white, width: 4),
                color: _taking ? Colors.white24 : Colors.white,
              ),
              child: _taking
                  ? const Padding(
                      padding: EdgeInsets.all(22),
                      child: CircularProgressIndicator(
                        strokeWidth: 3,
                        color: Color(0xFF0B1220),
                      ),
                    )
                  : null,
            ),
          ),
          const SizedBox(height: 8),
          const Text(
            'Scatta',
            style: TextStyle(color: Colors.white70, fontSize: 13),
          ),
        ],
      ),
    );
  }

  Widget _reviewBar() {
    return Container(
      padding: const EdgeInsets.fromLTRB(20, 24, 20, 24),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [
            Colors.transparent,
            Colors.black.withValues(alpha: 0.85),
          ],
        ),
      ),
      child: Row(
        children: [
          Expanded(
            child: OutlinedButton.icon(
              onPressed: _retake,
              icon: const Icon(Icons.refresh),
              label: const Text('Rifai'),
              style: OutlinedButton.styleFrom(
                foregroundColor: Colors.white,
                side: const BorderSide(color: Colors.white54),
                padding: const EdgeInsets.symmetric(vertical: 14),
              ),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: FilledButton.icon(
              onPressed: _usePhoto,
              icon: const Icon(Icons.check),
              label: const Text('Usa foto'),
              style: FilledButton.styleFrom(
                backgroundColor: const Color(0xFF2F81F7),
                foregroundColor: Colors.white,
                padding: const EdgeInsets.symmetric(vertical: 14),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _errorView() {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(28),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.camera_alt_outlined,
                size: 56, color: Colors.white54),
            const SizedBox(height: 16),
            Text(
              _error ?? 'Fotocamera non disponibile.',
              textAlign: TextAlign.center,
              style: const TextStyle(color: Colors.white70, height: 1.4),
            ),
            const SizedBox(height: 22),
            FilledButton(
              onPressed: _start,
              style: FilledButton.styleFrom(
                backgroundColor: const Color(0xFF2F81F7),
              ),
              child: const Text('Riprova'),
            ),
            const SizedBox(height: 6),
            TextButton(
              onPressed: _useSystemCamera,
              child: const Text('Usa fotocamera di sistema'),
            ),
          ],
        ),
      ),
    );
  }
}

class _GuidePainter extends CustomPainter {
  const _GuidePainter();

  @override
  void paint(Canvas canvas, Size size) {
    final frameWidth = size.width * 0.86;
    final frameHeight = frameWidth / 1.5;
    final rect = Rect.fromCenter(
      center: Offset(size.width / 2, size.height / 2),
      width: frameWidth,
      height: frameHeight,
    );
    final rrect = RRect.fromRectAndRadius(rect, const Radius.circular(12));

    final dim = Path()
      ..fillType = PathFillType.evenOdd
      ..addRect(Offset.zero & size)
      ..addRRect(rrect);
    canvas.drawPath(
      dim,
      Paint()..color = Colors.black.withValues(alpha: 0.55),
    );

    canvas.drawRRect(
      rrect,
      Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = 1.5
        ..color = Colors.white.withValues(alpha: 0.45),
    );

    final corner = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 4
      ..strokeCap = StrokeCap.round
      ..color = const Color(0xFF7FB2FF);
    const len = 26.0;
    for (final point in <Offset>[
      rect.topLeft,
      rect.topRight,
      rect.bottomLeft,
      rect.bottomRight,
    ]) {
      final dx = point == rect.topLeft || point == rect.bottomLeft ? len : -len;
      final dy = point == rect.topLeft || point == rect.topRight ? len : -len;
      canvas.drawLine(point, point + Offset(dx, 0), corner);
      canvas.drawLine(point, point + Offset(0, dy), corner);
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
