# Editor Pro

Editor Pro reads and edits Android system settings, Android properties, Java properties, and environment variables. System, Secure, and Global tables need the Shell or Root tier.

## Tables

The editor has six tabs.

| Tab | Table | Editable |
|---|---|---|
| System | System settings | Yes |
| Secure | Secure settings | Yes |
| Global | Global settings | Yes |
| Props | Android properties | No |
| Java | Java properties | No |
| Env | Environment variables | No |

System, Secure, and Global load in one `dumpsys settings` call on the Shell or Root tier, with `settings list --user 0 <table>` as a fallback. The app reuses a settings read for 3 seconds across tab switches. Props reads Android properties in the app and falls back to `getprop` through the tier when the app's property list is empty. Java and Env read the app process's Java properties and environment variables.

## Search and sort

Type in the search box to filter the current table. Search matches keys and values. Results are ranked in this order: exact key, key prefix, key segment, key substring, and value match. A key segment starts after `_`, `.`, or `-`.

Open the **Sort** menu to sort by name, by recently changed, or by favorites first. Sorting applies when the search box is empty. **Recently changed** puts keys you changed in the current table during this session first, most recent first.

The **Favorites** action in the toolbar shows or hides favorites only. Favorites are stored on the device.

The toolbar subtitle shows the key count, the tier that runs writes, and whether the current table is writable. When a filter is active, the count reads `X of Y keys`, such as `12 of 1,234 keys`.

## Check write access

For System, Secure, and Global, Editor Pro probes write access for each table. The probe writes a key's current value back and reads it back through the same Shell or Root runner that real writes use. The toolbar shows the tier that ran the probe, such as `Root · writable`, `Shell · not writable`, or `No privileged tier · not writable`.

The app caches the result per table. It probes the table again when you tap **Refresh**, pull to refresh, or the privilege tier changes. Props, Java, and Env show `Read-only table`.

## Edit, add, and delete

Tap a setting to open the edit sheet. The sheet shows the key and its value, with the value selected. Tap **Save**. If the value did not change, the app closes the sheet and reports **No changes**.

- Edit: enter a new value in the edit sheet and tap **Save**.
- Add: tap the add button and enter a key and value. Keys cannot contain spaces or `=`.
- Delete: tap **Delete** in the edit sheet, or swipe left on a row in an editable table, and confirm the dialog.

The app writes through the Shell or Root tier, reads the key back from the device, and checks the result. A failed write shows `Failed: <reason>`. If a save does not stick, the app restores the previous value and reports the value the device kept.

Each successful change goes on the in-memory undo stack and stays there until the app closes. Use **Undo** in the toolbar or the **Undo** action on the deletion snackbar to reverse the latest change. The stack keeps up to 50 operations. If an undo fails, the app shows the error and puts the operation back on the stack.

Sensitive keys carry a `sensitive` badge. The edit sheet warns before a change and says the change can break device behaviour and that the previous value stays available for undo until the app closes. The delete dialog warns that removing a sensitive key may break device behaviour. Sensitive keys include `android_id`, `adb_enabled`, `mock_location`, `accessibility_*` keys, and keys with `lock_screen` or `lockscreen` in the name.

## Copy, values, and favorites

Rows show the key, value, and a type badge: `int`, `bool`, `float`, `str`, or `null`. A null value displays as `(null)` and means the key exists with no stored value. It is different from an empty string and from the stored text `null`.

Tap the copy icon on a row to copy its value. Long-press a row to open a menu with **Copy key**, **Copy value**, **Copy key=value**, and **Add to Favorites** or **Remove from Favorites**. The edit sheet has the same copy actions. Copying a null value reports `Value is null`.

## Import and export

**Import** appears on editable tables. It accepts three formats:

- JSON exported by Editor Pro
- A shell script with `settings put` and `settings delete` lines
- `key=value` lines

JSON or shell lines for another table are rejected with an error. A JSON `null` or a `settings delete` line removes an existing key during import. Lines starting with `#` or `[` are skipped.

Before writing, the app shows a preview with added, updated, and unchanged counts and up to 20 changed lines. Tap **Apply** to import. The app skips unchanged values, runs each change through the verified write path, and reports the imported count and the first three failures.

**Export** opens a dialog for the current table with **JSON** and **Shell script**. Export writes the full table, not the filtered view. JSON includes `_settings_type` set to the table key. Files are saved to `Downloads/SetEdit/` on Android 10 and later, or the app's `exports/` folder on older versions. File names use the table key and a timestamp, such as `SetEdit-system-20261220-163000.json` or `.sh`.

## Requirements

- System, Secure, and Global reads, writes, and write-access probes need the Shell or Root tier.
- Props, Java, and Env load read-only. Props falls back to `getprop` through the tier when the app's property list is empty.
- Without a tier, System, Secure, and Global show `Could not load table: ...`. Writes show `Failed: <reason>` or the refusal reason.
- Props, Java, and Env hide the add button, **Import**, **Save**, and **Delete**.

## Related

- [Shell execution](../../architecture/shell-execution.md)
- [Privilege tiers](../privilege-tiers.md)
