# Security model

LDL Ultimate runs commands under the device's own shell or root identity and lends that privilege to other apps through two surfaces. Every surface checks the caller before acting.

## Trust boundaries

| Boundary | Who may cross it | Check |
|---|---|---|
| `LdlServerProvider` | uid 2000 and uid 0 only | Calling UID must equal the shell or root UID |
| `LdlShellService` (shell provider) | Apps granted by the user | Per-calling-package authorization |
| Shizuku surface | Apps granted by the user and allowed by the Shizuku permission flow | Per-UID grant, served by the tier's server |
| Module install | Signed zips | RSA signature over `META-INF/ldl_sig` |
| Cloud API | The app | AES-256-CBC payloads over HTTPS |

## The shell provider

`LdlShellService` is an exported Binder service. Binding is open on purpose. Authorization happens per call, so an unauthorized caller gets `STATUS_UNAUTHORIZED` instead of being turned away at bind time.

`ShellAuthManager` stores grants by package name. A package name survives reinstalls and UID changes, so a grant stays attached to the app the user chose. LDL Ultimate's own package is always granted.

| Status | Value | Meaning |
|---|---|---|
| `STATUS_UNAUTHORIZED` | 0 | No grant |
| `STATUS_PENDING` | 1 | The user has not answered yet |
| `STATUS_GRANTED` | 2 | The user granted access |
| `STATUS_DENIED` | 3 | The user denied access |

An authorized caller runs one command over the wireless ADB shell as uid 2000. The provider never returns root output. It allows at most four concurrent commands. Status and binding are open; every command is authorized.

The provider is available only while the shell tier is running. It exposes `execute`, `executeAsync`, `requestAuthorization`, `revokeAuthorization`, `getAuthorizationStatus`, `getVersion`, and `isAvailable`.

## Shizuku compatibility

Apps written against the Shizuku API can be served by LDL Ultimate instead of a real Shizuku install. `LdlShizukuService` in the server implements the Shizuku Binder protocol.

- **Shizuku Compat** in Settings turns the surface on.
- A Shizuku-API app must declare the Shizuku API permission to be served.
- Grants are stored per UID. The user grants or revokes them in the Apps tab under **LDL access**.
- On the root tier, granted apps get root. On the shell tier, they get shell access only, and the Settings screen says so.

## Granting access to an app

The **LDL access** toggle in an app's detail page updates both grants together: the shell provider grant and the Shizuku grant. If either write does not stick, the screen reports it and does not claim success.

## Cloud API

The update and device-binding calls go to `https://store.lovedolove.qzz.io` over HTTPS. Request and response payloads are encrypted with AES-256-CBC before they leave the app. The keys come from build configuration and are not in source.

## Module signatures

A module zip carries `META-INF/ldl_sig`, a Base64 `SHA256withRSA` signature checked against a public key embedded in the app. A zip without a valid signature is rejected. The install runs in an environment marked by `LDLLIB`, and modules can refuse to run outside it.

## Related

- [Module system](module-system.md)
- [Shell execution](shell-execution.md)
- [Settings guide](../guide/settings.md)
