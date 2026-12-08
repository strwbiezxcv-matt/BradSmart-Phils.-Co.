// Optional local Chromium integration test. Set BROWSER_EXE to use a different installation.
const {spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'quotation-browser-')),password=crypto.randomBytes(20).toString('hex');
let server,browser,ws,browserErrors='',stage='startup';
const pause=ms=>new Promise(r=>setTimeout(r,ms));
function ready(proc,pattern,stream='stdout'){return new Promise((res,rej)=>{let output='';const t=setTimeout(()=>rej(Error('Startup timed out: '+output)),20000);proc[stream].on('data',d=>{output+=d;const m=output.match(pattern);if(m){clearTimeout(t);res(m[1]);}});proc.on('error',rej);proc.on('exit',code=>{clearTimeout(t);rej(Error('Process exited '+code+': '+output));});});}
(async()=>{
 server=spawn(process.execPath,[path.join(__dirname,'server.js')],{cwd:__dirname,env:{...process.env,PORT:'0',DB_FILE:path.join(dir,'quotes.db'),ADMIN_PASSWORD:password},windowsHide:true});
 const base=await ready(server,/Quotation server on (http:\/\/localhost:\d+)/);
 const browserExe=process.env.BROWSER_EXE||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
 browser=spawn(browserExe,['--headless=new','--disable-gpu','--no-first-run','--remote-debugging-port=0','--user-data-dir='+path.join(dir,'browser'),'about:blank'],{windowsHide:true});
 const endpoint=await ready(browser,/DevTools listening on (ws:\/\/[^\s]+)/,'stderr');
 browser.stderr.on('data',d=>browserErrors+=d);
 ws=new WebSocket(endpoint);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
 let seq=0;const calls=new Map(),errors=[];
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const c=calls.get(m.id);calls.delete(m.id);m.error?c.reject(Error(m.error.message)):c.resolve(m.result);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails);};
 function command(method,params={},sessionId){const id=++seq;return new Promise((resolve,reject)=>{const timer=setTimeout(()=>{calls.delete(id);reject(Error('CDP timeout: '+method));},15000);calls.set(id,{resolve:v=>{clearTimeout(timer);resolve(v);},reject:e=>{clearTimeout(timer);reject(e);}});ws.send(JSON.stringify({id,method,params,...(sessionId?{sessionId}:{})}));});}
 stage='create target';const {targetId}=await command('Target.createTarget',{url:base}),{sessionId}=await command('Target.attachToTarget',{targetId,flatten:true});
 const cmd=(m,p)=>command(m,p,sessionId);await cmd('Runtime.enable');await cmd('Network.enable');
 const evaluate=async expression=>{const r=await cmd('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text+' '+JSON.stringify(r.exceptionDetails.exception));return r.result.value;};
 async function until(expression){for(let j=0;j<100;j++){if(await evaluate(expression))return;await pause(100);}throw Error('Timed out: '+expression);}
 stage='login page';await until('Boolean(document.querySelector("#go"))');
 await evaluate(`document.querySelector('#lu').value='admin';document.querySelector('#lp').value=${JSON.stringify(password)};document.querySelector('#go').click()`);
 await until('Boolean(document.querySelector("#addt"))');
 // Add all supported item kinds through the actual UI.
 for(const type of ['panelboard','cabletray','breakerBusbar']){await evaluate(`document.querySelector('#addt').value=${JSON.stringify(type)};document.querySelector('#add').click()`);await until(`S.draft.items.length===${['panelboard','cabletray','breakerBusbar'].indexOf(type)+1}`);}
 await until('document.querySelectorAll("[id^=breakdown]").length===3');
 assert.deepEqual(await evaluate('S.draft.items.map(i=>calc(i).unit)'),[8855,1977.9184291534534,12540]);
 const setField=(selector,value)=>evaluate(`{
   const input=document.querySelector(${JSON.stringify(selector)});
   input.value=${JSON.stringify(value)};
   input.dispatchEvent(new Event('input',{bubbles:true}));
 }`);
 stage='delivery date calendar';
 const deliveryDate='[data-header="delivery_date"]';
 const days=()=>evaluate('document.querySelector("#delivery-working-days").textContent');
 const timeline=()=>evaluate('document.querySelector("[data-header=delivery_text]").value');
 const deliveryClause='Delivery shall be made within Eight (8) working days from the date of purchase order and receipt of advance payment.';
 await setField('[data-header="quote_date"]','2026-12-04');
 await setField('[data-header="delivery_text"]','Manual delivery estimate');
 assert.equal(await evaluate(`document.querySelector(${JSON.stringify(deliveryDate)}).type`),'date');
 await setField(deliveryDate,'2026-12-04');
 assert.equal(await days(),'0 working days');
 await setField(deliveryDate,'2026-12-18');
 assert.equal(await days(),'10 working days');
 await setField(deliveryDate,'2026-12-19');
 assert.equal(await days(),'10 working days');
 await setField('[data-header="quote_date"]','2026-12-07');
 assert.equal(await days(),'9 working days');
 await setField('[data-header="quote_date"]','2026-12-04');
 await setField(deliveryDate,'2026-12-03');
 assert.match(await days(),/on or after the quotation date/);
 assert.equal(await evaluate('document.querySelector("#save").disabled'),true);
 await setField(deliveryDate,'');
 assert.equal(await days(),'');
 assert.equal(await evaluate('document.querySelector("[data-header=delivery_text]").readOnly'),false);
 assert.equal(await timeline(),'Manual delivery estimate');
 await setField(deliveryDate,'2026-12-16');
 assert.equal(await days(),'8 working days');
 assert.equal(await timeline(),deliveryClause);
 assert.equal(await evaluate('document.querySelector("[data-header=delivery_text]").readOnly'),true);
 stage='panel plate prices';
 const plateSelector='[data-i="0"][data-k="plate"]';
 const plateOptions=await evaluate(`Array.from(document.querySelector(${JSON.stringify(plateSelector)}).options, option=>({value:option.value,label:option.textContent,disabled:option.disabled}))`);
 const firstGauge12=plateOptions.find(option=>/ga # 12.*3,628\.00/.test(option.label));
 const secondGauge12=plateOptions.find(option=>/ga # 12.*4,053\.00/.test(option.label));
 assert.ok(firstGauge12 && secondGauge12);
 assert.notEqual(firstGauge12.value,secondGauge12.value);
 assert.ok(plateOptions.some(option=>/ga # 10/.test(option.label)&&option.disabled));
 await setField(plateSelector,secondGauge12.value);
 assert.equal(await evaluate('calc(S.draft.items[0]).r.plateSheetPrice'),4053);
 await setField(plateSelector,'');
 stage='panel customization';
 const mainRowNumber=()=>evaluate('document.querySelector(\'#item-0 [data-grid-row="main"] .grid-row-number\').textContent');
 assert.equal(await mainRowNumber(),'1');
 await setField('[data-i="0"][data-k="hingeType"]','screw');
 assert.equal(await mainRowNumber(),'1');
 assert.equal(await evaluate('calc(S.draft.items[0]).r.breakdown.find(row=>row.label==="Screw type hinges").quantity'),2);
 assert.equal(await evaluate('calc(S.draft.items[0]).unit'),8350);
 await setField('[data-i="0"][data-k="hingeType"]','swing');
 assert.equal(await evaluate('calc(S.draft.items[0]).r.breakdown.find(row=>row.label==="Swing type hinges").quantity'),4);
 await evaluate('document.querySelector("[data-accessory-add]").click()');
 await setField('[data-accessory-field="name"]','Door lock');
 await setField('[data-accessory-field="qty"]','2');
 await setField('[data-accessory-field="unitPrice"]','123');
 assert.equal(await evaluate('calc(S.draft.items[0]).r.breakdown.find(row=>row.label==="Door lock").amount'),246);
 assert.equal(await evaluate('calc(S.draft.items[0]).unit'),9435);
 await evaluate('document.querySelector("[data-accessory-remove]").click()');
 assert.equal(await evaluate('calc(S.draft.items[0]).unit'),8855);
 stage='cable tray subtotal';
 assert.equal(await evaluate('document.querySelector("#item-1 [data-k=paintColor], #item-1 [data-k=paintPackPrice], #item-1 [data-k=paintPackKg]")'),null);
 const cableDetails=()=>evaluate(`{
   const details=document.querySelector('#breakdown1 .calculation-details');
   details.open=true;
   Object.fromEntries(Array.from(details.querySelectorAll('[data-cost-line]'),row=>[row.dataset.costLine,row.cells[3].textContent.trim()]));
 }`);
 const bodyDetails=await cableDetails();
 assert.equal(bodyDetails['CABLETRAY!F41'],'PHP 76.05');
 assert.equal(bodyDetails['CABLETRAY!F42'],'PHP 1,977.92');
 await evaluate(`{ const el=document.querySelector('[data-i="1"][data-k="plate"]');el.value=Array.from(el.options).find(option=>option.value.startsWith('G.I. 2.0mm')).value;el.dispatchEvent(new Event('change',{bubbles:true})); }`);
 await until('document.querySelector("#p1")?.textContent===money(2002.73)');
 await evaluate(`{ const el=document.querySelector('[data-i="1"][data-k="plate"]');el.value=Engine.workbook.cableDefaults().plate;el.dispatchEvent(new Event('input',{bubbles:true})); }`);
 await evaluate(`{ const el=document.querySelector('[data-i="1"][data-k="component"]');el.value='cover';el.dispatchEvent(new Event('input',{bubbles:true})); }`);
 await until('document.querySelector("#p1")?.textContent===money(588.14)');
 assert.equal((await cableDetails())['CABLETRAY!AL28'],'PHP 588.14');
 stage='panel standard';
 const setMainFamily=family=>evaluate(`{
   const family=${JSON.stringify(family)};
   const row=S.boot.catalog.find(row=>row.standard_family===family&&row.price>0&&!row.unpriced);
   const option=Array.from(document.querySelectorAll('#grid-catalog-0 option')).find(el=>el.label.includes(family)&&(el.value===row.model||el.value.startsWith(row.model+' · ')));
   const input=document.querySelector('[data-grid-item="0"][data-grid-slot="main"][data-grid-model]');
   input.value=option.value;input.dispatchEvent(new Event('input',{bubbles:true}));
   S.draft.items[0].input.main.standard_family;
 }`);
 const families=['MCB 63AF','MCB 125AF','MCCB 100AF','MCCB 250AF','MCCB 300-630AF'];
 assert.equal(await setMainFamily(families[0]),families[0]);
 await evaluate(`{
   const selected=S.draft.items[0].input.main;
   const model=document.querySelector('[data-grid-item="0"][data-grid-slot="0"][data-grid-model]');
   model.value=Array.from(document.querySelectorAll('#grid-catalog-0 option')).find(el=>el.value===selected.model||el.value.startsWith(selected.model+' · ')).value;
   model.dispatchEvent(new Event('input',{bubbles:true}));
   const qty=document.querySelector('[data-grid-item="0"][data-grid-slot="0"][data-grid-qty]');
   qty.value='3';qty.dispatchEvent(new Event('input',{bubbles:true}));
 }`);
 assert.equal(await evaluate('document.querySelector("[data-panel-layers] [role=status]").textContent'),'3 breakers = 2 layers');
 assert.ok(await evaluate('S.draft.items[0].input.main.origin_series'));
 await evaluate(`{
   const first=S.draft.items[0].input.branches[0];
   const second=S.boot.catalog.find(row=>row.standard_family&&row.price>0&&row.pole!==first.pole);
   const option=Array.from(document.querySelectorAll('#grid-catalog-0 option')).find(el=>el.value===second.model||el.value.startsWith(second.model+' · '));
   const model=document.querySelector('[data-grid-item="0"][data-grid-slot="1"][data-grid-model]');
   model.value=option.value;model.dispatchEvent(new Event('input',{bubbles:true}));
   const qty=document.querySelector('[data-grid-item="0"][data-grid-slot="1"][data-grid-qty]');
   qty.value='1';qty.dispatchEvent(new Event('input',{bubbles:true}));
 }`);
 assert.equal(await evaluate('document.querySelector("[data-panel-layers] [role=status]").textContent'),'4 breakers = 3 layers');
 assert.ok(await evaluate('calc(S.draft.items[0]).r.layout.every(layer=>!layer.right||layer.left.pole===layer.right.pole)'));
 await evaluate(`document.querySelector('[data-grid-row="1"] [data-grid-clear]').click()`);
 await until('S.draft.items[0].input.branches.length===1');
 const duplicateIds=[];
 for(const series of ['EZC400N','EZC400H']){
   const selected=await evaluate(`{
     const option=Array.from(document.querySelectorAll('#grid-catalog-0 option')).find(el=>el.value.startsWith('EZC400N3320N · ${series} · '));
     const input=document.querySelector('[data-grid-item="0"][data-grid-slot="main"][data-grid-model]');
     input.value=option.value;input.dispatchEvent(new Event('input',{bubbles:true}));
     S.draft.items[0].input.main;
   }`);
   assert.equal(selected.origin_series,series);
   duplicateIds.push(selected.catalog_id);
 }
 assert.notEqual(duplicateIds[0],duplicateIds[1]);
 for(const [voltage,expected] of [[230,'40KAIC'],[380,'36KAIC'],[400,'36KAIC'],[440,'36KAIC'],[480,'N/A'],[600,'N/A']]){
   await evaluate(`{ const voltage=document.querySelector('[data-i="0"][data-k="voltage"]');voltage.value='${voltage}V';voltage.dispatchEvent(new Event('input',{bubbles:true})); }`);
   await until(`document.querySelector('[data-grid-kaic-title]')?.textContent==='KAIC ${voltage}V'`);
   assert.equal(await evaluate(`document.querySelector('[data-grid-row="main"] [data-grid-value="kaicSelected"]').textContent`),expected);
 }
 await evaluate('navigator.serviceWorker.ready');await until('Boolean(navigator.serviceWorker.controller)');
 await cmd('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
 for(const family of families){
   assert.equal(await setMainFamily(family),family);
   await evaluate('document.querySelector(\'[data-grid-row="main"] [data-standard-figures]\').click()');
   await until('document.querySelectorAll("[data-standard-dialog] img").length===6');
   await evaluate('document.querySelectorAll("[data-standard-dialog] img").forEach(image=>image.loading="eager")');
   await until('Array.from(document.querySelectorAll("[data-standard-dialog] img")).every(image=>image.complete&&image.naturalWidth>0)');
   await evaluate('document.querySelector("[data-standard-dialog]").close()');
   await until('!document.querySelector("[data-standard-dialog]")');
 }
 await cmd('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
 await evaluate(`{
   document.querySelector('[data-grid-row="main"] [data-grid-clear]').click();
   document.querySelector('[data-grid-row="0"] [data-grid-clear]').click();
 }`);
 await until('S.draft.items[0].input.branches.length===0');
 await evaluate(`S.tab='panelStandard';render()`);await until('Boolean(document.querySelector("#panel-standard-form"))');
 assert.equal(await evaluate('new Set(Array.from(document.querySelectorAll("[data-standard-busbar]"),el=>el.dataset.standardBusbar)).size'),17);
 assert.equal(await evaluate('document.querySelectorAll("#panel-standard-form fieldset").length'),5);
 await evaluate(`document.querySelector('#panel-standard-form button[type="submit"]').click()`);
 await until('document.querySelector("[data-standard-save-status]")?.textContent==="Panel standard saved."');
 await evaluate(`S.tab='new';render()`);await until('Boolean(document.querySelector("[data-i=\\"0\\"][data-k=\\"panelType\\"]"))');
 await evaluate(`{ const el=document.querySelector('[data-i="0"][data-k="panelType"]');el.value='ATS';el.dispatchEvent(new Event('input',{bubbles:true})); }`);
 await until('S.draft.items[0].input.panelType==="ATS" && document.querySelector("[data-i=\\"0\\"][data-k=\\"rating\\"]").options.length===Engine.workbook.choices("BRADSMART","ATS").ratings.length');
 assert.equal(await evaluate('Boolean(calc(S.draft.items[0]).err)'),false);
 await evaluate(`{ const el=document.querySelector('[data-i="0"][data-k="profile"]');el.value='MCP';el.dispatchEvent(new Event('input',{bubbles:true})); }`);
 await until('S.draft.items[0].input.profile==="MCP"');assert.equal(await evaluate('Boolean(calc(S.draft.items[0]).err)'),false);
 assert.equal(await evaluate('document.querySelector("#item-0 [data-panel-layers]")===null && calc(S.draft.items[0]).r.busbarMethod==="legacy"'),true);
 // Exercise the shared breaker picker in both panel and gutter editors.
 for(const item of [0,2]) {
   await evaluate(`{ const el=document.querySelector('[data-pick="${item}"]');el.value='EZ9';el.dispatchEvent(new Event('input',{bubbles:true})); }`);
   await until(`document.querySelector('#pk${item}').options.length>0`);
   await evaluate(`document.querySelector('[data-act="branch"][data-i="${item}"]').click()`);
   await until(`S.draft.items[${item}].input.branches.length===1`);
   assert.equal(await evaluate(`Boolean(calc(S.draft.items[${item}]).err)`),false);
 }
 await evaluate(`S.tab='workbookRates';render()`);await until('Boolean(document.querySelector("#rateProfile"))');
 await evaluate(`{ const el=document.querySelector('#rateProfile');el.value='LCP';el.dispatchEvent(new Event('change',{bubbles:true})); }`);
 await until('S.rateProfile==="LCP"');
 await evaluate(`{ const el=document.querySelector('#rateQuery');el.value='D30';el.dispatchEvent(new Event('input',{bubbles:true})); }`);
 await until('Boolean(document.querySelector("[data-rate=\\"D30\\"]"))');
 await evaluate(`{ const el=document.querySelector('[data-rate="D30"]');el.value='1.6';el.dispatchEvent(new Event('change',{bubbles:true})); }`);
 await until('S.boot.cfg.workbook?.LCP?.D30===1.6');
 await evaluate(`S.tab='new';render()`);await until('Boolean(document.querySelector("#save"))');
 // Service worker must own the document before testing a true offline reload.
 await evaluate('navigator.serviceWorker.ready');await until('Boolean(navigator.serviceWorker.controller)');
 await cmd('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
 await cmd('Page.reload');await until('Boolean(document.querySelector("#save"))');
 assert.equal(await evaluate('S.draft.items.length'),3);assert.equal(await evaluate('S.draft.items.some(i=>Boolean(calc(i).err))'),false);
 assert.equal(await days(),'8 working days');
 assert.equal(await timeline(),deliveryClause);
 await evaluate(`S.draft.client_id=String(S.boot.clients[0].id);document.querySelector('#save').click()`);await until('S.outbox.length===1');
 await cmd('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
 await evaluate(`dispatchEvent(new Event('online'))`);await until('S.outbox.length===0');
 await evaluate(`S.tab='history';render()`);await until('Boolean(document.querySelector("[data-q]"))');
 stage='approve quotation from History';
 const approvalId=await evaluate('Number(document.querySelector("[data-approve-quote]").dataset.approveQuote)');
 assert.ok(approvalId>0);
 await evaluate(`document.querySelector('[data-approve-quote="${approvalId}"]').click()`);
 const approvedRow=`document.querySelector('[data-q="${approvalId}"]')?.closest('tr').querySelector('.status-approved')`;
 await until(`Boolean(${approvedRow})`);
 assert.equal(await evaluate(`document.querySelector('[data-approve-quote="${approvalId}"]')`),null);
 const approvalDb=new (require('node:sqlite').DatabaseSync)(path.join(dir,'quotes.db'),{readOnly:true});
 try{
  assert.deepEqual(approvalDb.prepare('SELECT status FROM quote_status_history WHERE quote_id=? ORDER BY id').all(approvalId).map(row=>row.status),['Approved']);
 }finally{approvalDb.close();}
 await cmd('Page.reload');await until('Boolean(document.querySelector("#save"))');
 await evaluate(`S.tab='history';render()`);await until(`Boolean(${approvedRow})`);
 await evaluate(`document.querySelector('[data-q]').click()`);await until('S.tab==="quote" && Boolean(S.view)');
 await until('document.querySelector(".quote-header-details")?.textContent.includes("Eight (8) working days")');
 assert.equal(await evaluate('S.view.header.delivery_date'),'2026-12-16');
 assert.equal(await evaluate('S.view.header.delivery_days'),8);
 assert.equal(await evaluate('S.view.header.delivery_clause'),deliveryClause);
 assert.equal(await evaluate('S.view.header.ref_no'),'2026-001');
 assert.ok(await evaluate('S.view.items.every(i=>i.result.formalText)'));
 assert.equal(await evaluate('S.view.items[1].unit_price'),588.1391921311475);
 assert.equal(errors.length,0,JSON.stringify(errors));
 console.log('Browser UI, all calculator types, offline reload, outbox sync and saved text passed');
})().catch(e=>{console.error(stage,e,browserErrors.slice(-3000));process.exitCode=1;}).finally(()=>{ws?.close();browser?.kill();server?.kill();});
