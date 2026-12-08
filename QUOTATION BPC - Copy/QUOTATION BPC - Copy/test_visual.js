// Optional local Edge integration test. Uses CDP and built-in Node WebSocket.
const {spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'quotation-browser-')),password=crypto.randomBytes(20).toString('hex');
let server,browser,ws,browserErrors='',stage='startup';
const pause=ms=>new Promise(r=>setTimeout(r,ms));
function ready(proc,pattern,stream='stdout'){return new Promise((res,rej)=>{let output='';const t=setTimeout(()=>rej(Error('Startup timed out: '+output)),20000);proc[stream].on('data',d=>{output+=d;const m=output.match(pattern);if(m){clearTimeout(t);res(m[1]);}});proc.on('error',rej);proc.on('exit',code=>{clearTimeout(t);rej(Error('Process exited '+code+': '+output));});});}
(async()=>{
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
 stage='visual setup';await until('Boolean(document.querySelector("#go"))');
 const reports=[],shots=path.join(__dirname,'redesign-delivery','screenshots');fs.mkdirSync(shots,{recursive:true});
 const screenshot=async name=>{const {data}=await cmd('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});fs.writeFileSync(path.join(shots,name+'.png'),Buffer.from(data,'base64'));};
 const viewport=async(width,dark)=>{await cmd('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:dark?'dark':'light'}]});await pause(220);};
 const assertWidth=async label=>{const result=await evaluate(`({width:innerWidth,scroll:document.documentElement.scrollWidth,body:document.body.scrollWidth})`);assert.ok(result.scroll<=result.width,label+JSON.stringify(result));};
 async function login(username){await evaluate(`document.querySelector('#lu').value=${JSON.stringify(username)};document.querySelector('#lp').value=${JSON.stringify(password)};document.querySelector('#go').click()`);await until('Boolean(document.querySelector("#addt"))');}
 const response=await fetch(base+'/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:'admin',password})});const adminLogin=await response.json();
 await fetch(base+'/api/users',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+adminLogin.token},body:JSON.stringify({username:'designeruser',password,role:'user'})});
 const userLogin=await(await fetch(base+'/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:'designeruser',password})})).json();
 // Logged-out drawer, light/dark and all required breakpoints.
 for(const width of [360,768,1440])for(const dark of [false,true])for(const online of [true,false]){
   stage=`guest ${width} ${dark} ${online}`;await viewport(width,dark);await evaluate(`S.online=${online};paint()`);await assertWidth(stage);
   assert.ok(await evaluate(`document.querySelector('#sidebar').contains(document.querySelector('#go'))`));
   if(width<900){assert.equal(await evaluate(`document.body.classList.contains('drawer-open')`),true);await evaluate(`document.querySelector('#sidebar-close').click()`);assert.equal(await evaluate(`document.querySelector('#sidebar-open').getAttribute('aria-expanded')`),'false');await evaluate(`document.querySelector('#sidebar-open').click()`);}
   if(width===1440){const contrast=await evaluate('('+require('./tools/check-text-contrast.js').toString()+')()');assert.deepEqual(contrast.failures,[],stage+' text contrast');}
   reports.push(stage);
 }
 await viewport(1440,false);await evaluate(`S.online=true;paint()`);await screenshot('01-welcome-desktop');await login('admin');
 // Exact existing samples displayed through unchanged app handlers and money().
 for(const type of ['enclosure','pullbox','specialFab','panelboard']) { await evaluate(`document.querySelector('#addt').value=${JSON.stringify(type)};document.querySelector('#add').click()`); }
 await until('S.draft.items.length===4 && Boolean(document.querySelector("#p3"))');
 assert.deepEqual(await evaluate('S.draft.items.map(i=>calc(i).unit)'),[116555,16850,600,8855]);
 assert.deepEqual(await evaluate('S.draft.items.map((i,n)=>document.querySelector("#p"+n).textContent)'),['₱116,555.00','₱16,850.00','₱600.00','₱8,265.00']);
 await evaluate(`document.querySelector('#ds').value='10';document.querySelector('#ds').dispatchEvent(new Event('input',{bubbles:true}));`);
 assert.equal(await evaluate(`document.querySelector('#summary-discount').textContent`),'10%');
 assert.equal(await evaluate(`document.querySelector('#total').textContent===money(totals().total)`),true);
 await screenshot('02-quotation-desktop');
 // Full role/theme/width/collapse/connectivity matrix. Server roles are genuine;
 // network-offline state is emulated separately for the service-worker test.
 const boot=await evaluate('S.boot');
 for(const role of ['user','admin'])for(const width of [360,768,1440])for(const dark of [false,true])for(const collapse of [false,true])for(const online of [true,false]){
   stage=`${role} ${width} ${dark?'dark':'light'} ${collapse?'collapsed':'expanded'} ${online?'online':'offline'}`;
   await viewport(width,dark);
   await evaluate(`S.user=${JSON.stringify(role==='admin'?adminLogin.user:userLogin.user)};S.token=${JSON.stringify(role==='admin'?adminLogin.token:userLogin.token)};S.online=${online};S.tab='new';await render();`);
   const isCollapsed=await evaluate(`document.body.classList.contains('sb-collapsed')`);if(isCollapsed!==collapse)await evaluate(`document.querySelector('#sidebar-collapse').click()`);
   await pause(210);await assertWidth(stage);
   const nav=await evaluate(`[...document.querySelectorAll('#tabs [data-go]')].map(n=>n.dataset.go)`);
   assert.equal(nav.length,role==='admin'?9:2);assert.ok(nav.includes('new')&&nav.includes('history'));
   assert.equal(await evaluate(`document.querySelector('#tabs [aria-current="page"]').dataset.go`),'new');
   assert.equal(await evaluate(`document.querySelector('#net').dataset.state`),online?'online':'offline');
   assert.equal(await evaluate(`getComputedStyle(document.querySelector('.quote-summary')).position`),'sticky');
   if(width===1440){assert.equal(await evaluate(`Math.round(document.querySelector('#sidebar').getBoundingClientRect().width)`),collapse?72:260);assert.equal(await evaluate(`document.querySelector('#out').getBoundingClientRect().bottom<=innerHeight`),true);}
   if(width===1440&&!collapse&&online){const contrast=await evaluate('('+require('./tools/check-text-contrast.js').toString()+')()');assert.deepEqual(contrast.failures,[],stage+' text contrast: '+JSON.stringify(contrast));}
   if(width<900){
     await evaluate(`document.querySelector('#sidebar-open').click()`);assert.equal(await evaluate(`document.querySelector('#sidebar-open').getAttribute('aria-expanded')`),'true');
     await cmd('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});assert.equal(await evaluate(`document.querySelector('#sidebar-open').getAttribute('aria-expanded')`),'false');
     await evaluate(`document.querySelector('#sidebar-open').click();document.querySelector('#sidebar-overlay').click()`);assert.equal(await evaluate(`document.body.classList.contains('drawer-open')`),false);
   }
   reports.push(stage);
 }
 // Check every admin page in a narrow viewport, with real data and tables.
 await evaluate(`S.user=${JSON.stringify(adminLogin.user)};S.token=${JSON.stringify(adminLogin.token)};S.online=true;`);
 for(const width of [360,768,1440])for(const tab of ['history','pricing','workbookRates','plates','catalog','clients','users','audit']) {
   stage=`admin page ${tab} ${width}`;await viewport(width,false);await evaluate(`S.tab=${JSON.stringify(tab)};await render()`);await assertWidth(stage);reports.push(stage);
 }
 await viewport(360,false);await evaluate(`S.tab='new';await render()`);await screenshot('03-quotation-mobile');
 await evaluate(`document.querySelector('#sidebar-open').click()`);await pause(250);await screenshot('04-sidebar-mobile');
 // Focus stays in the mobile drawer; Escape and navigation return to the page.
 await evaluate(`document.querySelector('#out').focus()`);await cmd('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
 assert.equal(await evaluate(`document.querySelector('#sidebar').contains(document.activeElement)`),true);
 await evaluate(`document.querySelector('#tabs [data-go="new"]').click()`);assert.equal(await evaluate(`document.body.classList.contains('drawer-open')`),false);
 await viewport(1440,true);await evaluate(`if(document.body.classList.contains('sb-collapsed'))document.querySelector('#sidebar-collapse').click();`);await pause(220);await screenshot('05-quotation-dark');
 await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});assert.equal(await evaluate(`getComputedStyle(document.querySelector('#sidebar')).transitionDuration`),'0s');
 // Persisted collapse preference survives reload without touching session keys.
 await evaluate(`document.querySelector('#sidebar-collapse').click()`);assert.equal(await evaluate(`localStorage.getItem('sb')`),'1');
 await cmd('Page.reload');await until('Boolean(document.querySelector("#save"))');assert.equal(await evaluate(`document.body.classList.contains('sb-collapsed')`),true);
 stage='offline draft and sync';await evaluate('navigator.serviceWorker.ready');await until('Boolean(navigator.serviceWorker.controller)');
 assert.equal(await evaluate(`caches.keys().then(keys=>keys.includes('bradsmart-v3'))`),true);
 await cmd('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});await cmd('Page.reload');await until('Boolean(document.querySelector("#save"))');
 assert.equal(await evaluate('S.draft.items.length'),4);
 await evaluate(`S.draft.client_id=String(S.boot.clients[0].id);document.querySelector('#save').click()`);await until('S.outbox.length===1');assert.equal(await evaluate(`document.querySelector('#pend').hidden`),false);
 await cmd('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});await evaluate(`dispatchEvent(new Event('online'))`);await until('S.outbox.length===0');
 await evaluate(`S.tab='history';await render()`);await until('Boolean(document.querySelector("[data-q]"))');await evaluate(`document.querySelector('[data-q]').click()`);await until('S.tab==="quote" && Boolean(S.view)');
 await cmd('Emulation.setEmulatedMedia',{media:'print'});
 assert.equal(await evaluate(`getComputedStyle(document.querySelector('#sidebar')).display`),'none');assert.equal(await evaluate(`getComputedStyle(document.querySelector('.print-brand')).display`),'flex');
 assert.equal(await evaluate(`document.querySelector('.print-brand').textContent.includes('Bradsmart Phils Co')`),true);
 await screenshot('06-print-quotation');await cmd('Emulation.setEmulatedMedia',{media:'screen'});
 assert.equal(errors.length,0,JSON.stringify(errors));
 fs.writeFileSync(path.join(__dirname,'redesign-delivery','browser-checks.json'),JSON.stringify({cases:reports.length,report:reports,acceptanceSamples:[116555,16850,600,8855],offline:'pass',print:'pass',consoleErrors:0},null,2));
 console.log(`${reports.length} responsive/role/theme/sidebar/status cases passed; exact sample prices, DOM interactions, collapse persistence, keyboard drawer, offline reload/sync and print passed.`);
})().catch(e=>{console.error(stage,e,browserErrors.slice(-3000));process.exitCode=1;}).finally(()=>{ws?.close();browser?.kill();server?.kill();});
