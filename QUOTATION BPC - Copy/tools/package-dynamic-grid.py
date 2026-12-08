"""Package the complete scoped dynamic-grid update and verification evidence."""
import hashlib, json, pathlib, zipfile

root=pathlib.Path(__file__).resolve().parent.parent
folder=root/'dynamic-grid-delivery'
browser=json.loads((folder/'browser-results.json').read_text(encoding='utf-8'))
oracle=json.loads((folder/'oracle-summary.json').read_text(encoding='utf-8'))
actual=json.loads((folder/'actual-grid-equality.json').read_text(encoding='utf-8'))
protected=json.loads((folder/'protected-hashes-after.json').read_text(encoding='utf-8'))
smoke=json.loads((folder/'final-smoke.json').read_text(encoding='utf-8'))
assert browser['saveCases']==36 and browser['consoleErrors']==0
assert oracle['cases']==12 and oracle['mismatches']==0 and actual['inputEqualities']==12
assert len(protected)==13 and all(f['unchanged'] for f in protected)
report='''# Dynamic breaker rows: implementation and verification

Only the panel-card Breakers editor and its input/persistence plumbing changed.
The engine, server, seed, original engine test, PDF renderer/layout, sidebar,
other calculators and database schema were not changed.

## Diagnosis before changes

There was no eighteen-breaker or MAIN minimum. A three-breaker contiguous input
was already valid. The confirmed causes were:

1. The renderer always created 18 visual branch rows (baseline grid line34).
2. Clear stored null and removed only trailing nulls (grid lines48-49; app161),
   leaving gaps rather than shifting later branches. A blank first slot changed
   the J21-dependent enclosure width and price.
3. Clearing a selected quantity stored an empty string (grid45); calc used
   qty??1 (validation21), so the empty string reached the positive-quantity
   check instead of becoming1. Qty-first entry made a truthy model-empty record
   and produced a vague Unknown model error. Clearing MODEL erased its quantity.
4. Only MODEL received aria-invalid, while the row had no useful quantity error.
5. Every edit reset the unpriced acknowledgement, including unused empty rows.
6. Global input height and a reserved warning line made rows about78px high.

The detailed diagnosis.md quotes the original expressions and links exact
pre-change line locations in complete baseline snapshots. It also records the
same A9F74120 breaker as [breaker] versus [null,breaker]: 11,020 versus9,170 from
the unchanged engine, illustrating why live inputs must be contiguous.

## Resulting behavior

- A new panel starts with MAIN plus DEFAULT_VISIBLE_BRANCH_ROWS=3. The constant
  is exported from public/modules/breaker-rows.js and is easy to change.
- Add row / Add5, row Delete, confirmed Clear all, visible count and the exact
  eighteen-row limit message are available below the grid. Add5 stops at18.
  Enter after a valid final MODEL or Tab from the last row's Delete appends an
  empty row and focuses MODEL. There is no drag reorder.
- MAIN is optional and the quiet No main breaker selected note never blocks
  saving. Zero filled branches are valid and price8265 for the required sample.
- Blank and partial editor rows live only in a WeakMap. Only valid filled rows
  enter input.branches, in order. Completely empty rows never enter pricing,
  draft/outbox payloads, saved input, descriptions or PDF schedules.
- Model without quantity uses1. Quantity without MODEL shows Choose a MODEL;
  unknown models and noninteger/nonpositive quantities have row-local errors,
  aria-invalid and aria-describedby. An invalid row blocks its panel line and
  Save until corrected; other line calculations continue.
- Used unpriced rows keep their badge and confirmation. Empty additions/clears
  preserve an existing acknowledgement. Changing used unpriced models/quantities
  resets it; removing those rows removes the warning requirement.
- Deletion shifts subsequent rows up. First filled branch is branches[0]/row21.
  The help line explicitly explains its effect on enclosure sizing. Spare blank
  rows remain last and never create an empty first engine row.
- IndexedDB draft/outbox and revision pre-fill retain filled rows only. Reload
  or Edit/Revise shows filled count+one empty row, capped at18 (zero becomesone).
  A new, never-reloaded panel uses the requested three-row initial view.
- calc()/totals() update prices, source computed columns, summary and total in
  place. Stable row DOM nodes preserve editing focus and horizontal scroll.
  Deletes focus the next row or Add; new rows focus MODEL. Add fade150ms and
  delete fade140ms are disabled under prefers-reduced-motion.
- Rows are approximately40px, with extra room only when an inline warning needs
  it. The existing black headers, section bars, borders, computed tint and sticky
  MODEL remain. MAIN/BRANCHES labels stay visible when the table scrolls. Controls
  wrap within a360px phone without widening the page. Branches are numbered1,2,3.

The unchanged engine still returns eighteen source diagnostic rows inside
result.breakerGrid.branches. These are source calculation diagnostics, not input
or editable blank rows. They were deliberately not rewritten or filtered. The
filled-only guarantee applies to item.input.branches and the actual customer
schedule, preserving the engine and saved-result contract.

## Actual verification results

| Check | Real result |
| --- | --- |
| Original test_engine.js | 21 checks, ALL MATCH;116555/16850/600/8265 |
| Browser save matrix | 36 actual GUI saves; online/offline at360/768/1440 |
| Counts exercised | 0,1,3,5,18 PANELBOARD branches at each width/mode; ATS/MTS/ECB3-row online/offline |
| Offline | Each offline case reloaded the app, saved to outbox and synchronized |
| Saved input / PDF / revisions | Filled-only arrays and schedules; revision/reload countN+1, capped18 |
| Validation / control behavior | Partial model/qty, integer checks, max18/no19, optionalmain, unpriced rules, clear confirmation, deletion/row21, keyboard/focus/scroll allpass |
| Current versus captured editor/calc | 12 complete input equalities and12 exact price equalities |
| Independent LibreOffice oracle | 12 cases;96 source values;192 old/compact comparisons;0mismatches |
| Protected file diff | 13 files byte-for-byte identical, includingengine/server/seed/test_engine/PDF |
| Existing seven-step browser regression | Pass; original header/revision/offline/config/RBAC checks retained |
| Final cache/visual smoke | v16helpercached; labels/controls at3widths andscroll0/900; offline3+1 rows,31840;0exceptions |

The independent oracle recalculated a private copy of the original workbook,
placing breakers contiguously in rows21/22/23 and leaving the rest blank. It
checks L12,C12:C14,E48,E49,E50,E59 for PANELBOARD,ATS,MTS,ECB. Final rounded prices
are exact; the relative tolerance remains1e-9, worst difference
1.7636968203850257e-16. Full input objects, quantities and all source prices are
included in the JSON evidence; the complete table is oracle-results.csv.

| Three-breaker set | PANELBOARD old/new/Calc | ATS old/new/Calc | MTS old/new/Calc | ECB old/new/Calc |
| --- | ---: | ---: | ---: | ---: |
| MCB |31,190 /31,190 /31,190|150,435 /150,435 /150,435|45,015 /45,015 /45,015|16,185 /16,185 /16,185|
| MIXED |115,040 /115,040 /115,040|241,090 /241,090 /241,090|143,025 /143,025 /143,025|79,830 /79,830 /79,830|
| TALL_FIRST |382,510 /382,510 /382,510|585,470 /585,470 /585,470|459,855 /459,855 /459,855|295,585 /295,585 /295,585|

See ENGINE_VERIFICATION.md for the exact model/quantity sets and regeneration
commands. The original workbook SHA256 remains
72dc368f048b383c600d0c69b90a2a5ce224a786926ca75cf23b1dff6fd5acaf.

## Files and use

Changed runtime files: public/app.js, public/modules/api.js,
public/modules/validation.js, public/modules/breaker-grid.js, public/style.css,
public/sw.js. New runtime file: public/modules/breaker-rows.js. The existing
test_seven_browser.js was adapted only for the authorized dynamic-row count and
keyboard flow. New focused tests/tools and complete baseline/evidence files are
included; manifest.json lists every packaged file with size and SHA256.

This is a complete source overlay for the existing application, not a standalone
installation. All changed/new files are included in full, without placeholders.
No runtime dependency or database migration is required. sw.js caches the new
helper and uses bradsmart-v16-dynamic-breaker-rows. Hard-refresh the browser with
Ctrl+Shift+R to load the updated editor.

Run from the project root with Node22.13+:

    node test_engine.js
    node test_dynamic_grid_inputs.js
    node test_dynamic_grid_oracle.js
    node test_dynamic_grid_browser.js
    node test_dynamic_grid_smoke.js
    python tools/check-dynamic-grid-protected.py

The protected-file checker uses Python's standard library. Browser tests use
temporary databases/profiles rather than the live database. Oracle fixtures can
be replayed without LibreOffice; regeneration uses the existing LibreOffice UNO
Python and original source workbook as documented in ENGINE_VERIFICATION.md.
'''
(folder/'README.md').write_text(report,encoding='utf-8')
runtime=['public/app.js','public/modules/api.js','public/modules/validation.js','public/modules/breaker-grid.js','public/modules/breaker-rows.js','public/style.css','public/sw.js']
other=['test_dynamic_grid_browser.js','test_dynamic_grid_smoke.js','test_dynamic_grid_inputs.js','test_dynamic_grid_oracle.js','test_seven_browser.js','tools/prepare-dynamic-grid-cases.js','tools/check-dynamic-grid-protected.py','tools/package-dynamic-grid.py']
paths={root/name for name in runtime+other}
paths.update(p for p in folder.rglob('*') if p.is_file() and p.name!='manifest.json' and p.suffix not in ['.db','.sqlite','.xlsx','.zip'] and '__pycache__' not in p.parts)
manifest=[]
for path in sorted(paths):
 rel=path.relative_to(root).as_posix();data=path.read_bytes();status='test/tool/evidence'
 if rel in runtime:
  baseline=folder/'baseline'/rel.replace('/','__')
  status='changed' if baseline.exists() else 'new' if rel.endswith('breaker-rows.js') else 'changed'
  if baseline.exists():assert baseline.read_bytes()!=data,'Expected changed file '+rel
 manifest.append({'path':rel,'status':status,'bytes':len(data),'sha256':hashlib.sha256(data).hexdigest()})
(folder/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n',encoding='utf-8');paths.add(folder/'manifest.json')
target=root/'BradSmart-dynamic-breaker-grid.zip'
with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as archive:
 for path in sorted(paths):archive.write(path,path.relative_to(root).as_posix())
with zipfile.ZipFile(target) as archive:
 assert archive.testzip() is None
 for item in manifest:assert hashlib.sha256(archive.read(item['path'])).hexdigest()==item['sha256'],item['path']
print(f'PASS: {len(paths)} complete files, ZIP CRC and SHA256 verified; {target.stat().st_size:,} bytes')
