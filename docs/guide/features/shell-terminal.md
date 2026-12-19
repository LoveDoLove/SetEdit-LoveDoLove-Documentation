# Shell Terminal

Shell Terminal opens an interactive shell on the persistent server. It needs the Shell or Root tier.

## Open a session

Open **Toolbox**, then **Shell Terminal**. The terminal connects to a pseudo-terminal session on the server. Type a command and press Enter. Output is rendered on an ANSI screen.

## Quick keys

The key row above the keyboard sends **Esc**, **Tab**, **Ctrl-C**, and the arrow keys.

## One-tap commands

The terminal offers these commands as buttons:

| Button | Command |
|---|---|
| Identity | `id` |
| List Apps | `pm list packages -3` |
| Battery | `dumpsys battery` |
| Kernel | `uname -a` |
| Restart UI | `killall com.android.systemui` |

Restart UI restarts the interface. Use it only when you intend to.

## Sessions

The server keeps up to four terminal sessions open. A session ends when the server stops. **Stop ADB Server** on the Home screen ends running sessions.

## Requirements

The terminal needs Shell or Root access. The session runs under the tier that owns the server it connects to.

## Related

- [Server and watchdog](../../architecture/server-and-watchdog.md)
- [Shell execution](../../architecture/shell-execution.md)
