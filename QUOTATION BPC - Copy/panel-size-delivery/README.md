# Panel dimension delivery

ATS, MTS, ECB and PANELBOARD now accept independent input.size.h/w/d overrides in mm. New panel inputs start with size: {}. Missing, null and empty engine dimensions retain the sheet's original C12:C14 values. Explicit overrides replace only their corresponding cells. dims.standard and dims.used use h/w/d keys; dims.customized records whether any override was supplied. Legacy dims.H/W/D are retained.

The live editor prefills standard sizes and keeps Standard/Custom state per field. Standard fields follow rating and breaker changes; custom fields persist, including across profile/type changes. Reset clears all overrides. Blank, non-finite, zero and negative editor values show inline errors and --, leave totals, and disable Save. The engine treats empty/null as standard per the API contract; an explicitly cleared editor field remains invalid until completed or reset. Smaller custom dimensions produce a non-blocking fit warning. Updates retain the focused DOM node and open calculation details.

Saved quote/PDF/print descriptions use the immutable result's actual dimensions. Calculation details include area, plate, fabrication, breakers, busbar, labor, markup, unrounded selling and final price; these details are excluded from PDF and print. Existing saved results using dims.H/W/D also display their saved dimensions. Records without a saved dimension result are not repriced during PDF generation.

B.I. materials have also been removed from quotation plate dropdowns across all profiles and equipment. The cable tray hot-dipped finish is hidden because its source list contains only B.I. plates. Editable B.I. drafts switch to supported material choices; historical saved quotations and source price tables remain intact. The service-worker cache version includes this UI update. Syntax and material-option checks passed for every profile and remaining cable finish.

## Files

Changed existing runtime files: `public/engine.js`, `public/workbook-calculators.js`, `public/workbook-data.js`, `public/app.js`, `public/style.css`, `public/pdf.js`, `public/sw.js`. tools/workbook.json was re-extracted to update the source package fingerprint; every source cell on every sheet is identical to the previous extraction. public/workbook-data.js was rebuilt from that source. No rates or pricing formulas were added or rewritten: the existing address-keyed data tables already contain all panel types.

New source/tests/fixtures: `test_panel_sizes.js`, `test_panel_sizes_browser.js`, `fixtures/panel-inputs.json`, `fixtures/panel-oracle.json`, `tools/panel-oracle.py`, `tools/prepare-panel-cases.js`, `tools/package-panel-size.js`.

**server.js is UNTOUCHED. seed.json, migrate.js, test_engine.js, public/index.html and public/workbook-runtime.js are UNTOUCHED.** All other existing application source files are untouched. No schema, routes, authentication, RBAC, audit, outbox idempotency or immutability-trigger changes. quote_items.input.size passes through the existing authoritative server repricing path unchanged. The enclosure, pullbox, specialFab, line, ceil, mkDb and priceItem functions in engine.js are byte-for-byte unchanged; reconstruction against the baseline hash verifies this. engine.js adds only PANEL_SIZE_VERSION metadata. Standard PANELBOARD numeric outputs and formalText remain unchanged. The pre-existing shared UMD engine and workbook modules continue to execute identically in browser and Node; no second pricing implementation was introduced.

The supplied workbook SHA-256 is 72dc368f048b383c600d0c69b90a2a5ce224a786926ca75cf23b1dff6fd5acaf. Its package fingerprint differs from the old app extraction, but a complete deep comparison of all twelve sheets found no cell differences. The fingerprint now identifies the supplied file.

All complete source files, tests and fixtures are in files/, including an untouched index.html reference copy. file-manifest.json identifies changed/new files and hashes. This is a complete-file delivery, with no snippets or omitted sections.

## Preserved workbook quirks and differences from the request summary

The workbook remains the numerical source of truth. The cell appendix lists every relevant row's exact source formula, including profile differences; no row was normalized to a neighboring row.

- Type selectors are AS25:AS28 full strings: PANELBOARD, AUTOMATIC TRANSFER SWITCH ( ATS ), MANUAL TRANSFER SWITCH ( MTS ), ENCLOSED CIRCUIT BREAKER ( ECB ). Abbreviations are UI labels, not literal B5 values.
- ATS E46 uses the low-voltage price only when G5 equals AW32, AW33 or AW34. Branch U21 uses its own broader voltage-list test. Those differing voltage tests are preserved, as are later branch rows' separate formulas.
- ATS BL35 uses 0.15*E46 while BM35 uses 0.2*E46. BL34/36/37 use 0.2; BL38:BL40 use 0.15 while their BM counterparts retain their source factors. Labor switches from 0.4 to 0.28 in the source rating rows, not an inferred numerical threshold.
- ATS BN/BO preserve their per-row 150/200/240 coefficients, the 600/2 expression in BO38 and related rows, and the full BN40/BO40 formulas. BN40/BO40 compare G21 to TEXT "1"; the runtime keeps numeric/text equality distinct and does not simplify either expression.
- The first branch U21 uses a table lookup, while U22:U38 use separate per-row formulas. Main bus BG and all branch quantity/pole/busbar products keep the source operation order.
- MTS BO20:BO26 are 200, 200, 300, 500, 800, 1200, 23000. E36 uses that interlock lookup; E37 retains quantity 2 times unit 200 in BRADSMART. Labor BM, markup BN and busbar BP retain their distinct source expressions.
- MTS BQ21:BQ38 actually compare H to the NUMBER 4 in the supplied workbook (not text "4" as in the request summary). They return text "1250"/"1150", then multiply by G. The source formulas and spreadsheet arithmetic coercion are retained.
- ECB E49 doubles V39 for ECB, subject to the existing build-option guard. E50 is zero. BJ labor depends on E50+E47, with the source 0.4/0.28 rows; BF main-bus values and BK markup remain unaltered. Swing-type hinge exclusions in E43 remain.
- Ground length C32 uses WIDTH C13 for ATS and 401 for other types. Neutral-bus and area formulas retain their references to the overridden dimension cells.
- BRADSMART plate D21 retains the exact rating-list selection, and plates use the existing SQL inventory with first-match behavior. Each other profile keeps its own plate table and size formulas. No BRADSMART values are substituted for another profile.
- Hinge C43 already multiplies by cubicles J8, and E43 multiplies by J8 again. This deliberate double multiplication is preserved.
- MCP and LCP C12:C14 include +500/+300/+150 offsets. Their E58 is E56/0.94, not /0.75. E59 is their unrounded selling value.
- SYNCHRONIZING C12:C14 are fixed 2100/800/1200 standards, C23 reads AQ84, and it has its own source fabrication formulas. Its chain is E57=SUM(E54:E56), E59=E57/0.94, E60=E59/D60, L12=CEILING.MATH(E60,5). Its pre-round oracle value is therefore E60. Size overrides still replace C12:C14, without rewriting any fixed terms elsewhere.
- Profile-specific default other-accessory amounts remain intact, including MCP 16812.64 and SYNCHRONIZING 587400 before their source accessory markup. First-match lookup behavior, duplicate lookup keys, text comparisons, and formula rounding are unchanged.
- Missing FRONT-linked sheets are not invented. CEILING.MATH remains the shared interpreter's existing implementation; no arithmetic tolerance or rounding rule was relaxed to make the oracle pass.

## Verification

Independent oracle: **LibreOffice 26.8.2.2 (UNO)**, opening only a temporary working copy of the original workbook, macros disabled, external-link updates disabled. Inputs are set in original workbook cells, then its dependency graph is recalculated. Custom tests replace C12/C13/C14 with constants. No reference price is generated by the JS engine. The JS engine is used only to choose test dimensions; oracle standard and used dimensions are separately read and compared. The original source workbook is never saved.

**2952 cases, zero final-price mismatches.** Largest relative pre-round selling difference: **5.15965552533541e-16**, within the required 1e-9. Dimensions and unchanged input objects are also asserted. CSV includes both unrounded values and relative differences. The complete case/price/diff table is oracle-results.md and oracle-results.csv.

BRADSMART: 30 unique selectable ratings (7 PANELBOARD, 7 ATS, 7 MTS, 9 ECB) x 2 voltages x 2 cubicle counts x 2 NEMA classes x 2 breaker configurations x 6 size variants = 2880. Additional MCP/LCP/SYNCHRONIZING: 3 profiles x 4 types x 6 variants = 72. Six variants: standard, all-larger, all-smaller, H-only, W-only, D-only. Loaded inputs contain one main plus three different catalog models: EZ9F56163, EZ9F56150, EZ9F56140, EZ9F56132. The fixed 123.5 mm test increment and 0.8 test scaling are test dimensions, never pricing rates.

Original test_engine.js: **ALL MATCH**, all 21 checks; enclosure **116555**, pull box **16850**, special fabrication **600**, PANELBOARD **8265**, size **350 x 240 x 90**. test_workbook.js: **4367** assertions. test_api.js: **37** assertions. test_pdf.js: **80** assertions.

Real Edge test: each H/W/D override for ATS/MTS/ECB matches Node and the oracle; focused inputs stay attached, invalid inputs block Save and leave totals, smaller-size warnings remain non-blocking, rating/breaker changes update standards, and Reset restores standards. PDF descriptions use saved dimensions and omit internal costs. The test uses an isolated temporary database and browser profile. Online save and a service-worker-controlled offline reload/save/reconnect sync persisted identical input.size values and authoritative unit prices.

| Type | H-only UI/Node/oracle | W-only UI/Node/oracle | D-only UI/Node/oracle |
|---|---:|---:|---:|
| ATS | 126950 | 126180 | 125900 |
| MTS | 14145 | 14605 | 14025 |
| ECB | 3100 | 3070 | 2895 |

Online and offline saved three-line totals: **153035**, **153035**. Saved all-larger custom unit prices: ATS **130335**, MTS **17595**, ECB **5105**. browser-results.json records the exact saved dimensions and prices.

## Reproduction

Restart the app using start.cmd after applying the files, then reload the browser so the server and service worker both load the shared engine changes.

Use Node 22+ (the available VS Code Node runtime used here reports 24.22.1):

```
node test_engine.js
node test_workbook.js
node test_panel_sizes.js
node test_panel_sizes_browser.js
node test_api.js
node test_pdf.js
```

To regenerate independent fixtures with LibreOffice's bundled Python on this machine:

```powershell
& 'C:\Program Files\LibreOffice\program\python.exe' tools/panel-oracle.py 'C:\Users\jramv\Downloads\playground sample.xlsx' fixtures/panel-inputs.json fixtures/panel-oracle.json
```

The --resume option reuses only a matching workbook hash and matching input-case prefix. Test preparation: node tools/prepare-panel-cases.js. Packaging: node tools/package-panel-size.js. The browser test requires local Edge and permission to launch its isolated headless process.
