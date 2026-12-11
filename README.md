# Pocket Modeler

Draw a shape, give it some depth, and save it as a 3D object. Pocket Modeler is a small sketching tool for when you want to try an idea on your phone and pick it up later in Blender.

## Try it in your browser

Clone or download this repo and open `browser/index.html` in Edge or Chrome. There's nothing to install. Draw one outline with your finger or mouse, or hit **Try a sample** if you just want to see it work.

Click **Extrude sketch**, drag to look around the model, and use the **Depth** slider to make it thicker or thinner. **Download OBJ** saves a file Blender can open via **File → Import → Wavefront (.obj)**.

If you prefer a localhost link and have Python installed, run this from the repo folder:

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory browser
```

Then open [http://127.0.0.1:8000/](http://127.0.0.1:8000/).

It's a small prototype: one closed outline at a time. Concave shapes work, and the app will tell you if your outline crosses itself.

## Run the Android app

The browser preview and the Flutter app share the same Dart mesh and OBJ code. The phone app renders with [`flutter_angle`](https://github.com/Knightro63/flutter_angle); the browser uses WebGL 2.

You'll need Flutter with Dart 3.10.8 or newer, JDK 17, and the Android SDK. The bundled renderer uses Android SDK platform 35, Build Tools `35.0.1`, NDK `28.2.13676358`, and CMake `3.22.1`. Connect an ARM64 Android phone with OpenGL ES 3 support, then run:

```sh
flutter pub get
flutter devices
flutter run -d <android-device-id>
```

The browser workflow has been tested. Testing the Android rendering on a phone is still on the list.

## Working on it

```sh
dart tool/check_geometry.dart
flutter test
```

If you change the mesh code or shaders, rebuild the browser bundle:

```sh
dart compile js -O2 --no-source-maps -o browser/mesh.dart.js tool/browser_geometry.dart
```

The [Android ANGLE fallback patch and test](contrib/flutter_angle_android_fallback/README.md) are included here too. That's the small change that lets the app try system OpenGL ES when ANGLE's native libraries can't load.

## License

Pocket Modeler is [MIT licensed](LICENSE). See [third-party notices](third_party/README.md) for the bundled Flutter ANGLE code and binaries.
