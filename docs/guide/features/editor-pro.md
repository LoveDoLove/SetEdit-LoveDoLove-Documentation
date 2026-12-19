# Editor Pro

Editor Pro browses and edits Android settings. Reads happen inside the app. Writes need the Shell or Root tier.

## Tables

The editor shows six tables.

| Table | Editable |
|---|---|
| System | Yes |
| Secure | Yes |
| Global | Yes |
| Android properties | No |
| Java properties | No |
| Environment | No |

Switch tables with the table selector at the top of the screen.

## Find a setting

Type in the search box to filter the current table. Star a setting to add it to **Favorites**. Favorites are kept on the device.

## Edit, add, and delete

- **Edit**: tap a setting, enter the new value, and save. The app reads the value back from the system. If the write did not stick, it reports **Failed**.
- **Add**: create a key and value in an editable table.
- **Delete**: confirm the dialog. The app removes the setting from the table and offers **Undo**.

## Copy and export

Each setting offers **Copy Key**, **Copy Value**, and **Copy Key=Value**. The table menu exports the current list as JSON or as a shell script.

## Requirements

Reading settings and properties works without a tier. Saving, adding, and deleting settings need Shell or Root access. Without a tier the editor shows the read-only tables and refuses writes.

## Related

- [Shell execution](../../architecture/shell-execution.md)
- [Privilege tiers](../privilege-tiers.md)
