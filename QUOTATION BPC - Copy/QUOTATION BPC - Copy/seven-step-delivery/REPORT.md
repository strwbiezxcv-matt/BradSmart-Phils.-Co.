# Seven-step implementation and verification

All seven requested areas are implemented: the workbook breaker grid, shared source descriptions, complete calculation details, saved quotation headers/reference numbering, the sample PDF format, immutable revision workflows, and verification. The final logo is the wordmark only. The tagline/contact lines in the PDF are separate document text; the application logo contains neither.

## Delivered behavior

- One main/RATING row and eighteen branch slots, searchable full catalog, read-only source fields, keyboard navigation, clear controls, sticky/scrolling grid, and engine-provided computed columns/summary.
- Exact source panel paragraphs and voltage/KAIC/type/model schedules shared by cards, saved details and customer documents. Optional per-item unit, default assy for panels.
- Complete source-labelled cost/detail rows for all calculators, including zeros, subtotal, overhead, mark-up, divisor/commission, before-rounding and final price. These never appear on the PDF.
- Quotation date, Attn, delivery address, project, quotation of, note, delivery timeline, validity, closing and discount; admin client TIN/email/tel; reference counter and saved immutable metadata/settings snapshots.
- Sample-format PDF and matching print pages: original wordmark, contact/header/NOTE blocks, schedule table, saved accounting amounts, colored totals, terms/standards/signatures and page numbering. Optional JPEG badges/signatures only when uploaded; none bundled as runtime document defaults. Five base-14 fonts, no embedding or new runtime dependency.
- Edit/Revise, required reason, same reference and increasing revision, grouped history, superseded/latest controls, stable-line comparison, current-price warning, transaction/409 protection, offline parent-UUID sync and preserved conflict drafts. Status remains per revision.

The document migration makes an integrity-checked, consistent SQLite backup before schema/catalog additions. It preserves existing catalog rows, inserts missing rows, and retains absent source list prices as NULL in a sidecar compatible with the legacy NOT NULL columns. The v2 API displays these as null with No price warnings. New quotes require explicit unpriced confirmation; admins can price them. The catalog now includes 2,436 source rows, 261 unpriced. seed.json was not modified; seed_extract.py was absent and was not created or changed.

## Numerical verification

| Verification | Cases / checks | Comparisons | Result |
| --- | ---: | ---: | --- |
| New independent LibreOffice cost/grid/description oracle | 822 | 186,525 | 0 mismatches |
| Complete detail contract | 43,771 rows; 1,639 subtotal groups | Source groups, finite values, purity | Pass |
| Existing calculator output comparison | 822 | 143,640 old scalar/string/array values | Only approved NEMA 4X changes |
| Full cable Cartesian fixture replay | 3,110,400 | 18,544,896 | 0 mismatches; 19,584 original source-error cases recorded |
| Additional cable oracle | 14,004 | 83,724 | 0 mismatches; 50 source-error cases recorded |
| Selected cable components | 120 | 120 | 0 mismatches |
| Panel custom-size oracle | 2,952 | All required outputs | 0 mismatches |
| Original engine | 21 | Original baseline values | ALL MATCH |
| Original workbook regression | 4,367 assertions | Existing workbook behavior | Pass |
| Legacy cable regression | 8,064 inputs, 7,040 numeric | Existing scalars/prices | Pass |
| Original API / status | 37 / 38 assertions | Auth, ownership, immutable records, status/audit | Pass |
| New documents/revisions/migration | 110 checks | Includes concurrent 409, snapshots, backup, stable-line diff and restart | Pass |
| PDF template / writer | 300 / 92 assertions | Headers, schedules, snapshots, pagination, images, xref | Pass |

The new oracle uses private copies of the actual workbook recalculated with LibreOffice 26.8.2.2 UNO, not cached Excel values or JS-generated expected numbers. It covers every BRADSMART ATS/MTS/ECB/PANELBOARD rating at 230/400/480V, one/two cubicles, NEMA12/3R and with/without breakers, plus MCP/LCP/SYNCHRONIZING, other calculators and the six sample panels. Worst relative difference is 4.022138328999518e-16; tolerance remains 1e-9 and final rounded prices match exactly. The full cable replay reuses the independently generated original-source oracle streams after the additive engine changes; worst relative difference is 6.507816918454375e-16.

Source workbook SHA256: 72dc368f048b383c600d0c69b90a2a5ce224a786926ca75cf23b1dff6fd5acaf.

## Approved correction and exact sample comparison

The user explicitly approved correcting the pre-existing NEMA 4X Pullbox paint bug. The source hairline finish has zero paint; the old engine charged paint. The 900 x 600 x 250 mm screw-cover example is now 25,990 instead of 33,260. Four verified 4X cases have 28 dependent old numeric outputs changed; all other old outputs remain identical. The four required baseline prices remain 116,555; 16,850; 600; 8,265. Original saved quote rows/prices remain immutable and are not rewritten. Pre-fix mismatches are preserved separately as audit evidence.

The actual reference has six panels and 26 schedule rows. Of 208 schedule fields, 207 match exactly. Its ELEV three-pole A9F84332 branch shows 400V while the source rule produces 380V under a 380V main; the source's 380V and 10KAIC are retained. No per-row override was invented. The sample prices/totals are dashes, so rendered numerical sample prices are documented engine outputs, not inferred source-PDF prices. Its printed date is November 5, 2026 despite the October filename.

Other source quirks remain intact: T19/U19/V19 type/rating lookups; U21 differing from later branches; first-model TYPE lookup even for duplicate catalog entries; exact paragraph punctuation/spaces and 'extensions bus'; Enclosure repeated floor amount F34; gutter subtotal excluding F40; cable source rounding, sheet-area inconsistencies, C12 actual length and selected-component dependencies. Full cell/formula appendices and source notes are in engine-delivery/README.md and workbook-cell-appendix.md, plus the earlier panel/cable appendices included as evidence. B.I. stays excluded from quotation choices while source B.I. cases remain in verification.

## Browser and PDF evidence

The new integrated browser suite passes main1+18 branch rows, unknown/unpriced handling, source computed values, keyboard navigation, six grid width/theme modes (360/768/1440), headers, reference J439 in the isolated fixture, revision comparison, stale 409/load-latest, offline revision sync, admin pricing/settings, and standard-user ownership. Existing improvement checks pass seven profiles and 24 responsive/theme/sidebar/reduced-motion/contrast modes. All nine ATS/MTS/ECB size-axis browser checks still equal Node and LibreOffice, online and offline. Wordmark checks pass online/offline with saved-value printing and no repricing.

Strict pypdf checks cover 6 new template fixtures and 16 pages: six sample panels, full header/revision, forty items, provisional, zero accounting and optional JPEG settings. The reference and output were rasterized with pdftoppm and compared visually. The sample output has two pages, with terms 1-9 below totals and the remainder/standards/signatures on page 2. The 40-item fixture has six pages, repeated headers, intact item blocks and Page X of Y. Real saved/history/offline/provisional/reconnected downloads are checked independently; reader results are retained with the PDF reports. Adobe Reader direct testing remains unverified; no Adobe test pass is claimed.

## Changes, invariants and operation

The original server route bodies, authentication, RBAC, authoritative repricing, audit helpers, UUID behavior and original immutability trigger definitions are preserved. server.js adds one install call; server-extensions.js owns new tables/columns/endpoints. A new BEFORE INSERT guard rejects stale parents even on the legacy save path; original triggers still reject UPDATE/DELETE. Existing routes otherwise retain their implementations. New v2 saves use the same shared repricer and do not trust client prices.

The manifest lists every included file with SHA256, size and baseline comparison. FILES.md separates changed/new runtime files from byte-identical runtime references. Complete source files are included; there are no code snippets or 'unchanged' placeholders. No live database, credentials or bulky QA executable distribution is included. Test baselines and full independent fixtures/compressed tables are included so results can be reproduced.

Read SEVEN-STEP-GUIDE.md for setup, architecture, source mappings, adding products, oracle/tests, backups and migration. Restart start.cmd, reload, then use admin Document settings to set the next unused J number before the first new root quote. The automatic migration runs against the chosen DB_FILE on startup; verification used isolated temporary databases, not the live database.
