# AIDL interfaces

The AIDL files live in the app repository under `api/aidl/src/main/aidl/lovedolove/setedit/`. They define the contract between the app and the server, and the shell provider's contract with other apps.

## Server interface

`server/ILdlServer.aidl` is the Binder interface the app binds to a running `ldl_server`.

| Method | Purpose |
|---|---|
| `int ping()` | Check that the server answers |
| `LdlServerInfo getServerInfo()` | Tier, uid, and version of the server |
| `LdlServerResult exec(String command, long timeoutMs)` | Run one command |
| `List<LdlPluginInfo> listModules()` | List modules in this tier's home |
| `LdlServerResult installModule(in ParcelFileDescriptor zip)` | Install a module zip |
| `oneway void installModuleStreaming(in ParcelFileDescriptor zip, ILdlStreamCallback callback)` | Install with streamed output |
| `int toggleModule(String id, boolean enable)` | Queue a module enable or disable |
| `int removeModule(String id)` | Queue a module removal |
| `int restoreModule(String id)` | Restore a removed module |
| `LdlServerResult runModuleScript(String id, String script, long timeoutMs)` | Run a module script |
| `oneway void runModuleScriptStreaming(String id, String script, long timeoutMs, ILdlStreamCallback callback)` | Run a script with streamed output |
| `int runIgniter()` | Apply the queued module changes |
| `int runIgniterFor(int uid)` | Apply the queue for one uid |
| `byte[] readWebroot(String id, String path)` | Read a module webroot file |
| `byte[] readModuleFile(String id, String path)` | Read a module file |
| `int openShellSession(String shellCommand, ITerminalCallback callback)` | Open a PTY session |

The interface comment states that all commands run at the server's own uid, 2000 for shell or 0 for root, and that the server never escalates.

## Streaming callback

`server/ILdlStreamCallback.aidl`:

```aidl
oneway void onStdout(in String chunk);
oneway void onStderr(in String chunk);
oneway void onFinished(in LdlServerResult result);
```

`onFinished` is always the last callback and is called exactly once.

## Terminal callback

`server/ITerminalCallback.aidl` receives PTY output and exit events for a shell session opened with `openShellSession`.

## Shell provider interface

`common/shell/ILdlShellService.aidl` is the interface other apps bind to on `LdlShellService`.

| Member | Purpose |
|---|---|
| `int getVersion()` | Provider API version, currently 1 |
| `boolean isAvailable()` | Whether the shell tier is running |
| `int getAuthorizationStatus()` | Status for the calling package |
| `boolean requestAuthorization(ILdlAuthCallback callback)` | Ask the user for a grant |
| `LdlShellResult execute(String command, long timeoutMs)` | Run one command as uid 2000 |
| `void executeAsync(String command, long timeoutMs, ILdlExecCallback callback)` | Run one command with a callback |
| `void revokeAuthorization()` | Drop the calling package's grant |

An unauthorized caller receives `EXIT_UNAUTHORIZED` at once. See [Security model](../architecture/security-model.md) for the status values and the grant model.

## Parcelables

| Parcelable | Fields |
|---|---|
| `LdlServerInfo` | Server tier and identity |
| `LdlServerResult` | Exit code, stdout, stderr |
| `LdlPluginInfo` | Module id, name, version, and tier tag |
| `LdlPluginProp` | One `module.prop` key and value |
| `LdlShizukuGrant` | Per-UID Shizuku grant state |
| `LdlShellResult` | Shell provider command result |

## Related

- [Shell execution](../architecture/shell-execution.md)
- [Security model](../architecture/security-model.md)
- [Constants](constants.md)
