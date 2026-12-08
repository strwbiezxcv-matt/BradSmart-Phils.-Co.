// Optional local Edge integration test. Uses CDP and built-in Node WebSocket.
const {spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'quotation-browser-')),password=crypto.randomBytes(20).toString('hex');
let server,browser,ws,browserErrors='',stage='startup';
const pause=ms=>new Promise(r=>setTimeout(r,ms));
function ready(proc,pattern,stream='stdout'){return new Promise((res,rej)=>{let output='';const t=setTimeout(()=>rej(Error('Startup timed out: '+output)),20000);proc[stream].on('data',d=>{output+=d;const m=output.match(pattern);if(m){clearTimeout(t);res(m[1]);}});proc.on('error',rej);proc.on('exit',code=>{clearTimeout(t);rej(Error('Process exited '+code+': '+output));});});}
(async()=>{
 const {DatabaseSync}=require('node:sqlite');const dbFixture=new DatabaseSync(path.join(dir,'quotes.db'));const ddl=fs.readFileSync(path.join(__dirname,'server.js'),'utf8').match(/db\.exec\(`([\s\S]*?)`\);/)[1];dbFixture.exec(ddl);dbFixture.close();require('./migrate').migrate({dbFile:path.join(dir,'quotes.db'),log:()=>{}});
 server=spawn(process.execPath,[path.join(__dirname,'server.js')],{cwd:__dirname,env:{...process.env,PORT:'0',DB_FILE:path.join(dir,'quotes.db'),ADMIN_PASSWORD:password},windowsHide:true});
 const base=await ready(server,/Quotation server on (http:\/\/localhost:\d+)/);
 browser=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--disable-gpu','--no-first-run','--remote-debugging-port=0','--user-data-dir='+path.join(dir,'edge'),'about:blank'],{windowsHide:true});
 const endpoint=await ready(browser,/DevTools listening on (ws:\/\/[^\s]+)/,'stderr');
 browser.stderr.on('data',d=>browserErrors+=d);
 ws=new WebSocket(endpoint);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
 let seq=0;const calls=new Map(),errors=[];
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const c=calls.get(m.id);calls.delete(m.id);m.error?c.reject(Error(m.error.message)):c.resolve(m.result);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails);};
 function command(method,params={},sessionId){const id=++seq;return new Promise((resolve,reject)=>{const timer=setTimeout(()=>{calls.delete(id);reject(Error('CDP timeout: '+method));},15000);calls.set(id,{resolve:v=>{clearTimeout(timer);resolve(v);},reject:e=>{clearTimeout(timer);reject(e);}});ws.send(JSON.stringify({id,method,params,...(sessionId?{sessionId}:{})}));});}
 stage='create target';const {targetId}=await command('Target.createTarget',{url:base}),{sessionId}=await command('Target.attachToTarget',{targetId,flatten:true});
 const cmd=(m,p)=>command(m,p,sessionId);await cmd('Runtime.enable');await cmd('Network.enable');
 const evaluate=async expression=>{if(expression.includes("await render"))expression="(async()=>{"+expression+"})()";const r=await cmd('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text+' '+JSON.stringify(r.exceptionDetails.exception));return r.result.value;};
 async function until(expression){for(let j=0;j<100;j++){if(await evaluate(expression))return;await pause(100);}throw Error('Timed out: '+expression);}
 stage='dimension setup';await until('Boolean(document.querySelector("#go"))');
 const Engine=require('./public/engine.js'),seed=require('./seed.json'),report={samples:[],dynamic:[],validation:[],responsive:[]},out=path.join(__dirname,'refinement-delivery');fs.mkdirSync(out,{recursive:true});
 const shot=async name=>{const {data}=await cmd('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(data,'base64'));};
 async function input(selector,value){await evaluate(`{const field=document.querySelector(${JSON.stringify(selector)});field.focus();field.value=${JSON.stringify(String(value))};field.dispatchEvent(new Event('input',{bubbles:true}));}`);}
 const dim=(i,k)=>`[data-i="${i}"][data-k="${k}"]`;
 await evaluate(`document.querySelector('#lu').value='admin';document.querySelector('#lp').value=${JSON.stringify(password)};document.querySelector('#go').click()`);await until('Boolean(document.querySelector("#addt"))');
 for(const [i,type]of ['enclosure','pullbox','specialFab','panelboard','line'].entries()){await evaluate(`document.querySelector('#addt').value=${JSON.stringify(type)};document.querySelector('#add').click()`);await until(`Boolean(document.querySelector('#p${i}'))`);}
 const boot=await evaluate('S.boot');
 for(const [i,expected]of [116555,16850,600,8265].entries()){const shown=await evaluate(`document.querySelector('#p${i}').textContent`);assert.equal(shown,await evaluate(`money(${expected})`));report.samples.push({type:['enclosure','pullbox','specialFab','panelboard'][i],ui:expected,engine:expected});}
 assert.deepEqual(await evaluate(`[...document.querySelectorAll('#item-3 [data-calculated-dimension]')].map(el=>el.value)`),['350','240','90']);
 assert.equal(await evaluate(`document.querySelectorAll('#item-3 [data-calculated-dimension]:not([readonly])').length`),0);
 assert.equal(await evaluate(`document.querySelectorAll('#item-3 [data-k="h"],#item-3 [data-k="w"],#item-3 [data-k="d"]').length`),0);
 assert.equal(await evaluate(`document.querySelectorAll('#item-2 [data-k="d"]').length`),0);
 assert.ok(await evaluate(`document.querySelector('#item-2').textContent.includes("Depth is not part of this profile's pricing.")`));
 assert.equal(await evaluate(`document.querySelectorAll('#item-4 .dimension-group').length`),0);
 for(const [i,keys]of [[0,['h','w','d']],[1,['h','w','d']],[2,['h','w']]])for(const k of keys){const attr=await evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(dim(i,k))});return {type:e.type,mode:e.inputMode,step:e.step,min:Number(e.min),required:e.required,aria:e.getAttribute('aria-required')};})()`);assert.deepEqual(attr,{type:'number',mode:'decimal',step:'any',min:5e-324,required:true,aria:'true'});}
 stage='dynamic engine comparisons';
 for(const [i,h,w,d,nema]of [[0,1999,1100,600],[0,2000,1100,600],[0,2000,1200,600],[0,2000,1100,650],[1,1999,300,250],[1,2000,300,250],[1,2200,400,250],[1,2200,300,300],[1,1999,300,250,'NEMA 1 ( HINGED TYPE COVER)'],[1,2000,300,250,'NEMA 1 ( HINGED TYPE COVER)']]){
   if(nema)await input(dim(i,'nema'),nema);
   for(const [k,v]of Object.entries({h,w,d}))await input(dim(i,k),v);
   const item=await evaluate(`S.draft.items[${i}]`),expected=Engine.priceItem(item,boot.plates,boot.cfg).price;
   const shown=await evaluate(`document.querySelector('#p${i}').textContent`);assert.equal(shown,await evaluate(`money(${expected})`));report.dynamic.push({type:item.type,input:item.input,ui:expected,engine:expected});
 }
 // Input nodes, keyboard focus and expanded details survive every keystroke.
 await evaluate(`window.originalDimension=document.querySelector('[data-i="0"][data-k="h"]');window.originalDetails=document.querySelector('#breakdown0 details');originalDetails.open=true;`);
 await input(dim(0,'h'),2100);assert.equal(await evaluate(`originalDimension===document.querySelector('[data-i="0"][data-k="h"]') && document.activeElement===originalDimension && originalDetails===document.querySelector('#breakdown0 details') && originalDetails.open`),true);
 assert.equal(await evaluate(`document.querySelector('#breakdown0 [data-result="area"]').textContent===String(calc(S.draft.items[0]).r.area)+' mm²'`),true);
 // Every mandatory field can be cleared and restored. Invalid rows never call the engine.
 stage='required dimension validation';
 for(const [i,keys]of [[0,['h','w','d']],[1,['h','w','d']],[2,['h','w']]])for(const k of keys){
   const old=await evaluate(`S.draft.items[${i}].input.${k}`);
   await evaluate(`window.originalPriceItem=Engine.priceItem;window.invalidEngineCalls=0;Engine.priceItem=(item,...args)=>{if(item.type===${JSON.stringify(['enclosure','pullbox','specialFab'][i])}&&item.input.${k}==='')invalidEngineCalls++;return originalPriceItem(item,...args);};`);
   await input(dim(i,k),'');
   assert.equal(await evaluate(`document.querySelector('#p${i}').textContent`),'--');assert.equal(await evaluate(`document.querySelector('#save').disabled`),true);
   assert.equal(await evaluate(`document.querySelector(${JSON.stringify(dim(i,k))}).getAttribute('aria-invalid')`),'true');
   assert.equal(await evaluate(`window.invalidEngineCalls`),0);await evaluate('Engine.priceItem=originalPriceItem');
   const state=await evaluate(`({input:S.draft.items[${i}].input,items:S.draft.items})`);let sub=0;state.items.forEach((it,j)=>{if(j!==i)sub+=(it.type==='line'?Engine.priceItem(it,boot.plates,boot.cfg).unit:Engine.priceItem(it,boot.plates,boot.cfg).price)*it.qty;});
   assert.equal(await evaluate(`document.querySelector('#sub').textContent`),await evaluate(`money(${sub})`));
   await evaluate(`document.querySelector('#dimension-summary').click()`);assert.equal(await evaluate(`document.activeElement.id`),`dim-${i}-${k}`);
   await input(dim(i,k),old);assert.equal(await evaluate(`document.querySelector('#save').disabled`),false);assert.notEqual(await evaluate(`document.querySelector('#p${i}').textContent`),'--');report.validation.push({item:i+1,field:k,clear:'blocked and excluded',restore:'pass'});
 }
 for(const value of ['0','-5','letters','1e309']){await input(dim(0,'h'),value);assert.equal(await evaluate(`document.querySelector('#p0').textContent`),'--');assert.equal(await evaluate(`document.querySelector('#save').disabled`),true);}
 await input(dim(0,'h'),2000);
 await input(dim(0,'w'),'0.0000001');assert.equal(await evaluate(`document.querySelector('#save').disabled`),false);await input(dim(0,'w'),1100);
 // Real typing, including an incomplete exponent, never replaces/fights the field.
 await input(dim(0,'h'),'');await cmd('Input.insertText',{text:'1'});await cmd('Input.insertText',{text:'e'});assert.equal(await evaluate(`document.activeElement===originalDimension`),true);await cmd('Input.insertText',{text:'3'});assert.equal(await evaluate(`S.draft.items[0].input.h`),1000);await input(dim(0,'h'),2000);
 await input(dim(0,'h'),'');await input(dim(1,'w'),'');assert.equal(await evaluate(`document.querySelector('#dimension-summary').textContent`),'Complete required dimensions on items 1 and 2');
 // Guard is still enforced if a synthetic event bypasses the disabled button.
 await evaluate(`S.draft.client_id=String(S.boot.clients[0].id);document.querySelector('#save').dispatchEvent(new MouseEvent('click',{bubbles:true}))`);assert.equal(await evaluate('S.outbox.length'),0);assert.equal(await evaluate(`document.activeElement.id`),'dim-0-h');
 // Check dimension/error layout in both themes at all three requested widths.
 stage='responsive dimension layout';
 for(const width of [360,768,1440])for(const dark of [false,true]){
   await cmd('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:dark?'dark':'light'},{name:'prefers-reduced-motion',value:'reduce'}]});await pause(50);
   assert.equal(await evaluate(`document.documentElement.scrollWidth<=innerWidth`),true);assert.equal(await evaluate(`getComputedStyle(document.querySelector('#tabs')).display`)!=='none',true);
   assert.equal(await evaluate(`document.querySelector('#total').getAttribute('aria-live')`),'polite');
   assert.ok(await evaluate(`parseFloat(getComputedStyle(document.querySelector('#dim-0-h')).height)>=44`));
   if(width===1440&&!dark){await evaluate(`document.querySelector('#item-0').scrollIntoView({block:'start',behavior:'instant'})`);await shot('required-dimensions-desktop');}
   if(width===360&&!dark){await evaluate(`document.querySelector('#item-0').scrollIntoView({block:'start',behavior:'instant'})`);await shot('required-dimensions-mobile');}
   report.responsive.push({width,theme:dark?'dark':'light',pass:true});
 }
 await input(dim(0,'h'),2000);await input(dim(1,'w'),300);
 // All other pricing inputs continue to update via calc()/totals().
 await input(dim(0,'qty'),2);assert.equal(await evaluate(`document.querySelector('#p0').textContent===money(calc(S.draft.items[0]).unit*2)`),true);
 await input(dim(0,'nema'),'NEMA 3R');assert.equal(await evaluate(`document.querySelector('#p0').textContent===money(calc(S.draft.items[0]).unit*2)`),true);
 await input(dim(1,'finish'),'HOT DIPPED GALVANIZED FINISHED');assert.equal(await evaluate(`document.querySelector('#p1').textContent===money(calc(S.draft.items[1]).unit)`),true);
 await input(dim(0,'plate'),'G.I. 1.5mm ( ga # 16 )');assert.equal(await evaluate(`document.querySelector('#p0').textContent===money(calc(S.draft.items[0]).unit*2)`),true);
 await input('#ds',7);assert.equal(await evaluate(`document.querySelector('#total').textContent===money(totals().total)`),true);
 await input(dim(3,'rating'),'125A-250A');const panel=await evaluate(`calc(S.draft.items[3]).r.dims`);assert.deepEqual(await evaluate(`[...document.querySelectorAll('#item-3 [data-calculated-dimension]')].map(el=>Number(el.value))`),[panel.H,panel.W,panel.D]);
 // Online save: authoritative server prices equal the current browser prices.
 stage='online save and server prices';const expectedOnline=await evaluate(`S.draft.items.map(it=>calc(it).unit)`);const token=await evaluate('S.token');
 await evaluate(`S.draft.client_id=String(S.boot.clients[0].id);document.querySelector('#save').click()`);await until(`S.draft.items.length===0`);
 let history=await(await fetch(base+'/api/quotes',{headers:{Authorization:'Bearer '+token}})).json();const saved=await(await fetch(base+'/api/quotes/'+history[0].id,{headers:{Authorization:'Bearer '+token}})).json();assert.deepEqual(saved.items.map(i=>i.unit_price),expectedOnline);report.online={ui:expectedOnline,server:saved.items.map(i=>i.unit_price)};
 assert.ok(saved.items.slice(0,3).every(it=>typeof it.input.h==='number'&&typeof it.input.w==='number'));assert.ok(!Object.hasOwn(saved.items[2].input,'d'));
 // Offline invalid draft survives reload; corrected quote syncs with exact prices.
 stage='offline validation and sync';await evaluate(`document.querySelector('#addt').value='enclosure';document.querySelector('#add').click()`);await until('Boolean(document.querySelector("#dim-0-h"))');await evaluate('navigator.serviceWorker.ready');await until('Boolean(navigator.serviceWorker.controller)');
 await input(dim(0,'h'),'');await evaluate('saveDraft()');await cmd('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});await cmd('Page.reload');await until('Boolean(document.querySelector("#save"))');assert.equal(await evaluate(`document.querySelector('#p0').textContent`),'--');assert.equal(await evaluate(`document.querySelector('#save').disabled`),true);
 await input(dim(0,'h'),1999);const expectedOffline=await evaluate(`calc(S.draft.items[0]).unit`);await evaluate(`S.draft.client_id=String(S.boot.clients[0].id);document.querySelector('#save').click()`);await until('S.outbox.length===1');assert.equal(await evaluate(`document.querySelector('#pend').hidden`),false);
 await cmd('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});await evaluate(`dispatchEvent(new Event('online'))`);await until('S.outbox.length===0');history=await(await fetch(base+'/api/quotes',{headers:{Authorization:'Bearer '+token}})).json();const synced=await(await fetch(base+'/api/quotes/'+history[0].id,{headers:{Authorization:'Bearer '+token}})).json();assert.equal(synced.items[0].unit_price,expectedOffline);report.offline={ui:expectedOffline,server:synced.items[0].unit_price};
 // Standard user still receives precisely two sidebar items.
 stage='standard user sidebar';const account=await(await fetch(base+'/api/users',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({username:'dimensionuser',password,role:'user'})})).json();
 const user=await(await fetch(base+'/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:'dimensionuser',password})})).json();await evaluate(`S.user=${JSON.stringify(user.user)};S.token=${JSON.stringify(user.token)};S.tab='new';await render()`);assert.deepEqual(await evaluate(`[...document.querySelectorAll('#tabs [data-go]')].map(el=>el.dataset.go)`),['new','history']);
 assert.equal(errors.length,0,JSON.stringify(errors));report.consoleErrors=0;report.standardUserTabs=['new','history'];
 fs.writeFileSync(path.join(out,'dimension-checks.json'),JSON.stringify(report,null,2));console.log('PASS: defaults, read-only panel size, 10 Node/UI comparisons, all required-field validation, typing/focus/details persistence, six responsive modes, online save, offline reload/sync, server prices and standard-user navigation.');console.log(JSON.stringify(report.dynamic.map(r=>({type:r.type,h:r.input.h,w:r.input.w,d:r.input.d,nema:r.input.nema,ui:r.ui,engine:r.engine})),null,2));
 // Additional visual, reduced-motion and migrated-data checks after the complete
 // existing dimension/default/dynamic/online/offline/role acceptance suite.
 stage='industrial UI and motion';
 const admin=await(await fetch(base+'/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:'admin',password})})).json();
 await evaluate(`S.user=${JSON.stringify(admin.user)};S.token=${JSON.stringify(admin.token)};S.online=true;S.tab='new';await render()`);
 await cmd('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
 await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:'light'},{name:'prefers-reduced-motion',value:'no-preference'}]});
 await evaluate(`document.querySelector('#addt').value='enclosure';document.querySelector('#add').click()`);await until('Boolean(document.querySelector("#dim-0-h"))');await pause(230);
 // Amount changes are already visible before the asynchronous motion scan.
 await input(dim(0,'h'),2001);assert.equal(await evaluate(`document.querySelector('#p0').textContent===money(calc(S.draft.items[0]).unit)`),true);await pause(25);
 let animationProperties=await evaluate(`document.getAnimations().flatMap(a=>a.effect.getKeyframes().flatMap(k=>Object.keys(k).filter(p=>!['offset','computedOffset','easing','composite'].includes(p))))`);assert.ok(animationProperties.length>0);assert.ok(animationProperties.every(p=>['opacity','transform'].includes(p)));
 await pause(220);await input(dim(0,'h'),'');await pause(25);assert.equal(await evaluate(`document.querySelector('#dim-0-h').getAnimations().length>0`),true);await pause(220);
 await input(dim(0,'w'),1200);await pause(25);assert.equal(await evaluate(`document.querySelector('#dim-0-h').getAnimations().length`),0);await input(dim(0,'h'),2000);
 // Removed rows cannot leave duplicate active IDs or financial controls behind.
 await evaluate(`document.querySelector('#addt').value='pullbox';document.querySelector('#add').click()`);await until('Boolean(document.querySelector("#p1"))');await pause(220);await evaluate(`document.querySelector('[data-act="rm"][data-i="0"]').click()`);await until('S.draft.items.length===1');await pause(30);assert.equal(await evaluate(`document.querySelectorAll('#dim-0-h').length`),1);assert.equal(await evaluate(`document.querySelectorAll('.motion-layer [data-i],.motion-layer [id]').length`),0);
 await pause(220);assert.equal(await evaluate(`document.querySelectorAll('.motion-ghost').length`),0);
 const modes=[];
 for(const width of [360,768,1440])for(const dark of [false,true])for(const collapse of [false,true])for(const reduce of [false,true]) {
   stage=`layout ${width} ${dark} ${collapse} ${reduce}`;await cmd('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:dark?'dark':'light'},{name:'prefers-reduced-motion',value:reduce?'reduce':'no-preference'}]});
   const current=await evaluate(`document.body.classList.contains('sb-collapsed')`);if(current!==collapse)await evaluate(`document.querySelector('#sidebar-collapse').click()`);await pause(230);
   assert.equal(await evaluate(`document.documentElement.scrollWidth<=innerWidth`),true);
   assert.equal(await evaluate(`document.querySelector('#sidebar').contains(document.querySelector('#tabs'))`),true);
   assert.equal(await evaluate(`document.querySelectorAll('#tabs [data-go]').length`),9);
   if(width===1440)assert.equal(await evaluate(`Math.round(document.querySelector('#sidebar').getBoundingClientRect().width)`),collapse?72:264);
   await input(dim(0,'h'),2000+(reduce?1:2));await pause(25);
   if(reduce)assert.equal(await evaluate(`document.getAnimations().length`),0);
   await pause(220);
   if(!collapse){const contrast=await evaluate('('+require('./tools/check-text-contrast.js').toString()+')()');assert.deepEqual(contrast.failures,[],stage+' contrast');}
   modes.push({width,dark,collapse,reduce});
 }
 await cmd('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:'light'},{name:'prefers-reduced-motion',value:'reduce'}]});await evaluate(`if(document.body.classList.contains('sb-collapsed'))document.querySelector('#sidebar-collapse').click();document.querySelector('#app').scrollIntoView({behavior:'instant'});`);await pause(230);await shot('industrial-desktop');
 await cmd('Emulation.setDeviceMetricsOverride',{width:360,height:900,deviceScaleFactor:1,mobile:false});await pause(230);await shot('industrial-mobile');
 await cmd('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:'dark'},{name:'prefers-reduced-motion',value:'reduce'}]});await pause(230);await shot('industrial-dark');
 // View generated columns and quotes through the same already migrated DB.
 const migrated=new DatabaseSync(path.join(dir,'quotes.db'),{readOnly:true}),view=migrated.prepare('SELECT h_mm,w_mm,d_mm,qty,unit_price,line_total FROM v_quote_lines ORDER BY quote_item_id').all();assert.ok(view.length>0);assert.equal(migrated.prepare('SELECT COUNT(*) n FROM schema_migrations').get().n,1);assert.ok(view.some(r=>r.h_mm>0&&r.w_mm>0&&r.d_mm>0));migrated.close();
 await evaluate(`S.tab='history';await render()`);await until('Boolean(document.querySelector("[data-q]"))');await evaluate(`document.querySelector('[data-q]').click()`);await until('S.tab==="quote" && Boolean(S.view)');
 await cmd('Emulation.setEmulatedMedia',{media:'print'});assert.equal(await evaluate(`getComputedStyle(document.querySelector('#sidebar')).display`),'none');assert.equal(await evaluate(`getComputedStyle(document.querySelector('.print-brand')).display`),'flex');
 assert.equal(errors.length,0,JSON.stringify(errors));
 fs.writeFileSync(path.join(out,'refinement-checks.json'),JSON.stringify({modes:modes.length,viewRows:view.length,dimensionsPopulated:true,existingQuotesOpen:true,allowedAnimationProperties:animationProperties,consoleErrors:0},null,2));
 console.log('PASS: migrated DB works with the unchanged server/UI; view dimensions populated; existing quotes open; '+modes.length+' responsive/theme/collapse/reduced-motion modes; transform/opacity-only effects and print passed.');
})().catch(e=>{console.error(stage,e,browserErrors.slice(-3000));process.exitCode=1;}).finally(()=>{ws?.close();browser?.kill();server?.kill();});
