# Module system

Modules add functionality to a tier. A module is a zip with a `module.prop`, scripts, and an optional webroot. The server installs, verifies, and runs modules for its own tier.

## Module homes

| Tier | Home |
|---|---|
| Shell (uid 2000) | `/data/user_de/0/com.android.shell/ldl` |
| Root (uid 0) | `/data/user_de/0/android/ldl` |

Each home holds:

| Directory | Use |
|---|---|
| `plugins/<id>/` | Installed modules |
| `plugins_update/<id>/` | Queued changes, as marker files |
| `zip/` | Staged module zips |
| `bin/` | Busybox links, `functions.sh`, `resetprop` |
| `xbin/` | Linked system binaries for module scripts |
| `cache/` | Temporary files |

An old `ldl_modules` directory is migrated into `plugins/` once, on first access.

## Install

`LdlModuleManager.installModule` runs these steps:

1. Read the zip and verify the signature entry `META-INF/ldl_sig`. The signature is Base64 encoded and checked with `SHA256withRSA` against the embedded public key. A zip that fails the check is rejected with **signature verification failed**.
2. Make sure busybox and `functions.sh` exist in `bin/`.
3. Set `LDLLIB` to the app's native library path and source `functions.sh`.
4. Call `install_module true`, which unpacks the module and queues it.

`LDLLIB` is an environment lock. A module's `customize.sh` can refuse to run unless `LDLLIB` points at an LDL library directory. The bundled `ldl-optimizer` module does this and aborts with **Not an LDL Ultimate environment** otherwise.

## Queued changes

Nothing takes effect at install time. A change writes a marker under `plugins_update/<id>/`:

| Marker | Change |
|---|---|
| `update` | Stop the module and reinstall it |
| `update_install` | Install a staged zip |
| `update_remove` | Stop and remove the module |
| `update_enable` | Start the module |
| `update_disable` | Stop the module |

## The igniter

`LdlIgniter` applies the queue. It is a port of AxManager's Igniter v1.1. For each module it checks markers in this order:

1. `remove`: stop the service, run `uninstall.sh`, delete the module directory.
2. `disable`: stop the service.
3. `update`: stop the service and clear the update marker.
4. Otherwise start the module: link `system/bin` into `xbin`, run `post-fs-data.sh` once, run `system.prop` once through `resetprop`, and start `service.sh` detached.

The igniter tracks what it has done with log tags per module: `log.tag.service.<id>`, `log.tag.fs.<id>`, and `log.tag.props.<id>`. On the shell tier `resetprop` fails silently, so the igniter falls back to checking the process with `pgrep -f`.

## Cross-tier visibility

The root-tier server can list modules in the shell home. Those modules are tagged `shell:<id>` so the app can tell which home they live in. Operations on them are routed to the tier that owns the module.

## Webroot

A module can ship a web interface. Encrypted webroot files start with the `LDLENC1` header and use AES-128-GCM. The server decrypts them in memory when serving them, so the plaintext is never written to disk.

## Related

- [Modules guide](../guide/features/modules.md)
- [Security model](security-model.md)
