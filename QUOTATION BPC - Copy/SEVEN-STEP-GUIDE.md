# BradSmart quotation documents, breaker grid and revisions

This update implements the seven-step request using the final **wordmark-only**
BradSmart logo and the supplied JECO quotation as the document reference. The
sidebar, existing calculators and original endpoint implementations are retained.
The one approved pricing correction is described below.

## Start and upgrade

Use Node 22.13 or newer, with built-in SQLite. There are no runtime packages to
install, no build step, and no remote fonts or assets.

```powershell
$env:ADMIN_PASSWORD='choose-a-long-password'
node server.js
```

`start.cmd` also supports VS Code's bundled Node when Node is not on PATH. Open
`http://localhost:3000`. The password variable creates the first administrator;
it does not reset an existing account. `DB_FILE` selects another database and
`PORT` changes the port. Restart the server and reload after installing this update.

On first startup, the document migration creates a consistent timestamped SQLite
backup before changing the schema or adding catalog rows. The backup includes
committed WAL transactions and is integrity checked. Its location is recorded in
`document_migrations`. If backup or migration fails, the migration rolls back.
Subsequent starts do not insert the source rows again.

New quotations use the quotation year and a sequence starting at 001, such as
`2027-001`. The annual counter skips issued references and runs separately from
the old BPC/J counter. Administrators can set the next unused sequence in
**Document settings**. Revisions keep the original saved reference and receive
Rev. 1, Rev. 2, and so on.

## Breakers and calculation details

ATS, PANELBOARD, MTS and ECB show one main row and 18 branch slots, matching source
row 19 and rows 21–38. ECB uses RATING. Model search includes the full catalog,
AT/AF and series. Catalog fields are read-only, main quantity is 1, and branch
quantities are editable. Clear, Tab, Enter and arrow keys work within the grid.
The grid scrolls inside its container; its fixed columns do not widen the page.
Only this grid uses the requested `#DCE3F2` computed-cell shade.

Computed columns and the summary come from `result.breakerGrid`; the browser does
not calculate the breaker, busbar or lug prices. Unknown models block saving.
Unpriced models have a visible warning and require confirmation before saving.
The full source contains **2,621 catalog rows**, including **261 absent list
prices** and **18 rows with zero list and net prices**. Model duplicates and source ordering are retained. An administrator can
set an unpriced model's list/net price in the catalog.

The legacy catalog table has NOT NULL price columns. Its existing rows are never
overwritten during migration. Missing source rows are inserted with their source
net value of zero; a new sidecar stores the absent list price as SQL NULL. The v2
bootstrap exposes that price as JSON null and marks it unpriced. An explicit admin
price update clears the active warning without rewriting the original source data.

Every calculator returns `lines` containing labels, source cells, quantity, unit
cost and amount, including zero rows and the subtotal/divisor/rounding chain.
The **Calculation details** table uses those engine values directly. These
internal details never appear on a customer document.

## Quotation headers and documents

The quotation includes date, client, project, Attn, delivery address, quotation of,
note, delivery timeline, validity days, closing note and discount. Client TIN,
email and telephone are editable by administrators. Each new saved document has
immutable header, client-details and document-settings snapshots alongside its
immutable quote and item rows.

Select a **Delivery date** in the calendar to show the number of working days
from the quotation date on the saved quote and PDF. The count starts on the
next day and includes only Monday through Friday. Clear the calendar date to
use the manual delivery timeline.

`describeItem(item, engineResult)` in `public/describe-item.js` is the shared pure
description function used by cards, saved details and PDF/print. Panel paragraphs
come from the exact source description cells. Schedules include quantity, AT/AF,
pole, voltage, KAIC, type and model; non-panels show the dimensions actually used.
The panel unit defaults to `assy`; other units can be entered per line.

The local PDF 1.4 writer reproduces the reference's wordmark/contact header,
client/reference/NOTE blocks, item/schedule table, accounting amounts, colored
totals, closing note, VAT label, terms, technical standards and signature table.
It uses only Helvetica, Helvetica-Bold, Times-Roman, Times-Bold and Times-Italic.
Amounts use PHP, avoiding unsupported base-font peso encoding. An item is kept
intact across pages; an item too large for a page produces a clear export error.
Continuation pages repeat the table header, and all pages have Page X of Y.

Print pages are produced from the same drawing/layout operations as the PDF.
Both use saved prices, quantities and total, with no repricing. Offline queued
documents are PROVISIONAL until accepted by the server. Filenames use
`BradSmart-<reference>[-R<n>].pdf`.

Document settings contains the editable customer terms, contact/signature text,
form code, and optional partner/signature images. Only uploaded JPEG images are
included; PNG is rejected with a conversion message. Each JPEG is limited to
256 KB and its dimensions are checked by the server. Partner badges and signatures
from the reference are not bundled. Later settings changes do not alter an already
saved document's settings snapshot.

## Revisions and offline conflicts

Edit / Revise loads all saved fields, items, sizes and breakers into a new draft.
A revision reason is required. Saving inserts a new quote and new items; it never
updates the original. The current engine and price list reprice the revision.
A changed price-config hash produces a warning and old/current unit-price table.

History groups revision chains by reference. Older records are marked Superseded
by query, retain their own status and PDF, and offer Revise latest instead.
Comparison uses stable line identities to distinguish additions, removals and
changes without treating every later line as changed after a deletion.

Only the latest revision may be revised. A transaction checks the chain before
insertion; a new insert trigger also protects the legacy save path from stale
parents. Concurrent stale saves return 409. Original immutability triggers remain
unchanged. A standard user can revise their own chain; administrators can revise
any chain, while the root owner retains access and the actual revising author is
recorded separately and in audit.

The existing IndexedDB outbox and UUID idempotency remain. New bodies containing
headers use `/api/v2/quotes`; older queued bodies keep using `/api/quotes`.
Offline revisions retain their parent UUID. A sync conflict remains visible in
History and offers the latest revision; it is never silently overwritten.

## Architecture and source mapping

| Area | Source or storage |
| --- | --- |
| Shared pricing | `public/engine.js`, `workbook-calculators.js`, workbook runtime/data |
| Breaker grid | BRADSMART and profile templates G19:X19, G21:X38; BRADSMART catalog H45:T3168 |
| Schedule | Z20:AG38; voltage AD20:AD38; KAIC AE20:AE38; first-model TYPE lookup AF |
| Paragraphs | Z17 and Z81, Z93, Z97, Z102, Z107, Z111, Z116 in each profile template |
| Panel costs | C12:C14, C17:C34, E23:E59 and rating/type lookup tables |
| Enclosure costs | ENCLOSURE F14:F42, final K9 |
| Pull box costs | PULLBOX F17:F44, final K12 |
| Special fabrication | SPECIAL FABRICATE C8:C17 |
| Cable tray | CABLETRAY D18:F42 and subtotals AL28, AU28, AZ28, BI28, BI50, BI71 |
| Header/revisions | `quote_header`, immutable snapshots; quotes.parent_id remains |
| Settings/counter/catalog source | `document_settings`, `yearly_reference_counter`, `catalog_source_meta` |
| Server extensions | `server-extensions.js`; additive install in original `server.js` |
| Customer document | `document-defaults.js`, `describe-item.js`, `pdf-layout.js`, `pdf.js` |

To add a product, implement the shared calculator and source `lines`, add its UI
schema/defaults and active validation, extend the shared description, add workbook
fixtures and include any new assets in `sw.js`. Never add UI pricing arithmetic.
The server must remain the authoritative repricer.

## Approved correction and reference differences

The original Pullbox NEMA 4X path charged paint while its source selected hairline
finish and charged zero paint. The user explicitly approved correcting this one
pricing bug. A 900 × 600 × 250 mm screw-cover example changes from 33,260 to
**25,990**, matching LibreOffice. Existing saved quote prices remain immutable.
All other existing numeric outputs are preserved. The four required baseline
prices remain 116,555; 16,850; 600; and 8,265.

The sample's ELEV main is 380V but its three-pole A9F84332 branch says 400V. The
workbook produces **380V** for that branch, with the same 10KAIC. There is no
per-row voltage override, so the source result is retained and reported rather
than forcing the sample. The sample PDF has dash prices/totals and cannot supply
numeric prices. Its printed date is November 5, 2026, despite the October filename.

## Verification

```powershell
npm test
npm run test:seven
npm run test:pdf
npm run test:panels
npm run test:improvements
```

`npm test` includes original engine/workbook/API/status tests, panel/cable oracle
fixtures, full source cost/grid/description comparisons, original-output
comparison, header/revision/migration tests and the new PDF template fixtures.
Browser tests use private temporary databases and profiles, not the live database.

The new independent LibreOffice oracle covers **822 cases** and **186,525 cell/text
comparisons**, with zero mismatches after the approved fix. It includes every
ATS/MTS/ECB/PANELBOARD rating at 230/400/480V, 1/2 cubicles, NEMA 12/3R, with/without
breakers, other profiles and manual/component calculators. The detail contract
checks 43,771 rows and 1,639 source subtotal groups. Original-output comparison
checks 143,640 existing values and allows only the four approved NEMA 4X cases.

See `engine-delivery/README.md` for exact oracle regeneration commands and complete
source quirks. `engine-delivery/details-oracle-results.csv` is the per-cell table.
The prior full cable Cartesian references are replayed against the final engine;
their plan, independent oracle streams and compressed result tables remain in
`improvement-delivery/cartesian/`. See the final verification report for counts.

PDF QA includes strict pypdf checks, actual browser downloads, and pdftoppm raster
comparison with the reference. The six sample panels contain 26 schedules; the one
voltage difference above is deliberate. Adobe Reader direct compatibility remains
unverified; no Adobe pass is claimed.

For a manual consistent backup, run `node tools/backup-db.js backups/before-update.db`.
For restore, stop the server and restore a tested database backup, handling any
WAL/SHM files consistently while stopped. Keep the new sidecar tables when moving
the database; they contain the saved headers, references and settings snapshots.
