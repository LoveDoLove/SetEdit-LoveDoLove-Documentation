# Apps

The **Apps** tab lists every installed package and offers one-tap tweaks per app. Most tweaks need the Shell or Root tier.

## Find an app

- Type in the search box to filter by name or package.
- Pick a scope: **User**, **System**, or **All**.
- Filter by graphics driver, power mode, or state: **Disabled only**, **Background restricted**, **Battery exempt**, or **Has LDL access**.
- Sort by **A–Z**, **Driver**, or **Changed**.

The header shows how many packages match.

## App detail

Open a package to see its tweaks. Each section writes its change and reads it back from the device.

### State

Shows whether the app is running, stopped, disabled, suspended, or enabled. **Open** launches the app. **Force stop** runs `am force-stop`.

### Performance

- **Power mode**: Standard, Performance, or Battery, set through `cmd game mode` and verified against the device's supported modes.
- **Frame rate cap**: No cap, 60, 90, or 120 FPS, set through `cmd game set --fps` and verified with `cmd game list-configs`.
- **Render scale**: 100%, 75%, or 50%, set through `cmd game set --downscale` and verified the same way.

Game Mode support depends on the device. When the device does not support it, the screen says so.

### Graphics driver

| Driver | Meaning |
|---|---|
| **System** | Platform default GL driver |
| **Game** | Updatable ANGLE or Vulkan driver for this title |
| **Prerelease** | Newest driver build, including unstable releases |
| **Default** | No per-app driver override |

The app writes the package to one of three global driver lists and reads the list back. A package appears in at most one list. Restart the app for a driver change to take effect.

### Battery and background

| Toggle | Effect |
|---|---|
| **Allow background** | Lifts the `RUN_IN_BACKGROUND` app-op restriction |
| **Exempt from battery optimisation** | Adds the app to the Doze allowlist |
| **Enabled** | Disables the app with `pm disable-user`, or re-enables it |

### LDL access

**LDL access** lets another app borrow LDL Ultimate's privilege through the shell provider and through Shizuku. Root is used when the root server is active; otherwise the shell tier is used. See [Security model](../../architecture/security-model.md) for how grants are checked.

### Package

Shows version, UID, APK path, and launchable activities. Actions copy the package name or APK path, show the signing signature, and export the package info to a file.

## Requirements

Package listing, search, and reading details work without a tier. Disabling, app-ops changes, Doze changes, Game Mode changes, driver changes, and LDL access grants need Shell or Root. Without a tier the screen shows a no-access notice.

## Related

- [Render Engine](render-engine.md)
- [Module system](../../architecture/module-system.md)
