# Glossary

Terms used across the documentation.

## Tier terms

| Term | Meaning |
|---|---|
| **Privilege tier** | The identity a privileged command runs under: Root, ADB shell, or none |
| **Root tier** | Commands run through `su` as uid 0 |
| **Shell tier** | Commands run through the device's ADB shell as uid 2000 |
| **Bound server** | A running `ldl_server` whose Binder the app currently holds |
| **Core service** | The Home screen row that shows the state of the bound server |
| **LDL access** | A per-app grant that lets the app use LDL's shell provider and Shizuku surface |

## Server terms

| Term | Meaning |
|---|---|
| **`ldl_server`** | The detached server process started with `app_process` under a tier |
| **Binder drop** | The exported `LdlServerProvider` the server uses to deliver its Binder to the app |
| **Watchdog** | `WatchdogService`, which repairs a dead server or transport |
| **Igniter** | `LdlIgniter`, which applies queued module changes at boot |
| **Marker** | A file whose presence queues a module change, or a Settings.Global flag recording a pairing state |

## Transport terms

| Term | Meaning |
|---|---|
| **Wireless Debugging** | Android 11+ feature that exposes ADB over Wi-Fi with pairing |
| **Pairing** | The SPAKE2 exchange of a six-digit code and a key with the device's ADB daemon |
| **mDNS** | Multicast DNS, used to find the pairing and connect services |
| **Last-good port** | The ADB connect port that worked on the previous activation |
| **TCP mode** | The `tcpip:` path used for older devices or restarts without Wi-Fi |
| **ADB shell executor** | `AdbShellExecutor`, which runs commands over the Wireless ADB transport |

## Execution terms

| Term | Meaning |
|---|---|
| **Sentinel** | The `__LDL_EXIT__` marker appended to a command to print its exit code |
| **Read-back** | Reading a value from the system after writing it to confirm the write |
| **Root-only operation** | An operation that never runs on the shell tier |

## Module terms

| Term | Meaning |
|---|---|
| **Module** | A zip with a `module.prop`, scripts, and an optional webroot |
| **Module home** | The tier's plugin directory: `/data/user_de/0/com.android.shell/ldl` or `/data/user_de/0/android/ldl` |
| **Signature entry** | `META-INF/ldl_sig`, checked with `SHA256withRSA` |
| **`LDLLIB`** | The environment variable set at install time that marks an LDL install environment |
| **`LDLENC1`** | The header of an AES-128-GCM encrypted webroot file |
