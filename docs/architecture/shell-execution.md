# Shell execution

`ShellExecutor` in `:api:api` is the single path for privileged commands. It hides the choice of backend and returns the real exit code with the output.

## Routing order

`ShellExecutor.exec(command, timeoutMs)` tries the backends in this order:

1. **Bound server** through `LdlServerClient`. If a server is alive, the command goes to `ILdlServer.exec`. If no server is bound and none is starting, the executor asks for an asynchronous start and returns no result.
2. **Direct ADB** through `AdbShellExecutor.execute`, when the ADB transport is ready.
3. **Root** through `su`, when Root is available.

The executor falls through to the next backend only when the result is `EXIT_NO_PRIVILEGE` or `EXIT_UNKNOWN`. A real exit code, including a non-zero one, and a timeout are final. A failing command is reported, not retried on another tier.

When no ADB result is available, the executor picks the Root backend if `PrivilegeGuard.isRootAvailable()`, otherwise it returns `EXIT_NO_PRIVILEGE`.

## Exit codes

The executor wraps every command as:

```sh
sh -c '<command>; echo "__LDL_EXIT__$?"'
```

It parses the sentinel line out of the output. `ExecResult` carries the exit code:

| Constant | Value | Meaning |
|---|---|---|
| `EXIT_UNKNOWN` | -1 | The backend gave no usable result |
| `EXIT_NO_PRIVILEGE` | -2 | No tier can run the command |
| `EXIT_TIMEOUT` | -3 | The command exceeded its timeout |
| `EXIT_UNAUTHORIZED` | -4 | The caller was not authorized |

A negative code means unknown or refused, not failed. `isSuccess()` is true only when the exit code is 0. `isExitCodeKnown()` is true when the code is 0 or higher.

## Settings helpers

| Helper | Behaviour |
|---|---|
| `putSetting(table, key, value)` | Runs `settings put` and judges success by the real exit code |
| `deleteSetting(table, key)` | Runs `settings delete` the same way |
| `getSetting(table, key)` | Reads the value through the server or ADB |
| `escapeShellArg` | Quotes a value for the shell |

## Timeouts

| Constant | Value |
|---|---|
| `DEFAULT_TIMEOUT_MS` | 15,000 ms |
| `STREAM_JOIN_MS` | 2,000 ms |
| Server `MIN_TIMEOUT_MS` | 100 ms |
| Server `MAX_TIMEOUT_MS` | 60,000 ms |

The server caps output at 2 MB (`MAX_OUTPUT_BYTES`). Output beyond the cap is drained and dropped.

## Logging

Each failed command is logged with its backend, command, exit code, stdout, stderr, and failure reason. Fields are truncated to 200 characters so a failed write does not flood the log.

## Verify after write

`ShellExecutor` returns what the command printed. It does not prove the change stuck. Each feature reads the value back from the system and reports the result. For example, FPS Control reads the refresh rate again after writing, and the Apps tab checks the disabled-package list after `pm disable-user`.

## Related

- [Privilege model](privilege-model.md)
- [Wireless ADB](wireless-adb.md)
