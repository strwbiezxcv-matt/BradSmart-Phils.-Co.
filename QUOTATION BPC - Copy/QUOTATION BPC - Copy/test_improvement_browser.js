const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),E=require('./public/engine'),PDF=require('./public/pdf'),{DatabaseSync}=require('node:sqlite'),checkContrast=require('./tools/check-text-contrast');
let h,stage='startup';
(async()=>{
 h=await require('./tools/browser-harness').start();const {evaluate,script,until,input,cmd}=h;
 async function login(username){await until('Boolean(document.querySelector("#go"))');await input('#lu',username);await input('#lp',h.password);await script('document.querySelector("#go").click()');await until('Boolean(document.querySelector("#addt"))');}
 await login('admin');assert.equal(await evaluate('document.querySelectorAll("#tabs [data-go]").length'),10);
 await script('await api("PUT","/api/reference-counter",{year:new Date().getFullYear(),next_seq:439});await loadBoot();await render()');
 const boot=await evaluate('S.boot');
 stage='all required dimensions';
 for(const [index,type]of ['enclosure','pullbox','specialFab','panelboard','cabletray','line','breakerBusbar'].entries()){
  await input('#addt',type);await script('document.querySelector("#add").click()');await until(`Boolean(document.querySelector('#p${index}'))`);
  const keys=await evaluate(`dimensionKeys(${JSON.stringify(type)},S.draft.items[${index}].input)`);
  for(const key of keys){const selector=`#dim-${index}-${key}`;const value=await evaluate(`document.querySelector(${JSON.stringify(selector)}).value`);await input(selector,'');assert.equal(await evaluate(`document.querySelector('#p${index}').textContent`),'--');assert.equal(await evaluate('document.querySelector("#save").disabled'),true);assert.equal(await evaluate(`document.activeElement.id`),selector.slice(1));await input(selector,value);assert.equal(await evaluate('document.querySelector("#save").disabled'),false);}
 }
 assert.equal(await evaluate('Boolean(document.querySelector("#item-2 [data-k=d]"))'),false);
 assert.equal(await evaluate('Boolean(document.querySelector("#item-4 [data-k=d]"))'),false);
 await input('#ds',150);assert.equal(await evaluate('document.querySelector("#save").disabled'),true);assert.equal(await evaluate('document.querySelector("#total").textContent'),'--');await input('#ds',0);
 await script('window.originalGuardPrice=Engine.priceItem;Engine.priceItem=()=>({price:Infinity,unit:Infinity});recalcUi()');assert.equal(await evaluate('document.querySelector("#save").disabled'),true);assert.equal(await evaluate('document.querySelector("#p0").textContent'),'--');await script('Engine.priceItem=originalGuardPrice;recalcUi()');
 stage='cable dimensional source dependencies';
 await input('[data-i="4"][data-k="shape"]','HORIZONTAL ELBOW');
 await input('#dim-4-w',200);assert.equal(await evaluate('Number(document.querySelector("#dim-4-length").value)===calc(S.draft.items[4]).r.dims.used.length'),true,'Standard cut length follows width lookup');
 await input('[data-i="4"][data-k="shape"]','STRAIGHT');await input('[data-i="4"][data-k="construction"]','PERFORATED');await input('#dim-4-w',49);
 assert.equal(await evaluate('document.querySelector("#p4").textContent'),'--');assert.equal(await evaluate('document.querySelector("#save").disabled'),true);assert.equal(await evaluate('Boolean(document.querySelector("#dim-4-w"))'),true,'Source lookup error keeps correction controls visible');
 await input('#dim-4-w',100);await input('[data-i="4"][data-k="construction"]','');
 await input('#dim-4-length',3000.5);const cableInput=await evaluate('S.draft.items[4].input'),node=E.priceItem({type:'cabletray',input:cableInput},boot.plates,boot.cfg);
 assert.equal(await evaluate('calc(S.draft.items[4]).unit'),node.price);assert.equal(node.dims.used.length,3000.5);
 await input('[data-i="4"][data-k="component"]','cover');assert.equal(await evaluate('Boolean(document.querySelector("#dim-4-h"))'),false);assert.equal(await evaluate('Boolean(document.querySelector("#dim-4-length"))'),true);
 await input('[data-i="4"][data-k="component"]','stopper');assert.equal(await evaluate('Boolean(document.querySelector("#dim-4-length"))'),false);assert.equal(await evaluate('Boolean(document.querySelector("#dim-4-hangerWidth"))'),true);
 await script(`S.draft.items[4].input={...${JSON.stringify(cableInput)},component:'stopper',w:'',h:'',batchQty:0,size:{length:''}};await render()`);
 assert.equal(await evaluate('calc(S.draft.items[4]).err'),undefined);assert.equal(await evaluate('document.querySelector("#save").disabled'),false,'Unused dimensions/batch quantity must not block stopper');
 await script(`S.draft.items[4].input=${JSON.stringify(cableInput)};await render()`);
 await input('[data-i="4"][data-k="component"]','body');
 assert.equal(await evaluate('document.querySelector("#item-4 [data-k=plate]").querySelector("option[value=\\"G.I. 1.0mm ( ga # 20 )\\"]").disabled'),true);
 assert.equal(await evaluate('[...document.querySelectorAll("#item-4 [data-k=plate] option")].some(o=>o.textContent.startsWith("B.I."))'),false);
 stage='save and post-save PDF controls';
 await script(`S.draft.client_id=String(S.boot.clients[0].id);S.draft.project='Improvement integration';document.querySelector('#save').click()`);
 await until('S.draft.items.length===0 && Boolean(document.querySelector(".pdf-export-tools [data-pdf-action=download]"))');
 await script("S.tab='history';await render()");await until('Boolean(document.querySelector("[data-q]"))');await script('document.querySelector("[data-q]").click()');await until('Boolean(document.querySelector("#quote-status-save"))');
 const quote=await evaluate('S.view');assert.equal(quote.items.length,7);
 await script('window.nativeQuotePrint=window.print;window.didQuotePrint=false;window.print=()=>{window.didQuotePrint=true};document.querySelector("#print-quote").click()');await until('window.didQuotePrint===true');
 assert.equal(await evaluate('/\blabor\b|\bmarkup\b|\bcommission\b|Engine v|Status changes/.test(document.querySelector(".pdf-print-sheet").textContent)'),false);
 await script('dispatchEvent(new Event("afterprint"));window.print=nativeQuotePrint');
 const pdf=Buffer.from(PDF.build(quote).bytes).toString('latin1');assert.ok(!/\blabor\b|\bmarkup\b|\bcommission\b|material cost|Deployed\/Delivered/.test(pdf));assert.ok(PDF.description(quote.items[4]).includes('3000.5'));
 stage='optimistic status success';await input('#quote-status','Approved');await input('#quote-status-note','Ready for dispatch');await script('document.querySelector("#quote-status-save").click()');await until('S.statusMessage==="Status updated."');assert.equal(await evaluate(`S.statuses[${quote.id}].status`),'Approved');
 await script("S.tab='history';await render()");await input('#status-filter','Deployed/Delivered');await until('document.querySelectorAll("[data-q]").length===0');await input('#status-filter','Approved');await until('document.querySelectorAll("[data-q]").length===1');await script('document.querySelector("[data-q]").click()');await until('Boolean(document.querySelector("#quote-status-save"))');
 const db=new DatabaseSync(path.join(h.dir,'quotes.db'));assert.equal(db.prepare('SELECT COUNT(*) n FROM quote_status_history').get().n,1);assert.equal(db.prepare("SELECT COUNT(*) n FROM audit WHERE action='quote.status'").get().n,1);assert.throws(()=>db.exec('UPDATE quotes SET total=0'),/immutable/);
 stage='status rollback';await script(`window.originalStatusFetch=window.fetch;window.fetch=(url,options)=>String(url).endsWith('/status')&&options?.method==='POST'?Promise.resolve(new Response(JSON.stringify({error:'test failure'}),{status:500,headers:{'Content-Type':'application/json'}})):originalStatusFetch(url,options)`);
 await input('#quote-status','Deployed/Delivered');await script('document.querySelector("#quote-status-save").click()');await until('S.statusError===true');assert.equal(await evaluate(`S.statuses[${quote.id}].status`),'Approved');assert.equal(db.prepare('SELECT COUNT(*) n FROM quote_status_history').get().n,1);await script('window.fetch=originalStatusFetch');
 stage='offline status';await cmd('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});await script("dispatchEvent(new Event('offline'))");await until('Boolean(document.querySelector("#quote-status-save")?.disabled)');assert.equal(await evaluate('document.querySelector("#quote-status-save").disabled'),true);assert.ok(await evaluate('document.querySelector(".status-tracker").textContent.includes("Offline: status is read-only")'));
 await cmd('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});await script("dispatchEvent(new Event('online'))");await until('!document.querySelector("#quote-status-save").disabled');
 stage='responsive status and sidebar';let modes=0;
 for(const width of [360,768,1440])for(const dark of [false,true])for(const collapse of [false,true])for(const reduce of [false,true]){
  await cmd('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:dark?'dark':'light'},{name:'prefers-reduced-motion',value:reduce?'reduce':'no-preference'}]});
  if(await evaluate('document.body.classList.contains("sb-collapsed")')!==collapse)await script('document.querySelector("#sidebar-collapse").click()');await h.pause(240);
  assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true,'Overflow at '+width);assert.equal(await evaluate('getComputedStyle(document.querySelector("#quote-status-save")).minHeight'),'44px');
  const contrast=await evaluate('('+checkContrast.toString()+')()');assert.deepEqual(contrast.failures,[],'Contrast '+width+' dark='+dark+' '+JSON.stringify(contrast.failures));modes++;
 }
 await cmd('Emulation.setDeviceMetricsOverride',{width:360,height:900,deviceScaleFactor:1,mobile:false});await script('document.querySelector("#sidebar-open").click()');assert.equal(await evaluate('document.querySelector("#sidebar-open").getAttribute("aria-expanded")'),'true');await cmd('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});assert.equal(await evaluate('document.querySelector("#sidebar-open").getAttribute("aria-expanded")'),'false');
 stage='standard-user visibility and ownership';await script(`await api('POST','/api/users',{username:'standard',password:${JSON.stringify(h.password)},role:'user'});logout()`);await login('standard');assert.deepEqual(await evaluate('[...document.querySelectorAll("#tabs [data-go]")].map(e=>e.dataset.go)'),['new','history']);
 const token=await evaluate('S.token');let response=await fetch(h.base+'/api/quotes/'+quote.id+'/status',{headers:{Authorization:'Bearer '+token}});assert.equal(response.status,404);
 response=await fetch(h.base+'/api/quotes/'+quote.id+'/status',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({status:'Approved'})});assert.equal(response.status,403);
 await script(`const q=await api('POST','/api/quotes',{uuid:crypto.randomUUID(),client_id:S.boot.clients[0].id,items:[{type:'panelboard',qty:1,input:Engine.workbook.defaults()}]});S.tab='history';await render()`);await until('Boolean(document.querySelector("[data-q]"))');await script('document.querySelector("[data-q]").click()');await until('Boolean(document.querySelector(".status-tracker"))');assert.equal(await evaluate('Boolean(document.querySelector("#quote-status-save"))'),false);
 assert.equal(h.errors.length,0,JSON.stringify(h.errors));db.close();
 fs.writeFileSync('improvement-delivery/browser-results.json',JSON.stringify({profiles:7,layoutModes:modes,statusAuditRows:1,rollback:true,offlineStatusReadOnly:true,standardUserDenied:true,cableSize:{input:cableInput,price:node.price,used:node.dims.used},consoleErrors:h.errors.length},null,2));
 console.log('PASS: seven profiles, cable dimensions, module/PDF integration, status audit/rollback/offline/RBAC, and '+modes+' responsive modes.');
})().catch(error=>{console.error(stage,error);process.exitCode=1;}).finally(()=>h?.close());
