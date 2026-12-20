<div align="center">
  <img src="docs/public/icon.webp" alt="LDL Ultimate icon" width="96" height="96" />
  <h1>LDL Ultimate</h1>
  <p><strong>Android system settings editor and performance tuning suite, with a built-in wireless ADB shell and root support</strong></p>
  <p>
    <a href="README.md">English</a> | <a href="README_zh.md">简体中文</a> | <a href="https://docs.lovedolove.qzz.io">Documentation</a> | <a href="docs/whitepaper/whitepaper.md">Whitepaper</a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/Platform-Android_6.0+_(API_23--36)-3DDC84?logo=android&logoColor=white" alt="Platform" />
    <img src="https://img.shields.io/badge/Language-Java_21_/_Kotlin_1.9-ED8B00?logo=openjdk&logoColor=white" alt="Language" />
    <img src="https://img.shields.io/badge/UI-Material_3-00897B?logo=materialdesign&logoColor=white" alt="Material 3" />
    <img src="https://img.shields.io/badge/Architecture-6_Modules_/_Detached_Daemon-2C2C2C?logo=gradle&logoColor=white" alt="Architecture" />
    <img src="https://img.shields.io/badge/Docs-MIT-blue" alt="Docs License" />
  </p>
</div>

LDL Ultimate is an Android system configuration and device tuning app for power users, enthusiasts, and developers. It edits System, Secure, and Global settings, changes display refresh rate and GPU renderer, resizes zRAM, tunes touch behavior, inspects installed packages, and opens an interactive shell terminal.

Privileged commands run through one of two tiers. The Shell tier pairs the app with Android's own Wireless Debugging (uid 2000) and needs no computer or root. The Root tier uses `su` (uid 0) on rooted devices. Every write is read back from the system to confirm it took effect, and every change has a restore path.

## Why LDL Ultimate

- **Wireless ADB built in.** On Android 11 and newer you pair once with a six-digit code. The app carries its own mDNS discovery, SPAKE2 pairing, and TLS 1.3 client, so you do not need a computer or a separate ADB tool.
- **A persistent server instead of one-shot commands.** Privileged work runs through a detached `ldl_server` process that outlives the app and the Wireless Debugging toggle. A watchdog restarts it when it dies.
- **Two honest tiers.** Shell and Root each get exactly the operations they can perform. The app tells you which tier a feature needs and shows what is missing when a tier is unavailable.
- **Verified writes.** Setting changes are checked with a read-back. If the value did not stick, the app reports the failure instead of claiming success.
- **Readable, reversible tweaks.** Refresh rate, touch settings, renderer, and zRAM changes can be restored to the device defaults from the same screen.
- **Per-app control.** Power mode, frame rate cap, render scale, graphics driver, background restriction, battery exemption, and enable state for every installed package.
- **Hardened modules.** Install signed module zips that run in the Shell or Root tier, with an RSA signature check, an install-time environment lock, and encrypted WebUI assets.
- **Shizuku and shell interoperability.** Other apps can request shell access through LDL's exported Shell Provider, and Shizuku-API apps can be served by LDL when Shizuku Compat is enabled.

## Features

| Area | What you can do | Tier |
|---|---|---|
| **Editor Pro** | Browse and edit System, Secure, and Global settings with write verification, undo, sensitive-key warnings, ranked search, sort modes, and favorites. Read Android properties, Java properties, and environment variables. Import and export as JSON or a shell script. | Shell or Root for settings tables; Props, Java, and Env read in-app |
| **FPS Control** | Set refresh rate from 24 to 360 Hz, read the panel's supported modes, verify the applied value, and restore defaults. | Shell or Root |
| **Render Engine** | Switch the global HWUI renderer between System default, Skia Vulkan, Skia OpenGL, and legacy OpenGL ES. Enable the game driver or ANGLE for all apps. Re-apply after reboot. | Shell or Root |
| **Virtual RAM** | Resize zRAM, change the compression algorithm and swappiness, or toggle OEM RAM expansion. | Shell, Root for zRAM |
| **RAM Cleaner** | Watch live memory use, boost memory, stop background processes per app, and clean automatically when free RAM drops below 20%. | Shell, Root for kernel reclaim |
| **Touch Sensitivity** | Tune eight real touch and animation settings with presets, plus a touch test lab. | Shell or Root |
| **Hidden Network** | Scan for hidden access points, join a hidden SSID (Open, OWE, WPA2, WPA3), and inspect saved networks and connected devices. | Shell, Root to join |
| **Shell Terminal** | Run an interactive PTY shell on the persistent server with an ANSI screen and one-tap commands. | Shell or Root |
| **Device Details** | Read CPU, memory, storage, battery, display, network, system, and thermal facts from the device. | Shell or Root for full data |
| **Apps** | Tweak every installed package: power mode, frame rate cap, render scale, driver, background access, battery exemption, and LDL access grants. | Shell or Root |
| **Modules** | Install module zips, run actions, open a module WebUI, and manage modules on the Shell or Root tier. | Shell or Root |
| **Settings** | Activate on boot, TCP mode, Watchdog, ADB Root for userdebug builds, Shizuku Compat, and update checks. | Mixed |

## How it works

LDL Ultimate picks the highest tier the device can provide:

| Tier | Source | UID | Typical use |
|---|---|---|---|
| **Root** | `su` on a rooted device | 0 | Kernel and sysfs writes, root-only modules |
| **Shell** | Paired Wireless Debugging | 2000 | General shell commands, settings, modules |
| **None** | No privileged access | - | Read-only screens |

When a command runs, the Shell path is tried first through the persistent server, then the direct ADB transport. Root is used only when the Shell path cannot run the command. A real exit code from either backend is final and is never retried on the other backend.

## Quick start

**Requirements**

- Android 6.0 (API 23) or newer. Wireless Debugging pairing needs Android 11 (API 30) or newer.
- A Shell tier (Wireless Debugging) or a rooted device (Magisk, KernelSU, or APatch).
- The app is a paid product. Install it from the official store site and complete the one-time device binding on first launch.

**Method 1: Wireless ADB (no root, Android 11+)**

1. Open the app and go to **Home**.
2. Tap **Start via Wireless Debugging**, then **Start pairing**.
3. In Android's notification, enter the six-digit pairing code shown in Developer options.
4. When the status reads **Paired**, tap **Activate now**.
5. Open **Toolbox** to see every feature and the tier it needs.

**Method 2: Root**

1. Make sure the root manager grants superuser access to LDL Ultimate.
2. Open **Home** and tap **Start (for rooted devices)**, or tap **Activate now**.
3. The Home card shows **Root access** as active.

**Method 3: Computer (older devices or first setup)**

Use **Start by connecting to a computer** on the Home screen to view the ADB command, run it once from a computer, and repeat after each reboot.

## Documentation

- [Documentation site](https://docs.lovedolove.qzz.io)
- [Introduction and getting started](docs/guide/introduction.md)
- [Feature guides](docs/guide/features/ram-cleaner.md)
- [Architecture](docs/architecture/overview.md)
- [Whitepaper (English)](docs/whitepaper/whitepaper.md) and [Whitepaper (简体中文)](docs/whitepaper/whitepaper.zh.md)
- [Glossary](docs/reference/glossary.md)

## Build the app from source

The app source lives in [LoveDoLove/SetEditLoveDoLove](https://github.com/LoveDoLove/SetEditLoveDoLove). Requirements: Android Studio Ladybug 2024.2.1 or newer, JDK 21, Android SDK 36 with Build Tools 36.0.0, NDK 27.0.12077973, and Gradle 8.11.1.

```bash
./gradlew testDebugUnitTest assembleDebug
```

The debug APK is written to `app/build/outputs/apk/debug/app-debug.apk`.

## Working on this documentation site

This repository holds the documentation and the VitePress site that publishes it. It is built with VitePress and deployed to Cloudflare Workers Static Assets.

```bash
pnpm install
pnpm dev       # local preview at http://localhost:5173
pnpm build     # production build into docs/.vitepress/dist
pnpm deploy    # build and deploy to Cloudflare
```

See [AGENTS.md](AGENTS.md) for the repository guide and [docs/contributing.md](docs/contributing.md) for how to propose changes.

## License

The documentation site in this repository is released under the [MIT License](LICENSE). LDL Ultimate itself is distributed under its own End User License Agreement in the app repository.
