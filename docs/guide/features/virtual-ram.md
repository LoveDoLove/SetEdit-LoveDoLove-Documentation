# Virtual RAM

Virtual RAM manages zRAM swap and OEM RAM expansion. The Shell tier reads and reports; the Root tier writes the kernel zRAM controls.

## Understand the backends

The screen labels each backend with what it can do on the current device.

| Backend | Label | Tier | Takes effect |
|---|---|---|---|
| sysfs | Root · sysfs | Root | Immediately |
| OEM settings | OEM RAM expansion | Shell or Root | After reboot |
| `/proc/swaps` | Read-only | Any | Read only |
| None | Unavailable | Any | Not available |

The app tries the Shell path first and uses Root automatically when SELinux denies the write.

## Resize zRAM

1. Open **Toolbox**, then **Virtual RAM**.
2. Enter a size in megabytes, or tap **Recommended**.
3. Tap apply and confirm.

Resizing rebuilds the swap device. Existing swap contents are swapped out, and the device usually takes a few seconds to come back. The screen shows the compression algorithm, the compression ratio, and swappiness.

## Change the algorithm and swappiness

Pick a compression algorithm from the list the kernel reports. Swappiness sets how eagerly the kernel swaps pages out.

## Reset zRAM

Tap **Reset zRAM** to restore the device's original zRAM size. The current compression algorithm is kept. If the app has not recorded the original size, it uses the recommended size.

## OEM RAM expansion

On devices that expose vendor RAM expansion keys, the **OEM RAM Expansion** section has **Apply OEM Expansion** and **Disable OEM Expansion**. Changes take effect after a reboot. If no supported keys exist, the section says so.

## Re-apply after reboot

Turn on **Re-apply after reboot** to apply the saved zRAM settings again after a reboot.

## Diagnostics

The **Diagnostics** section shows the probed values the screen is built from. Use it when a control is unavailable and you want to see why.

## Related

- [RAM Cleaner](ram-cleaner.md)
- [Privilege tiers](../privilege-tiers.md)
