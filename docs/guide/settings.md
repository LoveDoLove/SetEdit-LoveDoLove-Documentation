# Settings

The **Settings** tab holds service, compatibility, update, and about options. The groups are SERVICE, COMPATIBILITY, UPDATES, and ABOUT.

## Service

| Option | What it does |
|---|---|
| **Activate on Boot** | Starts the last activated tier after a reboot. Root works on rooted devices; the ADB path is experimental and needs Android 11 or newer |
| **TCP Mode** | Keeps the TCP path available so the app can restart without Wi-Fi. The device must have started the tier once since the last reboot |
| **TCP Port** | The port used by TCP Mode |
| **Watchdog** | Restarts the ADB shell or root server after a crash or disconnect |
| **ADB Root (userdebug)** | Runs `adb root` on userdebug builds to give the ADB daemon root privileges |

## Compatibility

**Shizuku Compat** serves Shizuku-API apps with LDL Ultimate's own privilege instead of a real Shizuku install.

- Apps declare the Shizuku API permission to be served.
- Grant or revoke each app in the **Apps** tab under **LDL access**.
- The status line shows whether the feature is off, active on Root, or active on Shell.

| Status | Meaning |
|---|---|
| **Off** | No app is being served |
| **Active on Root** | Granted apps get full root access |
| **Active on Shell** | The root server is unavailable; granted apps get shell access only |

A Shizuku-API app asks for permission with an Allow, Allow once, or Deny dialog. The server must be running before an app can be served.

## Updates

**Check for updates automatically** checks for a new version when the app opens. A manual check from the update screen always works. The app sends its current version code to the update service and shows the result.

## About

The About screen shows the app, runtime, and device facts, and offers a privileged self-test that runs `id; getenforce` and reports the uid, SELinux state, and duration. It also copies or shares diagnostics and lists the Manrope font credit (OFL 1.1).

## Related

- [Activation](../guide/activation.md)
- [Server and watchdog](../architecture/server-and-watchdog.md)
- [Security model](../architecture/security-model.md)
