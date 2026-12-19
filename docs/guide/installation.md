# Installation

This page covers installing LDL Ultimate and getting through the first launch.

## Requirements

| Item | Requirement |
|---|---|
| Android version | Android 6.0 (API 23) or newer |
| Wireless Debugging pairing | Android 11 (API 30) or newer |
| Root | Magisk, KernelSU, or APatch, if you use the Root tier |
| Licence | The app is a paid product, sold with a one-time purchase and a single-device licence |

## Install the app

1. Buy and register your device on the official store site, `https://store.lovedolove.qzz.io`.
2. Download the APK from the store.
3. Open the downloaded file and allow installation from this source when Android asks.
4. Launch LDL Ultimate.

## First launch and device binding

The first launch opens the device binding screen. The app shows a device ID and asks you to register it against your purchase.

1. Tap **Send Code** after entering your purchase email.
2. Enter the verification code that arrives.
3. Tap **Bind Devices Now!**.

After a successful binding, the app opens the main screen. On later launches the app validates the binding silently. If the device stays offline for more than 48 hours, the app shows a lock screen until it can verify the binding online again.

## Update the app

Open **Settings** and tap the update check, or turn on **Check for updates automatically**. The app asks the update service for the latest version and shows the result on the update screen. The check uses the current version code, so it reports only versions newer than the one you run.

## Build from source

The app source lives in [LoveDoLove/SetEditLoveDoLove](https://github.com/LoveDoLove/SetEditLoveDoLove). You need:

- Android Studio Ladybug 2024.2.1 or newer
- JDK 21
- Android SDK 36 with Build Tools 36.0.0
- NDK 27.0.12077973
- Gradle 8.11.1

Run the build gate:

```bash
./gradlew testDebugUnitTest assembleDebug
```

The debug APK is written to `app/build/outputs/apk/debug/app-debug.apk`.

## Next steps

- [Choose and activate a privilege tier](privilege-tiers.md).
