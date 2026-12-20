# Introduction

LDL Ultimate is an Android system settings editor and performance tuning app. It edits System, Secure, and Global settings, changes display refresh rate and the GPU renderer, resizes zRAM, tunes touch behaviour, inspects installed packages, and opens an interactive shell terminal.

Privileged commands run through one of two tiers:

- **Shell tier** pairs the app with Android's own Wireless Debugging and runs commands as uid 2000. It needs no computer and no root.
- **Root tier** runs commands through `su` as uid 0 on a rooted device.

The app picks the highest tier the device provides and tells you which tier each feature needs. Writes are read back from the system to confirm they took effect.

## Who this guide is for

You are an end user who wants to configure and use the app. For the internal design, see the [architecture](../architecture/overview.md) section. For the vision and long term plan, see the [whitepaper](../whitepaper/whitepaper.md).

## The screens

The app has five bottom navigation tabs.

| Tab | What it holds |
|---|---|
| **Home** | Access tier status, the memory boost card, and quick actions for Renderer, Terminal, Virtual RAM, and Refresh rate |
| **Apps** | Every installed package with per-app tweaks |
| **Toolbox** | Every privileged feature, grouped into Performance, System, Tools, and Device sections |
| **Modules** | Installed modules and the tier each one runs on |
| **Settings** | Service, compatibility, update, and about options |

## What each feature needs

| Feature | Tier |
|---|---|
| [RAM Cleaner](features/ram-cleaner.md) | Shell; Root adds kernel reclaim |
| [FPS Control](features/fps-control.md) | Shell or Root |
| [Render Engine](features/render-engine.md) | Shell or Root |
| [Virtual RAM](features/virtual-ram.md) | Shell; Root for zRAM writes |
| [Editor Pro](features/editor-pro.md) | Shell or Root for settings tables; Props, Java, and Env read in-app |
| [Touch Sensitivity](features/touch-sensitivity.md) | Shell or Root |
| [Hidden Network](features/hidden-network.md) | Shell; Root to join a network |
| [Shell Terminal](features/shell-terminal.md) | Shell or Root |
| [Device Details](features/device-details.md) | Shell or Root for full data |
| [Apps](features/apps.md) | Shell or Root |
| [Modules](features/modules.md) | Shell or Root |

## Next steps

1. [Install the app](installation.md).
2. [Learn the privilege tiers](privilege-tiers.md).
3. [Activate a tier](activation.md).
4. Open the feature guide you need from the table above.
