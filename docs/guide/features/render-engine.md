# Render Engine

Render Engine switches the global HWUI renderer and enables system-wide graphics driver options. It needs the Shell or Root tier.

## Switch the renderer

1. Open **Toolbox**, then **Render Engine**.
2. Pick a renderer.

| Option | Value | Notes |
|---|---|---|
| **System default** | empty | Android picks the pipeline |
| **Skia Vulkan** | `skiagl` | Skia on Vulkan; fastest where the GPU supports it |
| **Skia OpenGL** | `opengl` | Skia on OpenGL ES; broad compatibility |
| **OpenGL ES (legacy)** | `opengl` | Accepted on Android 8 and 9 only |

The app sets the property `debug.hwui.renderer` and reads it back. The property is read once when a process starts its render thread, so the new renderer applies to apps started after the change. Use **Restart SystemUI** (Root only) to apply it to the interface.

Switching the renderer needs Android 8 (API 26) or newer. On older versions the screen says the platform is unsupported.

## Vulkan risk

Vulkan rendering needs a stable Vulkan driver. On unsupported hardware it can freeze the interface or cause a black screen. If that happens, reboot. The property does not survive a reboot, so the change resets.

## System-wide driver options

| Option | Setting | Minimum Android version |
|---|---|---|
| **Game driver for all apps** | `game_driver_all_apps` | 10 (API 29) |
| **ANGLE for all apps** | `angle_gl_driver_all_angle` | Shown only when the device declares ANGLE support |

Both toggles are reversible from the same screen.

## Keep the renderer after reboot

`debug.hwui.renderer` does not survive a reboot. Turn on **Re-apply after reboot** to have the app set the saved value again once Shell or Root is back after a reboot.

## Device facts

The screen reports the GPU, driver, Vulkan support, and ANGLE support it reads from the device, so you can see why an option is or is not offered.

## Related

- [Apps](apps.md) for per-app graphics drivers
- [Privilege tiers](../privilege-tiers.md)
