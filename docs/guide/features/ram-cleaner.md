# RAM Cleaner

RAM Cleaner shows live memory use and frees memory on demand. It needs the Shell or Root tier.

## Read the memory figures

Open **Toolbox**, then **RAM Cleaner**. The screen shows used and free RAM, swap use, and a list of memory hogs: the apps holding background processes and cached memory. The list refreshes every second by default.

## Boost memory

Tap **Boost now** on the Home screen or use Smart Boost on the RAM Cleaner screen.

| Tier | What a boost does |
|---|---|
| Shell | Kills background app processes with `am kill` |
| Root | Also drops caches and compacts memory through `/proc/sys/vm/drop_caches` and `compact_memory` |

After a boost the app reports how many megabytes it freed, or that memory was already optimised.

## Clean one app

1. Find the app in the memory hogs list.
2. Tap **Clean** and confirm.

The app stops the app's background processes. Foreground work keeps running.

## Automatic cleaning

Turn on **Auto Background Clean** to check memory once a minute. The app cleans only when free RAM drops below 20%, and waits at least five minutes between cleans. While it is on, a notification shows current memory use.

## Requirements

RAM Cleaner needs Shell or Root access. Without a tier the screen shows a no-access notice and offers no actions.

## Related

- [Shell execution](../../architecture/shell-execution.md)
- [Virtual RAM](virtual-ram.md)
