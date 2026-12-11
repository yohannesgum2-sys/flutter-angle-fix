import 'package:flutter/material.dart';

import 'sketch_mesh.dart';

class SketchPad extends StatefulWidget {
  const SketchPad({
    super.key,
    required this.outline,
    required this.invalid,
    required this.onComplete,
  });

  final List<SketchPoint> outline;
  final bool invalid;
  final ValueChanged<List<SketchPoint>> onComplete;

  @override
  State<SketchPad> createState() => _SketchPadState();
}

class _SketchPadState extends State<SketchPad> {
  int? _pointer;
  List<SketchPoint> _stroke = [];
  bool _leftStart = false;
  bool _snapped = false;

  SketchPoint _normalize(Offset offset, Size size) => (
    x: (offset.dx / size.width).clamp(0.0, 1.0).toDouble(),
    y: (offset.dy / size.height).clamp(0.0, 1.0).toDouble(),
  );

  void _begin(PointerDownEvent event, Size size) {
    if (_pointer != null || size.isEmpty) return;
    setState(() {
      _pointer = event.pointer;
      _stroke = [_normalize(event.localPosition, size)];
      _leftStart = false;
      _snapped = false;
    });
  }

  void _move(PointerMoveEvent event, Size size) {
    if (event.pointer != _pointer || _snapped || size.isEmpty) return;
    final point = _normalize(event.localPosition, size);
    final fromStart = _distance(point, _stroke.first);
    if (fromStart > 0.07 * 0.07) _leftStart = true;
    if (_leftStart && _stroke.length > 3 && fromStart < 0.023 * 0.023) {
      setState(() => _snapped = true);
    } else if (_stroke.length <= maxOutlinePoints &&
        _distance(point, _stroke.last) >= 0.008 * 0.008) {
      setState(() => _stroke.add(point));
    }
  }

  void _finish(int pointer, {required bool cancelled}) {
    if (pointer != _pointer) return;
    final outline = _stroke;
    setState(() {
      _pointer = null;
      _stroke = [];
    });
    if (!cancelled && outline.length > 1) widget.onComplete(outline);
  }

  static double _distance(SketchPoint a, SketchPoint b) =>
      (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y);

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return LayoutBuilder(builder: (context, constraints) {
      final size = constraints.biggest;
      final drawing = _pointer != null;
      return Semantics(
        label: 'Sketch canvas',
        child: Listener(
          behavior: HitTestBehavior.opaque,
          onPointerDown: (event) => _begin(event, size),
          onPointerMove: (event) => _move(event, size),
          onPointerUp: (event) => _finish(event.pointer, cancelled: false),
          onPointerCancel: (event) => _finish(event.pointer, cancelled: true),
          child: CustomPaint(
            painter: _SketchPainter(
              points: drawing ? List.of(_stroke) : widget.outline,
              closed: !drawing || _snapped,
              ink: !drawing && widget.invalid ? colors.error : colors.primary,
            ),
            child: !drawing && widget.outline.isEmpty
                ? const Center(child: Icon(Icons.gesture, size: 44, color: Color(0xff71859b)))
                : const SizedBox.expand(),
          ),
        ),
      );
    });
  }
}

class _SketchPainter extends CustomPainter {
  const _SketchPainter({required this.points, required this.closed, required this.ink});

  final List<SketchPoint> points;
  final bool closed;
  final Color ink;

  @override
  void paint(Canvas canvas, Size size) {
    final grid = Paint()..color = const Color(0xff2b3a4a);
    for (var i = 1; i < 16; i++) {
      final x = size.width * i / 16;
      final y = size.height * i / 16;
      canvas.drawLine(Offset(x, 0), Offset(x, size.height), grid);
      canvas.drawLine(Offset(0, y), Offset(size.width, y), grid);
    }
    if (points.isEmpty) return;
    Offset toCanvas(SketchPoint p) => Offset(p.x * size.width, p.y * size.height);
    final first = toCanvas(points.first);
    final path = Path()..moveTo(first.dx, first.dy);
    for (final point in points.skip(1)) {
      final offset = toCanvas(point);
      path.lineTo(offset.dx, offset.dy);
    }
    if (closed && points.length > 2) {
      path.close();
      canvas.drawPath(path, Paint()..color = ink.withValues(alpha: 0.15));
    }
    canvas.drawPath(
      path,
      Paint()
        ..color = ink
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.8
        ..strokeCap = StrokeCap.round
        ..strokeJoin = StrokeJoin.round,
    );
    canvas.drawCircle(first, 4, Paint()..color = ink);
  }

  @override
  bool shouldRepaint(covariant _SketchPainter oldDelegate) =>
      points != oldDelegate.points || closed != oldDelegate.closed || ink != oldDelegate.ink;
}
