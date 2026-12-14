import 'dart:convert';
import 'dart:typed_data';

import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';

import 'angle_viewport.dart';
import 'sculpt_pad.dart';
import 'sketch_mesh.dart';
import 'sketch_pad.dart';

void main() => runApp(const PocketModelerApp());

class PocketModelerApp extends StatelessWidget {
  const PocketModelerApp({super.key});

  @override
  Widget build(BuildContext context) => MaterialApp(
    debugShowCheckedModeBanner: false,
    title: 'Pocket Modeler',
    theme: ThemeData(
      colorScheme: ColorScheme.fromSeed(
        seedColor: const Color(0xff54e6b3),
        brightness: Brightness.dark,
      ),
      scaffoldBackgroundColor: const Color(0xff111923),
    ),
    home: const _Workbench(),
  );
}

enum _Step { sketch, model }

const _sampleOutline = <SketchPoint>[
  (x: 0.23, y: 0.22),
  (x: 0.76, y: 0.22),
  (x: 0.76, y: 0.43),
  (x: 0.46, y: 0.43),
  (x: 0.46, y: 0.78),
  (x: 0.23, y: 0.78),
];

class _Workbench extends StatefulWidget {
  const _Workbench();

  @override
  State<_Workbench> createState() => _WorkbenchState();
}

class _WorkbenchState extends State<_Workbench> {
  _Step _step = _Step.sketch;
  List<SketchPoint> _outline = const [];
  SketchMesh? _mesh;
  String? _outlineError;
  double _depth = 0.65;
  bool _openedModel = false;
  bool _saving = false;
  bool _sculpting = false;
  SculptTool _sculptTool = SculptTool.push;
  double _brushSize = 0.12;

  void _acceptOutline(List<SketchPoint> points) {
    SketchMesh? mesh;
    String? error;
    try {
      mesh = SketchMesh.fromOutline([
        for (final point in points) (x: point.x, y: 1 - point.y),
      ]);
    } on FormatException catch (exception) {
      error = exception.message;
    }
    setState(() {
      _outline = points;
      _mesh = mesh;
      _outlineError = error;
    });
  }

  void _acceptSculptedOutline(List<SketchPoint> points) {
    try {
      final mesh = SketchMesh.fromOutline([
        for (final point in points) (x: point.x, y: 1 - point.y),
      ]);
      setState(() {
        _outline = points;
        _mesh = mesh;
        _outlineError = null;
      });
    } on FormatException catch (error) {
      _notify('That brush stroke would cross the outline. Try a smaller stroke.');
      debugPrint('Rejected sculpt stroke: ${error.message}');
    }
  }

  void _clear() => setState(() {
    _outline = const [];
    _mesh = null;
    _outlineError = null;
  });

  void _switchTo(_Step step) {
    if (step == _Step.model && _mesh == null) return;
    setState(() {
      _step = step;
      _openedModel = _openedModel || step == _Step.model;
      if (step == _Step.sketch) _sculpting = false;
    });
  }

  Future<void> _save() async {
    final mesh = _mesh;
    if (mesh == null || _saving) return;
    setState(() => _saving = true);
    try {
      final path = await FilePicker.platform.saveFile(
        dialogTitle: 'Export 3D object',
        fileName: 'pocket-model.obj',
        bytes: Uint8List.fromList(utf8.encode(mesh.toObj(_depth))),
      );
      if (mounted && path != null && path.isNotEmpty) {
        _notify('Model exported.');
      }
    } catch (error) {
      debugPrint('OBJ export failed: $error');
      if (mounted) _notify('Couldn’t save the OBJ file. Try again.');
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  void _notify(String message) => ScaffoldMessenger.of(context).showSnackBar(
    SnackBar(content: Text(message)),
  );

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    return Scaffold(
      appBar: AppBar(title: const Text('Pocket Modeler')),
      body: SafeArea(
        top: false,
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 560),
            child: Padding(
              padding: const EdgeInsets.fromLTRB(16, 6, 16, 12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  SegmentedButton<_Step>(
                    segments: [
                      const ButtonSegment(
                        value: _Step.sketch,
                        label: Text('Sketch'),
                        icon: Icon(Icons.draw_outlined),
                      ),
                      ButtonSegment(
                        value: _Step.model,
                        label: const Text('3D model'),
                        icon: const Icon(Icons.view_in_ar_outlined),
                        enabled: _mesh != null,
                      ),
                    ],
                    selected: {_step},
                    onSelectionChanged: (selection) => _switchTo(selection.single),
                  ),
                  const SizedBox(height: 12),
                  Expanded(
                    child: IndexedStack(
                      index: _step.index,
                      sizing: StackFit.expand,
                      children: [
                        _Pane(
                          instructions: 'Draw one outline. Lift to close it.',
                          workspace: SketchPad(
                            outline: _outline,
                            invalid: _outlineError != null,
                            onComplete: _acceptOutline,
                          ),
                          controls: Column(
                            mainAxisSize: MainAxisSize.min,
                            crossAxisAlignment: CrossAxisAlignment.stretch,
                            children: [
                              if (_outlineError case final error?)
                                Padding(
                                  padding: const EdgeInsets.only(bottom: 4),
                                  child: Text(
                                    error,
                                    style: TextStyle(color: colors.error),
                                  ),
                                ),
                              Row(
                                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                children: [
                                  TextButton(
                                    onPressed: () => _acceptOutline(_sampleOutline),
                                    child: const Text('Try a sample'),
                                  ),
                                  TextButton(
                                    onPressed: _outline.isEmpty ? null : _clear,
                                    child: const Text('Clear'),
                                  ),
                                ],
                              ),
                              FilledButton.icon(
                                onPressed: _mesh == null ? null : () => _switchTo(_Step.model),
                                icon: const Icon(Icons.layers_outlined),
                                label: const Text('Extrude sketch'),
                              ),
                            ],
                          ),
                        ),
                        if (_openedModel)
                          _Pane(
                            instructions: _sculpting
                                ? 'Brush the outline to push, pull, or smooth its shape.'
                                : 'Drag to orbit. Pinch to zoom.',
                            workspace: _sculpting
                                ? SculptPad(
                                    outline: _outline,
                                    tool: _sculptTool,
                                    brushSize: _brushSize,
                                    onSculpt: _acceptSculptedOutline,
                                  )
                                : AngleViewport(
                                    mesh: _mesh,
                                    depth: _depth,
                                    active: _step == _Step.model,
                                  ),
                            controls: Column(
                              mainAxisSize: MainAxisSize.min,
                              crossAxisAlignment: CrossAxisAlignment.stretch,
                              children: [
                                if (_sculpting) ...[
                                  SegmentedButton<SculptTool>(
                                    segments: const [
                                      ButtonSegment(value: SculptTool.push, label: Text('Push'), icon: Icon(Icons.open_with)),
                                      ButtonSegment(value: SculptTool.pull, label: Text('Pull'), icon: Icon(Icons.compress)),
                                      ButtonSegment(value: SculptTool.smooth, label: Text('Smooth'), icon: Icon(Icons.blur_on)),
                                    ],
                                    selected: {_sculptTool},
                                    onSelectionChanged: (selection) => setState(() => _sculptTool = selection.single),
                                  ),
                                  Row(
                                    children: [
                                      const Text('Brush'),
                                      Expanded(
                                        child: Slider(
                                          value: _brushSize,
                                          min: 0.04,
                                          max: 0.24,
                                          onChanged: (value) => setState(() => _brushSize = value),
                                        ),
                                      ),
                                      Text('${(_brushSize * 100).round()}%'),
                                    ],
                                  ),
                                  FilledButton.tonalIcon(
                                    onPressed: () => setState(() => _sculpting = false),
                                    icon: const Icon(Icons.check),
                                    label: const Text('Done sculpting'),
                                  ),
                                ] else ...[
                                  OutlinedButton.icon(
                                    onPressed: _mesh == null ? null : () => setState(() => _sculpting = true),
                                    icon: const Icon(Icons.brush_outlined),
                                    label: const Text('Sculpt shape'),
                                  ),
                                ],
                                Row(
                                  children: [
                                    const Text('Depth'),
                                    Expanded(
                                      child: Slider(
                                        value: _depth,
                                        min: 0.1,
                                        max: 2.4,
                                        semanticFormatterCallback: (value) => value.toStringAsFixed(2),
                                        onChanged: (value) => setState(() => _depth = value),
                                      ),
                                    ),
                                    Text(_depth.toStringAsFixed(2)),
                                  ],
                                ),
                                FilledButton.icon(
                                  onPressed: _mesh == null || _saving ? null : _save,
                                  icon: const Icon(Icons.save_alt),
                                  label: Text(_saving ? 'Saving…' : 'Export OBJ'),
                                ),
                              ],
                            ),
                          )
                        else
                          const SizedBox.shrink(),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _Pane extends StatelessWidget {
  const _Pane({
    required this.instructions,
    required this.workspace,
    required this.controls,
  });

  final String instructions;
  final Widget workspace;
  final Widget controls;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      Text(instructions, style: Theme.of(context).textTheme.bodyMedium),
      const SizedBox(height: 8),
      Expanded(
        child: Center(
          child: AspectRatio(
            aspectRatio: 1,
            child: ClipRRect(
              borderRadius: BorderRadius.circular(18),
              child: ColoredBox(color: const Color(0xff182330), child: workspace),
            ),
          ),
        ),
      ),
      const SizedBox(height: 8),
      controls,
    ],
  );
}
