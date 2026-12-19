# Server and watchdog

The server is a detached process that runs the tier's commands, terminal sessions, and module operations. A watchdog in the app repairs the server when it dies.

## The server process

`LdlServerService` is a plain class with no Android service entry. It is launched with `app_process`:

```
app_process -Djava.class.path=<apk> --nice-name=ldl_server ...
```

The launcher runs it as uid 2000 (shell tier) or uid 0 (root tier) in its own session, so it outlives the app process.

The server does not bind its own Binder. It delivers the Binder to the app through the exported `LdlServerProvider` with `getContentProviderExternal`. The provider accepts a Binder only from uid 2000 or uid 0. The app then binds the server over `ILdlServer`.

## One server per tier

Each tier has at most one server. The app holds the Binder for each tier in its own process. When the app process restarts, the server detects the new binder and pushes it again, so a cold app start does not require a server restart. A server restart is the last resort.

## Binder recovery

Binder links die with the app process, not with the server. When the app process starts it re-registers with the running server and the link is usable within about two seconds. The server survives app updates because its native PTY library is mapped before an update replaces the APK.

## Boot start

`LdlBootReceiver` listens for `BOOT_COMPLETED` and `LOCKED_BOOT_COMPLETED`. When **Activate on Boot** is on, it starts the tier that was last activated. Root start uses `su`. The ADB path needs Android 11 or newer and is marked experimental.

## Watchdog

`WatchdogService` is a foreground service with the `specialUse` type. It runs while a tier is active and restores it after a crash or disconnect.

| Constant | Value |
|---|---|
| `MAX_RESTART_ATTEMPTS` | 5 |
| `RESTART_COOLDOWN_MS` | 25,000 ms |
| `STABLE_WINDOW_MILLIS` | 5 minutes |

The watchdog reacts to the server's Binder death and to transport loss. It picks the repair path for the tier that went down: a root repair spawns the server through `su`, and a shell repair runs the wireless activation again. Each attempt is logged, and the notification shows the attempt number, for example **Repairing server (attempt 2/5)**. When the server stays up for five minutes, the attempt counter resets.

The repair path also works on mobile data. It probes the saved port on loopback before starting mDNS discovery, and it listens for the default network to change so a repair can run again when a network returns.

## Server logs

The shell-tier server cannot write to logcat in the same way as the app. It writes to:

- `/data/local/tmp/ldl_server.log`
- `/data/local/tmp/ldl_server_err.log`

## Related

- [Wireless ADB](wireless-adb.md)
- [Module system](module-system.md)
