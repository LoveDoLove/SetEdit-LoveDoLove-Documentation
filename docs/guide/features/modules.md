# Modules

Modules are signed zips that add functionality to the Shell or Root tier. Each module belongs to one tier's plugin directory and runs a service script under that tier.

## Open the Modules tab

The **Modules** tab lists installed modules and the tier each one runs on.

| Tier label | Meaning |
|---|---|
| **Root** | Runs as root (uid 0) |
| **Shell** | Runs as the wireless ADB shell (uid 2000) |
| **Offline** | The module's tier server is not running |

When the shell server is not running but the root server is, a shell-home module runs under the root server, and the row says so.

## Install a module

1. Tap **Install Module** and choose a zip file.
2. The app verifies the zip's `META-INF/ldl_sig` signature. A zip without a valid LDL signature fails with **signature verification failed**.
3. The app extracts the module into the active tier's plugin directory and queues it for install.

When the install finishes the app offers **Apply now**. If the module is installed but its service did not restart, the screen says so.

## Module actions

Each module row offers the actions the module declares.

| Action | What it does |
|---|---|
| **Run Action** | Runs the module's action script through the tier server |
| **WebUI** | Opens the module's web interface, decrypted in memory when encrypted |
| **Remove** | Queues the module for removal at the next reboot |
| **Reboot Service** | Stops and restarts the module's service |
| **Enable or disable** | Queues the module to start or stop at the next reboot |

## Pending changes

Module changes apply when the tier server runs its igniter, which happens at boot. While a change is queued the row shows a message such as **Removal queued. Reboot to apply.** The message names the reboot that applies it.

## Module directories

| Tier | Home |
|---|---|
| Shell (uid 2000) | `/data/user_de/0/com.android.shell/ldl` |
| Root (uid 0) | `/data/user_de/0/android/ldl` |

Each home holds `plugins/`, `plugins_update/`, `zip/`, `bin/`, `xbin/`, and `cache/`. A queued change is a marker file under `plugins_update/<id>/`: `update`, `update_install`, `update_remove`, `update_enable`, or `update_disable`.

## Requirements

Installing, removing, and running modules needs Shell or Root. Without a running server the tab says no module server is running.

## Related

- [Module system](../../architecture/module-system.md)
- [Security model](../../architecture/security-model.md)
