# Architecture overview

LDL Ultimate is one Android application split into six Gradle modules. The app UI talks to a persistent server process that runs under the device's highest available tier. The server exposes one Binder interface. Every privileged feature goes through a shared shell execution layer.

## Modules

| Module | Role |
|---|---|
| `:app` | UI, features, settings, and the services and providers that run in the app process |
| `:server` | The detached server process: command execution, PTY sessions, the module manager, the igniter, and the Shizuku surface |
| `:api:aidl` | The AIDL interfaces and parcelables shared by the app and the server |
| `:api:server-shared` | Constants and result types shared by the app and the server |
| `:api:api` | The shared runtime layer: privilege facade, shell execution, shell provider, ADB shell executor |
| `:adb` | The Wireless ADB transport: pairing, mDNS discovery, and the ADB client |

Dependency rules:

- `:server` never depends on `:api:api`. It depends on `:api:aidl` and `:api:server-shared`.
- `:api:aidl` depends only on `:api:server-shared`.
- `:app` depends on `:api:api` and `:adb`, and reaches the server through `:api:aidl`.

## Process layout

```
┌──────────────────────────────────────────────┐
│ App process (lovedolove.setedit)             │
│                                              │
│  MainActivity and feature screens            │
│  PrivilegeGuard   ShellExecutor              │
│  LdlShellService (shell provider, exported)  │
│  LdlServerProvider (binder drop, exported)   │
│  WatchdogService, LdlBootReceiver            │
└──────────────┬───────────────────────────────┘
               │ Binder (ILdlServer)
┌──────────────▼───────────────────────────────┐
│ Detached server (app_process)                │
│  uid 2000 (shell tier) or uid 0 (root tier)  │
│  LdlServerService  LdlModuleManager          │
│  LdlIgniter        LdlPty                    │
│  LdlShizukuService                           │
└──────────────────────────────────────────────┘
```

## How a privileged command runs

1. A feature asks `PrivilegeGuard` which tier is available.
2. It calls `ShellExecutor`, which tries the bound server first, then direct ADB, then Root.
3. The command runs wrapped in `sh -c '<cmd>; echo "__LDL_EXIT__$?"'`, so the real exit code comes back with the output.
4. The caller reads the written value back from the device to confirm the change.

The full order and the fallback rules are in [Shell execution](shell-execution.md).

## Key subsystems

| Topic | Page |
|---|---|
| Tier precedence and the privilege facade | [Privilege model](privilege-model.md) |
| Command routing and exit codes | [Shell execution](shell-execution.md) |
| Pairing, discovery, and the ADB transport | [Wireless ADB](wireless-adb.md) |
| The detached server, boot start, and repair | [Server and watchdog](server-and-watchdog.md) |
| Module install, signature checks, and the igniter | [Module system](module-system.md) |
| Grants, providers, and the Shizuku surface | [Security model](security-model.md) |
| Material 3 visual system | [UI design](ui-design.md) |

## Language and build

The app is written in Java 21. Kotlin 1.9 is limited to the `:adb` module and `features/WirelessAdb`. The build uses AGP 8.10.1, Gradle 8.11.1, Hilt 2.51.1 with kapt, ViewBinding, Material 3 1.13.0, Robolectric 4.14.1, and JUnit 4. The build gate is:

```bash
./gradlew testDebugUnitTest assembleDebug
```
