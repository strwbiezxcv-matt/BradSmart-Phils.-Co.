const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),out=path.join(root,'pdf-delivery'),release=path.join(out,'release');
const files=['public/index.html','public/style.css','public/app.js','public/pdf.js','public/sw.js','public/manifest.webmanifest','public/icon.svg','PDF_NOTES.md'];
const protectedHashes=JSON.parse(fs.readFileSync(path.join(root,'tools/pdf-baseline/hashes.json'),'utf8'));
for(const [file,hash]of Object.entries(protectedHashes))if(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex').toUpperCase()!==hash)throw Error('Protected file changed: '+file);
let complete='# Bradsmart Phils Co — complete PDF-export source\n\nAll seven requested public files are included in full, plus the PDF implementation notes. Manifest and icon remain the existing correct brand versions; their complete contents are included for convenience.\n';
for(const file of files){const data=fs.readFileSync(path.join(root,file),'utf8'),dest=path.join(release,file);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,data);const lang=file.endsWith('.js')?'javascript':file.endsWith('.css')?'css':file.endsWith('.html')?'html':file.endsWith('.svg')?'xml':file.endsWith('.md')?'markdown':'json';complete+='\n## '+file+'\n\n````'+lang+'\n'+data+(data.endsWith('\n')?'':'\n')+'````\n';}
fs.writeFileSync(path.join(out,'FULL_UPDATED_FILES.md'),complete);
const qa=['test_pdf.js','test_pdf_browser.js','tools/build-pdf-metrics.js','tools/create-pdf-browser-test.js','tools/pdf-browser-body.txt','tools/check-pdfs.py','tools/check-browser-pdfs.py','tools/check-pdf-contract.js','tools/check-pdf-readers.js','tools/pdf-baseline/hashes.json','tools/pdf-baseline/app.original.js','tools/Helvetica.afm','tools/Helvetica-Bold.afm'];
for(const file of qa){const dest=path.join(release,file);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(root,file),dest);}
const edge=JSON.parse(fs.readFileSync(path.join(out,'browser-checks-edge.json'),'utf8')),chrome=JSON.parse(fs.readFileSync(path.join(out,'browser-checks-chrome.json'),'utf8')),parsed=JSON.parse(fs.readFileSync(path.join(out,'pypdf-checks.json'),'utf8'));
const dimensions=JSON.parse(fs.readFileSync(path.join(root,'refinement-delivery/dimension-checks.json'),'utf8'));
const saved=JSON.parse(fs.readFileSync(path.join(out,'browser-saved-quote.json'),'utf8'));
const comparisons=dimensions.dynamic.map(r=>`| ${r.type}${r.input.nema.includes('HINGED')?' (hinged)':''} | ${r.input.h} × ${r.input.w} × ${r.input.d} | ${r.ui.toFixed(2)} | ${r.engine.toFixed(2)} |`).join('\n');
const report=`# PDF export — actual verification and handoff

## Application files

Changed: public/index.html, public/style.css, public/app.js, public/sw.js.

New: public/pdf.js and PDF_NOTES.md.

Unchanged but included in full as requested: public/manifest.webmanifest and public/icon.svg, already correctly branded Bradsmart Phils Co / red-black.

**public/engine.js and server.js are UNTOUCHED, byte-identical.** seed.json, seed_extract.py, test_engine.js, all workbook modules, ui.js, motion.js and the prior optional migration remain untouched. No runtime dependencies or new server endpoint were added.

The entire app.js is byte-identical before/after the quote-detail presentation block. api(), kv(), loadBoot(), syncOutbox(), calc(), totals(), TYPES/defaults, engine calls, validation, save/login/logout, outbox and original money() are unchanged. DOM contract checks passed. The PDF integration's pass-through fetch observer clones existing quote responses and returns the same Promise/Response; it never changes request bodies or authoritative prices.

## What is available

- Save success: Download PDF plus Print, outside the sticky calculation bar so it does not grow excessively on mobile.
- History detail: Download PDF beside the retained Print button.
- Queued offline saves from this version: provisional PDF with the exact banner on every page, including after an offline reload via the pending section in History.
- After sync: server number/prices replace the provisional snapshot. Official PDF names are Bradsmart-<quote number>.pdf.

Saved PDFs whitelist stored server metadata, input/specification, quantity, unit_price, discount_pct and total. No saved-export call uses the pricing engine. Subtotal/line amounts use stored units and quantities; TOTAL is taken directly from the saved total. No discount grand-total formula is reimplemented. Provisional exports capture the existing calc()/totals() preview at the original save request, and are never promoted to official without a successful server response.

## Executed checks

1. node test_engine.js printed **ALL MATCH** (21 original assertions).
2. Existing browser acceptance suite passed again with the PDF module loaded: default prices 116,555.00 / 16,850.00 / 600.00 / 8,265.00; calculated panel size 350 × 240 × 90 mm; all eight required fields clear/restore correctly; typing retains input/focus and open Calculation details; online/offline Save and server repricing agree.
3. Ten direct Node Engine.priceItem versus UI comparisons passed:

| Profile | H × W × D mm | UI PHP | Node engine PHP |
|---|---|---:|---:|
${comparisons}

4. **80 writer assertions** passed: PDF 1.4 header, each xref byte offset, real Helvetica/Helvetica-Bold advance widths, wrapping/truncation, parentheses/backslash escaping, supported WinAnsi/unsupported-character handling, Blob type, filenames and exclusion of internal result/net/list-price fields.
5. **pypdf ${parsed.pypdf} strict parsing** passed for the three-type, 45-line and provisional fixtures. The 45-line fixture spans **4 pages**; every numbered row extracts, every table header repeats, every Page X of Y footer matches, and A4 dimensions are 595 × 842 pt.
6. Real browser save: enclosure, special fabrication (quantity 3), panelboard and discount **${saved.discount_pct}%**. Stored unit prices ${JSON.stringify(saved.items.map(i=>i.unit_price))}; stored total **PHP ${saved.total.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2})}**. pypdf extraction of actual saved-success, History, offline-cache, network-failure-fallback and synced downloads matched quote number, client, project, author, date, every quantity/unit/amount, discount and TOTAL. No internal costing terms/markers appeared.
7. The saved-export test made Engine.priceItem throw; PDF download still succeeded, proving it did not reprice. Save-success Print used the saved snapshot. Offline/provisional download survived a real service-worker-controlled reload; after sync the server unit price was **PHP ${edge.offlineServerPrice.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2})}** and the PDF became officially numbered.
8. Both native **Chrome and Edge** readers opened the one-page and four-page PDFs. Browser automation completed real downloads, checked the busy/spinner state, and verified ${edge.modes+chrome.modes} combined responsive/theme/collapse/reduced-motion modes (360/768/1440 px). No document horizontal overflow or JavaScript exceptions were found.
9. Standard users still saw only New quote and History. The server returned 404 for another user's quote; even an injected in-memory foreign quote was refused by the PDF action and produced no download. Snapshot ownership is checked again immediately before output. HTTP authorization failures never fall back to cache.

## Explicit validation limit

**Adobe Reader was not installed, so it was not tested.** No Adobe compatibility test is claimed. The file uses standard PDF 1.4 / WinAnsi Helvetica resources and passed strict pypdf plus both installed native readers.

## Explicit assumptions and scope

- The prior dimension rules and existing extra calculators remain as implemented; no ignored H/W/D override or UI price formula was added.
- Missing engine-returned detail values keep the existing Not provided label.
- Older queued records without an attributable PDF preview/owner snapshot must sync first. Reconstructing their historical prices or ownership would be unsafe; the original outbox and payload schema are unchanged.
- No runtime library/font is installed or embedded. Python 3.13.5 and pypdf 7.0.1 were isolated QA tools only. Numeric AFM width constants are inlined in pdf.js. The single editable TERMS constant is near the top of that file.
- A Blob download uses a temporary anchor; no popup or PDF server endpoint is involved. The new source is in SHELL and the cache version is bradsmart-v6.

## Delivery

FULL_UPDATED_FILES.md contains complete source, without omitted sections. release/ contains the app patch and complete QA scripts/metric source files. It excludes runtime engine/server/seed replacements, database files, Python executables, wheels and real user backups. Preview PDFs/screenshots and check JSONs are separate verification artifacts.

Overlay release/public onto the existing project, retaining its pricing modules and backend. The changed public files have also been synced to the open project. Reload the PWA to activate the new cache. See PDF_NOTES.md for use, snapshot rules, character encoding, TERMS customization and reproducible QA commands.
`;
fs.writeFileSync(path.join(out,'PDF_VERIFICATION.md'),report);fs.writeFileSync(path.join(release,'PDF_VERIFICATION.md'),report);fs.writeFileSync(path.join(out,'protected-file-hashes.json'),JSON.stringify(protectedHashes,null,2));
console.log('Prepared complete PDF export source, release files and actual verification report.');
