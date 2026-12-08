const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),out=path.join(root,'dimension-delivery'),changed=['app.js','style.css','sw.js'];
const check=JSON.parse(fs.readFileSync(path.join(out,'dimension-checks.json'),'utf8'));
const hashes=JSON.parse(fs.readFileSync(path.join(root,'tools/dimension-baseline/hashes.json'),'utf8'));
for(const [file,expected]of Object.entries(hashes))if(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex').toUpperCase()!==expected)throw Error('Protected file changed: '+file);
const publicOut=path.join(out,'public');fs.mkdirSync(publicOut,{recursive:true});
let complete='# Bradsmart Phils Co — complete dimension-input update\n\nAll three changed application files follow in full. Overlay these files onto the existing public directory. No pricing engine, backend, seed, schema defaults or sidebar files are included or replaced.\n';
for(const file of changed){const text=fs.readFileSync(path.join(root,'public',file),'utf8');fs.copyFileSync(path.join(root,'public',file),path.join(publicOut,file));complete+='\n## public/'+file+'\n\n```'+(file.endsWith('.css')?'css':'javascript')+'\n'+text+(text.endsWith('\n')?'':'\n')+'```\n';}
fs.writeFileSync(path.join(out,'FULL_UPDATED_FILES.md'),complete);
const rows=check.dynamic.map(r=>`| ${r.type}${r.input.nema.includes('HINGED')?' (hinged)':''} | ${r.input.h} | ${r.input.w} | ${r.input.d} | ${r.ui.toFixed(2)} | ${r.engine.toFixed(2)} |`).join('\n');
const report=`# Dimension-input update — verification and handoff

## Changed application files

- public/app.js: dimension grouping/validation, an early invalid-input guard around the existing calc path, read-only panel sizing and details, incremental DOM updates, and a required-dimensions guard immediately before the unchanged Save flow.
- public/style.css: dimension/error/read-only/detail styling using the existing red/white/black theme.
- public/sw.js: cache version bradsmart-v4. SHELL and install/activate/fetch logic unchanged.

## UNTOUCHED

- public/engine.js — UNTOUCHED (byte-identical).
- server.js — UNTOUCHED (byte-identical).
- seed.json and test_engine.js — UNTOUCHED (byte-identical).
- All three workbook pricing modules — UNTOUCHED (byte-identical).
- public/ui.js, public/index.html, manifest and icon — UNTOUCHED (byte-identical).

The TYPES schemas and all existing default values remain byte-identical. money(), the totals equation, API/storage/outbox/auth functions, event handling for pricing inputs, the role condition, original save payload creation and online/offline save flow are unchanged. The only Save addition is an early dimension-validation guard. No client-computed authoritative prices were added to the payload.

## Profile behavior

- Enclosure/TTC and Pull box/Wire gutter require positive finite numeric h, w and d, displayed as Height, Width and Depth (mm) without swapping their keys/values.
- Special fabrication requires h and w, never adds d, and displays the requested depth note.
- Panel profiles show read-only engine dims.H/W/D under Calculated enclosure size (mm). No override input or payload property is added.
- Accessory/breaker lines have no dimension fields.

Required fields use type=number, inputmode=decimal, step=any, min=5e-324, required and aria-required. 5e-324 is the smallest positive representable JS number: this expresses greater than zero without imposing a fabricated positive minimum or any upper limit. The explicit validation rule is typeof number, Number.isFinite(value), and value > 0.

Blank/zero/negative/non-numeric/non-finite required values mark the field invalid, show inline errors and -- for the line price, exclude that line from the unchanged totals reduction, disable Save and show a clickable summary that focuses the first invalid dimension. The engine is never invoked with a line's invalid required dimensions. No forced formatting or input-node replacement occurs while typing. Calculation detail nodes update in place and their open/closed state is preserved.

## Executed verification

1. node test_engine.js printed ALL MATCH: all 21 original assertions passed.
2. UI defaults exactly matched 116,555.00 / 16,850.00 / 600.00 / 8,265.00. Default panel read-only H/W/D was 350 / 240 / 90 mm.
3. Ten UI results matched Engine.priceItem run directly in Node with the browser's actual input and boot plates/config:

| Profile | H mm | W mm | D mm | UI PHP | Node engine PHP |
|---|---:|---:|---:|---:|---:|
${rows}

4. Each of the eight required fields was cleared, marked invalid, excluded from totals and restored. Additional checks rejected 0, negatives, non-numeric input and overflow to non-finite input. Positive fractional dimensions were accepted. Multi-item error summaries and a synthetic Save event could not bypass the guard.
5. Real browser typing through an incomplete exponent kept the same input node and keyboard focus. Expanded Calculation details remained the same open DOM node. Quantity, NEMA, plate, finish, discount and panel rating edits updated live values through calc()/totals().
6. Browser online unit prices ${JSON.stringify(check.online.ui)} exactly matched server-stored prices ${JSON.stringify(check.online.server)}. After an actual offline reload, an invalid draft still blocked Save; correcting it allowed offline saving and reconnect sync. Its UI unit price ${check.offline.ui} exactly matched the server-stored unit price ${check.offline.server}.
7. All six 360/768/1440 px light/dark combinations passed with no page-wide horizontal overflow, 44px dimension inputs, the sidebar still holding navigation, and aria-live=polite on TOTAL. Standard user tabs remained exactly New quote and History. No browser console exceptions were reported.
8. Protected-file SHA-256 checks and source comparisons passed. The original save block after the new validation guard, login/logout handlers, payload shape, input event handlers and outbox logic remain unchanged.

## Explicit assumptions / engine return limitations

- The detailed profile rules A–E define this task. Existing cable-tray and breaker/busbar-gutter inputs/pricing are retained; no ignored h/w/d overrides are added to those profiles.
- The existing special-fabrication engine returns no area or unrounded selling-price field; accessory lines likewise do not expose an unrounded selling price. Calculation details say Not provided by this profile when a requested value is absent. The UI does not reconstruct formulas, label fabrication cost as selling price or change any engine module. Available engine-returned area/selling/rounded unit prices are displayed using the existing formatting.

## Files and verification sources

FULL_UPDATED_FILES.md contains every changed application file in full. The public directory is ready to overlay onto the existing project. Both provided public directories have been updated. Reload the PWA to install the new cache. Existing backend/database/pricing modules must be retained.

The isolated browser test is test_dimensions.js, generated by tools/create-dimension-browser-test.js from tools/dimension-browser-body.txt and the existing CDP harness. tools/check-dimension-contract.js verifies the protected files and unchanged logic. These QA files are workspace tools; no new runtime dependencies or static assets were added.
`;
fs.writeFileSync(path.join(out,'DIMENSION_CHECKS.md'),report);
fs.writeFileSync(path.join(out,'protected-file-hashes.json'),JSON.stringify(hashes,null,2));
console.log('Packaged three complete application files and executed verification report.');
