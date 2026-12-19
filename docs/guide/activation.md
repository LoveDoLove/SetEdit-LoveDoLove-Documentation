# Activation

Activation starts the privileged tier. You do it from the **Home** screen or from **Settings**.

## Activate now

**Activate now** uses Root when the device has it and Wireless ADB otherwise. If a tier is already running, activation returns at once.

## Method 1: Wireless Debugging (Android 11 or newer)

This method needs no computer and no root.

1. Connect the device to Wi-Fi.
2. Open **Home**, tap **Start via Wireless Debugging**, then **Start pairing**.
3. A notification opens a code entry field. In Android's Developer options, open **Wireless debugging** and read the six-digit pairing code.
4. Enter the code in the notification. When pairing succeeds, the Home screen shows **Paired**.
5. Tap **Activate now** or **Test shell**.

The app enables Wireless Debugging itself when it holds the `WRITE_SECURE_SETTINGS` permission. Without that permission, turn Wireless Debugging on in Developer options, or grant the permission from a computer:

```bash
adb shell pm grant lovedolove.setedit android.permission.WRITE_SECURE_SETTINGS
```

Android turns Wireless Debugging off when the network changes, and it stays off if you disable Developer options or USB debugging. If the tier stops after a network change, pair again.

## Method 2: Root

1. Make sure the root manager grants superuser access to LDL Ultimate.
2. Open **Home** and tap **Start (for rooted devices)**, or tap **Activate now**.

## Method 3: TCP debugging

On devices where TCP debugging is enabled, open **Home**, expand **Activate by TCP Debugging**, check the TCP port, and tap **Connect to TCP**.

**TCP Mode** in Settings keeps the TCP path available so the app can restart the tier without Wi-Fi. The device must have started the tier once since the last reboot.

## Method 4: Connect to a computer

Use **Start by connecting to a computer** when the device has no root and cannot use Wireless Debugging.

1. Tap **View Command** and run the shown command on a computer with ADB.
2. Repeat the step after every reboot.

## Keep the tier running

- **Watchdog** in Settings restarts the ADB shell or root server after a crash or disconnect. It retries up to five times, 25 seconds apart.
- **Activate on Boot** starts the last activated tier after a reboot. Root works on rooted devices. The ADB path is experimental and needs Android 11 or newer.
- **Stop ADB Server** on the Home screen ends the current tier. Running terminal sessions and module services end with it. The next activation starts it again.

## Check the tier

| Check | Where |
|---|---|
| Current tier | Home screen access card |
| Core service state | Home screen, Core service row |
| Last activation time | Wireless ADB screen |
| Privileged self-test | Settings, About, privileged self-test |
| Shell test | Wireless ADB screen, **Test shell** |

## Next steps

- Read the feature guides from [Introduction](introduction.md).
- Learn how activation works internally in [Wireless ADB](../architecture/wireless-adb.md).
