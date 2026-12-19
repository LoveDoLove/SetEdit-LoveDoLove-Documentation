# Hidden Network

Hidden Network finds hidden access points and joins networks whose SSID is not broadcast. The Shell tier scans and lists; the Root tier joins a network.

## What the screen shows

| Section | Contents |
|---|---|
| **Privilege** | Current tier and what it allows |
| **Active link** | The network the device is connected to |
| **Hidden access points in range** | Access points whose SSID is withheld, from the latest scan |
| **Saved networks** | Saved Wi-Fi profiles; needs Shell or Root |
| **Devices on this network** | Neighbours discovered on the current network |
| **Mobile radio** | Mobile data state |
| **Diagnostics** | The probed values behind the screen |

Tap **Rescan** to run a new scan. If Wi-Fi is off, tap **Turn Wi-Fi on**.

## Join a hidden network

1. Tap **Join hidden network**.
2. Enter the SSID. Hidden networks do not broadcast their name, so match the case exactly.
3. Pick the security type: **Open**, **OWE**, **WPA2**, or **WPA3**.
4. Enter the password for WPA2 or WPA3.
5. Tap **Connect**.

The app runs the join command and polls the Wi-Fi status until the connection changes or the attempt fails.

## Forget a saved network

1. Find the profile under **Saved networks**.
2. Tap **Forget** and confirm.

## Requirements

Scanning and listing need Shell or Root. Joining a hidden network needs the Root tier. Without Shell or Root the screen shows a privilege notice.

## Related

- [Shell execution](../../architecture/shell-execution.md)
