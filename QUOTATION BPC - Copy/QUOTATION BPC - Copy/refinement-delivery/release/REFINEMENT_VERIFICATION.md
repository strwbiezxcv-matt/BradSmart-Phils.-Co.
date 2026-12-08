# Bradsmart refinement — actual verification and handoff

## Changed/new application files

- public/index.html
- public/style.css
- public/app.js
- public/sw.js
- public/manifest.webmanifest
- public/icon.svg
- public/ui.js
- public/motion.js
- migrate.js
- README.md

## UNTOUCHED

- public/engine.js — UNTOUCHED, byte-identical.
- server.js — UNTOUCHED, byte-identical: no routes, authentication, role checks, repricing, audit, idempotency or triggers changed.
- seed.json, seed_extract.py and test_engine.js — UNTOUCHED.
- public/workbook-calculators.js, workbook-runtime.js and workbook-data.js — UNTOUCHED.

The only app.js change from the preceding dimension update is data-visual-key on each item card. api(), kv(), loadBoot(), syncOutbox(), calc(), totals(), TYPES defaults, engine calls, money formatting, save/login/logout and validation logic remain byte-identical. UI motion lives separately in motion.js. Request payloads and authoritative server pricing remain unchanged.

## Pricing, dimensions and save checks

node test_engine.js printed ALL MATCH (21 original checks). The four UI defaults matched PHP 116,555.00 / 16,850.00 / 600.00 / 8,265.00. Calculated panel H/W/D remained 350 / 240 / 90 mm. Eight required fields were cleared/restored; invalid rows never invoked the engine, showed --, were excluded from totals and blocked Save. Focus, input nodes and expanded calculation details survived typing. Dimensions remain under h/w/d, and special fabrication adds no depth.

Ten UI versus direct Node Engine.priceItem checks passed:

| Profile | H × W × D (mm) | UI PHP | Node engine PHP |
|---|---|---:|---:|
| enclosure | 1999 × 1100 × 600 | 104025.00 | 104025.00 |
| enclosure | 2000 × 1100 × 600 | 116555.00 | 116555.00 |
| enclosure | 2000 × 1200 × 600 | 122555.00 | 122555.00 |
| enclosure | 2000 × 1100 × 650 | 119565.00 | 119565.00 |
| pullbox | 1999 × 300 × 250 | 15080.00 | 15080.00 |
| pullbox | 2000 × 300 × 250 | 15520.00 | 15520.00 |
| pullbox | 2200 × 400 × 250 | 19675.00 | 19675.00 |
| pullbox | 2200 × 300 × 300 | 18280.00 | 18280.00 |
| pullbox (hinged) | 1999 × 300 × 250 | 17285.00 | 17285.00 |
| pullbox (hinged) | 2000 × 300 × 250 | 19815.00 | 19815.00 |

Online saved prices exactly matched the UI. An offline reload preserved an invalid draft; correcting it, saving offline and reconnecting synchronized the same server unit price (PHP 104025.00). These browser checks ran against an already-migrated isolated database using the unchanged server.

## Design and motion checks

24 responsive/theme/collapse/reduced-motion combinations passed at 360/768/1440 px, light/dark, 264px/72px desktop sidebar states, and reduced motion on/off. Sidebar-only navigation and 44px-or-larger dimension inputs remain. Standard users receive only New quote and History; admins retain all nine existing items, including Workbook rates. Computed text contrast checks passed in the checked states. No document horizontal overflow or JavaScript console errors were found.

Observed animation keyframes contained transform and opacity only. Price changes were displayed immediately before the motion scan. Invalid-field nudge ran once when becoming invalid, not on every subsequent edit. Removed visual ghosts had no IDs/data bindings and were cleaned up. Reduced motion canceled/disabled effects. Print hid sidebar/top bar/motion ghosts and showed the Bradsmart header with black-on-white content.

## Additive migration checks

31 assertions passed: committed WAL rows included in the pre-migration SQLite snapshot; transactional add-only virtual columns/view/indexes; second run already applied; empty-database trigger checks leave no fixtures; conflicting columns/views, ineffective triggers and incorrect generated expressions roll back; existing data snapshots stay unchanged.

A consistent copy of the existing workspace database preserved 1 pre-existing quote(s) and 1 item(s). The unchanged server successfully opened each through the API, with identical stored total, unit prices, input JSON and result JSON. The migrated browser database produced 6 view rows with dimensions populated. integrity_check, foreign_key_check, pre-existing row counts and both update-blocking triggers passed. schema_migrations is new bookkeeping and necessarily gains version 1; no pre-existing business-table count changes.

The live database was not migrated by testing. The optional migration is ready to apply with node migrate.js; README gives the full VS Code terminal, manual backup, SQLite Viewer, verification and restore instructions. The application works with or without it.

## Explicit assumptions and limits

- The previous profile rules are retained: existing cable-tray/gutter inputs are not replaced with ignored overrides. Engine values missing from a result still display Not provided by this profile; no UI formula is invented.
- The brief simultaneously requested width/height easing and transform/opacity-only motion. Layout updates immediately, while FLIP-style position movement and scale/opacity provide expansion/collapse feedback. No dimensions, totals or save actions wait for an animation.
- Existing Workbook rates stays under Management. Native browser focus rings may use blue for accessibility; there are no gradients, remote fonts/images, blur/glass effects or new dependencies.
- A backup is a consistent SQLite VACUUM INTO snapshot, not an unsafe copy of only an active WAL database's main file. Backups are timestamped and retained if verification fails. Migration 1 is intentionally optional and never runs automatically on app startup.

## Delivery

FULL_UPDATED_FILES.md contains all ten changed/new application/documentation files in full; release/ contains the corresponding files plus complete QA sources and comparison baselines. No runtime server.js, pricing engine, seed files, databases or user backups are included as application replacements. UI changes are synced to both supplied public directories; migrate.js and README are placed beside the original open public folder as well. Reload the PWA to activate cache bradsmart-v5. Apply the live migration separately from VS Code when ready.
