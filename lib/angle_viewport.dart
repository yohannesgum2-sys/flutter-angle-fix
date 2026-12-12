import 'dart:async';
import 'dart:io';
import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter/scheduler.dart';
import 'package:flutter_angle/flutter_angle.dart' as angle;
import 'package:vector_math/vector_math_64.dart' as vec;

import 'model_shaders.dart';
import 'sketch_mesh.dart';

/// One stable ANGLE texture; redraw only when the mesh, depth or view changes.
class AngleViewport extends StatefulWidget {
  const AngleViewport({
    super.key,
    required this.mesh,
    required this.depth,
    required this.active,
  });

  final SketchMesh? mesh;
  final double depth;
  final bool active;

  @override
  State<AngleViewport> createState() => _AngleViewportState();
}

class _AngleViewportState extends State<AngleViewport> with WidgetsBindingObserver {
  angle.FlutterAngle? _engine;
  angle.FlutterAngleTexture? _texture;
  _MeshRenderer? _renderer;
  int? _frame;
  bool _drawing = false;
  bool _dirty = false;
  bool _presented = false;
  Object? _failure;
  double _yaw = 0.52;
  double _pitch = 0.35;
  double _distance = 5.5;
  double? _pinchStart;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    if (Platform.isAndroid) unawaited(_initialize());
  }

  Future<void> _initialize() async {
    final engine = angle.FlutterAngle();
    try {
      await engine.init();
      if (!mounted) {
        engine.dispose();
        return;
      }
      _engine = engine;
      final texture = await engine.createTexture(
        const angle.AngleOptions(
          width: 640,
          height: 640,
          dpr: 1,
          useSurfaceProducer: true,
        ),
      );
      if (!mounted) return;
      texture.activate();
      _renderer = _MeshRenderer(texture.getContext());
      setState(() => _texture = texture);
      await WidgetsBinding.instance.endOfFrame;
      if (mounted) _requestFrame();
    } catch (error) {
      _showError(error);
    }
  }

  @override
  void didUpdateWidget(covariant AngleViewport oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.mesh != oldWidget.mesh ||
        widget.depth != oldWidget.depth ||
        widget.active != oldWidget.active) {
      _requestFrame();
    }
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.resumed) _requestFrame();
  }

  void _requestFrame() {
    _dirty = true;
    if (!widget.active || _renderer == null || _failure != null ||
        _drawing || _frame != null) {
      return;
    }
    _frame = SchedulerBinding.instance.scheduleFrameCallback((_) {
      _frame = null;
      unawaited(_render());
    });
  }

  Future<void> _render() async {
    final mesh = widget.mesh;
    final texture = _texture;
    final renderer = _renderer;
    if (!mounted || !widget.active || mesh == null || texture == null ||
        renderer == null) {
      return;
    }
    _drawing = true;
    _dirty = false;
    try {
      texture.activate();
      renderer.draw(mesh, widget.depth, _yaw, _pitch, _distance);
      await texture.signalNewFrameAvailable();
      if (mounted && !_presented) setState(() => _presented = true);
    } catch (error) {
      _showError(error);
    } finally {
      _drawing = false;
      if (mounted && _dirty) _requestFrame();
    }
  }

  void _showError(Object error) {
    debugPrint('Flutter Angle Fix renderer: $error');
    if (mounted) setState(() => _failure = error);
  }

  void _orbit(ScaleUpdateDetails details) {
    if (details.pointerCount > 1) {
      final scale = details.scale;
      if (scale <= 0) return;
      _pinchStart ??= _distance * scale;
      _distance = (_pinchStart! / scale).clamp(2.7, 12.0).toDouble();
    } else {
      _pinchStart = null;
      _yaw -= details.focalPointDelta.dx * 0.012;
      _pitch = (_pitch + details.focalPointDelta.dy * 0.012)
          .clamp(-1.4, 1.4)
          .toDouble();
    }
    _requestFrame();
  }

  void _resetView() {
    _yaw = 0.52;
    _pitch = 0.35;
    _distance = 5.5;
    _requestFrame();
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    if (_frame case final frame?) {
      SchedulerBinding.instance.cancelFrameCallbackWithId(frame);
    }
    try {
      if (_renderer case final renderer?) {
        _texture?.activate();
        renderer.dispose();
      }
    } finally {
      _engine?.dispose();
      super.dispose();
    }
  }

  @override
  Widget build(BuildContext context) {
    if (!Platform.isAndroid) {
      return const Center(child: Text('3D preview is available on Android.'));
    }
    if (_failure != null) {
      return const Center(child: Text('Couldn’t start the 3D preview.'));
    }
    final texture = _texture;
    if (texture == null) {
      return const Center(child: CircularProgressIndicator());
    }
    return Stack(
      fit: StackFit.expand,
      children: [
        GestureDetector(
          behavior: HitTestBehavior.opaque,
          onScaleStart: (_) => _pinchStart = null,
          onScaleUpdate: _orbit,
          child: Texture(textureId: texture.textureId),
        ),
        if (!_presented)
          const IgnorePointer(child: Center(child: CircularProgressIndicator())),
        Positioned(
          top: 8,
          right: 8,
          child: IconButton.filledTonal(
            tooltip: 'Reset view',
            onPressed: _resetView,
            icon: const Icon(Icons.center_focus_strong),
          ),
        ),
      ],
    );
  }
}

class _MeshRenderer {
  _MeshRenderer(this._gl) {
    _program = _linkProgram();
    _buffer = _gl.createBuffer();
    _mvp = _gl.getUniformLocation(_program, 'uMvp');
    _depth = _gl.getUniformLocation(_program, 'uDepth');
  }

  final angle.RenderingContext _gl;
  final _projection = vec.makePerspectiveMatrix(42 * math.pi / 180, 1, 0.1, 50);
  late final angle.Program _program;
  late final angle.Buffer _buffer;
  late final angle.UniformLocation _mvp;
  late final angle.UniformLocation _depth;
  SketchMesh? _uploaded;

  angle.Program _linkProgram() {
    final vertex = _gl.createShader(angle.WebGL.VERTEX_SHADER);
    final fragment = _gl.createShader(angle.WebGL.FRAGMENT_SHADER);
    final program = _gl.createProgram();
    try {
      _gl.shaderSource(vertex, modelVertexShader);
      _gl.compileShader(vertex);
      _gl.shaderSource(fragment, modelFragmentShader);
      _gl.compileShader(fragment);
      _gl.attachShader(program, vertex);
      _gl.attachShader(program, fragment);
      _gl.linkProgram(program);
      return program;
    } catch (_) {
      _gl.deleteProgram(program);
      rethrow;
    } finally {
      _gl.deleteShader(vertex);
      _gl.deleteShader(fragment);
    }
  }

  void draw(SketchMesh mesh, double depth, double yaw, double pitch, double distance) {
    _gl.bindBuffer(angle.WebGL.ARRAY_BUFFER, _buffer);
    if (!identical(_uploaded, mesh)) {
      final vertices = angle.Float32Array.fromList(mesh.toRenderVertices());
      try {
        _gl.bufferData(angle.WebGL.ARRAY_BUFFER, vertices, angle.WebGL.STATIC_DRAW);
      } finally {
        vertices.dispose();
      }
      _uploaded = mesh;
    }

    final eye = vec.Vector3(
      distance * math.cos(pitch) * math.sin(yaw),
      distance * math.sin(pitch),
      distance * math.cos(pitch) * math.cos(yaw),
    );
    final view = vec.makeViewMatrix(eye, vec.Vector3.zero(), vec.Vector3(0, 1, 0));
    _gl
      ..clearColor(0.067, 0.10, 0.14, 1)
      ..enable(angle.WebGL.DEPTH_TEST)
      ..clear(angle.WebGL.COLOR_BUFFER_BIT | angle.WebGL.DEPTH_BUFFER_BIT)
      ..useProgram(_program)
      ..enableVertexAttribArray(0)
      ..enableVertexAttribArray(1)
      ..vertexAttribPointer(0, 3, angle.WebGL.FLOAT, false, 24, 0)
      ..vertexAttribPointer(1, 3, angle.WebGL.FLOAT, false, 24, 12)
      ..uniformMatrix4fv(_mvp, false, (_projection * view).storage)
      ..uniform1f(_depth, depth)
      ..drawArrays(angle.WebGL.TRIANGLES, 0, mesh.faces.length * 3);
  }

  void dispose() {
    _gl.deleteBuffer(_buffer);
    _gl.deleteProgram(_program);
  }
}
