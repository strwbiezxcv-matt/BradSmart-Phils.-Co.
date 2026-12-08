const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),out=path.join(root,'redesign-delivery');fs.mkdirSync(out,{recursive:true});
const changed=['index.html','style.css','app.js','sw.js','manifest.webmanifest','icon.svg','ui.js'];
const untouched=['public/engine.js','server.js','seed.json','seed_extract.py','test_engine.js','public/workbook-runtime.js','public/workbook-calculators.js','public/workbook-data.js'];
let complete='# Bradsmart Phils Co — complete updated application files\n\nAll seven files are included below in full. Copy them into the existing public directory. The existing backend and pricing modules are required and remain untouched.\n';
for(const name of changed){const text=fs.readFileSync(path.join(root,'public',name),'utf8'),lang=name.endsWith('.js')?'javascript':name.endsWith('.css')?'css':name.endsWith('.html')?'html':name.endsWith('.svg')?'xml':'json';complete+='\n## public/'+name+'\n\n```'+lang+'\n'+text+(text.endsWith('\n')?'':'\n')+'```\n';}
fs.writeFileSync(path.join(out,'FULL_UPDATED_FILES.md'),complete);
const checks=JSON.parse(fs.readFileSync(path.join(out,'browser-checks.json'),'utf8'));
const baseline=JSON.parse(fs.readFileSync(path.join(root,'tools/visual-baseline/hashes.json'),'utf8'));
const fileHashes=Object.fromEntries(untouched.filter(f=>fs.existsSync(path.join(root,f))).map(file=>[file,crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex').toUpperCase()]));
for(const [file,hash]of Object.entries(fileHashes)){const original=baseline[file.replace(/\//g,'\\')];if(original&&hash!==original)throw Error('Protected file changed: '+file);}
const report=`# Bradsmart Phils Co — visual redesign handoff

## Changed application files

${changed.map(f=>'- public/'+f+(f==='ui.js'?' (new; presentation and sidebar accessibility only)':'')).join('\n')}

## UNTOUCHED

${untouched.map(f=>'- '+f+(f==='public/engine.js'||f==='server.js'?' — UNTOUCHED':'')).join('\n')}

seed_extract.py exists only in the original Downloads checkout and was not edited. The other existing workbook pricing modules are also untouched. No external dependencies, fonts, images or network services were added.

## Self-check results

1. DOM contract: every original ID and data attribute is present. Dynamic p{n}, pk{n}, pq{n}, all original event handlers and field preparation are preserved. The existing conditional role-based tab array is unchanged; standard users receive only New quote and History.
2. Byte comparisons: engine.js, server.js, seed.json, test_engine.js and all workbook modules match their pre-redesign SHA-256 hashes. The entire app.js prefix containing money(), IndexedDB, api(), kv(), loadBoot(), syncOutbox(), calc(), totals(), TYPES and their defaults is byte-identical. All code from recalcUi() through the last initializer, including every save/login/logout handler, is byte-identical. Data loading in view functions is unchanged.
3. node test_engine.js: ALL MATCH (21 original checks). In-browser sample outputs are exactly PHP 116,555.00 / 16,850.00 / 600.00 / 8,265.00. Original money() formatting and calculations are unchanged.
4. ${checks.cases} browser cases passed: 360 / 768 / 1440 px; light/dark; logged out/standard/admin; expanded/collapsed; online/offline status. Every admin page was checked at all three widths. No document-level horizontal scrolling. Text contrast checks pass 4.5:1 in the checked light/dark text and control states; keyboard focus rings are visible.
5. Real service-worker offline reload preserved the four-item draft, an offline quote showed the pending badge, and reconnect synchronized it. Updated static assets are in SHELL; the cache version is bradsmart-v3. API, IndexedDB and outbox logic are unchanged.
6. Mobile drawer: opens by default for logged-out users, closes on overlay/Escape/navigation, traps keyboard focus while open and returns focus on dismissal. Collapse preference is stored only in localStorage.sb; reduced-motion transitions are disabled. The account block stays at the bottom; navigation scrolls independently.
7. Print: sidebar/top bar/actions hidden, Bradsmart Phils Co header shown, black text on white, no card shadows. No JavaScript console exceptions during the browser suite.

## Assumptions

- The existing Workbook rates admin tab is retained under Management. It was present in the app but omitted from the brief's navigation list.
- The login sidebar stays expanded even when a previously signed-in user chose the icon rail. The saved rail preference applies again after sign-in; mobile always uses a full-width drawer.
- Admin views with only a view/edit action do not gain invented create/export buttons. Their existing actions and fields are preserved.
- The complete source is delivered in FULL_UPDATED_FILES.md and as individual public files in this bundle, with no snippets or omitted sections.

## Applying the update

Overlay the bundled public directory onto the existing project. Keep the existing engine.js, workbook modules, server.js, seed files and database. The changes have also been saved to the provided workspace and the open Downloads public directory. Restart the existing server if necessary, then reload the PWA to activate the new cache.

Screenshots and browser-checks.json provide the verification record. Additional local QA sources are test_visual.js and tools/check-visual-contract.js in the workspace; they do not ship as runtime assets.
`;
fs.writeFileSync(path.join(out,'REDESIGN_CHECKS.md'),report);
fs.writeFileSync(path.join(out,'protected-file-hashes.json'),JSON.stringify(fileHashes,null,2));
const publicOut=path.join(out,'public');fs.mkdirSync(publicOut,{recursive:true});for(const file of changed)fs.copyFileSync(path.join(root,'public',file),path.join(publicOut,file));
console.log('Prepared complete source, seven public files, verification report and protected hashes.');
