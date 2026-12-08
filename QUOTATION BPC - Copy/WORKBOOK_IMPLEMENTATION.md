# Workbook calculators

Pricing source is `Panel Board -_AUGUST 12, 2026 - SCHNEIDER, HIMEL, LS.xlsx`. The SHA-256 is embedded in `public/workbook-data.js` and new workbook calculator results. The import reads worksheet data and formulas without running workbook code or opening links.

## Available calculators

- Panel / ATS / MTS / ECB: BRADSMART, MCP, LCP and SYNCHRONIZING profiles. Rating choices and formulas come from each original sheet. The workbook's duplicate lookup keys retain first-match behavior.
- Breaker / busbar gutters: choose the breaker gutter, busbar gutter or their combined price; up to 14 breaker rows. The missing PANELBOARD sheet link stays excluded; add a panel as a separate quote item.
- Cable tray, wireway and raceway: ladder, solid bottom and solid bottom with rung; all eight shapes; all four finishes; cover, separator, perforated/wiremesh, hanger dimensions and stopper/hinged/pivot options. Body, cover, connector, hanger, end cap and stopper can each be quoted as a line item.
- Panel descriptions evaluate the original Z17 sentence selection and the profile's shifted quotation text rows. Saved descriptions are printed from the immutable saved result.

## Calculation and configuration

`workbook-runtime.js` interprets a deliberately limited spreadsheet expression language without `eval`. It implements lazy IF/IFERROR, first-match VLOOKUP, LOOKUP, SUM, ROUND, CEILING.MATH, SQRT, concatenation and internal INDIRECT. It does not load external links. Shared formulas are expanded at build time, respecting absolute references and strings. Repeated-colon ranges use their rectangular bounds, matching the documented workbook quirk.

The compiled workbook contains approximately 400 KB of pricing formulas and lookup tables, not the duplicated full breaker catalogs. Selected catalog rows supply the breaker input cells. The same engine files execute in the browser and the Node server; the server resolves catalog IDs against SQLite before calculating.

Admins can edit imported scalar prices, rates and formulas in **Workbook rates**, or through the existing pricing JSON editor. Overrides are stored as `pricing.workbook.PROFILE.CELL`. A formula uses `{ "formula": "0.2*E47" }`; a scalar uses a JSON number. Reset removes the override. These edits pass server-side validation and enter the audit log. BRADSMART plates continue to use the existing SQL Plate inventory; MCP/LCP/SYNCHRONIZING and the gutter/tray sheets retain their own workbook price tables in pricing configuration. Overrides have precedence over the imported tables.

The existing BRADSMART `pnl` settings still control its named fabrication rates and selling divisor. Use Workbook rates for the new profiles and type-specific cost formulas. Do not change a derived amount unless deliberately replacing its formula.

Every new result includes the workbook fingerprint and evaluated intermediate cells. The server stores authoritative normalized breaker inputs, engine version, a hash of config/plates/catalog/CT data, full result and selling price. Quote and item records reject UPDATE and DELETE; revisions create new records.

## Workbook behavior preserved

- MCP/LCP add 500/300/150 mm to their H/W/D calculations. These offsets were absent from the supplied summary.
- SYNCHRONIZING retains its fixed sizing/body formula and its different cost chain.
- New profile defaults reproduce the actual workbook samples. This includes **PHP 16,812.64** in other accessories for MCP and **PHP 587,400** for SYNCHRONIZING, before their accessory markup. Review the visible Other accessories amount when starting a quote.
- BRADSMART E58 uses a commission divisor of **0.70**. The cached sample price at L12 is **PHP 8,855**.
- The cable-tray sample uses G.I. 1.5 mm with separator and perforated construction left blank. The body price stops at the red subtotal in F42, **PHP 1,901.87** at the workbook's default dimensions. Component prices also use their own subtotals before additional charges.
- CABLETRAY AE18 supplies **PHP 1,560** for G.I. 1.0 mm. Other zero or unpriced workbook entries retain their source values.
- Breaker row quantities and the documented double cubicle multiplication for panel hinges are retained.

## Verification

Run with Node 22 or newer:

```
node test_engine.js
node test_workbook.js
node test_api.js
node test_browser.js
```

The browser test is optional and uses the standard local Edge installation plus Node's built-in WebSocket. It creates an isolated temporary database and browser profile, never uses an existing user login, and verifies a real service-worker-controlled offline reload and reconnect sync.

The original 21 assertions still match Excel. New checks compare the cached profile, gutter and tray outputs and thousands of intermediate formula cells; exercise all available panel ratings with and without breakers, all tray product/shape/finish/cover combinations using priced plates, and all gutter NEMA/rating combinations. Cached monetary sample comparisons use an absolute tolerance of 1e-9; the broad intermediate-cell audit uses relative 1e-9. There are no additional Excel cached results for changed-input ATS/MTS/ECB cases: those tests establish formula execution and finite output, rather than independent Excel recalculation.

API checks cover all new item types, authoritative breaker prices, idempotency, config hashing, immutable snapshots, invalid inputs, server role checks and revision ownership.

To rebuild data from the source workbook:

```
node tools/extract-workbook.js "path/to/Panel Board -_AUGUST 12, 2026 - SCHNEIDER, HIMEL, LS.xlsx"
node tools/build-workbook.js
python tools/extract-full-catalog.py "path/to/Panel Board -_AUGUST 12, 2026 - SCHNEIDER, HIMEL, LS.xlsx"
```

The extraction uses Node's built-in zip decompression and XML decoding; no npm packages, Excel automation or network access are needed. Rebuilds should be followed by all engine checks, an engine version increment and a service-worker cache version increment before distribution.
