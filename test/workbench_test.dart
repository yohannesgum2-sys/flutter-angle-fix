import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_angle_fix/main.dart';
import 'package:flutter_angle_fix/sketch_pad.dart';

void main() {
  testWidgets('A drawn outline opens model controls and can be cleared', (tester) async {
    await tester.pumpWidget(const FlutterAngleFixApp());
    final extrude = find.widgetWithText(FilledButton, 'Extrude sketch');
    expect(tester.widget<FilledButton>(extrude).onPressed, isNull);

    final pad = tester.getRect(find.byType(SketchPad));
    final topLeft = pad.topLeft + const Offset(40, 40);
    final gesture = await tester.startGesture(topLeft);
    await gesture.moveBy(const Offset(100, 0));
    await gesture.moveBy(const Offset(0, 100));
    await gesture.moveBy(const Offset(-100, 0));
    await gesture.up();
    await tester.pump();

    await tester.tap(extrude);
    await tester.pumpAndSettle();
    expect(find.byType(Slider), findsOneWidget);
    expect(find.text('Export OBJ'), findsOneWidget);

    await tester.tap(find.text('Sketch'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Clear'));
    await tester.pump();
    expect(tester.widget<FilledButton>(extrude).onPressed, isNull);
  });
}
