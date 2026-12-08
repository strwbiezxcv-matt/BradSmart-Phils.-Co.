// Focused final label/cache verification; the separate matrix covers all save cases.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const out=path.join(__dirname,'dynamic-grid-delivery');fs.mkdirSync(out,{recursive:true});let h,stage='startup';
(async()=>{
 h=await require('./tools/browser-harness').start();const {evaluate,script,input,until,cmd,pause}=h;
 await until('Boolean(document.querySelector("#go"))');await input('#lu','admin');await input('#lp',h.password);await script('document.querySelector("#go").click()');await until('Boolean(document.querySelector("#addt"))');
 await input('#addt','panelboard');await script('document.querySelector("#add").click()');await until('Boolean(document.querySelector("[data-breaker-grid]"))');
 for(const [slot,model]of ['EZC100N3060','EZC100H3100','A9F74120'].entries())await input(`[data-grid-slot="${slot}"][data-grid-model]`,model);
 await pause(220);const price=await evaluate('calc(S.draft.items[0]).unit');assert.equal(price,31840);
 const labels=[];
 for(const width of [360,768,1440]){
  stage='labels and controls '+width;await cmd('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
  await script("const y=document.querySelector('[data-breaker-grid]').getBoundingClientRect().top+scrollY;scrollTo({top:y-75,behavior:'instant'});document.activeElement.blur()");await pause(80);
  for(const scroll of [0,900]){
   await script(`document.querySelector('.breaker-grid-scroll').scrollLeft=${scroll}`);await pause(30);
   const state=await evaluate(`(()=>{const grid=document.querySelector('.breaker-grid-scroll'),box=grid.getBoundingClientRect();return {scroll:grid.scrollLeft,labels:[...grid.querySelectorAll('.grid-section-label')].map(el=>{const r=el.getBoundingClientRect();return {text:el.textContent.trim(),left:r.left,right:r.right,visible:r.left>=Math.max(0,box.left)-1&&r.right<=Math.min(innerWidth,box.right)+1}}),controls:[...document.querySelectorAll('[data-grid-add],[data-grid-clear-all]')].map(el=>{const r=el.getBoundingClientRect();return {label:el.getAttribute('aria-label'),left:r.left,right:r.right,top:r.top,bottom:r.bottom,reachable:r.left>=0&&r.right<=innerWidth&&r.top>=64&&r.bottom<=innerHeight}})}})()`);
   assert.deepEqual(state.labels.map(label=>label.text),['MAIN','BRANCHES']);assert.ok(state.labels.every(label=>label.visible),'Section labels visible at '+width+' scroll '+scroll+': '+JSON.stringify(state));assert.ok(state.controls.every(control=>control.reachable&&control.label),'Grid controls reachable at '+width);
   labels.push({width,...state});const shot=await cmd('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(out,`three-branches-${width}${scroll?'-scrolled':''}.png`),Buffer.from(shot.data,'base64'));
  }
  assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
 }
 stage='final cache and offline reload';await until('Boolean(navigator.serviceWorker.controller)');
 const cache=await evaluate(`(async()=>{const name='bradsmart-v16-dynamic-breaker-rows',keys=await caches.keys(),value=await caches.open(name),rows=await value.match('/modules/breaker-rows.js'),grid=await value.match('/modules/breaker-grid.js');return {name,present:keys.includes(name),breakerRows:Boolean(rows),stickyLabels:Boolean(grid&&(await grid.text()).includes('grid-section-label'))}})()`);
 assert.ok(cache.present&&cache.breakerRows&&cache.stickyLabels);await until('(async()=>{const d=await kv("draft");return d?.items?.[0]?.input?.branches?.length===3})()');
 await cmd('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});await until('!S.online');await cmd('Page.reload');await until('Boolean(document.querySelector("[data-breaker-grid]"))');
 assert.equal(await evaluate('S.online'),false);assert.equal(await evaluate('S.draft.items[0].input.branches.length'),3);assert.equal(await evaluate('document.querySelectorAll("[data-grid-row]:not([data-grid-row=main])").length'),4);assert.equal(await evaluate('calc(S.draft.items[0]).unit'),price);assert.equal(await evaluate('document.querySelectorAll(".grid-section-label").length'),2);
 assert.equal(h.errors.length,0,JSON.stringify(h.errors));fs.writeFileSync(path.join(out,'final-smoke.json'),JSON.stringify({widths:[360,768,1440],horizontalScrollPositions:[0,900],labels,cache,offlineReload:true,filledBranches:3,restoredVisibleBranches:4,unitPrice:price,consoleErrors:0},null,2));
 console.log('PASS: MAIN/BRANCHES labels visible at all three widths and horizontal scroll positions; Add/Clear controls reachable; final v16 helper cache and offline reload preserve three breakers and31840price.');
})().catch(error=>{console.error(stage,error);process.exitCode=1;}).finally(()=>h?.close());
