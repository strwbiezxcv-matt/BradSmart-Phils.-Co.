# Shared engine, source descriptions, catalog and calculation details

The seven-step engine additions use the original workbook SHA256
`72dc368f048b383c600d0c69b90a2a5ce224a786926ca75cf23b1dff6fd5acaf`.
Before implementation, the source input grid G19:X38, output Z17:AG38,
description generators Z81:Z116, all H45:T2946 catalog rows, cost blocks and
profile-specific rate/sizing tables were inspected. The complete inspected-cell
appendix is [workbook-cell-appendix.md](workbook-cell-appendix.md).

`public/engine.js` adds complete `lines` arrays to the existing manual calculators.
`public/workbook-calculators.js` adds workbook-derived panel/cable/gutter lines,
panel grid values and source descriptions. Old scalar values remain unchanged
except the explicitly approved NEMA 4X Pullbox correction described below.
`public/describe-item.js` exports the same pure `describeItem(item, result)` to
CommonJS and `window.ItemDescription`. Cards, saved detail and PDF consume this
shared output; it never calculates a price. Saved `result.description` is used
when present, so current rates/catalog data cannot change saved customer text.
Legacy descriptions use saved inputs and the original text formulas only.

## Source mappings and preserved behavior

| Calculator | Cost/size source | Final output |
| --- | --- | --- |
| Panel profiles | C12:C14, C17:C24, E23:E59; SYNCHRONIZING extends through E60; metering/accessory source rows also listed | L12 |
| Panel breaker grid | G19:S19, G21:S38 and T19:X38; totals T39:X39 | Returned `breakerGrid` |
| Customer paragraph | Z17 selects Z81/Z93/Z97/Z102/Z107/Z111/Z116, including each profile's original text | Returned `description.paragraph` |
| Customer schedule | AA20:AG20 main, AA21:AG38 branches; Z20 label is RATING for ECB | Returned `description.schedule` |
| Enclosure | D/E/F14:F42 | K9 |
| Pullbox | D/E/F17:F44 | K12 |
| Special fabrication | C8:C17, D/E14:E15 | C17 |
| Cable tray | D/E/F18:F51, O2/O4/O6/O8/O14; original rounding operands AL34/AU34/AZ34/BI34/BI56/BI77 | Selected source output |
| Breaker/busbar gutter | D/E/F24:F66, O6/O10/O14 | Selected source output |
| Accessory | ACCESSORIES E8/F8/G8 | F8/G8 |

All details contain source addresses plus explicit numeric quantity, unit and
amount values. Source blanks are zero. Unselected cable source errors retain a
null with an error message instead of an invented numeric value; they do not
invalidate a different selected component. Geometry, subtotal, divisor and final
rows are marked separately. Do not sum the entire array: it deliberately includes
both source cost leaves and the complete subtotal/markup/commission chain.
`test_detail_contract.js` checks the actual source subtotal groups, including
Enclosure F14:F19/F22:F34, Pullbox F17:F21/F24:F35, panel material/fabrication,
Cable F24+F26/F30:F41 and gutter F24:F28/F31:F39.

The main T19/U19/V19 amounts come from source type/rating lookups. First branch
U21 is also a rating lookup, unlike U22:U38. These quirks are preserved rather than
replacing the source with simple quantity multiplication. Main W19 is K19;
branch W rows multiply width by quantity. The gutter F41 source subtotal excludes
its F40 contingency even though F40 is displayed as a source detail row. Enclosure
F34 repeats the floor-mounting amount, rather than using the adjacent contingency
unit value. These source behaviors remain intact.

The main voltage is 230V for a 1P breaker, otherwise G5. Branch 1P breakers are
230V; other branches become 400V when the main is 400/415V, otherwise G5. KAIC uses
the source 240V column for 220/230/240V and the 480V column otherwise. TYPE follows
the first model match in M45:T2946; 46 later source rows have a different TYPE.
`public/breaker-source.js` stores only this first-match TYPE lookup, without prices.
Original paragraph punctuation/spaces are preserved, including source Z111's
plural `extensions bus` wording. No per-row voltage override was invented.

## Complete catalog

`tools/extract-full-catalog.py` reads XLSX ZIP/XML directly, expands shared net
formulas and writes `catalog-additions.json` plus `public/breaker-source.js`.
There are 2,436 real source breaker rows, including 261 absent list prices. A9F84332
is source row163: list price null, source net0, multiplier1.12, 240V KAIC30 and
480V KAIC10. Source model strings are retained, including whitespace on 123 rows;
there are1,593 exact case-insensitive model names (1,588 when trimmed). Existing
seed/database rows are not changed by this extractor. The server's separate
additive migration owns compatibility with the legacy NOT NULL price column.

## Independent numerical verification

`details-oracle.json` contains **822** independent LibreOffice 26.8.2.2 UNO cases:

- 720 BRADSMART cases: every PANELBOARD/ATS/MTS/ECB rating ×230/400/480V ×1/2
  cubicles ×NEMA12/3R ×with/without breakers.
- 36 MCP/LCP/SYNCHRONIZING cases across the four types and all three voltages.
- 18 Enclosure,17 Pullbox,3 special fabrication,18 cable component/product,
  3 gutter,1 accessory and the six reference-PDF panels.

The original workbook was recalculated in a private working copy. Expected cost,
quantity, unit, grid, paragraph and schedule values come from source cells, never
from JavaScript outputs or cached Excel sample values. The input generator selects
addresses only; it writes no expected values. Results: **186,525 comparisons,
zero mismatches**, worst relative difference **4.022138328999518e-16**. The
tolerance remains1e-9; final rounded prices match exactly. The complete table is
`details-oracle-results.csv`, with summary `details-oracle-summary.json`.

The 822-case contract test checks43,771 complete detail rows and1,639 source
subtotal groups. The independent pre-change source comparison verifies143,640
existing scalar/string/array values, with only the approved four NEMA4X cases'
28 dependent numeric outputs changing. The original21 checks still finish
`ALL MATCH`:116555,16850,600,8265. The original workbook suite passes4,367
assertions. The additional cable oracle remains14,004cases/83,724comparisons/
zero mismatches;8,064legacy cable inputs preserve their previous outputs,
including7,040numeric cases and original source errors. The earlier full Cartesian
fixtures are reused rather than regenerating unchanged cable formulas.

## Explicitly approved NEMA4X correction

Reanalysis found an existing Pullbox bug: F24 charged powder-coat paint for the
default NEMA4X hairline selection. The workbook F24 is zero for that selection.
The user explicitly approved correcting NEMA4X to match the workbook. Only that
paint condition changed; dependent totals use the same F24 variable. An explicit
powder-coated selection still includes the paint charge.

| Input H×W×D, mm | Cover | Previous price | Correct source price |
| --- | --- | ---: | ---: |
|900×600×250|Screw|33,260|25,990|
|2200×300×250|Screw|46,975|37,275|
|900×600×250|Hinged|34,160|26,890|
|2200×300×250|Hinged|49,830|40,130|

The original mismatch evidence is preserved as `pre-approved-fix-results.csv`
and `pre-approved-fix-summary.json`. This is an authorized exception to the
original unchanged-pricing restriction, not a tolerance adjustment.

## Reference PDF schedule comparison

`tools/extract-sample-schedules.py` extracts the actual reference PDF with pypdf.
`test_sample_schedules.js` compares all six panels and26schedule rows:207 of208
fields match. The one retained discrepancy is ELEV's A9F84332 branch: sample400V,
workbook380V because the ELEV system/main is380V. The source rule is preserved,
as explicitly required instead of forcing a match. All KAIC/type/model/quantity/
pole/rating fields match. See `sample-pdf-comparison.json` and `.csv`. The source
PDF shows dashes for prices, so no selling prices were inferred from it.

## Reproducing

Use Node22.13+ and LibreOffice's installed UNO Python. No runtime dependency is
added. Source extraction uses standard Python libraries; PDF schedule extraction
uses the existing pypdf QA environment.

```powershell
tools/pdf-qa-python/python.exe tools/extract-full-catalog.py
node tools/prepare-details-cases.js
& 'C:/Program Files/LibreOffice/program/python.exe' tools/details-oracle.py 'C:/Users/jramv/Downloads/playground sample.xlsx' engine-delivery/details-inputs.json engine-delivery/details-oracle.json
node test_details.js
node test_detail_contract.js
node test_existing_calculator_outputs.js
tools/pdf-qa-python/python.exe tools/extract-sample-schedules.py
node test_sample_schedules.js
node test_engine.js
node test_workbook.js
tools/pdf-qa-python/python.exe tools/document-details.py
```

The complete original engine/adapter sources are retained in `baseline/` for
the compatibility test. The source workbook, seed.json, pricing data/runtime and
existing database are not modified by these tools. Only temporary workbook copies
are opened by LibreOffice.
