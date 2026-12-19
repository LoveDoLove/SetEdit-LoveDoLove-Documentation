# Exit codes and constants

Values that appear in the code and in the documentation. All values come from the app source.

## Shell exit codes

From `ShellExecutor.ExecResult` and `LdlServerResult`:

| Name | Value | Meaning |
|---|---|---|
| `EXIT_UNKNOWN` | -1 | The backend gave no usable result |
| `EXIT_NO_PRIVILEGE` | -2 | No tier can run the command |
| `EXIT_TIMEOUT` | -3 | The command exceeded its timeout |
| `EXIT_UNAUTHORIZED` | -4 | The caller was not authorized |
| `EXIT_SENTINEL` | `__LDL_EXIT__` | Marker appended to a command to print its exit code |

## Timeouts and limits

| Name | Value | Where |
|---|---|---|
| `DEFAULT_TIMEOUT_MS` | 15,000 ms | `ShellExecutor` |
| `STREAM_JOIN_MS` | 2,000 ms | `ShellExecutor` |
| `MIN_TIMEOUT_MS` | 100 ms | `LdlServerService` |
| `MAX_TIMEOUT_MS` | 60,000 ms | `LdlServerService` |
| `MAX_OUTPUT_BYTES` | 2 MB | `LdlServerService` |
| `MAX_PTY_SESSIONS` | 4 | `LdlServerService` |
| `MAX_CONCURRENT` | 4 | `LdlShellService` |
| `DISCOVERY_TIMEOUT_MS` | 4,000 ms | `AdbShellExecutor` |
| `PORT_CACHE_TTL_MS` | 60,000 ms | `AdbShellExecutor` |
| `NEGATIVE_CACHE_MS` | 5,000 ms | `AdbShellExecutor` |
| `DISCOVERY_DEADLINE_MS` | 12,000 ms | `WirelessAdbStarter` |
| Idle disconnect | 30 s | shared `AdbClient` |

## Privilege and watchdog

| Name | Value | Where |
|---|---|---|
| `ROOT_CACHE_TTL_MS` | 30,000 ms | `PrivilegeGuard` |
| `MAX_RESTART_ATTEMPTS` | 5 | `WatchdogService` |
| `RESTART_COOLDOWN_MS` | 25,000 ms | `WatchdogService` |
| `STABLE_WINDOW_MILLIS` | 5 minutes | `WatchdogService` |
| `START_RATE_LIMIT_MS` | 15,000 ms | `LdlServerConstants` |
| `SERVER_ALIVE_TTL_MS` | 3,000 ms | `LdlServerConstants` |
| `SERVER_START_TIMEOUT_MS` | 20,000 ms | `LdlServerConstants` |
| `BINDER_API_VERSION` | 2 | `LdlServerConstants` |

## Identity and protocol

| Name | Value |
|---|---|
| Package name | `lovedolove.setedit` |
| Server provider authority | `lovedolove.setedit.server` |
| `UID_SHELL` | 2000 |
| `UID_ROOT` | 0 |
| `TAG_SHELL` | `shell:` |
| Shizuku binder extra | `moe.shizuku.privileged.api.intent.extra.BINDER` |
| Server notification id | `0x4C44` |
| Watchdog notification id | 1001 |
| Pairing notification channel | `adb_pairing` |
| Watchdog notification channel | `watchdog_status` |

## Shell provider status

From `ILdlShellService`:

| Name | Value |
|---|---|
| `STATUS_UNAUTHORIZED` | 0 |
| `STATUS_PENDING` | 1 |
| `STATUS_GRANTED` | 2 |
| `STATUS_DENIED` | 3 |
| `API_VERSION` | 1 |

## Module markers

Under `plugins_update/<id>/`:

| Marker | Change |
|---|---|
| `update` | Stop and reinstall |
| `update_install` | Install a staged zip |
| `update_remove` | Stop and remove |
| `update_enable` | Start |
| `update_disable` | Stop |

Module homes:

| Tier | Path |
|---|---|
| Shell | `/data/user_de/0/com.android.shell/ldl` |
| Root | `/data/user_de/0/android/ldl` |

## Settings keys written by features

| Feature | Keys |
|---|---|
| FPS Control | `peak_refresh_rate`, `min_refresh_rate`, `user_refresh_rate`, vendor refresh keys, `debug.refresh_rate.min_fps`, `debug.refresh_rate.max_fps`, `debug.refresh_rate.peak_fps`, `debug.graphics.game_default_frame_rate.disabled` |
| Render Engine | `debug.hwui.renderer`, `game_driver_all_apps`, `angle_gl_driver_all_angle` |
| Touch Sensitivity | `secure/long_press_timeout`, `secure/multi_press_timeout`, `system/show_touches`, `system/pointer_location`, `system/haptic_feedback_enabled`, `global/window_animation_scale`, `global/transition_animation_scale`, `global/animator_duration_scale` |
| Virtual RAM | `/sys/block/zram0/disksize`, `global/isExternalRamOn` |
| Apps driver lists | `updatable_driver_production_opt_out_apps`, `updatable_driver_production_opt_in_apps`, `updatable_driver_prerelease_opt_in_apps` |
| Apps app-ops | `RUN_IN_BACKGROUND` |

## Related

- [Shell execution](../architecture/shell-execution.md)
- [AIDL interfaces](aidl.md)
