import 'dart:convert';
import 'dart:js_interop';

import '../lib/model_shaders.dart';
import '../lib/sketch_mesh.dart';

@JS('flutterAngleFix')
external set _browserApi(_BrowserApi api);

extension type _BrowserApi._(JSObject _) implements JSObject {
  external factory _BrowserApi({
    JSFunction createMesh,
    JSNumber maxPoints,
    JSString vertexShader,
    JSString fragmentShader,
  });
}

extension type _BrowserMesh._(JSObject _) implements JSObject {
  external factory _BrowserMesh({
    JSFloat32Array vertices,
    JSFunction toObj,
    JSString error,
  });
}

_BrowserMesh _createMesh(JSString outline) {
  try {
    final coordinates = (jsonDecode(outline.toDart) as List).cast<num>();
    final mesh = SketchMesh.fromOutline([
      for (var i = 0; i + 1 < coordinates.length; i += 2)
        (x: coordinates[i].toDouble(), y: 1 - coordinates[i + 1].toDouble()),
    ]);
    return _BrowserMesh(
      vertices: mesh.toRenderVertices().toJS,
      toObj: ((JSNumber depth) => mesh.toObj(depth.toDartDouble).toJS).toJS,
    );
  } on FormatException catch (error) {
    return _BrowserMesh(error: error.message.toJS);
  }
}

void main() {
  _browserApi = _BrowserApi(
    createMesh: _createMesh.toJS,
    maxPoints: maxOutlinePoints.toJS,
    vertexShader: modelVertexShader.toJS,
    fragmentShader: modelFragmentShader.toJS,
  );
}
