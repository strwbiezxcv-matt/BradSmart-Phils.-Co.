// QA-only: render the same SVG pages sent to browser printing and retain the
// browser's PDF for independent page/text comparison with the native writer.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),PDF=require('../public/pdf');
let harness;
(async()=>{
 const root=path.resolve(__dirname,'../pdf-seven-delivery'),fixture=JSON.parse(fs.readFileSync(path.join(root,'fixtures.json'),'utf8')).find(f=>f.name==='sample-six-panels');
 const document='<!doctype html><html><head><meta charset="utf-8"><title>Quotation print QA</title><style>html,body{margin:0;padding:0;background:#fff}</style></head><body class="pdf-printing"><article class="pdf-print-sheet">'+PDF.printHTML(fixture.quote)+'</article></body></html>';
 const file=path.join(root,'sample-print.html');fs.writeFileSync(file,document);
 harness=await require('./browser-harness').start();
 await harness.cmd('Page.navigate',{url:pathToFileURL(file).href});await harness.until('document.querySelectorAll(".doc-page").length===2');
 await harness.script(`await Promise.all([...new Set([...document.querySelectorAll('image')].map(el=>el.getAttribute('href')))].map(src=>{const img=new Image();img.src=src;return img.decode()}))`);
 assert.equal(await harness.evaluate('document.querySelectorAll(".doc-page").length'),fixture.pageCount);
 for(const text of ['2PB (2F)','1PB (GF)','1BPB (LL1)','2BPB (LL2)','ACCU','ELEV','BPC2026 - J439','Page 1 of 2','Page 2 of 2'])assert.ok(await harness.evaluate('document.body.textContent.includes('+JSON.stringify(text)+')'));
 await harness.cmd('Emulation.setEmulatedMedia',{media:'print'});await harness.cmd('Emulation.setDeviceMetricsOverride',{width:910,height:1287,deviceScaleFactor:1,mobile:false});
 const printed=await harness.cmd('Page.printToPDF',{printBackground:true,preferCSSPageSize:true,displayHeaderFooter:false});fs.writeFileSync(path.join(root,'sample-browser-print.pdf'),Buffer.from(printed.data,'base64'));
 const shot=await harness.cmd('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(root,'sample-svg-print.png'),Buffer.from(shot.data,'base64'));
 console.log('PASS: exact SVG print pages, all six designations, reference and Page X of Y; browser-print PDF retained for strict parsing.');
})().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>harness?.close());
