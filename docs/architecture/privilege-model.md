# Privilege model

LDL Ultimate has two privilege tiers, Root and ADB shell. A single static facade answers which tier is available, and features branch on that answer instead of checking `su` or the ADB transport themselves.

## The tier enum

`PrivilegeGuard.Privilege` has three values: `ROOT`, `ADB_SHELL`, and `NONE`.

`PrivilegeGuard.getCurrent()` computes the tier from three inputs:

| Input | Source |
|---|---|
| `rootAvailable` | `su` grants a command |
| `shellServerBound` | `LdlServerClient.hasBinder()` |
| `adbReady` | `AdbShellExecutor.isAdbReady()` |

The precedence is fixed: Root beats a bound shell slot, a bound shell slot beats ADB readiness, and ADB readiness beats None.

A bound server slot counts as shell access even when the device is no longer paired, because the server is already running and can answer commands. This rule is pinned by `PrivilegeGuardComputeTest`.

## Root probe cache

The Root check runs `su` and costs a process spawn. `PrivilegeGuard` caches the answer for 30 seconds (`ROOT_CACHE_TTL_MS`). Code that needs a fresh answer calls the probe directly.

## What features branch on

| Check | Use |
|---|---|
| `getCurrent()` | Show the tier on Home and in About |
| `hasPrivilege()` | Enable a feature that needs Shell or Root |
| `onRoot(Runnable)` | Run a root-only step |
| `PrivilegedAction.run(...)` | Run a privileged action with a result callback |
| `PrivilegedAction.runSync(...)` | Run a privileged action on the calling thread |

`PrivilegeGuard.checkOrToast()` and `onPrivilege(Runnable)` are deprecated. New code uses `PrivilegedAction.requireAndRun` and `PrivilegedAction.run`.

## Shell tier writes and SELinux

The shell tier runs as uid 2000. SELinux denies the shell user writes to kernel nodes such as `/sys/block/zram0/*` and `/proc/sys/vm/swappiness`. Features that write those nodes try the shell path first and fall back to Root when the write is denied. The Virtual RAM screen reports which backend is writable rather than hiding the denial.

## Root-only operations

Some operations are never attempted on the shell tier, such as `setprop` writes and kernel zRAM resizes. Those call `ShellExecutor.executeRoot` or `execRoot` directly and report the missing Root access when it is absent.

## Related

- [Shell execution](shell-execution.md)
- [Privilege tiers](../guide/privilege-tiers.md)
