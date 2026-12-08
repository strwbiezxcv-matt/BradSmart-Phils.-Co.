# BradSmart Phils. Co. Quotation Maker

Offline electrical quotations with workbook-based pricing, immutable saved quotes,
customer PDF/print export and an append-only quotation status tracker.

The seven-step document upgrade adds the source breaker grid, complete calculation
details, saved headers, the JECO PDF format and immutable revisions. Start with the
[seven-step setup and operation guide](SEVEN-STEP-GUIDE.md), including annual
quotation references, delivery dates, and the explicitly approved NEMA 4X correction.

## Setup

Use Node **22.13 or newer**, including built-in `node:sqlite`. No npm install, build
tool, CDN, external font or runtime dependency is needed.

```powershell
$env:ADMIN_PASSWORD='choose-a-long-password'
node server.js
```

Open `http://localhost:3000`. `ADMIN_PASSWORD` creates the administrator only on the
first run. If omitted, a random initial password is printed. It does not change an
existing password. `start.cmd` also supports VS Code's local Node runtime. `PORT`
changes the listening port; `DB_FILE` selects a database (default `quotes.db`).
Restart the server and reload the browser after applying source updates.

The August 12, 2026 workbook update brings in the revised BRADSMART commission
divisor, cable-tray defaults and material rate, and the complete breaker catalog.
On first startup with an older database, the app creates a consistent backup
before adding missing workbook catalog rows and updating the former commission
default. Saved quotations keep their original prices.

## Architecture and offline operation

- `public/engine.js` is the shared browser/Node UMD entry point. Existing enclosure,
  pullbox, special fabrication, line and standard panel calculations are preserved.
- `workbook-runtime.js` interprets imported address-keyed formulas in
  `workbook-data.js`. `workbook-calculators.js` supplies workbook inputs/results.
  Rates and coefficients remain in their original source cells/configuration.
- `app.js` uses native ES modules. `public/modules/` separates formatting,
  IndexedDB/state, API/outbox, schemas, validation, fields, cards, views and status.
  UI callbacks avoid circular imports. Former console/test/PDF hooks remain.
- `ui.js`, `motion.js` and `style.css` handle the collapsible left sidebar,
  light/dark presentation, focus, responsive layout and reduced-motion behavior.
  Sidebar preference uses localStorage `sb`.
- `pdf.js` and `pdf-layout.js` form a local PDF 1.4 writer with base-14 metrics. It exports saved
  snapshots without repricing. Queued local snapshots are explicitly PROVISIONAL.
  Internal costs and quotation status are excluded. Document defaults and saved
  settings snapshots supply the terms; filenames begin `BradSmart-`.
- `server.js` retains authoritative repricing, authentication/RBAC, immutable quote
  snapshots, audit and UUID idempotency. Client prices are ignored. Existing routes
  and original quote triggers are unchanged; status and document/revision storage
  and v2 endpoints are additive in `server-extensions.js`.
- `sw.js` caches every module/asset. IndexedDB retains bootstrap data, drafts and
  the existing UUID outbox. Reconnect sends queued quotes to the same server save
  route. Status caches are user/quote-specific; status writes are not queued offline.

Administrators maintain inventory/configuration and change status. Standard users
generate quotations and read/export their own quotes/status. Ownership is checked
by the server for both quote detail and status history.

## Dimensions and workbook cells

Visible dimensions require a finite number greater than zero. Invalid lines show
`--`, contribute zero to totals and disable Save. The validation summary focuses the
first invalid field. Values update through calc()/totals() without replacing inputs.

| Calculator | Workbook inputs | Price / output cells |
|---|---|---|
| Enclosure/TTC | ENCLOSURE D9:D11 (W/H/D) | K9 |
| Pull box/wire gutter | PULLBOX D12:D14 (H/W/D) | K12 |
| Special fabrication | SPECIAL FABRICATE C4:C5 (H/W); no depth | C17 |
| PANELBOARD/ATS/MTS/ECB | Per-profile B5/B8, C12:C14; main row 19, branches 21:38 | L12; E59 before rounding, except SYNCHRONIZING E60 |
| Cable tray/wireway/raceway | CABLETRAY B2/B4, C10/C11/C12, B6, I2/I4/I6/I8, M14, K36 | F42 (body), AL28/AU28/AZ28/BI28/BI50/BI71 (components) |
| Breaker/busbar gutter | MC_BREAKER_BUSBAR selectors and breaker rows | O6/O10/O14 |
| Accessory/breaker line | Existing source/catalog price and quantity; no dimensions | Existing shared line rule |

Panel `input.size={h,w,d}` replaces only the corresponding C12/C13/C14 cells.
Missing/null/empty engine values retain source standards. An explicitly cleared
editor field remains invalid until completed/reset. Standard fields follow rating
and breakers; custom fields persist. Results expose `dims.standard`, `dims.used`,
`dims.customized` and legacy `dims.H/W/D`. Smaller custom values warn but do not block.

Cable W/H stay `input.w/h` (C10/C11). Legacy `input.length` stays I11, stock length.
New `input.size.length` replaces **C12**, the actual shape cut length; no other
formula is rewritten. Without an override C12 retains its lookup. New editors use
`size:{}` for active-field validation. `dims.active` is traced from the workbook's
selected formula branches, so only dimensions used by the selected component are
shown. This preserves legacy saved-input semantics and avoids UI pricing formulas.

B.I. remains removed from quotation choices. Historical quotes and original data
retain it, so oracle tests can still exercise source B.I. cases. Missing/zero-price
options stay unavailable. The August workbook supplies a price of PHP 1,560
for CABLETRAY AE18 (G.I. 1.0 mm). Source errors are recorded separately from
numeric oracle comparisons.

## Status tracker

`public/quote-status-config.js` contains the extensible status list, default and
`changeRoles:['admin']`. **Permission assumption: only administrators change status.**
Restart/reload after editing these shared constants.

`quote_status_history(id,quote_id,status,note,user_id,at)` is created using
`CREATE TABLE IF NOT EXISTS`. UPDATE/DELETE are rejected by its own append-only
triggers. Latest status is selected by increasing ID. Quotes with no entry read as
Pending. Status append and audit entry are committed together. No quote/item is updated.

- `GET /api/quote-statuses`: latest status for admin-visible or owned quotes.
- `GET /api/quotes/:id/status`: owned/admin-visible timeline.
- `POST /api/quotes/:id/status`: configured-role status/note append plus audit.

History has chips and a status filter; detail shows author/time/note. Changes are
optimistic with rollback on error. Offline status is cached and read-only. It never
appears in the customer PDF. Logout clears the old detail view so another login
cannot inherit the previous account's open quotation screen.

## Verification

```powershell
npm test
npm run test:improvements
npm run test:panels
npm run test:pdf
```

Browser tests use temporary databases/profiles, never the normal quote database.
They use local Edge and built-in Node WebSocket/CDP. For Chrome:

```powershell
$env:PDF_TEST_BROWSER='C:/Program Files/Google/Chrome/Application/chrome.exe'
node test_pdf_browser.js
```

`test_engine.js` must end in **ALL MATCH**. Panel fixtures contain 2,952 independent
LibreOffice cases. `test_status.js` checks audit, ownership, permissions, append-only
triggers and exact reconstruction of pre-existing server routes. The improvement
E2E test covers seven profiles and 24 responsive/theme/reduced-motion/contrast modes.
PDF tests download real saved/provisional files and open the native browser reader.

Strict structure/text checks use the existing test-only Python/pypdf:

```powershell
tools/pdf-qa-python/python.exe tools/check-pdfs.py
tools/pdf-qa-python/python.exe tools/check-browser-pdfs.py
```

## Independent LibreOffice oracle

The runner copies the supplied workbook, uses an isolated headless profile, disables
macros/link updates, changes original cells and reads original outputs. It never
saves the source or uses JS prices as reference values.

```powershell
& 'C:/Program Files/LibreOffice/program/python.exe' tools/panel-oracle.py 'C:/Users/jramv/Downloads/playground sample.xlsx' fixtures/panel-inputs.json fixtures/panel-oracle.json
node tools/prepare-cable-cases.js
& 'C:/Program Files/LibreOffice/program/python.exe' tools/panel-oracle.py 'C:/Users/jramv/Downloads/playground sample.xlsx' fixtures/cable-inputs.json fixtures/cable-oracle.json
node test_panel_sizes.js
node test_cable_oracle.js
```

`--resume` requires the same source hash and identical input-case prefix. The cable
generator defaults to the complete representative-material option matrix plus
separate targeted width/height/length boundaries: all three products, all eight
source item labels, and every Q107:Q131 threshold at -1/exact/+1 (including 99/100/101).
The separate full Cartesian runner covers all 3,110,400 combinations with bounded
memory. Every case has an independent Calc result. Gzip JSONL fixtures and CSV
comparison tables are stored per worker in `improvement-delivery/cartesian/`.
`plan.json` defines every axis and maps each numeric case index to its inputs.
Source errors are distinguished from numeric comparisons, never replaced with rates.

```powershell
node tools/cable-cartesian-plan.js
node tools/run-cable-cartesian.js --workers 6
# Replay all independent fixtures against the current shared engine, without Calc:
npm run test:cartesian
```

The runner owns isolated workbook copies/LibreOffice profiles, sends only changed
inputs, caches source standard lengths by product/shape/physical dimensions, and
reads the original result ranges in batches. Each worker verifies its exact arithmetic
progression of case indices, preventing missing/duplicate cases. No reference price
is generated from the engine. Reports state the actual completed counts.

Per-profile source exceptions remain intact: MCP/LCP +500/+300/+150 size offsets
and /0.94 intermediate divisor; SYNCHRONIZING constant standards and E60 chain.
The prior panel cell appendix records exact row inconsistencies. Cable tray quotes
use the selected component's workbook subtotal. The body uses the red F42 row
immediately above COST COMPUTATION.

## Backup and migration

```powershell
node tools/backup-db.js
node tools/backup-db.js backups/before-status-update.db
```

SQLite `VACUUM INTO` makes a consistent snapshot including committed WAL data and
refuses to overwrite a destination. Copying just `quotes.db` while running can miss
WAL contents. Keep a tested backup on another device too.

Document migration first makes a consistent timestamped backup and then adds the
header/settings/counter/client columns and missing catalog rows. It is idempotent.
Status migration runs automatically and additively at server startup; old quotes
become Pending through the query default. `migrate.js` remains the existing optional
reporting migration. Test updates against a backup. For restore, stop the server
and restore a tested database backup, handling its WAL/SHM files together while
stopped. Never weaken quote immutability triggers. Export status history before
downgrading to a version that does not display it.

## Add a product type

1. Identify the actual workbook input/output cells and exact formulas. Retain
   address-keyed source data/config; do not invent rates or normalize inconsistent rows.
2. Add a shared calculator and independent oracle fixtures without changing existing
   outputs. Return dimensions/dependencies and calculation-detail metadata.
3. Add a schema in `modules/products.js`; reuse fields, validation and cards.
4. Add a customer-only description from the saved result, excluding internal costs.
5. Test authoritative server pricing/offline save, register assets in the service-worker
   SHELL, bump its cache version and rerun the original checks.
