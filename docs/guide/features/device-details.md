# Device Details

Device Details reads a snapshot of the device's hardware and software facts.

## What the report covers

| Group | Examples |
|---|---|
| Identity | Model, manufacturer, Android version, build |
| CPU | Cores, clocks, architecture |
| Memory | Total, available, swap |
| Storage | Internal and external capacity |
| Battery | Level, health, temperature |
| Display | Resolution, density, refresh rate |
| Network | Connection type, addresses |
| System | Kernel, security patch, SELinux state |
| Thermal | Temperature readings |
| Root | Root availability when the probe can read it |

## Missing values

When a probe needs a tier the device does not have, the screen shows that the value **requires shell/root**. It never shows a fake value or "N/A". A failed probe appears in the report's failure list with its key.

## Requirements

Most identity and display facts read without a tier. Full data, including protected system and kernel facts, needs Shell or Root access.

## Related

- [Privilege tiers](../privilege-tiers.md)
