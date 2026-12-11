# Android: fall back to system OpenGL ES when ANGLE cannot load

`flutter_angle` already chooses system OpenGL ES for devices that fail its capability checks. An eligible device can still fail to load a bundled library or resolve a JNI entry point. This patch initializes system OpenGL ES in that case and returns its real context and surface to Dart. If the Dart EGL loader itself fails, Dart also asks Android to initialize system OpenGL ES before using it.

## Apply upstream

The patch is based on [`Knightro63/flutter_angle@10eb58f`](https://github.com/Knightro63/flutter_angle/commit/10eb58f066b6ceed0f86363c80c62e75b155db40). From the root of that repository:

```sh
git apply --check <path-to-this-directory>/android-fallback.patch
git apply <path-to-this-directory>/android-fallback.patch
```

Suggested PR title: **Fall back to system OpenGL ES on Android ANGLE link errors**. [Issue #44](https://github.com/Knightro63/flutter_angle/issues/44) documents the missing JNI symptom in an emulator; the upstream emulator check already covers that report. This patch covers the same failure after the capability check has accepted the device.

## Verify on a phone

Copy `android_fallback_probe.dart` into `flutter_angle/example/lib/` in the upstream checkout. From `flutter_angle/example` run:

```sh
flutter pub get
flutter run -d <android-device-id> -t lib/android_fallback_probe.dart
```

Use a physical device where logcat reports `Angle allowed`. A successful run displays a green square rendered into a Flutter texture. Do a full stop and rebuild between runs:

| Case | Temporary change for the test | Expected result |
| --- | --- | --- |
| Normal build | None | Green square and `ANGLE OpenGL initialized successfully`. |
| Bundled library unavailable | Change the Java load call for `angle_android_graphic_jni` to `angle_android_graphic_jni_missing` in the test checkout. | Fallback log and a green square through system OpenGL ES. |
| JNI entry point unavailable | Restore the load call, then rename only the Java declaration and call of `init()` to `initMissing()`. | JNI fallback log and a green square through system OpenGL ES. |
| Dart EGL loader failure | Restore Java, then change `'libEGL_angle.so'` to `'libEGL_angle_missing.so'` in Dart `lib/desktop/lib_egl.dart`. | Dart fallback log and a green square using the new system EGL context. |

You can also pass `--dart-define=FORCE_SYSTEM_GL=true` as a direct system OpenGL ES control. Restore the temporary test changes before sharing the patch.
