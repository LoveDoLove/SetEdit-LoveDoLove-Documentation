# FPS Control

FPS Control sets the display refresh rate. It needs the Shell or Root tier.

## Set a refresh rate

1. Open **Toolbox**, then **FPS Control**.
2. Pick a preset from 24 to 360 Hz, or type a custom rate.
3. Tap apply.

The app writes the rate to the display settings and reads the value back from the device. The result line tells you whether the display reports the new rate.

## What the app writes

FPS Control writes the minimum and peak refresh rate to the `system`, `secure`, and `global` tables, and the user refresh rate to `system` and `global`. It also writes vendor keys on supported devices and debug properties such as `debug.refresh_rate.min_fps` and `debug.refresh_rate.max_fps`.

The panel's supported modes are read from the device. If no modes can be read, the screen says so and asks for Shell or Root.

## Restore defaults

Tap **RESTORE**. The app removes every key and property this screen writes and reports the refresh rate the display reports afterwards.

## What it does not do

FPS Control does not disable system packages and does not lift thermal caps. It does not set a per-app refresh rate.

## Requirements

FPS Control needs Shell or Root access to read panel modes and write the settings.

## Related

- [Render Engine](render-engine.md)
- [Apps](apps.md) for per-app frame rate caps
