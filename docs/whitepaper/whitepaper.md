# Whitepaper

**LDL Ultimate: device control on the device you hold**

Version 1.0 · LoveDoLove · 2026

## 1. Vision

Most Android tuning tools split into two camps. One asks for root and treats every device without it as a second class. The other leans on a separate companion app, a desktop computer, or a third-party service to get shell access. LDL Ultimate starts from a different premise: a device can manage itself with the privileges it already has, if the tool is built around those privileges instead of around a workaround.

The goal is a single app that works on a stock phone and on a rooted one, tells the truth about what each tier can do, and never pretends a change happened when it did not.

Three principles carry the vision:

1. **Self-sufficiency.** The app carries its own Wireless ADB client, its own persistent server, and its own module runtime. It needs no computer to unlock the shell tier.
2. **Verified operations.** Every write is read back from the system. A failure is reported as a failure.
3. **Honest tiers.** Shell and Root each get exactly the operations they can perform. The interface names the tier each feature needs.

## 2. Design philosophy

### Self-contained privilege

On Android 11 and newer, the shell user (uid 2000) can run a wide range of system commands. The catch is reaching it without a computer. LDL Ultimate solves this inside the app: it pairs with Android's Wireless Debugging, keeps the key, discovers the connect port, and opens a TLS connection to the device's own ADB daemon. No desktop host is involved.

### One privilege facade

Features never probe `su` or the ADB transport themselves. They ask `PrivilegeGuard`, a static facade that returns the current tier. Root beats a bound shell server, a bound shell server beats ADB readiness, and ADB readiness beats no access. The precedence lives in one pure function, `PrivilegeGuard.compute`, and is pinned by a unit test.

### Honest tier mapping

Each feature declares the tier it needs. When a tier is missing, the screen says so instead of showing a dead control or a placeholder value. When a Shell write is denied by SELinux, the app reports the denial and uses Root only when Root is actually present.

### Verified runtime operations

`ShellExecutor` wraps every command in a sentinel that prints the real exit code, so the app knows whether a command succeeded rather than guessing from output. Features then read the written value back from the device. The pattern is write, read back, report.

### Layered asset security

Modules are signed and verified before install. Their install runs in an environment marked by a variable the module can check. Encrypted web interfaces are decrypted in memory when served.

## 3. Overall architecture

LDL Ultimate is six Gradle modules.

```
:app ──────────────► :api:api ──► :adb
 │                      │
 │                      ▼
 │                   :api:aidl ──► :api:server-shared
 ▼
:server ───────────► :api:aidl
```

| Module | Responsibility |
|---|---|
| `:app` | Screens, features, settings, the shell provider, the server binder drop, and the watchdog |
| `:server` | The detached process: command execution, PTY sessions, module manager, igniter, Shizuku surface |
| `:api:aidl` | AIDL interfaces and parcelables shared across the process boundary |
| `:api:server-shared` | Constants and result types shared by app and server |
| `:api:api` | Privilege facade, shell execution, ADB shell executor, shell provider authorization |
| `:adb` | Wireless ADB: pairing, mDNS discovery, and the ADB client |

The dependency rules keep the server independent of the app's runtime layer. `:server` never depends on `:api:api`. `:api:aidl` depends only on `:api:server-shared`.

## 4. Core concepts

### Privilege tiers

| Tier | Source | UID |
|---|---|---|
| Root | `su` | 0 |
| ADB shell | Paired Wireless Debugging | 2000 |
| None | No privileged access | - |

### The persistent server

Privileged work runs in `ldl_server`, a detached process started with `app_process` under the tier's uid. It outlives the app process and the Wireless Debugging toggle. The server pushes its Binder to the app through an exported provider that accepts only uid 2000 or uid 0.

### Process-local Binder recovery

A Binder link dies with the app process, not with the server. When the app process starts again it re-registers with the running server, and the link is usable within about two seconds. The server restarts only when it is actually gone.

### Sentinel exit codes

Commands run as `sh -c '<cmd>; echo "__LDL_EXIT__$?"'`. The executor parses the sentinel out of the output. Negative codes mean the backend gave no usable answer:

| Code | Name | Meaning |
|---|---|---|
| -1 | `EXIT_UNKNOWN` | No usable result |
| -2 | `EXIT_NO_PRIVILEGE` | No tier can run the command |
| -3 | `EXIT_TIMEOUT` | The command timed out |
| -4 | `EXIT_UNAUTHORIZED` | The caller was not authorized |

A negative code is never treated as a failed command. Only a real non-zero exit code or a timeout ends the routing.

### The feature registry

`FeatureRegistry` is the composition root for privileged features. Each entry gives a feature its id, section, access label, order, and destination. The Toolbox tab and the Home quick actions read the registry, so a new feature appears in both once it is registered.

## 5. Technical design

### Wireless ADB transport

Pairing uses mDNS on `_adb-tls-pairing._tcp` and SPAKE2 with the six-digit code. The connection uses TLS 1.3 with RSA-2048 keys and the bundled Conscrypt provider. The connect port is found on `_adb-tls-connect._tcp`, with a 4-second discovery timeout, a 60-second positive cache, and a 5-second negative cache.

Activation probes the last-good port on loopback in parallel with a fresh mDNS lookup and takes whichever answers first, within a 12-second deadline. One `AdbClient` is shared across the app, guarded by a fair `ReentrantLock`, and disconnected after 30 seconds idle.

### Command routing

`ShellExecutor.exec` tries the bound server first, then direct ADB, then Root. It falls through only on `EXIT_NO_PRIVILEGE` or `EXIT_UNKNOWN`. A real exit code, zero or not, is final. Root-only operations bypass the chain through `executeRoot`.

### Watchdog and repair

`WatchdogService` is a foreground service that watches the active tier. It reacts to Binder death and transport loss, picks the repair path for the tier that went down, and retries up to five times with a 25-second cooldown. A server that stays up for five minutes resets the counter. Repairs work on mobile data and re-run when the default network returns.

### Virtual RAM backends

Virtual RAM maps each device to the backend it actually supports. Root writes `/sys/block/zram0/disksize` through sysfs. Devices with vendor RAM expansion keys write those settings through Shell or Root and need a reboot. Otherwise the screen reads `/proc/swaps` and reports read-only.

### Module hardening

A module zip carries `META-INF/ldl_sig`, a Base64 `SHA256withRSA` signature verified against a public key in the app. Install runs in an environment that sets `LDLLIB`, and modules can refuse to run outside it. Encrypted webroot files carry the `LDLENC1` header, use AES-128-GCM, and are decrypted in memory when served.

### Interoperability surfaces

The exported shell provider lets other apps request shell access. Binding is open; each call is authorized by package name through `ShellAuthManager`, and authorized callers run commands only as uid 2000. The provider never returns root output.

Shizuku compatibility lets apps written against the Shizuku API be served by LDL Ultimate. `LdlShizukuService` implements the Shizuku Binder protocol in the server, and grants are stored per UID.

## 6. Security model

| Domain | Identity | Protection |
|---|---|---|
| Main app | `lovedolove.setedit` | Signed release, device binding, HTTPS with encrypted payloads |
| Shell server | uid 2000 | Reachable only through the binder drop, which accepts uid 2000 or 0 |
| Root server | uid 0 | Same binder drop, only when `su` grants it |
| Shell provider | uid 2000 | Per-package authorization, four concurrent commands |
| Shizuku surface | tier uid | Per-UID grant, permission dialog, Shizuku Compat switch |
| Modules | tier uid | RSA signature check, install environment lock, encrypted webroot |

## 7. Future direction

The current architecture leaves room for four directions.

- **Kernel scheduler analysis.** Read EAS and cgroup data to explain how the scheduler treats an app, using the same verified read path the rest of the app uses.
- **Sandboxed community module runtime.** Run modules with declared permissions instead of the full tier identity.
- **Extended OEM hardware profiles.** Add vendor key tables beyond the current OEM RAM expansion keys.
- **Automated self-healing of tuning properties.** Re-apply saved properties after reboots and updates when the tier returns, extending the re-apply pattern already used for the renderer and zRAM.

## Related

- [Architecture overview](../architecture/overview.md)
- [简体中文版](whitepaper.zh.md)
