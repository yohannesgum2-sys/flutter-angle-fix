import 'dart:io';
import 'dart:math' as math;

import '../lib/sketch_mesh.dart';

void main() {
  const concave = <SketchPoint>[
    (x: 0.0, y: 0.0),
    (x: 4.0, y: 0.0),
    (x: 4.0, y: 4.0),
    (x: 2.0, y: 1.0),
    (x: 0.0, y: 4.0),
  ];
  for (final input in [concave, concave.reversed.toList()]) {
    final mesh = SketchMesh.fromOutline(input);
    _check(mesh.vertexCount == 10, 'both caps share contour positions');
    // The notch removes a triangle of area 6 from a 4 x 4 square.
    _verifyClosed(mesh, expectedArea: 10 * 0.6 * 0.6);
    _verifyObj(mesh, 1.85);
  }

  final rectangle = SketchMesh.fromOutline(const [
    (x: 0.0, y: 0.0),
    (x: 1.0, y: 0.0), // Straight-through sample; no degenerate faces.
    (x: 2.0, y: 0.0),
    (x: 2.0, y: 1.0),
    (x: 0.0, y: 1.0),
    (x: 0.0, y: 0.0), // An explicit closing sample is accepted.
  ]);
  _check(rectangle.vertexCount == 8, 'remove redundant samples');
  _verifyClosed(rectangle, expectedArea: 2.4 * 1.2);

  _reject(const [(x: 0.0, y: 0.0), (x: 1.0, y: 0.0)]);
  _reject(const [
    (x: 0.0, y: 0.0), (x: 1.0, y: 0.0), (x: 2.0, y: 0.0),
  ]);
  _reject(const [
    (x: 0.0, y: 0.0), (x: 2.0, y: 2.0),
    (x: 2.0, y: 0.0), (x: 0.0, y: 2.0),
  ]);
  stdout.writeln(
    'Geometry checks passed: concave caps, winding, watertight sides, OBJ, invalid outlines.',
  );
}

void _verifyClosed(SketchMesh mesh, {required double expectedArea}) {
  final n = mesh.outline.length;
  final edges = <(int, int), (int count, int balance)>{};
  var frontArea = 0.0;
  for (final (a, b, c) in mesh.faces) {
    for (final (from, to) in [(a, b), (b, c), (c, a)]) {
      final forward = from < to;
      final edge = forward ? (from, to) : (to, from);
      final (count, balance) = edges[edge] ?? (0, 0);
      edges[edge] = (count + 1, balance + (forward ? 1 : -1));
    }
    if (a >= n && b >= n && c >= n) {
      final p = mesh.outline[a - n];
      final q = mesh.outline[b - n];
      final r = mesh.outline[c - n];
      final area = ((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x)) / 2;
      _check(area > 0, 'front winding faces +Z');
      frontArea += area;
    }
  }
  _check(edges.values.every((pair) => pair == (2, 0)), 'closed oriented manifold');
  _check((frontArea - expectedArea).abs() < 1e-6, 'front cap covers the outline without filling its notch');
  final vertices = mesh.toRenderVertices();
  _check(vertices.length == mesh.faces.length * 18, 'three lit vertices per face');
  for (var i = 3; i < vertices.length; i += 6) {
    final length = math.sqrt(
      vertices[i] * vertices[i] +
          vertices[i + 1] * vertices[i + 1] +
          vertices[i + 2] * vertices[i + 2],
    );
    _check((length - 1).abs() < 1e-6, 'finite, unit-length face normals');
  }
}

void _verifyObj(SketchMesh mesh, double depth) {
  final lines = mesh.toObj(depth).split('\n');
  final vertices = lines.where((line) => line.startsWith('v ')).toList();
  final faces = lines.where((line) => line.startsWith('f ')).toList();
  _check(vertices.length == mesh.vertexCount, 'OBJ has shared vertices');
  _check(faces.length == mesh.faces.length, 'OBJ preserves model faces');
  final levels = vertices.map((line) => double.parse(line.split(' ').last)).toSet();
  _check(levels.length == 2 && levels.containsAll([-depth / 2, depth / 2]), 'OBJ uses selected depth');
  for (final face in faces) {
    _check(face.split(' ').skip(1).map(int.parse).every((i) => i >= 1 && i <= vertices.length), 'OBJ references valid one-based indices');
  }
}

void _reject(List<SketchPoint> points) {
  try {
    SketchMesh.fromOutline(points);
  } on FormatException {
    return;
  }
  throw StateError('Invalid outline accepted: $points');
}

void _check(bool condition, String description) {
  if (!condition) throw StateError(description);
}
