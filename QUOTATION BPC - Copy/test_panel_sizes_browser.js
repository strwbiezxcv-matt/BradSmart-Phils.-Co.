// Real Edge UI + online/offline persistence, on an isolated temporary database.
const {spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const E=require('./public/engine'),PDF=require('./public/pdf');
const {panelPriceReference}=require('./fixtures/panel-price-reference');
const fixtures=require('./fixtures/panel-oracle.json').cases.map(c=>({...c,oracle:panelPriceReference(c.input,c.oracle)}));
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'panel-size-browser-')),password=crypto.randomBytes(20).toString('hex');
let server,browser,ws,stage='startup',browserErrors='';
const pause=ms=>new Promise(r=>setTimeout(r,ms));
function ready(proc,pattern,stream='stdout'){return new Promise((res,rej)=>{let output='';const t=setTimeout(()=>rej(Error('Startup timed out: '+output)),30000);proc[stream].on('data',d=>{output+=d;const m=output.match(pattern);if(m){clearTimeout(t);res(m[1]);}});proc.on('error',rej);proc.on('exit',code=>{clearTimeout(t);rej(Error('Process exited '+code+': '+output));});});}
(async()=>{
 server=spawn(process.execPath,[path.join(__dirname,'server.js')],{cwd:__dirname,env:{...process.env,PORT:'0',DB_FILE:path.join(dir,'quotes.db'),ADMIN_PASSWORD:password},windowsHide:true});
 const base=await ready(server,/Quotation server on (http:\/\/localhost:\d+)/);
 browser=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--disable-gpu','--no-first-run','--remote-debugging-port=0','--user-data-dir='+path.join(dir,'edge'),'about:blank'],{windowsHide:true});
 const endpoint=await ready(browser,/DevTools listening on (ws:\/\/[^\s]+)/,'stderr');browser.stderr.on('data',d=>browserErrors+=d);
 ws=new WebSocket(endpoint);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
 let seq=0;const calls=new Map(),errors=[];
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const c=calls.get(m.id);calls.delete(m.id);m.error?c.reject(Error(m.error.message)):c.resolve(m.result);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails);};
 function command(method,params={},sessionId){const id=++seq;return new Promise((resolve,reject)=>{const timer=setTimeout(()=>{calls.delete(id);reject(Error('CDP timeout: '+method));},20000);calls.set(id,{resolve:v=>{clearTimeout(timer);resolve(v);},reject:e=>{clearTimeout(timer);reject(e);}});ws.send(JSON.stringify({id,method,params,...(sessionId?{sessionId}:{})}));});}
 const {targetId}=await command('Target.createTarget',{url:base}),{sessionId}=await command('Target.attachToTarget',{targetId,flatten:true});
 const cmd=(m,p)=>command(m,p,sessionId);await cmd('Runtime.enable');await cmd('Network.enable');
 const evaluate=async expression=>{const r=await cmd('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text+' '+JSON.stringify(r.exceptionDetails.exception));return r.result.value;};
 async function until(expression){for(let j=0;j<100;j++){if(await evaluate(expression))return;await pause(100);}throw Error('Timed out: '+expression);}
 async function set(selector,value){await evaluate(`{const el=document.querySelector(${JSON.stringify(selector)});if(!el)throw Error('Missing field');el.value=${JSON.stringify(String(value))};el.dispatchEvent(new Event('input',{bubbles:true}));}`);}
 const oracle=(type,variant)=>{const c=fixtures.find(c=>c.input.profile==='BRADSMART'&&c.input.panelType===type&&c.input.rating===E.workbook.choices('BRADSMART',type).ratings[0]&&c.input.voltage==='230V'&&c.input.cubicles===1&&c.input.nema==='NEMA 12'&&!c.input.main&&c.id.endsWith('|'+variant));assert.ok(c,'Missing oracle '+type+' '+variant);return c;};
 stage='login';await until('Boolean(document.querySelector("#go"))');await evaluate(`document.querySelector('#lu').value='admin';document.querySelector('#lp').value=${JSON.stringify(password)};document.querySelector('#go').click()`);await until('Boolean(document.querySelector("#addt"))');
 await evaluate(`(async()=>{await api('PUT','/api/reference-counter',{year:new Date().getFullYear(),next_seq:439});await loadBoot();await render()})()`);
 const boot=await evaluate('S.boot'),evidence=[];
 for(const [index,type]of ['ATS','MTS','ECB'].entries()){
  stage=type+' editing';await set('#addt','panelboard');await evaluate('document.querySelector("#add").click()');await until(`Boolean(document.querySelector('#size-${index}-H'))`);
  await set(`[data-i="${index}"][data-k="panelType"]`,type);await until(`S.draft.items[${index}].input.panelType===${JSON.stringify(type)}`);
  const standard=oracle(type,'standard');
  assert.deepEqual(await evaluate(`calc(S.draft.items[${index}]).r.dims.standard`),standard.oracle.standard);
  for(const key of ['h','w','d']){
   const selector=`#size-${index}-${key.toUpperCase()}`,fixture=oracle(type,key.toUpperCase());
   await evaluate(`document.querySelector('[data-size-reset="${index}"]').click()`);
   await evaluate(`window.retainedField=document.querySelector(${JSON.stringify(selector)});retainedField.focus()`);
   // Every input event must keep the same DOM node focused, including invalid blanks.
   await set(selector,'');assert.equal(await evaluate('document.activeElement===retainedField && retainedField.isConnected'),true);
   assert.equal(await evaluate(`document.querySelector('#p${index}').textContent`),'--');assert.equal(await evaluate('document.querySelector("#save").disabled'),true);
   assert.equal(await evaluate('retainedField.getAttribute("aria-invalid")'),'true');
   for(const invalid of ['0','-1','1e999']){await set(selector,invalid);assert.equal(await evaluate(`calc(S.draft.items[${index}]).unit`),0);assert.equal(await evaluate('document.querySelector("#save").disabled'),true);}
   await set(selector,fixture.input.size[key]);assert.equal(await evaluate('document.activeElement===retainedField && retainedField.isConnected'),true);
   const snapshot=await evaluate(`({input:S.draft.items[${index}].input,unit:calc(S.draft.items[${index}]).unit,text:document.querySelector('#p${index}').textContent,badge:document.querySelector('#item-${index} [data-size-badge="${key}"]').textContent})`);
   const node=E.priceItem({type:'panelboard',input:snapshot.input},boot.plates,boot.cfg);assert.equal(snapshot.unit,node.price);assert.equal(snapshot.unit,fixture.oracle.price);assert.equal(snapshot.badge,'Custom');assert.ok(snapshot.text.includes(node.price.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2})));
   evidence.push({type,axis:key,oracle:fixture.oracle.price,node:node.price,ui:snapshot.unit});
   await set(selector,standard.oracle.standard[key]*0.8);assert.ok(await evaluate(`document.querySelector('${selector}-warning').textContent.includes('breakers may not fit')`));assert.equal(await evaluate('document.querySelector("#save").disabled'),false);
  }
  // A custom axis persists when the rating changes; standard axes follow it.
  await evaluate(`document.querySelector('[data-size-reset="${index}"]').click()`);await set(`#size-${index}-H`,standard.oracle.standard.h+123.5);
  const next=E.workbook.choices('BRADSMART',type).ratings[1];await set(`[data-i="${index}"][data-k="rating"]`,next);
  assert.equal(await evaluate(`S.draft.items[${index}].input.size.h`),standard.oracle.standard.h+123.5);
  assert.equal(await evaluate(`Number(document.querySelector('#size-${index}-W').value)===calc(S.draft.items[${index}]).r.dims.standard.w`),true);
  await set(`[data-i="${index}"][data-k="rating"]`,standard.input.rating);
  await evaluate(`document.querySelector('[data-size-reset="${index}"]').click()`);assert.equal(await evaluate(`calc(S.draft.items[${index}]).r.dims.customized`),false);
  assert.equal(await evaluate(`calc(S.draft.items[${index}]).unit`),standard.oracle.price);
  for(const key of ['h','w','d'])await set(`#size-${index}-${key.toUpperCase()}`,oracle(type,'larger').input.size[key]);
  assert.equal(await evaluate(`calc(S.draft.items[${index}]).unit`),oracle(type,'larger').oracle.price);
 }
 stage='breaker changes';
 const before=await evaluate('S.draft.items[0].input.size');
 await evaluate(`{const it=S.draft.items[0];it.input.size={h:it.input.size.h};const bs=S.boot.catalog.filter(b=>b.h>0&&b.w>0&&b.d>0&&b.net>0);it.input.main={...cat(bs[0]),qty:1};it.input.branches=bs.slice(1,4).map(b=>({...cat(b),qty:1}));recalcUi();}`);
 assert.equal(await evaluate('S.draft.items[0].input.size.h'),before.h);
 assert.equal(await evaluate('Number(document.querySelector("#size-0-W").value)===calc(S.draft.items[0]).r.dims.standard.w'),true);
 await evaluate(`S.draft.items[0].input.main=null;S.draft.items[0].input.branches=[];S.draft.items[0].input.size=${JSON.stringify(before)};recalcUi()`);
 const draft=await evaluate('structuredClone(S.draft.items)');
 stage='online save';await evaluate(`S.draft.client_id=String(S.boot.clients[0].id);S.draft.project='Panel sizes online';document.querySelector('#save').click()`);await until('S.draft.items.length===0 && S.msg.includes("Saved as")');
 const online=await evaluate(`(async()=>{const qs=await api('GET','/api/quotes');return api('GET','/api/quotes/'+qs.find(q=>q.project==='Panel sizes online').id)})()`);
 function checkSaved(q){for(const [j,item]of q.items.entries()){assert.deepEqual(item.input.size,draft[j].input.size);assert.equal(item.unit_price,E.priceItem({type:item.type,input:item.input},boot.plates,boot.cfg).price);assert.equal(item.unit_price,oracle(item.input.panelType,'larger').oracle.price);assert.ok(PDF.description(item).includes('custom size'));const pdf=Buffer.from(PDF.build(q).bytes).toString('latin1');assert.ok(!pdf.includes('Calculation details'));assert.ok(!/\bmarkup\b|\boverhead\b|\bcommission\b|material cost|Calculation details/.test(pdf));}}
 checkSaved(online);
 stage='offline reload and save';await evaluate(`(async()=>{S.draft.items=${JSON.stringify(draft)};S.draft.client_id=String(S.boot.clients[0].id);S.draft.project='Panel sizes offline';await saveDraft();await render();await navigator.serviceWorker.ready;return true})()`);await until('Boolean(navigator.serviceWorker.controller)');
 await cmd('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});await cmd('Page.reload');await until('Boolean(document.querySelector("#size-2-D"))');
 assert.deepEqual(await evaluate('S.draft.items.map(i=>i.input.size)'),draft.map(i=>i.input.size));
 await evaluate('document.querySelector("#save").click()');await until('S.outbox.length===1');
 await cmd('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});await evaluate('dispatchEvent(new Event("online"))');await until('S.outbox.length===0');
 const offline=await evaluate(`(async()=>{const qs=await api('GET','/api/quotes');return api('GET','/api/quotes/'+qs.find(q=>q.project==='Panel sizes offline').id)})()`);checkSaved(offline);
 assert.equal(offline.total,online.total);assert.equal(errors.length,0,JSON.stringify(errors));
 fs.writeFileSync(path.join(__dirname,'panel-size-delivery/browser-results.json'),JSON.stringify({axes:evidence,onlineTotal:online.total,offlineTotal:offline.total,onlineItems:online.items.map(i=>({type:i.input.panelType,size:i.input.size,price:i.unit_price})),offlineItems:offline.items.map(i=>({type:i.input.panelType,size:i.input.size,price:i.unit_price})),checks:'Focus retained; invalid dimensions block save and leave totals; warnings; rating/breaker changes; reset; PDF exclusion; real offline reload and sync'},null,2));
 console.log('Panel H/W/D: UI = Node = LibreOffice for ATS/MTS/ECB. Online/offline prices and sizes persisted; reset, validation, focus and PDF checks passed.');
})().catch(e=>{console.error(stage,e,browserErrors.slice(-1500));process.exitCode=1;}).finally(()=>{ws?.close();browser?.kill();server?.kill();});
