# Privilege tiers

LDL Ultimate uses two privilege tiers. A tier is the identity and permission level that a privileged command runs under.

| Tier | Source | UID | What it can do |
|---|---|---|---|
| **Root** | `su` on a rooted device | 0 | Kernel and sysfs writes, root-only modules, everything Shell can do |
| **Shell** | Paired Wireless Debugging | 2000 | General shell commands, settings writes, shell modules |
| **None** | No privileged access | - | Read-only screens |

## How the app picks a tier

The app reports the highest tier it can currently use. The order is:

1. **Root**, if `su` is available.
2. **Shell**, if a shell-tier server is bound or the Wireless ADB transport is ready.
3. **None**, otherwise.

The Home screen shows the current tier as **Root access**, **Wireless ADB shell**, or **No privileged access**, with a short line describing what that tier unlocks.

## What each tier unlocks

The app labels every feature with the tier it needs.

| Label | Meaning |
|---|---|
| **Shell or Root** | Works on either tier |
| **Shell · Root for kernel** | Shell runs the general part; Root adds kernel reclaim |
| **Shell · Root for ZRAM** | Shell reads and reports; Root writes the kernel zRAM controls |
| **Shell · Root to join** | Shell scans and lists; Root joins a hidden network |
| **In-app only** | Reads happen in the app without a tier; writes need Shell or Root |

## Shell tier limits

The Shell tier runs as uid 2000. It cannot write to kernel nodes that SELinux protects from the shell user, such as `/sys/block/zram0/*` and `/proc/sys/vm/swappiness`. Features that need those writes fall back to Root when Root is available and report the missing access when it is not.

## Root tier and `su`

The Root tier appears when `su` grants a command. The app checks for Root at most once every 30 seconds and caches the answer.

On userdebug builds, **Settings** has an **ADB Root** option that runs `adb root` to give the ADB daemon root privileges. This option only works on builds that allow it.

## Next steps

- [Activate a tier](activation.md).
