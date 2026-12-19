# Wireless ADB

The shell tier uses Android's own Wireless Debugging. The app pairs with the device's ADB daemon, connects over TLS, and runs commands as uid 2000 without a computer or root.

## Pairing

1. The user starts pairing from the app. `AdbPairingService` runs as a short foreground service and posts a notification with a code entry field.
2. The app discovers the pairing service over mDNS on `_adb-tls-pairing._tcp`.
3. The pairing code and the app's key are exchanged with SPAKE2.
4. On success, the app writes the marker `pair_registered` to Settings.Global. The marker records that the key was accepted into the device's wireless pairing keystore.
5. The app connects to the connect service on `_adb-tls-connect._tcp` with the stored key over TLS 1.3 with RSA-2048 keys.
6. When the key opens a shell, the app writes the marker `paired`.

The markers are separate on purpose. `pair_registered` proves the key was accepted for pairing. `paired` proves the key can open a shell. Code that only needs a key uses the first; code that needs a shell uses the second.

## The ADB transport

The `:adb` module is a port of AxManager v14800's ADB client, kept close to the original with three changes:

- `AdbClient` fixes a socket shadowing problem and adds a read timeout and an open-socket check.
- `AdbKey` and `AdbPairingClient` use the bundled Conscrypt provider.
- `AdbPairingService` gates on `pair_registered` and defers the connect probe.

One `AdbClient` instance is shared across the app. It uses a fair `ReentrantLock` and disconnects after 30 seconds idle.

## Discovery and the last-good port

`AdbShellExecutor` discovers the connect port through mDNS, with a 4-second discovery timeout and a 60-second port cache. A negative result is cached for 5 seconds.

Activation does not rely on mDNS alone. `WirelessAdbStarter` probes the last-good port on the loopback interface in parallel with a fresh mDNS lookup. Whichever answers first is used. The discovery deadline is 12 seconds. A port is saved only after a successful connection, and it is cleared when activation fails.

## Activation flow

`WirelessAdbStarter.startAdbWireless` runs these steps:

1. Check that Wi-Fi is available.
2. Turn on Wireless Debugging through `WRITE_SECURE_SETTINGS` when the permission is held, then wait for the toggle to read back as on.
3. Discover the connect port by mDNS or the last-good port probe.
4. Connect with the stored key.
5. Spawn the persistent `ldl_server` and mirror the key so the server can reconnect on its own.

The transport never logs the pairing code, the port, or key material.

## TCP mode

TCP mode keeps the TCP debugging path available through `tcpip:`. It covers devices older than Android 11 and restarts without Wi-Fi. The device must have started the tier once since the last reboot.

## Related

- [Server and watchdog](server-and-watchdog.md)
- [Activation guide](../guide/activation.md)
