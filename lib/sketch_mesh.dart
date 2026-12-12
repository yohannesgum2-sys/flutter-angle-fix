import 'dart:math' as math;
import 'dart:typed_data';

typedef SketchPoint = ({double x, double y});
typedef Triangle = (int, int, int);

const maxOutlinePoints = 512;
const _epsilon = 1e-8;

/// A closed prism from a single simple outline, in right-handed, Y-up space.
/// The front and back sit on Z = +/-0.5 until a depth is applied.
class SketchMesh {
  SketchMesh._(List<SketchPoint> outline, List<Triangle> faces)
    : outline = List.unmodifiable(outline),
      faces = List.unmodifiable(faces);

  final List<SketchPoint> outline;
  final List<Triangle> faces;
  int get vertexCount => outline.length * 2;

  factory SketchMesh.fromOutline(List<SketchPoint> input) {
    if (input.length < 3) {
      throw const FormatException('Draw an outline with at least three points.');
    }
    if (input.length > maxOutlinePoints) {
      throw const FormatException('Try a shorter outline with fewer turns.');
    }
    var minX = double.infinity;
    var maxX = double.negativeInfinity;
    var minY = double.infinity;
    var maxY = double.negativeInfinity;
    for (final p in input) {
      if (!p.x.isFinite || !p.y.isFinite) {
        throw const FormatException('The outline contains an invalid point.');
      }
      minX = math.min(minX, p.x);
      maxX = math.max(maxX, p.x);
      minY = math.min(minY, p.y);
      maxY = math.max(maxY, p.y);
    }
    final span = math.max(maxX - minX, maxY - minY);
    if (!span.isFinite || span < _epsilon) {
      throw const FormatException('Draw a larger outline.');
    }
    final centerX = minX + (maxX - minX) / 2;
    final centerY = minY + (maxY - minY) / 2;
    var points = <SketchPoint>[];
    for (final p in input) {
      final point = (
        x: (p.x - centerX) / span * 2.4,
        y: (p.y - centerY) / span * 2.4,
      );
      if (points.isEmpty || _distanceSquared(points.last, point) > _epsilon) {
        points.add(point);
      }
    }
    if (points.length > 1 &&
        _distanceSquared(points.first, points.last) <= _epsilon) {
      points.removeLast();
    }
    _removeStraightPoints(points);
    if (points.length < 3) {
      throw const FormatException('Give the outline some width.');
    }
    _requireSimple(points);

    var areaTwice = 0.0;
    for (var i = 0; i < points.length; i++) {
      final a = points[i];
      final b = points[(i + 1) % points.length];
      areaTwice += a.x * b.y - a.y * b.x;
    }
    if (areaTwice.abs() < _epsilon) {
      throw const FormatException('Give the outline some width.');
    }
    if (areaTwice < 0) points = points.reversed.toList();

    final n = points.length;
    final faces = <Triangle>[];
    for (final (a, b, c) in _triangulate(points)) {
      faces.add((c, b, a));
      faces.add((a + n, b + n, c + n));
    }
    for (var a = 0; a < n; a++) {
      final b = (a + 1) % n;
      faces.add((a, b, b + n));
      faces.add((a, b + n, a + n));
    }
    return SketchMesh._(points, faces);
  }

  ({double x, double y, double z}) _vertex(int index) {
    final p = outline[index % outline.length];
    return (x: p.x, y: p.y, z: index < outline.length ? -0.5 : 0.5);
  }

  /// Interleaved positions and flat normals for an OpenGL triangle buffer.
  Float32List toRenderVertices() {
    final data = Float32List(faces.length * 18);
    var offset = 0;
    for (final (a, b, c) in faces) {
      final p = _vertex(a);
      final q = _vertex(b);
      final r = _vertex(c);
      final ux = q.x - p.x;
      final uy = q.y - p.y;
      final uz = q.z - p.z;
      final vx = r.x - p.x;
      final vy = r.y - p.y;
      final vz = r.z - p.z;
      final nx = uy * vz - uz * vy;
      final ny = uz * vx - ux * vz;
      final nz = ux * vy - uy * vx;
      final length = math.sqrt(nx * nx + ny * ny + nz * nz);
      for (final vertex in [p, q, r]) {
        data[offset++] = vertex.x;
        data[offset++] = vertex.y;
        data[offset++] = vertex.z;
        data[offset++] = nx / length;
        data[offset++] = ny / length;
        data[offset++] = nz / length;
      }
    }
    return data;
  }

  /// Wavefront OBJ with shared vertices and the same depth as the preview.
  String toObj(double depth) {
    if (!depth.isFinite || depth <= 0) {
      throw ArgumentError.value(depth, 'depth', 'Must be finite and positive');
    }
    final out = StringBuffer('# Flutter Angle Fix\no Sketch\ns off\n');
    for (var i = 0; i < vertexCount; i++) {
      final p = _vertex(i);
      out.writeln('v ${p.x} ${p.y} ${p.z * depth}');
    }
    for (final (a, b, c) in faces) {
      out.writeln('f ${a + 1} ${b + 1} ${c + 1}');
    }
    return out.toString();
  }
}

double _cross(SketchPoint a, SketchPoint b, SketchPoint c) =>
    (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);

double _distanceSquared(SketchPoint a, SketchPoint b) =>
    (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y);

bool _inBox(SketchPoint a, SketchPoint b, SketchPoint p) =>
    p.x >= math.min(a.x, b.x) - _epsilon &&
    p.x <= math.max(a.x, b.x) + _epsilon &&
    p.y >= math.min(a.y, b.y) - _epsilon &&
    p.y <= math.max(a.y, b.y) + _epsilon;

void _removeStraightPoints(List<SketchPoint> points) {
  var i = 0;
  var unchanged = 0;
  while (points.length >= 3 && unchanged < points.length) {
    final n = points.length;
    final a = points[(i - 1 + n) % n];
    final b = points[i];
    final c = points[(i + 1) % n];
    if (_cross(a, b, c).abs() <= _epsilon && _inBox(a, c, b)) {
      points.removeAt(i);
      i = (i - 1 + points.length) % points.length;
      unchanged = 0;
    } else {
      i = (i + 1) % n;
      unchanged++;
    }
  }
}

void _requireSimple(List<SketchPoint> points) {
  const crossed = FormatException('Keep the outline from crossing itself.');
  final n = points.length;
  for (var i = 0; i < n; i++) {
    final a = points[i];
    final b = points[(i + 1) % n];
    if (_cross(a, b, points[(i + 2) % n]).abs() <= _epsilon) throw crossed;
    for (var j = i + 2; j < n; j++) {
      if (i == 0 && j == n - 1) continue;
      if (_intersects(a, b, points[j], points[(j + 1) % n])) throw crossed;
    }
  }
}

bool _intersects(SketchPoint a, SketchPoint b, SketchPoint c, SketchPoint d) {
  final abc = _cross(a, b, c);
  final abd = _cross(a, b, d);
  final cda = _cross(c, d, a);
  final cdb = _cross(c, d, b);
  bool opposite(double x, double y) =>
      (x > _epsilon && y < -_epsilon) || (y > _epsilon && x < -_epsilon);
  return (opposite(abc, abd) && opposite(cda, cdb)) ||
      (abc.abs() <= _epsilon && _inBox(a, b, c)) ||
      (abd.abs() <= _epsilon && _inBox(a, b, d)) ||
      (cda.abs() <= _epsilon && _inBox(c, d, a)) ||
      (cdb.abs() <= _epsilon && _inBox(c, d, b));
}

Iterable<Triangle> _triangulate(List<SketchPoint> points) sync* {
  final remaining = List.generate(points.length, (i) => i);
  while (remaining.length > 3) {
    final n = remaining.length;
    var ear = -1;
    for (var i = 0; i < n; i++) {
      final a = remaining[(i - 1 + n) % n];
      final b = remaining[i];
      final c = remaining[(i + 1) % n];
      final p = points[a];
      final q = points[b];
      final r = points[c];
      if (_cross(p, q, r) <= _epsilon) continue;
      final containsPoint = remaining.any((index) {
        if (index == a || index == b || index == c) return false;
        final v = points[index];
        return _cross(p, q, v) >= -_epsilon &&
            _cross(q, r, v) >= -_epsilon &&
            _cross(r, p, v) >= -_epsilon;
      });
      if (containsPoint) continue;
      ear = i;
      yield (a, b, c);
      break;
    }
    if (ear < 0) {
      throw const FormatException('Try an outline with fewer tight corners.');
    }
    remaining.removeAt(ear);
  }
  final a = remaining[0];
  final b = remaining[1];
  final c = remaining[2];
  if (_cross(points[a], points[b], points[c]) <= _epsilon) {
    throw const FormatException('Try an outline with fewer tight corners.');
  }
  yield (a, b, c);
}
