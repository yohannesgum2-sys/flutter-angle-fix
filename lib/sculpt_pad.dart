import 'dart:math' as math;

import 'package:flutter/material.dart';

import 'sketch_mesh.dart';

enum SculptTool { push, pull, smooth }

class SculptPad extends StatefulWidget {
  const SculptPad({
    super.key,
    required this.outline,
    required this.tool,
    required this.brushSize,
    required this.onSculpt,
  });

  final List<SketchPoint> outline;
  final SculptTool tool;
  final double brushSize;
  final ValueChanged<List<SketchPoint>> onSculpt;

  @override
  State<SculptPad> createState() => _SculptPadState();
}

class _SculptPadState extends State<SculptPad> {
  int? _pointer;
  List<SketchPoint> _working = const [];
  Offset? _brush;

  SketchPoint _point(Offset position, Size size) => (
    x: (position.dx / size.width).clamp(0.0, 1.0).toDouble(),
    y: (position.dy / size.height).clamp(0.0, 1.0).toDouble(),
  );

  void _begin(PointerDownEvent event, Size size) {
    if (_pointer != null || size.isEmpty) return;
    _pointer = event.pointer;
    _working = List.of(widget.outline);
    _apply(event.localPosition, size);
  }

  void _apply(Offset position, Size size) {
    if (_working.length < 3 || size.isEmpty) return;
    final brush = _point(position, size);
    final radius = widget.brushSize;
    final centerX = _working.fold<double>(0, (sum, p) => sum + p.x) / _working.length;
    final centerY = _working.fold<double>(0, (sum, p) => sum + p.y) / _working.length;
    final before = List<SketchPoint>.of(_working);
    setState(() {
      _brush = position;
      _working = [
        for (var i = 0; i < before.length; i++)
          _deform(before, i, brush, radius, centerX, centerY),
      ];
    });
  }

  SketchPoint _deform(
    List<SketchPoint> points,
    int index,
    SketchPoint brush,
    double radius,
    double centerX,
    double centerY,
  ) {
    final point = points[index];
    final dx = point.x - brush.x;
    final dy = point.y - brush.y;
    final distance = math.sqrt(dx * dx + dy * dy);
    if (distance >= radius) return point;
    final falloff = 1 - distance / radius;
    final weight = falloff * falloff * 0.13;
    switch (widget.tool) {
      case SculptTool.push:
      case SculptTool.pull:
        final direction = widget.tool == SculptTool.push ? 1.0 : -1.0;
        final nx = point.x - centerX;
        final ny = point.y - centerY;
        final length = math.sqrt(nx * nx + ny * ny);
        if (length < 1e-6) return point;
        return (x: point.x + direction * nx / length * weight,
          y: point.y + direction * ny / length * weight);
      case SculptTool.smooth:
        final previous = points[(index - 1 + points.length) % points.length];
        final next = points[(index + 1) % points.length];
        final targetX = (previous.x + next.x) / 2;
        final targetY = (previous.y + next.y) / 2;
        return (x: point.x + (targetX - point.x) * weight * 5,
          y: point.y + (targetY - point.y) * weight * 5);
    }
  }

  void _move(PointerMoveEvent event, Size size) {
    if (event.pointer != _pointer) return;
    _apply(event.localPosition, size);
  }

  void _finish(int pointer, {required bool cancelled}) {
    if (pointer != _pointer) return;
    final result = _working;
    setState(() {
      _pointer = null;
      _brush = null;
      _working = const [];
    });
    if (!cancelled) widget.onSculpt(result);
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return LayoutBuilder(builder: (context, constraints) {
      final size = constraints.biggest;
      return Semantics(
        label: 'Sculpt the model outline with the selected brush',
        child: Listener(
          behavior: HitTestBehavior.opaque,
          onPointerDown: (event) => _begin(event, size),
          onPointerMove: (event) => _move(event, size),
          onPointerUp: (event) => _finish(event.pointer, cancelled: false),
          onPointerCancel: (event) => _finish(event.pointer, cancelled: true),
          child: CustomPaint(
            painter: _SculptPainter(
              points: _pointer == null ? widget.outline : _working,
              brush: _brush,
              brushSize: widget.brushSize,
              ink: colors.primary,
            ),
            child: const SizedBox.expand(),
          ),
        ),
      );
    });
  }
}

class _SculptPainter extends CustomPainter {
  const _SculptPainter({
    required this.points,
    required this.brush,
    required this.brushSize,
    required this.ink,
  });

  final List<SketchPoint> points;
  final Offset? brush;
  final double brushSize;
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
    if (points.isNotEmpty) {
      Offset toCanvas(SketchPoint p) => Offset(p.x * size.width, p.y * size.height);
      final first = toCanvas(points.first);
      final path = Path()..moveTo(first.dx, first.dy);
      for (final point in points.skip(1)) {
        final offset = toCanvas(point);
        path.lineTo(offset.dx, offset.dy);
      }
      path.close();
      canvas.drawPath(path, Paint()..color = ink.withValues(alpha: 0.15));
      canvas.drawPath(path, Paint()
        ..color = ink
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.8
        ..strokeJoin = StrokeJoin.round);
    }
    if (brush case final position?) {
      final radius = brushSize * math.min(size.width, size.height);
      canvas.drawCircle(position, radius, Paint()
        ..color = ink.withValues(alpha: 0.10)
        ..style = PaintingStyle.fill);
      canvas.drawCircle(position, radius, Paint()
        ..color = ink
        ..style = PaintingStyle.stroke
        ..strokeWidth = 1.5);
    }
  }

  @override
  bool shouldRepaint(covariant _SculptPainter oldDelegate) =>
      points != oldDelegate.points || brush != oldDelegate.brush ||
      brushSize != oldDelegate.brushSize || ink != oldDelegate.ink;
}
