# STANDARD.xlsx integration

Deployed to the local BradSmart quotation system on 2 December 2026. Source SHA-256 is `d47aaa5a5065c1b0db919a5cef6e26f3ca4b1d0c13e02c93499b44dd911c2a6d`. The data extraction script reads the workbook directly. All 30 original panel figure PNGs and their captions are included.

## Re-analysis on 4 December 2026

The attached workbook, extracted source data, and 30 original figures match the imported version. Read-only checks found zero differences across all 208 imported breaker rows, 17 busbar rows, and five clearance families. The updated engine limits the standard busbar lookup to breakers sourced from the workbook. This corrects 60 pre-existing catalog rows that previously qualified by model prefix. Those rows retain their existing catalog data and use the legacy busbar calculation with a note. The 202 covered workbook rows and six workbook exceptions retain their verified behavior.

| Source | Fields and pricing role |
| --- | --- |
| **BREAKER** | Model, series, pole, AT/AF, dimensions, KAIC ratings, list and net prices, lugs, busbar cross-section, and PHP per mm for the selected breaker |
| **BUSBAR LENGHT** | Branch length by breaker type, pole, and frame; main busbar last branch extension and main-to-branch allowance |
| **Five family sheets** | Breaker-to-breaker pitch and offset used to derive the main width, plus reference clearances and drawings |

The busbar size is the cross-section. The length is calculated separately. The breaker grid uses the imported rate for that catalog row. Missing standard KAIC values display **N/A**. The PDF schedule shows the KAIC for each displayed breaker voltage, which can be 230 V for a single-pole branch in a 400 V panel.

### Length and cost

For each branch breaker, the standard lookup adds breaker spacing, lug termination, bending, and contingency. The result is the length per breaker. The line charge is length × PHP/mm × quantity.

| Breaker frame | Standard branch lengths by pole count |
| --- | --- |
| MCB 63 AF | 1P 118 mm · 2P 136 mm · 3P 154 mm · 4P 171 mm |
| MCB 125 AF | 1P 127 mm · 2P 154 mm · 3P 180 mm |
| MCCB 100 AF | 1P 125 mm · 2P 150 mm · 3P 175 mm · 4P 200 mm |
| MCCB 250 AF | 3P 215 mm · 4P 250 mm |
| MCCB 400 AF | 3P 250 mm · 4P 295 mm |
| MCCB 600 AF, also used for 630 AF | 3P 250 mm · 4P 295 mm |

Main length is (derived breaker width × actual layers + last branch extension + main-to-branch allowance) × main poles. The derived width subtracts two offsets from the family sheet's branch pitch. Layers follow breaker order. Adjacent breakers with the same pole count can face each other. A different pole count starts a new layer. The workbook busbar table supplies the pricing allowances even when the installation drawings give a different reference clearance.

| Main breaker family | Derived width | Last branch extension | Pricing main-to-branch | Drawing main-to-first-branch |
| --- | ---: | ---: | ---: | ---: |
| MCB 63 AF | 53.1 mm | 25 mm | 35 mm | 35 mm |
| MCB 125 AF | 80.1 mm | 25 mm | 35 mm | 35 mm |
| MCCB 100 AF | 75 mm | 30 mm | 40 mm | 35 mm |
| MCCB 250 AF | 105 mm | 40 mm | 50 mm | 40 mm |
| MCCB 300–630 AF | 139.7 mm | 50 mm | 60 mm | 50 mm |

Verified one-cubicle example with the same breakers, plate, and other inputs in both modes. All three breaker models use 3.18 × 9.53 mm busbar at ₱0.35/mm.

| Busbar line | Standard calculation | Amount before subtotal rounding |
| --- | --- | ---: |
| Main EZ9F56332, 3P | (53.1 × 5 + 25 + 35) × 3 = 976.5 mm | ₱341.775 |
| Branch EZ9F56132, 1P | (28 + 30 + 40 + 20) × 8 = 944 mm | ₱330.40 |
| Branch EZ9F56125, 1P | 118 × 2 = 236 mm | ₱82.60 |
| Total breaker busbars | 2,156.5 mm | ₱754.775 |

The same panel's legacy breaker busbars total ₱829.50. The full selling price is ₱21,970 legacy or ₱21,735 standard after the panel's existing labor, markup, and rounding. Ground, neutral, and common busbar charges use the existing fabrication formulas and appear separately. The enclosure dimensions continue to use the existing BRADSMART sizing rules.

## Starting point

- The existing shared engine delegated panel pricing to the workbook calculator. Branch busbar used the panel rating's flat length times pole count, per-mm rate, and breaker quantity. Main busbar used the rating's base length plus the branch widths divided by the rating-specific factor. The workbook then carried the busbar total into labor, markup, and selling price.
- The catalog stored model, pole, AT/AF, dimensions, section and type, 240 V and 480 V KAIC, list price, net and multiplier, busbar rate, and lugs. The Breakers admin page provided model search and list/net price edits. Separate source metadata represented source rows with missing prices.
- The panel grid had one main and up to 18 branch rows. It stored the breaker catalog ID when available, calculated row and grid subtotals, and showed existing 240 V and 480 V KAIC columns.

## Applied changes

- New quotes and revisions use standard busbar lengths for the **BRADSMART** profile and **PANELBOARD** type. Other profiles and panel types continue to use the workbook rules. The core engine accepts explicit legacy mode. The original workbook sizes and fabrication busbar lines are retained.
- The main breaker determines the family. Adjacent branch units with the same pole count pair left and right in line order. Uncovered breakers use the original formula for their row and show the fallback note. A layout preview displays up to 10,000 layers while the count and price include all layers.
- Admins can edit busbar dimensions and panel clearances in **Panel standard**, with an audit entry. Standard users can view the panel figures as reference. The app caches the figures for offline use.
- Catalog selections keep the row ID. The picker and Breakers page display the series, family, and standard voltage ratings. The four CVS duplicate pairs share a series and are distinguished by AT/AF and row ID.
- Saved prices, input snapshots, and existing PDF layout are retained. The engine version and configuration hash are recorded when a new quote or revision is saved.

## Verification

| Check | Result |
| --- | --- |
| Live database before/after automatic migration backup | 7 quotation rows, 7 line items, and 5 saved headers matched exactly; SQLite integrity and foreign-key checks passed |
| Catalog import | 208 source rows, 194 unique models, 58 pricing/geometry updates, 140 matched with unchanged core fields, 10 new duplicate-series rows, 2,423 pre-existing rows untouched |
| Existing engine baseline | Enclosure ₱116,555; Pull box ₱16,850; Special fabrication ₱600; no-breaker Panelboard ₱8,855 |
| Legacy panel oracles | 32 cases, 512 comparisons, 0 mismatches |
| Standard busbar | All 17 length rows; 202 of 208 source breaker rows use standard and six explicitly fall back |
| Workbook main example | 10 branch pieces occupy 5 layers; (53.1 mm × 5 + 25 mm + 35 mm) × 3 = 976.5 mm; 976.5 × ₱0.35 = ₱341.775 |
| Workbook branch examples | ₱41.30, ₱53.90, ₱203.00, ₱397.75 |
| Layers | 1, 2, 3, 8, and 15 branch pieces give 1, 1, 2, 4, and 8 layers |
| Same panel in both modes | Legacy ₱21,970; standard ₱21,735 |
| Admin and revision API | 68 assertions including role permissions, audit, rate changes, revision repricing, and the BRADSMART profile restriction |
| Document and status regression | 111 document assertions and 38 status assertions |
| Other pricing and documents | 14,004 Cable Tray cases with zero mismatches; 2,952 panel size cases with zero failures; 92 PDF and 300 PDF template assertions |
| Chrome browser verification | Live layer updates, series display, six voltage ratings, all five offline figure sets and 30 image loads, offline reload, and saved quotation sync |

The existing no-breaker legacy fixture explicitly expects ₱8,855. The brief's ₱8,265 differs from the current workbook baseline. The import retains the current passing result.

The server scope check compares protected code to the pre-existing baseline. The source package contains the full changed and added source files. It excludes runtime database files and quotation data. The two SQL files document the additive schema.

## Open questions

1. Confirm the main breaker width derivation as branch pitch minus twice the offset.
2. Confirm the intended distinction between the figures' main-to-first-branch measurements of 35/35/35/40/50 mm and the busbar pricing table's 35/35/40/50/60 mm. Pricing uses the busbar table.
3. Should enclosure size eventually follow the clearance figures? The current implementation uses the original workbook sizing.
4. Should a layer with different breaker dimensions but the same pole count use a separate pitch? The current rule uses the main breaker's family pitch.
5. Confirm the 14 duplicate models listed in the catalog migration report. The workbook contains ten EZC400N/EZC400H pairs and four CVS pairs with different AT/AF values.
6. Confirm the 220/240/415/460 V mappings. An empty standard rating displays **N/A**.
7. Should the standard also apply to ATS, MTS, or ECB? The current pricing scope is the BRADSMART profile and PANELBOARD type.
8. Is there a separate standard price rule for ground, neutral, or common busbars?
9. Is a standard length available for 2-pole 250 AF? The six corresponding rows currently use the legacy fallback.
10. Are separate breaker photos available? The workbook supplies panel-family figures.

See [the breaker catalog migration report](BREAKER_STANDARD_MIGRATION.md) for the detailed source differences, duplicate names, and missing list price behavior.
