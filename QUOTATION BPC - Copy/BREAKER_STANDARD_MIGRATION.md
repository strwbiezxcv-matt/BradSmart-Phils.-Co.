# Breaker catalog migration

The migration reads the BREAKER sheet extract from `panel_standard_data.json`. It takes a WAL-consistent SQLite backup, matches existing rows by model, pole, and AT/AF, and preserves catalog IDs for the matches. For the two 630 AF cells, it matches the former `630AT/630AF` to `630AF/630AF` and stores the worksheet text. It adds metadata for every matched worksheet row.

The live catalog snapshot used for verification contained 2,621 rows. The resulting catalog contained 2,631 rows. The worksheet contained 208 rows across 194 distinct models.

| Result | Rows |
| --- | ---: |
| Existing rows with changed pricing or configuration fields | 58 |
| Existing rows with unchanged pricing and configuration fields | 140 |
| EZC400H series rows inserted | 10 |
| New model names inserted | 0 |
| Existing rows left untouched | 2,423 |

The 58 changed rows include 33 height, 18 width, 38 depth, 2 list price, 13 net, 13 multiplier, 1 busbar rate, and 2 AT/AF changes. Some rows have several changes. The five named unpriced models were already present. All nine unpriced worksheet rows remain disabled in new quotations until a positive list price is set.

The ten duplicated EZC models retain separate EZC400N and EZC400H rows. For example, EZC400N3320N retains the EZC400N row at ₱15,885.82 and gains an EZC400H row at ₱17,771.82. The four duplicated CVS names each retain both the 500 AT and 630 AT entries under the CVS series.

| Duplicate model | Distinguishing fields |
| --- | --- |
| EZC400N3320N | EZC400N and EZC400H series |
| EZC400N3350N | EZC400N and EZC400H series |
| EZC400N3400N | EZC400N and EZC400H series |
| EZC630N3500N | EZC400N and EZC400H series |
| EZC630N3600N | EZC400N and EZC400H series |
| EZC630N3630N | EZC400N and EZC400H series |
| EZC400N4320N | EZC400N and EZC400H series |
| EZC400N4400N | EZC400N and EZC400H series |
| EZC630N4600N | EZC400N and EZC400H series |
| EZC630N4630N | EZC400N and EZC400H series |
| CVS600F ( LV563306 ) | 500AT/630AF and 630AT/630AF |
| CVS600F ( LV563312 ) | 500AT/630AF and 630AT/630AF |
| CVS600N ( LV563316 ) | 500AT/630AF and 630AT/630AF |
| CVS600N ( LV563322 ) | 500AT/630AF and 630AT/630AF |

The migration test ran on a temporary snapshot, verified all unmatched catalog rows, preserved all seven quotation headers and seven quotation items byte for byte, checked foreign keys, and reapplied the migration with zero changes. The document/API regression suite verified the older schema upgrade, the established unpriced confirmation flow, revision snapshots, route registration, and administrator permissions.
