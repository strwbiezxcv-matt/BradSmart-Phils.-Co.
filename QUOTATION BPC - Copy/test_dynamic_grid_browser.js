// Real Edge events, isolated SQLite/IndexedDB, and the unchanged shared engine/PDF writer.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const Engine=require('./public/engine'),PDF=require('./public/pdf');
const output=path.join(__dirname,'dynamic-grid-delivery');fs.mkdirSync(output,{recursive:true});
const protectedFiles=['public/engine.js','public/workbook-calculators.js','server.js','seed.json','test_engine.js',...fs.readdirSync(path.join(__dirname,'public')).filter(f=>/^pdf.*\.js$/.test(f)).map(f=>'public/'+f)];
const hash=file=>crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname,file))).digest('hex');
const beforeHashes=Object.fromEntries(protectedFiles.map(file=>[file,hash(file)]));
const baselineHashFile=path.join(output,'protected-hashes-before.json');
const scopeBaseline=fs.existsSync(baselineHashFile)?JSON.parse(fs.readFileSync(baselineHashFile,'utf8')):[];
for(const entry of scopeBaseline)assert.equal(hash(entry.path),entry.sha256,'Protected file changed from the captured dynamic-grid scope baseline: '+entry.path);
const escapeRegExp=value=>String(value).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
let h,stage='startup';const cases=[],pricePairs=[];
(async()=>{
 h=await require('./tools/browser-harness').start();const {cmd,evaluate,script,input,until,pause}=h;
 const rows='[data-breaker-grid="0"] [data-grid-row]:not([data-grid-row="main"])';
 const model=slot=>`[data-grid-item="0"][data-grid-slot="${slot}"][data-grid-model]`;
 const qty=slot=>`[data-grid-item="0"][data-grid-slot="${slot}"][data-grid-qty]`;
 const remove=slot=>`[data-grid-item="0"][data-grid-slot="${slot}"][data-grid-clear]`;
 const add=count=>`[data-grid-item="0"][data-grid-add="${count}"]`;
 const rowCount=()=>evaluate(`document.querySelectorAll(${JSON.stringify(rows)}).length`);
 const click=selector=>script(`const button=document.querySelector(${JSON.stringify(selector)});if(!button)throw Error('Missing control '+${JSON.stringify(selector)});button.click()`);
 const branchCount=()=>evaluate('S.draft.items[0].input.branches.length');
 async function screenshot(name){const value=await cmd('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(output,name+'.png'),Buffer.from(value.data,'base64'));}
 async function newPanel(type='PANELBOARD'){
  if(await evaluate('S.tab!=="new"')){await click('[data-go="new"]');await until('Boolean(document.querySelector("#addt"))');}
  await click('#clr');await until('S.draft.items.length===0');
  await input('#addt','panelboard');await click('#add');await until('Boolean(document.querySelector("[data-breaker-grid]"))');
  assert.equal(await rowCount(),3,'A new panel starts with exactly three visible empty branches');
  if(type!=='PANELBOARD'){await input('[data-i="0"][data-k="panelType"]',type);await until(`S.draft.items[0].input.panelType===${JSON.stringify(type)}`);}
  await input('#cl',await evaluate('String(S.boot.clients[0].id)'));
 }
 async function fillBranches(count){
  while(await rowCount()<count){const remaining=count-await rowCount();await click(add(remaining>=5?5:1));await pause(10);}
  for(let index=0;index<count;index++){await input(model(index),models[index%models.length]);await input(qty(index),1);}
  await until(`S.draft.items[0].input.branches.length===${count}`);
  assert.equal(await evaluate('document.querySelector("#save").disabled'),false,'Unused empty rows and optional main must not block saving');
 }
 function verifyFilled(inputValue,count,expectedModels){
  assert.equal(inputValue.branches.length,count);assert.equal(Boolean(inputValue.main),false);
  assert.deepEqual(inputValue.branches.map(b=>String(b.model).trim()),expectedModels);
  assert.ok(inputValue.branches.every(b=>b&&typeof b.model==='string'&&b.model.trim()&&Number.isInteger(b.qty)&&b.qty>=1));
 }
 function verifyPdfSchedule(quote,count,expectedModels){
  const item=quote.items[0],normalized=PDF.normalized(quote),schedule=normalized.lines[0].specification.schedule;
  assert.equal(schedule.length,count,'PDF schedule contains exactly the filled branch rows');
  assert.deepEqual(schedule.map(row=>String(row.model).trim()),expectedModels);
  const bytes=Buffer.from(PDF.build(quote).bytes),body=bytes.toString('latin1');
  for(const selected of new Set(expectedModels)){
   const expected=expectedModels.filter(value=>value===selected).length;
   assert.equal((body.match(new RegExp(escapeRegExp(selected),'g'))||[]).length,expected,'Actual PDF contains each selected model exactly once per filled row');
  }
  assert.ok(!body.includes('Choose a MODEL')&&!body.includes('Unknown model'));
  return {pageCount:PDF.build(quote).pageCount,unit:item.unit_price,total:quote.total};
 }
 async function verifyRevisionPrefill(quote,count){
  await click('[data-go="history"]');await until(`Boolean(document.querySelector('[data-q="${quote.id}"]'))`);
  await click(`[data-q="${quote.id}"]`);await until('Boolean(document.querySelector("#rev"))');await click('#rev');await until('Boolean(document.querySelector("#revision-reason"))');
  assert.equal(await branchCount(),count);assert.equal(await rowCount(),Math.min(18,count+1),'A saved panel reopens with its filled rows plus one empty row');
  const expected=quote.items[0].input.branches.map(b=>String(b.model).trim());
  assert.deepEqual(await evaluate('S.draft.items[0].input.branches.map(b=>String(b.model).trim())'),expected);
  await click('#clr');await until('S.draft.items.length===0');
 }
 await until('Boolean(document.querySelector("#go"))');await input('#lu','admin');await input('#lp',h.password);await click('#go');await until('Boolean(document.querySelector("#addt"))');
 await script('await api("PUT","/api/reference-counter",{year:new Date().getFullYear(),next_seq:439});await loadBoot();await render()');
 await until('Boolean(navigator.serviceWorker.controller)');
 const catalog=await evaluate('S.boot.catalog');const models=['EZC100N3060','EZC100H3100','A9F74120'];
 for(const name of models){const found=catalog.find(row=>String(row.model).trim()===name);assert.ok(found&&found.price!==null&&!found.unpriced,'Known priced source model '+name);}
 const missing=catalog.find(row=>String(row.model).trim()==='A9F84332');assert.ok(missing&&missing.price===null&&missing.unpriced);

 stage='partial rows, defaults and used-row confirmation';await newPanel();
 assert.equal(await branchCount(),0);assert.ok((await evaluate('document.querySelector("[data-breaker-grid]").textContent')).includes('No main breaker selected'));
 assert.equal(await evaluate('calc(S.draft.items[0]).unit'),8855);
 await input(qty(0),2);assert.equal(await evaluate('document.querySelector("#save").disabled'),true);
 assert.equal(await evaluate('document.activeElement.hasAttribute("data-grid-qty")&&document.activeElement.dataset.gridSlot==="0"'),true,'Partial-row feedback retains the edited field focus');
 assert.ok((await evaluate(`document.querySelector(${JSON.stringify(model(0))}).closest('tr').textContent`)).includes('Choose a MODEL'));
 const invalid=await evaluate(`(()=>{const row=document.querySelector(${JSON.stringify(model(0))}).closest('tr'),el=row.querySelector('[aria-invalid="true"]');return el?{described:el.getAttribute('aria-describedby'),exists:Boolean(document.getElementById(el.getAttribute('aria-describedby')))}:null})()`);assert.ok(invalid?.exists,'Partial-row error must be connected through aria-describedby');
 await input('#addt','panelboard');await click('#add');await until('Boolean(document.querySelector("#p1"))');assert.equal(await evaluate('calc(S.draft.items[1]).unit'),8855,'A partial row must not invalidate a different panel line');
 await input(model(0),models[0]);assert.equal(await evaluate('document.querySelector("#save").disabled'),false);
 for(const value of [-1,1.5]){await input(qty(0),value);assert.equal(await evaluate('document.querySelector("#save").disabled'),true,'Invalid branch quantity '+value);}
 await input(qty(0),0);assert.equal(await evaluate('document.querySelector("#save").disabled'),false,'Zero CB PCS is valid and excluded from pricing');
 await input(qty(0),'');assert.equal(await evaluate('S.draft.items[0].input.branches[0].qty'),0,'Selected model with blank CB PCS counts as zero');assert.equal(await evaluate('document.querySelector("#save").disabled'),false);
 await input(model(0),'UNKNOWN-DYNAMIC-MODEL');assert.equal(await evaluate('document.querySelector("#save").disabled'),true);assert.ok((await evaluate(`document.querySelector(${JSON.stringify(model(0))}).closest('tr').textContent`)).includes('Unknown model'));
 await input(model(0),String(missing.model).trim());assert.equal(await evaluate('document.querySelector("#save").disabled'),true);assert.equal(await evaluate('document.querySelector(".unpriced-confirmation").hidden'),false);
 await script('document.querySelector("#unpriced-confirmed").checked=true;document.querySelector("#unpriced-confirmed").dispatchEvent(new Event("input",{bubbles:true}))');assert.equal(await evaluate('document.querySelector("#save").disabled'),false);
 await click(remove(0));await until('S.draft.items[0].input.branches.length===0');assert.equal(await evaluate('document.querySelector(".unpriced-confirmation").hidden'),true);assert.equal(await evaluate('document.querySelector("#save").disabled'),false,'Removing the only unpriced row clears its confirmation requirement');

 stage='add, delete, compaction and keyboard';await newPanel();await fillBranches(3);
 await pause(220); // Finish prior row-entry motion before measuring a separate edit.
 const retainedModels=await evaluate('S.draft.items[0].input.branches.map(b=>String(b.model).trim())');
 await script("const grid=document.querySelector('.breaker-grid-scroll');grid.scrollLeft=900;const y=document.querySelector('[data-breaker-grid]').getBoundingClientRect().top+scrollY;scrollTo({top:y-75,behavior:'instant'});window.dynamicScroll={x:grid.scrollLeft,y:scrollY}");
 await script(`window.dynamicRetainedField=document.querySelector(${JSON.stringify(model(0))});dynamicRetainedField.focus({preventScroll:true});dynamicRetainedField.dispatchEvent(new Event('input',{bubbles:true}))`);
 assert.equal(await evaluate('document.activeElement===dynamicRetainedField&&dynamicRetainedField.isConnected'),true,'Live recalculation keeps the input node focused in place');
 const editScroll=await evaluate('({before:dynamicScroll,after:{x:document.querySelector(".breaker-grid-scroll").scrollLeft,y:scrollY}})');assert.ok(Math.abs(editScroll.after.x-editScroll.before.x)<=2&&Math.abs(editScroll.after.y-editScroll.before.y)<=2,'Live editing preserves horizontal and page scroll: '+JSON.stringify(editScroll));
 await click(remove(1));await until('S.draft.items[0].input.branches.length===2');
 assert.deepEqual(await evaluate('S.draft.items[0].input.branches.map(b=>String(b.model).trim())'),[retainedModels[0],retainedModels[2]]);
 assert.equal(await evaluate('document.activeElement.dataset.gridSlot'),'1','Middle deletion focuses the row below after it shifts up');
 assert.equal(await evaluate('Math.abs(document.querySelector(".breaker-grid-scroll").scrollLeft-dynamicScroll.x)<=2'),true,'Delete retains horizontal scroll');
 assert.equal(await evaluate('Math.abs(scrollY-dynamicScroll.y)<=2'),true,'Delete retains page scroll');
 await click(remove(0));await until('S.draft.items[0].input.branches.length===1');
 assert.equal(await evaluate('calc(S.draft.items[0]).r.breakerGrid.branches[0].model.trim()'),retainedModels[2]);
 assert.equal(await evaluate('calc(S.draft.items[0]).r.breakerGrid.branches[0].h'),catalog.find(row=>String(row.model).trim()===retainedModels[2]).h,'First filled branch now occupies source row 21');
 const remaining=await evaluate('S.draft.items[0].input');assert.equal(await evaluate('calc(S.draft.items[0]).unit'),Engine.priceItem({type:'panelboard',input:remaining},await evaluate('S.boot.plates'),await evaluate('S.boot.cfg')).price);
 await script('window.dynamicBeforeAdd={x:document.querySelector(".breaker-grid-scroll").scrollLeft,y:scrollY}');await click(add(5));assert.equal(await rowCount(),6);assert.equal(await evaluate('document.activeElement.hasAttribute("data-grid-model")&&Number(document.activeElement.dataset.gridSlot)>=1&&Number(document.activeElement.dataset.gridSlot)<=5'),true,'Add five focuses a newly appended MODEL field');assert.equal(await evaluate('Math.abs(document.querySelector(".breaker-grid-scroll").scrollLeft-dynamicBeforeAdd.x)<=2&&Math.abs(scrollY-dynamicBeforeAdd.y)<=2'),true,'Appending rows preserves scroll while moving focus');
 await script('window.dynamicNativeConfirm=window.confirm;window.dynamicConfirmCount=0;window.confirm=()=>{dynamicConfirmCount++;return false}');await click('[data-grid-clear-all]');assert.equal(await branchCount(),1);assert.equal(await evaluate('dynamicConfirmCount'),1);
 await script('window.confirm=()=>{dynamicConfirmCount++;return true}');await click('[data-grid-clear-all]');await until('S.draft.items[0].input.branches.length===0');assert.equal(await evaluate('dynamicConfirmCount'),2);await script('window.confirm=dynamicNativeConfirm');
 await newPanel();await fillBranches(3);await click(remove(2));await until('S.draft.items[0].input.branches.length===2');assert.equal(await evaluate('document.activeElement.dataset.gridAdd'),'1','Deleting the final row focuses Add row');
 await newPanel();await fillBranches(3);await input(model(2),models[2]);await script(`document.querySelector(${JSON.stringify(model(2))}).focus()`);await cmd('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter'});await until(`document.querySelectorAll(${JSON.stringify(rows)}).length===4`);assert.equal(await evaluate('document.activeElement.dataset.gridSlot'),'3');
 await input(model(3),models[0]);await script(`const row=document.querySelector(${JSON.stringify(model(3))}).closest('tr');[...row.querySelectorAll('input:not([readonly]),button')].at(-1).focus()`);await cmd('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab'});await until(`document.querySelectorAll(${JSON.stringify(rows)}).length===5`);assert.equal(await evaluate('document.activeElement.dataset.gridSlot'),'4');
 await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await click(add(1));assert.equal(await evaluate('getComputedStyle(document.activeElement.closest("tr")).animationName'),'none');await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});

 const matrix=[];for(const width of [360,768,1440])for(const count of [0,1,3,5,18])for(const offline of [false,true])matrix.push({width,count,offline,type:'PANELBOARD'});
 for(const type of ['ATS','MTS','ECB'])for(const offline of [false,true])matrix.push({width:1440,count:3,offline,type});
 for(const [caseIndex,config]of matrix.entries()){
  const {width,count,offline,type}=config;stage=`${type} ${width}px ${count} branches ${offline?'offline':'online'}`;
  await cmd('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});await newPanel(type);await fillBranches(count);
  assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true,'No page overflow: '+stage);
  const expectedModels=Array.from({length:count},(_,i)=>models[i%models.length]);
  if(count===18){assert.equal(await evaluate(`document.querySelector(${JSON.stringify(add(1))}).disabled&&document.querySelector(${JSON.stringify(add(5))}).disabled`),true);await click(add(1));assert.equal(await rowCount(),18);assert.ok((await evaluate('document.querySelector("[data-breaker-grid]").textContent')).includes('Maximum is 18 branch rows (the Excel workbook limit). Use quantity for repeated breakers, or add another panel line.'));}
  const project=`Dynamic ${caseIndex} ${type} ${width} ${count} ${offline?'offline':'online'}`;await input('#pj',project);
  await until(`(async()=>{const d=await kv('draft');return d?.items?.[0]?.input?.branches?.length===${count}&&d.items[0].input.branches.every(b=>b&&b.model)})()`);
  verifyFilled(await evaluate('(async()=>{const d=await kv("draft");return d.items[0].input})()'),count,expectedModels);
  if(width===1440&&type==='PANELBOARD'&&!offline&&[1,3,5].includes(count)){
   const inputValue=await evaluate('structuredClone(S.draft.items[0].input)'),plates=await evaluate('S.boot.plates'),cfg=await evaluate('S.boot.cfg');
   const oldInput={...inputValue,branches:Array.from({length:18},(_,i)=>inputValue.branches[i]||null)},oldResult=Engine.priceItem({type:'panelboard',input:oldInput},plates,cfg),dynamicResult=Engine.priceItem({type:'panelboard',input:inputValue},plates,cfg);
   assert.deepEqual(oldInput.branches.filter(Boolean),inputValue.branches);assert.equal(oldResult.price,dynamicResult.price);assert.deepEqual(oldResult.dims,dynamicResult.dims);
   pricePairs.push({branches:count,models:expectedModels,oldFullGridPrice:oldResult.price,dynamicGridPrice:dynamicResult.price,dimensions:dynamicResult.dims.used});
  }
  if(offline){
   await cmd('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});await until('!S.online');await cmd('Page.reload');await until('Boolean(document.querySelector("[data-breaker-grid]"))');
   assert.equal(await rowCount(),Math.min(18,count+1),'Offline reload restores filled rows and one empty row');verifyFilled(await evaluate('S.draft.items[0].input'),count,expectedModels);assert.equal(await evaluate('document.querySelector("#save").disabled'),false);
  }
  const beforePrice=await evaluate('calc(S.draft.items[0]).unit');if(!count&&type==='PANELBOARD')assert.equal(beforePrice,8855);
  await click('#save');
  if(offline){await until('S.outbox.length===1');verifyFilled(await evaluate('S.outbox[0].items[0].input'),count,expectedModels);verifyFilled(await evaluate('(async()=>{const q=await kv("outbox");return q[0].items[0].input})()'),count,expectedModels);await cmd('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});await until('S.outbox.length===0');}
  else await until('S.draft.items.length===0&&S.msg.includes("Saved as")');
  const quote=await script(`const rows=await api('GET','/api/v2/quotes');const row=rows.find(q=>q.project===${JSON.stringify(project)});if(!row)throw Error('Saved quote missing');return api('GET','/api/v2/quotes/'+row.id)`);
  verifyFilled(quote.items[0].input,count,expectedModels);assert.equal(quote.items[0].unit_price,beforePrice);const pdf=verifyPdfSchedule(quote,count,expectedModels);
  if(count===3&&width===1440&&!offline&&type==='PANELBOARD')fs.writeFileSync(path.join(output,'three-branch-saved.pdf'),PDF.build(quote).bytes);
  await verifyRevisionPrefill(quote,count);cases.push({...config,quote:quote.id,...pdf,filledRows:count,reloadedRows:Math.min(18,count+1)});
  fs.writeFileSync(path.join(output,'progress.json'),JSON.stringify({complete:false,casesComplete:cases.length,casesRequired:matrix.length,lastCase:stage},null,2));if(cases.length%6===0)console.log(`PASS dynamic grid saves ${cases.length}/${matrix.length}`);
 }
 stage='final layout and source invariants';await newPanel();await fillBranches(3);
 for(const width of [360,768,1440]){
  await cmd('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});await script("const top=document.querySelector('[data-breaker-grid]').getBoundingClientRect().top+scrollY;scrollTo({top:top-75,behavior:'instant'})");await pause(80);
  assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
  const height=await evaluate(`document.querySelector(${JSON.stringify(rows)}).getBoundingClientRect().height`);assert.ok(height<=56,'Compact branch row height '+height);
  assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll(${JSON.stringify(rows)})).map(r=>r.querySelector('.grid-row-number').textContent.trim())`),['1','2','3']);
  assert.ok((await evaluate('document.querySelector("[data-breaker-grid]").textContent')).includes('The first branch row affects the enclosure size, as in the Excel file'));
  assert.ok((await evaluate(`Array.from(document.querySelectorAll(${JSON.stringify(rows)})).map(r=>r.getAttribute('aria-label')||r.querySelector('input').getAttribute('aria-label')).join('|')`)).includes('Branch 2'));
  assert.equal(await evaluate('Array.from(document.querySelectorAll("[data-breaker-grid] [data-grid-add],[data-breaker-grid] [data-grid-clear],[data-breaker-grid] [data-grid-clear-all]")).every(button=>Boolean(button.getAttribute("aria-label")))'),true,'Every grid action has an accessible aria-label');
  await screenshot('three-branches-'+width);
 }
 assert.equal(h.errors.length,0,JSON.stringify(h.errors));const afterHashes=Object.fromEntries(protectedFiles.map(file=>[file,hash(file)]));assert.deepEqual(afterHashes,beforeHashes,'Protected server, engine, data and PDF sources remain byte-identical');
 for(const entry of scopeBaseline)assert.equal(hash(entry.path),entry.sha256,'Protected scope baseline changed: '+entry.path);
 const results={saveCases:cases.length,widths:[360,768,1440],branchCounts:[0,1,3,5,18],mainOptional:true,defaultVisibleRows:3,partialValidation:true,emptyRowsExcludedFromDraftOutboxSavedPdf:true,max18Enforced:true,middleDeletionCompacts:true,row21RulePreserved:true,clearAllConfirmed:true,enterTabAppend:true,reducedMotion:true,revisionPrefill:true,consoleErrors:0,cases,pricePairs,protectedHashes:afterHashes,scopeBaselineFilesVerified:scopeBaseline.length};
 fs.writeFileSync(path.join(output,'browser-results.json'),JSON.stringify(results,null,2));
 fs.writeFileSync(path.join(output,'progress.json'),JSON.stringify({complete:true,casesComplete:cases.length,casesRequired:matrix.length},null,2));for(const filename of ['failure.json','failure.png'])if(fs.existsSync(path.join(output,filename)))fs.unlinkSync(path.join(output,filename));
 console.log(`PASS: ${cases.length} actual GUI saves; widths360/768/1440 × branch counts0/1/3/5/18 online/offline, all four panel types, validation, compaction, persistence, filled-only PDFs, keyboard/focus/scroll and protected source hashes.`);
})().catch(async error=>{console.error(stage,error);if(h){try{const shot=await h.cmd('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(output,'failure.png'),Buffer.from(shot.data,'base64'));const state=await h.evaluate('({tab:S.tab,msg:S.msg,items:S.draft.items.map(i=>({type:i.type,main:i.input.main,branches:i.input.branches}))})');fs.writeFileSync(path.join(output,'failure.json'),JSON.stringify({stage,error:error.message,state},null,2));}catch{}}process.exitCode=1;}).finally(()=>h?.close());
