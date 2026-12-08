const assert=require('node:assert/strict'), E=require('./public/engine'),seed=require('./seed.json');
const {Workbook,Data}=E.workbook;let checks=0;
const near=(a,b,label)=>{assert.ok(Math.abs(a-b)<=1e-9,`${label}: ${a} != ${b}`);checks++;};
const price=(type,input,cfg={})=>E.priceItem({type,input},seed.plates,cfg);
// Independent cached Excel outputs. No cached result is used by the runtime when a formula exists.
for(const [profile,expected]of [['BRADSMART',8855],['MCP',93985],['LCP',18485],['SYNCHRONIZING',1252945]]) {
 const r=price('panelboard',E.workbook.defaults(profile));near(r.price,expected,profile);
 const b=new Workbook(profile);near(r.selling,b.value(profile==='SYNCHRONIZING'?'E60':'E59'),profile+' selling');
 assert.equal(r.formalText,Data.sheets[profile].cells.Z17.v);checks++;
}
let r=price('breakerBusbar',E.workbook.gutterDefaults());near(r.price,12540,'Gutter combined');near(r.prices.breaker,5235,'Breaker gutter');near(r.prices.busbar,7305,'Busbar gutter');
r=price('cabletray',E.workbook.cableDefaults());
const cableWorkbook=new Workbook('CABLETRAY');
near(r.prices.body,cableWorkbook.value('F42')+cableWorkbook.value('D41')*cableWorkbook.value('E41'),'Cable Body');
for(const [key,cell]of Object.entries({cover:'AL28',connector:'AU28',hanger:'AZ28',endCap:'BI28',stopper:'BI50'}))near(r.prices[key],Data.sheets.CABLETRAY.cells[cell].v,'Cable '+key);
const screenshotCable={...E.workbook.cableDefaults(),size:{length:2440},w:100,h:100};
const screenshotResult=price('cabletray',screenshotCable,{workbook:{CABLETRAY:{F44:{formula:'1/0'},F51:{formula:'1/0'}}}});
near(screenshotResult.price,2320.515167664606,'Cable screenshot subtotal');
assert.equal(screenshotResult.price,screenshotResult.breakdown.at(-1).amount);
assert.equal(screenshotResult.subtotalCell,'F42');
assert.ok(screenshotResult.lines.every(line=>!/^CABLETRAY!F(?:4[3-9]|5[01])$/.test(line.cell)));
checks+=3;
// Recompute all numeric formula cells reachable in the six pricing/table regions.
const mismatches=[],skipped=[];
for(const [profile,s]of Object.entries(Data.sheets)) {
 const b=new Workbook(profile);
 for(const [cell,c]of Object.entries(s.cells))if(c.f&&typeof c.v==='number') {
  try {const actual=b.value(cell);if(typeof actual==='number'&&Math.abs(actual-c.v)>1e-9*Math.max(1,Math.abs(c.v)))mismatches.push(`${profile}!${cell}: ${actual} != ${c.v}`);else checks++;}
  catch(e) { skipped.push(profile+'!'+cell+': '+e.message); }
 }
}
assert.deepEqual(mismatches,[],'Workbook cached numeric values');
console.log('Cached formula cells skipped:',JSON.stringify(skipped));
assert.deepEqual(skipped,[],'All cached numeric formula cells must execute');
const breaker=seed.catalog.find(c=>c.net>0&&c.busbar>0&&c.lugs>0),matrixErrors=[];
for(const profile of E.workbook.PROFILES)for(const type of E.workbook.PANEL_TYPES)for(const rating of E.workbook.choices(profile,type).ratings) {
 for(const loaded of [false,true]) {const input={...E.workbook.defaults(profile,type),rating,main:loaded?{...breaker,qty:2}:null,branches:loaded?[{...breaker,qty:3}]:[]};
  try {const r=price('panelboard',input);assert.ok(Number.isFinite(r.price)&&r.price>=0);assert.equal(r.price%5,0);assert.ok(r.formalText.length>0);checks++;}
  catch(e){matrixErrors.push({profile,type,rating,loaded,error:e.message});}
 }
}
console.log('Matrix errors:',JSON.stringify(matrixErrors,null,2));
assert.equal(matrixErrors.length,0);
// Runtime supports only spreadsheet operations and rejects arbitrary code.
assert.throws(()=>E.workbook.validateConfig({workbook:{MCP:{D30:{formula:'process.exit()'}}}}));checks++;
const old=price('panelboard',E.workbook.defaults('LCP')),changed=price('panelboard',E.workbook.defaults('LCP'),{workbook:{LCP:{D30:1.6}}});assert.ok(changed.price>old.price);checks++;
assert.throws(()=>price('panelboard',{...E.workbook.defaults(),branches:Array(19).fill(breaker)}));checks++;
assert.throws(()=>price('cabletray',{...E.workbook.cableDefaults(),w:-1}));checks++;
const thinGI={...E.workbook.cableDefaults(),plate:'G.I. 1.0mm ( ga # 20 )'};
assert.equal(new Workbook('CABLETRAY').value('AE18'),1560);checks++;
assert.ok(E.workbook.cableChoices(thinGI).availablePlates.includes(thinGI.plate));checks++;
assert.ok(price('cabletray',{...thinGI,component:'cover'},{workbook:{CABLETRAY:{AE18:2000}}}).price>price('cabletray',{...thinGI,component:'cover'}).price);checks++;
for(const product of E.workbook.cableChoices().product)for(const shape of E.workbook.cableChoices().shape)for(const finish of E.workbook.cableChoices().finish)for(const cover of E.workbook.cableChoices().cover){
 const input={...E.workbook.cableDefaults(),product,shape,finish,cover};input.plate=E.workbook.cableChoices(input).availablePlates[0];
 const r=price('cabletray',input);assert.ok(Object.values(r.prices).every(p=>Number.isFinite(p)&&p>=0));checks++;
}
for(const nema of E.workbook.gutterChoices().nema)for(const rating of E.workbook.gutterChoices().rating){const r=price('breakerBusbar',{...E.workbook.gutterDefaults(),nema,rating,branches:[{...breaker,qty:2}]});assert.ok(Number.isFinite(r.price)&&r.price>=0);checks++;}
console.log(`${checks} workbook assertions passed`);
if(matrixErrors.length)process.exitCode=1;
