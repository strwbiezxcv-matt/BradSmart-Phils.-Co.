# Dynamic breaker grid: protected pricing and independent oracle

This verification changes no engine, server, seed, PDF layout or database. The
pre-edit grid, catalog mapper, validation, API and application source were captured
under `engine-baseline/` before the dynamic-row changes. Protected source hashes
are in `protected-file-hashes.json` and checked by the oracle regression test.

## Same filled inputs through the old and compact representations

`tools/prepare-dynamic-grid-cases.js` executes the captured original `editGrid()`
and its exact `cat()` mapper. It verifies that the captured renderer produces18
branch rows, selects a priced main and three contiguous priced branches, sets each
quantity, then clears the remaining empty visual rows. The resulting input already
contains only the three filled rows. Hiding unused rows therefore requires no
engine change. Both complete input objects are stored, rather than summarized,
in `old-compact-equality.json`.

`test_dynamic_grid_inputs.js` exercises the actual current ES-module editor and
`calc()` path against the captured old validation path. It checks the complete
canonical engine inputs, ordered rows and prices. A source-hash guard prevents
calling the old unchanged grid a verified new implementation. Its final results
are written to `actual-grid-equality.json`. The actual new editor and calc path
passed all12 complete-input equalities and12 price equalities after initializing
the new panel's three editable rows through `initializePanelRows()`.

The three branch sets, in workbook order, are:

| Set | Main | First branch | Second branch | Third branch |
| --- | --- | --- | --- | --- |
|MCB|EZC100N3060 ×1|EZ9F56120 ×3|EZ9F56232 ×2|EZ9F56363 ×1|
|MIXED|EZC250N3250 ×1|EZC100H3100 ×1|EZC250N3250 ×2|A9F74120 ×5|
|TALL_FIRST|EZC630N3630N ×1|EZC630N3630N ×1|EZC100N3060 ×3|A9F74163 ×4|

All selected catalog rows have source prices. Their first branch heights are85,
130 and255mm, respectively, so the cases also exercise the source row21 height
used in enclosure sizing. Inputs use the first rating for MCB, the source125A
rating for MIXED and the source500A rating for TALL_FIRST, selected separately per
panel type. Voltages are230/400/480V respectively; cubicles1/1/2 and NEMA12/12/3R.
The exact strings, dimensions and catalog values are retained in the JSON inputs.

## Independent LibreOffice results

The original workbook SHA256 is
`72dc368f048b383c600d0c69b90a2a5ce224a786926ca75cf23b1dff6fd5acaf`.
`tools/details-oracle.py` opens a private working copy with macros disabled and
linked-document updates disabled. It places the same main into row19, the three
filled branches contiguously in rows21/22/23 and clears rows24:38. It recalculates
the source formulas and reads L12, C12:C14, E48, E49, E50 and E59.

The completed reference fixture is `oracle.json`; the complete comparison table
is `oracle-results.csv`, with full results in `oracle-summary.json`. There are12
cases,96 independently calculated cell values and192 old/compact comparisons,
with **zero mismatches**. Final rounded prices are exactly equal; the unchanged
relative tolerance for other values is1e-9. Worst relative difference is
1.7636968203850257e-16.

| Set | Panel type | Old18-row grid | Compact filled input | LibreOffice L12 |
| --- | --- | ---: | ---: | ---: |
|MCB|PANELBOARD|31,190|31,190|31,190|
|MCB|ATS|150,435|150,435|150,435|
|MCB|MTS|45,015|45,015|45,015|
|MCB|ECB|16,185|16,185|16,185|
|MIXED|PANELBOARD|115,040|115,040|115,040|
|MIXED|ATS|241,090|241,090|241,090|
|MIXED|MTS|143,025|143,025|143,025|
|MIXED|ECB|79,830|79,830|79,830|
|TALL_FIRST|PANELBOARD|382,510|382,510|382,510|
|TALL_FIRST|ATS|585,470|585,470|585,470|
|TALL_FIRST|MTS|459,855|459,855|459,855|
|TALL_FIRST|ECB|295,585|295,585|295,585|

## Diagnosed source behavior relevant to row compaction

The old source does not require18 filled branches or a main breaker. A contiguous
three-breaker input is valid. Its renderer nevertheless always produces18 branch
rows. Clearing a row stores null at that index and removes only trailing nulls;
it does not shift later rows up. Consequently an empty first row can leave the
first real breaker after workbook row21, affecting sizing. Entering quantity
without a model creates a truthy `{model:'', qty:...}` record, which old validation
reports as an unknown model. These findings follow the captured code rather than
assuming a nonexistent18-row minimum. The main implementation report identifies
the final corrected paths and browser behavior.

## Reproducing

Run from the workspace with Node22.13+ and the existing LibreOffice installation:

```powershell
node tools/prepare-dynamic-grid-cases.js
& 'C:/Program Files/LibreOffice/program/python.exe' tools/details-oracle.py 'C:/Users/jramv/Downloads/playground sample.xlsx' dynamic-grid-delivery/oracle-inputs.json dynamic-grid-delivery/oracle.json
node test_dynamic_grid_oracle.js
node test_dynamic_grid_inputs.js
node test_engine.js
```

The supplied fixtures allow replay without installing LibreOffice. The actual
browser suite separately verifies dynamic controls, save/offline synchronization,
revision reopening, PDF schedule compaction, responsive layout and focus behavior.
