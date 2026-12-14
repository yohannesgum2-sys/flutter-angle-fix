# Flutter Angle Fix

My Android startup fix for `flutter_angle`, alongside **Pocket Modeler**, the drawing app I built to turn sketches into 3D objects.

The problem was simple: a phone could pass ANGLE's device checks, but one of its native libraries or JNI methods still wouldn't load. Instead of reaching a working renderer, the app could fail during startup. I added a fallback that initializes system OpenGL ES and gives Dart the context and surface it needs.

## What I fixed

- **Missing native libraries:** Android records whether all three ANGLE libraries loaded. If they didn't, it starts system OpenGL ES instead of calling into unavailable JNI code.
- **Missing JNI methods:** `UnsatisfiedLinkError` during ANGLE initialization is caught, and the app tries the system renderer.
- **Incorrect backend reporting:** System OpenGL ES initialization returns `forceOpengl: true`; successful ANGLE initialization returns `false`. Dart follows the renderer that actually started.
- **Dart EGL loading failures:** If Dart can't load ANGLE's EGL library, it asks Android to initialize system OpenGL ES before switching libraries. This supplies the system context and dummy surface, rather than trying to reuse an ANGLE-only response.
- **Shutdown with unavailable libraries:** Android skips ANGLE deinitialization when its libraries never loaded.

The changes are in [Android startup](third_party/flutter_angle/android/src/main/java/org/fluttergl/flutter_angle/FlutterAnglePlugin.java) and [Dart EGL initialization](third_party/flutter_angle/lib/desktop/angle.dart).

The bundled plugin is based on `flutter_angle` **0.3.9** and uses CMake **3.22.1**. The [upstream patch](contrib/flutter_angle_android_fallback/android-fallback.patch) targets `Knightro63/flutter_angle@10eb58f`. The [test guide](contrib/flutter_angle_android_fallback/README.md) shows how to reproduce the library and JNI failures.

## What I've checked

I checked that the upstream patch applies cleanly. The geometry checks cover concave outlines, closed meshes, winding, and OBJ export. I also tested Pocket Modeler in Edge for drawing, extrusion, rotation, depth changes, downloads, and emulated touch gestures.

I still need to verify the Android fallback on a phone. Pocket Modeler runs WebGL 2 in the browser, so that preview lets you try the app but doesn't exercise Android's JNI or EGL fallback.

## Pocket Modeler

Pocket Modeler is my small drawing app. Sketch a shape, give it depth, and save an OBJ file you can open in Blender. The Android app uses Flutter ANGLE for rendering; the browser version uses WebGL 2.

### Try it in your browser

Clone or download this repo and open `browser/index.html` in Edge or Chrome. There's nothing to install. Draw one outline with your finger or mouse, or hit **Try a sample** if you just want to see it work.

Click **Extrude sketch**, then **Sculpt shape** to reshape the outline with **Push**, **Pull**, and **Smooth** brushes. Adjust the brush size, then finish sculpting to return to the 3D preview. Drag to look around the model, and use **Depth** to make it thicker or thinner. **Download OBJ** saves the sculpted shape for Blender via **File → Import → Wavefront (.obj)**.

If you prefer a localhost link and have Python installed, run this from the repo folder:

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory browser
```

Then open [http://127.0.0.1:8000/](http://127.0.0.1:8000/).

It's a small prototype: one closed outline at a time. Sculpting edits that outline, and strokes that would make it cross itself are rejected.

### Run on Android

The browser preview and the Flutter app share the same Dart mesh and OBJ code. The phone app renders with [`flutter_angle`](https://github.com/Knightro63/flutter_angle); the browser uses WebGL 2.

You'll need Flutter with Dart 3.10.8 or newer, JDK 17, and the Android SDK. The bundled renderer uses Android SDK platform 35, Build Tools `35.0.1`, NDK `28.2.13676358`, and CMake `3.22.1`. Connect an ARM64 Android phone with OpenGL ES 3 support, then run:

```sh
flutter pub get
flutter devices
flutter run -d <android-device-id>
```

## Working on it

```sh
dart tool/check_geometry.dart
flutter test
```

If you change the mesh code or shaders, rebuild the browser bundle:

```sh
dart compile js -O2 --no-source-maps -o browser/mesh.dart.js tool/browser_geometry.dart
```

## License

My fixes and Pocket Modeler are [MIT licensed](LICENSE). The underlying Flutter ANGLE library is by Knightro; see [third-party notices](third_party/README.md) for the bundled code and binaries.
