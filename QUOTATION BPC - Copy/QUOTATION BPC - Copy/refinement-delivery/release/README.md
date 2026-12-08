# Bradsmart Phils Co
The missing workbook calculators are implemented. See [WORKBOOK_IMPLEMENTATION.md](WORKBOOK_IMPLEMENTATION.md) for supported options, preserved workbook quirks, admin pricing and verification.

On this Windows machine, double-click `start.cmd` to start the server. It uses Node when installed, with the local VS Code Node runtime as a fallback. Open http://localhost:3000. Keep the command window open while using the app.

Requires Node >= 22 (built-in SQLite, no npm install).

    node server.js                      # http://localhost:3000
    ADMIN_PASSWORD=... node server.js   # set first admin password (else printed once on first run)
    node test_engine.js                 # verifies engine vs Excel cached values

First run seeds the DB from seed.json (made by seed_extract.py). Admin creates Standard Users in the Users tab.
Works offline after first login. Serve over HTTPS in production.

## Optional reporting migration in VS Code

The app works **with or without** this migration. `migrate.js` adds queryable virtual
dimensions and a reporting view; it does not change pricing, stored quotation JSON,
API routes, login, roles or the immutability triggers. Use a Node release that supports
the app's built-in `node:sqlite` (Node 22.13 or newer; the local checks used Node 24).
No npm installation is required.

1. In VS Code, choose **File → Open Folder** and open the folder containing
   `server.js`, `migrate.js` and `quotes.db`.
2. Open **Terminal → New Terminal** with <kbd>Ctrl</kbd> + <kbd>&#96;</kbd>. Stop the running app with
   **Ctrl+C**, and close database viewer connections before manual copying/restoring.
3. Back up the current database. These PowerShell commands preserve the main file
   and any remaining WAL/SHM sidecars together in a timestamped folder:

   ```powershell
   $quoteDb = if ($env:DB_FILE) { [IO.Path]::GetFullPath($env:DB_FILE) } else { Join-Path (Get-Location) 'quotes.db' }
   $manualBackup = Join-Path (Split-Path $quoteDb) ('backups\manual-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
   New-Item -ItemType Directory -Path $manualBackup -Force | Out-Null
   foreach ($file in @($quoteDb, "$quoteDb-wal", "$quoteDb-shm")) {
     if (Test-Path -LiteralPath $file) { Copy-Item -LiteralPath $file -Destination $manualBackup }
   }
   ```

4. Run the migration:

   ```powershell
   node migrate.js
   ```

   For a custom database, first set `$env:DB_FILE` to its full path, just as for
   `server.js`. The default is `quotes.db` beside `migrate.js`.

   The script takes an additional consistent SQLite snapshot named
   `quotes.backup-<UTC timestamp>-<pid>.db` before creating migration objects.
   Unlike copying only the live `.db` file, this snapshot includes committed WAL
   data. Retain the printed path. Migration 1 is transactional; errors roll back
   its DDL and version record. Repeating the command reports **already applied**
   and reruns verification, without creating another backup or version record.

   Expected PASS lines cover backup creation, virtual dimensions/view/indexes,
   integrity, foreign keys, unchanged pre-existing table row counts and both
   original triggers still blocking UPDATE. The new `schema_migrations` table
   necessarily contains the version record; it is not a pre-existing business table.
5. Open VS Code's **Extensions** panel with **Ctrl+Shift+X**, search for
   **SQLite Viewer**, and install/enable your chosen SQLite Viewer extension.
   Open `quotes.db` in that viewer, refresh the schema if it was already open,
   and browse **v_quote_lines**. Check `h_mm`, `w_mm`, `d_mm`, `qty`, `unit_price`
   and `line_total`. A missing dimension stays NULL, including depth on special
   fabrication and all dimensions on accessory-only lines. `line_total` is the
   stored quantity × stored unit price before the quote-level discount.
6. Restart the app with `node server.js` or `start.cmd`. Existing quotes and
   revisions continue to use the same server and pricing engine. Reload the PWA
   to activate the updated offline assets.

If `node` is not on PATH on this machine, the existing VS Code Node runtime can
also run the script from PowerShell:

```powershell
$env:ELECTRON_RUN_AS_NODE = '1'
& "$env:LOCALAPPDATA\Programs\Microsoft VS Code\Code.exe" migrate.js
```

### Roll back by restoring the snapshot

Stop the app and close SQLite Viewer connections. Restoring a backup restores its
point-in-time data, so preserve the current files if quotes were added afterward.
Replace the example backup path below with the actual path printed by the migration:

```powershell
$quoteDb = if ($env:DB_FILE) { [IO.Path]::GetFullPath($env:DB_FILE) } else { Join-Path (Get-Location) 'quotes.db' }
$restoreFrom = 'C:\path\to\quotes.backup-<timestamp>-<pid>.db'
if (!(Test-Path -LiteralPath $restoreFrom)) { throw 'Choose an existing migration backup first.' }
$rollbackSafety = Join-Path (Split-Path $quoteDb) ('backups\before-restore-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
New-Item -ItemType Directory -Path $rollbackSafety -Force | Out-Null
foreach ($file in @($quoteDb, "$quoteDb-wal", "$quoteDb-shm")) {
  if (Test-Path -LiteralPath $file) { Move-Item -LiteralPath $file -Destination $rollbackSafety }
}
Copy-Item -LiteralPath $restoreFrom -Destination $quoteDb
```

This keeps old sidecars away from the restored snapshot and retains the previous
database files in the safety folder. Restart the app. No engine/server rollback is
needed; the migration is optional. For a manual backup instead of the SQLite snapshot,
restore its `.db` and matching saved sidecars together while all connections are closed.

## Design and motion

Controls use 2–4px corners, narrow system headings, monospace dimension labels,
hairline borders and red rules. Motion is presentation-only: page entry (160ms),
item entry/exit and layout movement (160–200ms), number feedback (180ms), invalid
field feedback (200ms), and a clipped SVG check reveal (200ms). All animated
properties are transform/opacity. Width/height changes update immediately; transform
effects provide the requested expansion/collapse impression without animating layout.
Values are never interpolated or delayed. Reduced-motion disables these effects.

## Verification commands

```powershell
node test_engine.js
node test_migrate.js
node test_refinement.js
```

The migration tests use temporary fixtures and an isolated snapshot of the existing
database. The browser test uses an isolated profile/database and checks the app after
migration. The live database is not migrated automatically by these test commands.
