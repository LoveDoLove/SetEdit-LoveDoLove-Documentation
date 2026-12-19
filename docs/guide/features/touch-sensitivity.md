# Touch Sensitivity

Touch Sensitivity adjusts eight real Android settings that affect touch timing and animation speed. It needs the Shell or Root tier.

## The eight settings

| Setting | Table | Range | Default |
|---|---|---|---|
| `long_press_timeout` | Secure | 100 to 2000 ms | 400 ms |
| `multi_press_timeout` | Secure | 100 to 1000 ms | 300 ms |
| `show_touches` | System | on or off | off |
| `pointer_location` | System | on or off | off |
| `haptic_feedback_enabled` | System | on or off | on |
| `window_animation_scale` | Global | scale | 1 |
| `transition_animation_scale` | Global | scale | 1 |
| `animator_duration_scale` | Global | scale | 1 |

The screen does not expose keys that do not exist in Android.

## Profiles

Pick a profile as a starting point, then tap apply.

| Profile | Long press | Multi press | Notes |
|---|---|---|---|
| **Precise** | 300 ms | 250 ms | Animation scale 1 |
| **Responsive** | 400 ms | 300 ms | Animation scale 0.5 |
| **Accessible** | 800 ms | 600 ms | Shows touches; animation scale 1 |
| **Default** | 400 ms | 300 ms | Android defaults |

A profile only fills in the fields. Nothing is written until you tap apply.

## Touch Test Lab

Open **Touch Test Lab** to see how many fingers the screen reports and to test touch input before and after a change.

## Requirements

Touch Sensitivity works on the Shell tier. Root is not required.

## Related

- [Privilege tiers](../privilege-tiers.md)
