import 'package:flutter/material.dart';
import 'package:flutter_angle/flutter_angle.dart';

const _forceSystemGl = bool.fromEnvironment('FORCE_SYSTEM_GL');

void main() => runApp(const MaterialApp(home: _Probe()));

class _Probe extends StatefulWidget {
  const _Probe();

  @override
  State<_Probe> createState() => _ProbeState();
}

class _ProbeState extends State<_Probe> {
  final _angle = FlutterAngle();
  FlutterAngleTexture? _texture;
  bool _initialized = false;
  Object? _error;

  @override
  void initState() {
    super.initState();
    _render();
  }

  Future<void> _render() async {
    try {
      await _angle.init(false, !_forceSystemGl);
      if (!mounted) {
        _angle.dispose();
        return;
      }
      _initialized = true;
      final texture = await _angle.createTexture(
        const AngleOptions(
          width: 256,
          height: 256,
          dpr: 1,
          useSurfaceProducer: true,
        ),
      );
      if (!mounted) return;
      setState(() => _texture = texture);
      await WidgetsBinding.instance.endOfFrame;
      if (!mounted) return;
      texture.activate();
      texture.getContext()
        ..clearColor(0.05, 0.75, 0.45, 1)
        ..clear(WebGL.COLOR_BUFFER_BIT);
      await texture.signalNewFrameAvailable();
    } catch (error) {
      if (mounted) setState(() => _error = error);
    }
  }

  @override
  void dispose() {
    if (_initialized) _angle.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: const Text('Android ANGLE fallback probe')),
    body: Center(
      child: switch ((_error, _texture)) {
        (final Object error, _) => Text('Rendering failed: $error'),
        (_, final FlutterAngleTexture texture) => SizedBox.square(
          dimension: 256,
          child: Texture(textureId: texture.textureId),
        ),
        _ => const CircularProgressIndicator(),
      },
    ),
  );
}
