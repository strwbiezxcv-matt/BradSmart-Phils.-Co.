const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const out=path.join(__dirname,'logo-pdf-delivery');fs.mkdirSync(out,{recursive:true});
let h,stage='startup';
(async()=>{
 h=await require('./tools/browser-harness').start();const {cmd,evaluate,script,until,input,pause}=h;
 await until('Boolean(document.querySelector("#go"))');
 await input('#lu','admin');await input('#lp',h.password);await script('document.querySelector("#go").click()');await until('Boolean(document.querySelector("#addt"))');
 await until('[...document.querySelectorAll(".brand-mark,.mobile-brand img")].every(i=>i.complete&&i.naturalWidth===600&&i.naturalHeight===73)');
 const modes=[];
 async function screenshot(name){const shot=await cmd('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(shot.data,'base64'));}
 for(const width of [360,768,1440]){
  stage='logo and controls at '+width;await cmd('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});await pause(250);
  assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true,'Overflow at '+width);
  if(width<900){
   const logo=await evaluate('(()=>{const i=document.querySelector(".mobile-brand img"),r=i.getBoundingClientRect();return {width:r.width,height:r.height,left:r.left,right:r.right,loaded:i.complete&&i.naturalWidth===600}})()');
   assert.equal(logo.loaded,true);assert.ok(logo.width>100&&logo.left>=0&&logo.right<=width);assert.ok(Math.abs(logo.width/logo.height-600/73)<.05);
   await screenshot('brand-'+width+'-closed');
   await script('document.querySelector("#sidebar-open").click()');assert.equal(await evaluate('document.querySelector("#sidebar-open").getAttribute("aria-expanded")'),'true');
   const sidebarLogo=await evaluate('(()=>{const i=document.querySelector(".brand-mark"),r=i.getBoundingClientRect(),s=document.querySelector("#sidebar").getBoundingClientRect();return {left:r.left,right:r.right,sidebarLeft:s.left,sidebarRight:s.right,loaded:i.complete}})()');
   assert.equal(sidebarLogo.loaded,true);assert.ok(sidebarLogo.left>=sidebarLogo.sidebarLeft&&sidebarLogo.right<=sidebarLogo.sidebarRight);
   await screenshot('brand-'+width+'-open');await cmd('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});assert.equal(await evaluate('document.querySelector("#sidebar-open").getAttribute("aria-expanded")'),'false');
  }else{
   for(const collapse of [false,true]){
    if(await evaluate('document.body.classList.contains("sb-collapsed")')!==collapse)await script('document.querySelector("#sidebar-collapse").click()');await pause(250);
    const logo=await evaluate('(()=>{const i=document.querySelector(".brand-mark"),r=i.getBoundingClientRect(),s=document.querySelector("#sidebar").getBoundingClientRect();return {width:r.width,left:r.left,right:r.right,sidebarLeft:s.left,sidebarRight:s.right,loaded:i.complete}})()');
    assert.equal(logo.loaded,true);assert.ok(logo.left>=logo.sidebarLeft&&logo.right<=logo.sidebarRight);assert.ok(logo.width>0);assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);await screenshot('brand-1440-'+(collapse?'collapsed':'expanded'));
   }
  }
  modes.push(width);
 }
 stage='saved quote and print logo';
 await script("const q=await api('POST','/api/quotes',{uuid:crypto.randomUUID(),client_id:S.boot.clients[0].id,project:'Original logo verification',items:[{type:'panelboard',qty:2,input:Engine.workbook.defaults()}],discount_pct:0});S.view=q;S.tab='quote';await render()");
 await until('Boolean(document.querySelector("#print-quote"))');const saved=await evaluate('S.view');assert.equal(saved.items[0].unit_price,8855);assert.equal(saved.total,17710);
 async function printCheck(name){
  await script('window.nativeBrandPrint=window.print;window.didBrandPrint=0;window.nativeBrandPrice=Engine.priceItem;Engine.priceItem=()=>{throw Error("Print must not reprice")};window.print=()=>{didBrandPrint++};document.querySelector("#print-quote").click()');
  await until('window.didBrandPrint===1');await until('Boolean(document.querySelector(".pdf-print-logo")?.viewBox?.baseVal.width===600&&document.querySelector(".pdf-print-logo").viewBox.baseVal.height===73)');
  const paper=await evaluate('document.querySelector(".pdf-print-sheet").textContent');assert.ok(paper.includes(saved.number));assert.ok(paper.includes('8,855.00'));assert.ok(paper.includes('17,710.00'));assert.ok(!/\blabor\b|\bmarkup\b|\bcommission\b|internal_secret/i.test(paper));
  await cmd('Emulation.setEmulatedMedia',{media:'print'});await screenshot(name);await cmd('Emulation.setEmulatedMedia',{media:''});await script('dispatchEvent(new Event("afterprint"));window.print=nativeBrandPrint;Engine.priceItem=nativeBrandPrice');
 }
 await printCheck('brand-print-online');
 stage='offline cached logo';await until('Boolean(navigator.serviceWorker.controller)');
 const cached=await evaluate('(async()=>{const names=await caches.keys();for(const name of names){const c=await caches.open(name);if(await c.match("/brand.svg"))return {name,svg:true,script:Boolean(await c.match("/brand.js"))};}return null})()');assert.ok(cached?.svg&&cached.script);
 await script("S.tab='new';S.view=null;await render()");await cmd('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});await cmd('Page.reload');await until('Boolean(document.querySelector("#addt"))');await until('document.querySelector(".brand-mark")?.complete&&document.querySelector(".brand-mark").naturalWidth===600');assert.equal(await evaluate('S.online'),false);
 await script(`S.view=${JSON.stringify(saved)};S.tab='quote';await render()`);await until('Boolean(document.querySelector("#print-quote"))');await printCheck('brand-print-offline');
 assert.equal(h.errors.length,0,JSON.stringify(h.errors));
 fs.writeFileSync(path.join(out,'browser-results.json'),JSON.stringify({browser:'Edge',widths:modes,logoDimensions:[600,73],wordmarkOnly:true,mobileDrawerAndEscape:true,desktopCollapse:true,noHorizontalOverflow:true,offlineReload:true,cached,onlineAndOfflinePrint:true,savedUnitPrice:saved.items[0].unit_price,savedTotal:saved.total,printRepricing:false,consoleErrors:0},null,2));
 console.log('PASS: wordmark-only logo at 360/768/1440, sidebar/mobile controls, cached offline reload, and online/offline saved-value print.');
})().catch(error=>{console.error(stage,error);process.exitCode=1;}).finally(()=>h?.close());
