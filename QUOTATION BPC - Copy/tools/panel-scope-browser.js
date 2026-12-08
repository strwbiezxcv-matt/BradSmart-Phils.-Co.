// Real Edge grid events; no runtime dependencies and an isolated database/profile.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const out=path.resolve('panel-pricing-delivery');fs.mkdirSync(out,{recursive:true});
const baseline=process.argv.includes('--baseline');
(async()=>{const h=await require(baseline?'./panel-browser-harness':'./panel-playwright-harness').start();try{
 const {input,script,evaluate,until}=h;
 await until('Boolean(document.querySelector("#go"))');await input('#lu','admin');await input('#lp',h.password);await script('document.querySelector("#go").click()');await until('Boolean(document.querySelector("#addt"))');
 if(!baseline)await script('await api("PUT","/api/reference-counter",{year:new Date().getFullYear(),next_seq:1});await loadBoot();await render();');
 await script(`window.scopeState=await import('/modules/state.js');window.scopeValidation=await import('/modules/validation.js');window.scopeCalls=[];const original=Engine.priceItem;Engine.priceItem=function(item,...rest){const result=original.call(this,item,...rest);window.scopeCalls.push({input:structuredClone(item),result:structuredClone(result)});return result;}`);
 await input('#addt','panelboard');await script('document.querySelector("#add").click()');await until('Boolean(document.querySelector("[data-grid-model]"))');
 const model=slot=>`[data-grid-slot="${slot}"][data-grid-model]`,qty=slot=>`[data-grid-slot="${slot}"][data-grid-qty]`;
 await input(model('main'),'EZC100F3100');for(let j=0;j<3;j++)await input(model(j),['EZ9F56150','EZ9F56140','EZ9F56132'][j]);
 const cases=[];
 for(const quantities of [['','',''],[0,0,0],[1,1,1],[5,5,6],[10,10,10]]){
  for(let j=0;j<3;j++)await input(qty(j),quantities[j]);
  await input('#pj','Grid evidence'); // blur must not turn empty into one
  const result=await script(`const it=scopeState.S.draft.items[0],c=scopeValidation.calc(it);return {quantities:${JSON.stringify(quantities)},input:structuredClone(it),engineCall:window.scopeCalls.at(-1),error:c.err,unit:c.unit,display:document.querySelector('#p0').textContent,warning:[...document.querySelectorAll('[data-grid-warning]')].map(el=>el.textContent),detailText:document.querySelector('[data-complete-costs]').innerText};`);
  if(!baseline){
   assert.equal(await evaluate('document.querySelector("#save").disabled'),false);
   result.server=await script(`const created=await api('POST','/api/v2/quotes',{uuid:crypto.randomUUID(),client_id:S.boot.clients[0].id,project:'Scope fixture parity',header:S.draft.header,items:[{type:'panelboard',qty:1,unit_price:1,input:structuredClone(S.draft.items[0].input)}]});const saved=await api('GET','/api/v2/quotes/'+created.id);return {unit:saved.items[0].unit_price,total:saved.total,branchQuantities:saved.items[0].input.branches.map(b=>b.qty)};`);
   assert.equal(result.server.unit,result.unit);assert.equal(result.server.total,result.unit);
  }
  cases.push(result);
  if(!baseline){const expected=quantities[0]===''||quantities[0]===0?24855:quantities[0]===1?28050:quantities[0]===5?41790:56815;assert.equal(result.unit,expected);assert.equal(Number(result.display.replace(/[^\d.]/g,'')),expected);assert.ok(!result.error);if(!quantities[0])assert.ok(result.warning.some(s=>s.includes('not included in the price')));assert.ok(!/\b(?:BRADSMART|CABLETRAY|ENCLOSURE|PULLBOX)\b|[{}]|\b[A-Z]{1,2}[0-9]{1,3}\b|bradsmartie/i.test(result.detailText.replace(/EZ\w+/g,'')));}
 }
 const extra=[];
 if(!baseline){
  await input('[data-i="0"][data-k="qty"]',3);assert.equal(await evaluate('scopeValidation.totals().sub'),56815*3);assert.equal(await evaluate('document.querySelectorAll("[data-grid-value=pole] input").length'),0);
  assert.ok(await evaluate('document.querySelector(".item-qty").textContent.includes("Number of panels (assemblies)")'));
  await script(`window.retainedQty=document.querySelector(${JSON.stringify(qty(0))});`);await input(qty(0),5);assert.ok(await evaluate('document.activeElement===retainedQty&&retainedQty.isConnected'));await input(qty(0),10);
  await input('#cl',await evaluate('String(S.boot.clients[0].id)'));await input('#pj','Panel scope server parity');
  await script('document.querySelector("#save").click()');try{await until('S.draft.items.length===0&&S.msg.includes("Saved as")');}catch(error){throw Error(error.message+' '+JSON.stringify(await evaluate('({message:S.msg,client:S.draft.client_id,disabled:document.querySelector("#save")?.disabled,errors:[...document.querySelectorAll(".err")].map(el=>el.textContent)})')));}
  const saved=await script(`const list=await api('GET','/api/v2/quotes');return api('GET','/api/v2/quotes/'+list.find(q=>q.project==='Panel scope server parity').id);`);
  assert.equal(saved.items[0].unit_price,56815);assert.equal(saved.total,170445);
  await script(`S.view=await api('GET','/api/v2/quotes/${saved.id}');S.tab='quote';await render();document.querySelector('#rev').click();`);await until('Boolean(document.querySelector("#revision-reason"))');await input('#revision-reason','Panel quantity parity');assert.equal(await evaluate('calc(S.draft.items[0]).unit'),56815);assert.equal(await evaluate('S.draft.items[0].qty'),3);
  await script('document.querySelector("#save").click()');await until('S.draft.items.length===0&&S.msg.includes("Rev. 1")');
  for(const type of ['enclosure','pullbox','specialFab','line','cabletray']){
   await input('#addt',type);await script('document.querySelector("#add").click()');await until('S.draft.items.length===1');
   await script('document.querySelector(".calculation-details").open=true');
   const evidence=await script(`const c=calc(S.draft.items[0]);return {type:${JSON.stringify(type)},price:c.unit,err:c.err,text:document.querySelector('[data-complete-costs]').innerText,final:c.r?.breakdown.at(-1).amount};`);
   assert.ok(!evidence.err,evidence.err);assert.equal(evidence.price,evidence.final);assert.ok(!/\b(?:BRADSMART|CABLETRAY|PULLBOX|SYNCHRONIZING)\b|[{}]|\b[A-Z]{1,2}[0-9]{1,3}\b|bradsmartie/i.test(evidence.text),evidence.type+' '+evidence.text);extra.push(evidence);
   await script('document.querySelector("#clr").click()');await until('S.draft.items.length===0');
  }
  assert.deepEqual(h.errors,[]);
 }
 fs.writeFileSync(path.join(out,baseline?'browser-before.json':'browser-after.json'),JSON.stringify({driver:baseline?'Edge DevTools (existing dependency-free harness)':'Playwright Core / installed Edge',cases,extra,saveAndRevision:!baseline,focusRetained:!baseline,consoleErrors:h.errors.length},null,2));
 console.log((baseline?'BASELINE':'PASS')+': '+cases.map(c=>c.display+' '+(c.error||'')).join(' / '));
 }finally{await h.close();}})().catch(e=>{fs.writeFileSync(path.join(out,'browser-failure.txt'),e.stack);console.error(e);process.exitCode=1;});

