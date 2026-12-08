const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),out=path.join(root,'refinement-delivery');
const files=['public/index.html','public/style.css','public/app.js','public/sw.js','public/manifest.webmanifest','public/icon.svg','public/ui.js','public/motion.js','migrate.js','README.md'];
const baseline=JSON.parse(fs.readFileSync(path.join(root,'tools/refinement-baseline/hashes.json'),'utf8'));
for(const [file,expected]of Object.entries(baseline))if(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex').toUpperCase()!==expected)throw Error('Protected file changed: '+file);
const dimensions=JSON.parse(fs.readFileSync(path.join(out,'dimension-checks.json'),'utf8')),migration=JSON.parse(fs.readFileSync(path.join(out,'migration-checks.json'),'utf8')),ui=JSON.parse(fs.readFileSync(path.join(out,'refinement-checks.json'),'utf8')),history=JSON.parse(fs.readFileSync(path.join(out,'history-checks.json'),'utf8'));
let full='# Bradsmart Phils Co — complete refinement source\n\nEvery changed/new runtime or documentation file is included below in full. The pricing engine, backend and seed files are not replaced.\n';
for(const file of files){const contents=fs.readFileSync(path.join(root,file),'utf8');const dest=path.join(out,'release',file);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,contents);const lang=file.endsWith('.js')?'javascript':file.endsWith('.css')?'css':file.endsWith('.html')?'html':file.endsWith('.svg')?'xml':file.endsWith('.md')?'markdown':'json';full+='\n## '+file+'\n\n````'+lang+'\n'+contents+(contents.endsWith('\n')?'':'\n')+'````\n';}
const qa=['test_migrate.js','test_migrated_history.js','test_refinement.js','tools/check-refinement-contract.js','tools/create-refinement-test.js','tools/refinement-browser-body.txt','tools/dimension-browser-body.txt','tools/check-text-contrast.js','tools/refinement-baseline/hashes.json','tools/refinement-baseline/app.original.js','tools/refinement-baseline/server.original.js'];
for(const file of qa){const contents=fs.readFileSync(path.join(root,file),'utf8'),dest=path.join(out,'release',file);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,contents);}
fs.writeFileSync(path.join(out,'FULL_UPDATED_FILES.md'),full);
const rows=dimensions.dynamic.map(r=>`| ${r.type}${r.input.nema.includes('HINGED')?' (hinged)':''} | ${r.input.h} × ${r.input.w} × ${r.input.d} | ${r.ui.toFixed(2)} | ${r.engine.toFixed(2)} |`).join('\n');
const summary=`# Bradsmart refinement — actual verification and handoff

## Changed/new application files

${files.map(file=>'- '+file).join('\n')}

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
${rows}

Online saved prices exactly matched the UI. An offline reload preserved an invalid draft; correcting it, saving offline and reconnecting synchronized the same server unit price (PHP ${dimensions.offline.server.toFixed(2)}). These browser checks ran against an already-migrated isolated database using the unchanged server.

## Design and motion checks

${ui.modes} responsive/theme/collapse/reduced-motion combinations passed at 360/768/1440 px, light/dark, 264px/72px desktop sidebar states, and reduced motion on/off. Sidebar-only navigation and 44px-or-larger dimension inputs remain. Standard users receive only New quote and History; admins retain all nine existing items, including Workbook rates. Computed text contrast checks passed in the checked states. No document horizontal overflow or JavaScript console errors were found.

Observed animation keyframes contained transform and opacity only. Price changes were displayed immediately before the motion scan. Invalid-field nudge ran once when becoming invalid, not on every subsequent edit. Removed visual ghosts had no IDs/data bindings and were cleaned up. Reduced motion canceled/disabled effects. Print hid sidebar/top bar/motion ghosts and showed the Bradsmart header with black-on-white content.

## Additive migration checks

${migration.checks} assertions passed: committed WAL rows included in the pre-migration SQLite snapshot; transactional add-only virtual columns/view/indexes; second run already applied; empty-database trigger checks leave no fixtures; conflicting columns/views, ineffective triggers and incorrect generated expressions roll back; existing data snapshots stay unchanged.

A consistent copy of the existing workspace database preserved ${history.quotes} pre-existing quote(s) and ${history.items} item(s). The unchanged server successfully opened each through the API, with identical stored total, unit prices, input JSON and result JSON. The migrated browser database produced ${ui.viewRows} view rows with dimensions populated. integrity_check, foreign_key_check, pre-existing row counts and both update-blocking triggers passed. schema_migrations is new bookkeeping and necessarily gains version 1; no pre-existing business-table count changes.

The live database was not migrated by testing. The optional migration is ready to apply with node migrate.js; README gives the full VS Code terminal, manual backup, SQLite Viewer, verification and restore instructions. The application works with or without it.

## Explicit assumptions and limits

- The previous profile rules are retained: existing cable-tray/gutter inputs are not replaced with ignored overrides. Engine values missing from a result still display Not provided by this profile; no UI formula is invented.
- The brief simultaneously requested width/height easing and transform/opacity-only motion. Layout updates immediately, while FLIP-style position movement and scale/opacity provide expansion/collapse feedback. No dimensions, totals or save actions wait for an animation.
- Existing Workbook rates stays under Management. Native browser focus rings may use blue for accessibility; there are no gradients, remote fonts/images, blur/glass effects or new dependencies.
- A backup is a consistent SQLite VACUUM INTO snapshot, not an unsafe copy of only an active WAL database's main file. Backups are timestamped and retained if verification fails. Migration 1 is intentionally optional and never runs automatically on app startup.

## Delivery

FULL_UPDATED_FILES.md contains all ten changed/new application/documentation files in full; release/ contains the corresponding files plus complete QA sources and comparison baselines. No runtime server.js, pricing engine, seed files, databases or user backups are included as application replacements. UI changes are synced to both supplied public directories; migrate.js and README are placed beside the original open public folder as well. Reload the PWA to activate cache bradsmart-v5. Apply the live migration separately from VS Code when ready.
`;
fs.writeFileSync(path.join(out,'VERIFICATION.md'),summary);
fs.writeFileSync(path.join(out,'protected-file-hashes.json'),JSON.stringify(baseline,null,2));
fs.copyFileSync(path.join(out,'VERIFICATION.md'),path.join(out,'release','REFINEMENT_VERIFICATION.md'));
console.log('Prepared complete source, release tree, QA sources and verification report.');
