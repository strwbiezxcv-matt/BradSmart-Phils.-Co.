// User-provided independent LibreOffice values; typed nets are intentional.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const E=require('./public/engine'),seed=require('./seed.json'),fixtures=require('./fixtures/panel-workbook-oracle.json');
const {panelPriceReference}=require('./fixtures/panel-price-reference');
const out=path.resolve('panel-pricing-delivery');fs.mkdirSync(out,{recursive:true});
const mapping={height_mm:r=>r.dims.H,width_mm:r=>r.dims.W,depth_mm:r=>r.dims.D,total_area_mm2:r=>r.area,materials_plate:r=>r.materials,fabrication_total:r=>r.fabrication,fabrication_plus_materials:r=>r.cells.E47,breakers_total:r=>r.breakers,lugs_total:r=>r.lugs,busbar_total:r=>r.busbar,labor:r=>r.labor,markup:r=>r.markup,total_before_divisors:r=>r.cells.E56,selling_before_rounding:r=>r.selling,selling_price_rounded:r=>r.price,plate:r=>r.plate};
let comparisons=0,worstRelativeDifference=0;const table=[],cases=[],fieldComparisons=[];
for(const [index,c]of [...fixtures.screenshot_cases,...fixtures.rating_sweep].entries()){
 const r=E.priceItem({type:'panelboard',input:c.input},seed.plates,{});
 const reference=panelPriceReference(c.input,{selling:c.workbook.selling_before_rounding,price:c.workbook.selling_price_rounded});
 const expectedOutputs={...c.workbook,selling_before_rounding:reference.selling,selling_price_rounded:reference.price};
 for(const [key,expected]of Object.entries(expectedOutputs)){
  assert.ok(mapping[key],'Unmapped fixture field '+key);const actual=mapping[key](r);comparisons++;
  fieldComparisons.push({case:index+1,field:key,expected,actual,difference:typeof expected==='number'?actual-expected:null});
  if(typeof expected==='number'){const relative=Math.abs(actual-expected)/Math.max(1,Math.abs(expected));worstRelativeDifference=Math.max(worstRelativeDifference,relative);assert.ok(key==='selling_price_rounded'?actual===expected:relative<=1e-9,`${index} ${key}: ${actual} != ${expected}`);}else assert.equal(actual,expected);
 }
 assert.equal(r.breakdown.at(-1).amount,r.price);
 const fabrication=r.breakdown.filter(row=>row.section==='Fabrication'&&row.kind==='cost').reduce((s,row)=>s+row.amount,0);assert.ok(Math.abs(fabrication-r.fabrication)<1e-8);
 for(const field of ['totalBreakers','subtotalBusbar','subtotalLugs']){const total=[r.breakerGrid.main,...r.breakerGrid.branches].reduce((s,row)=>s+row[field],0),expected=r[{totalBreakers:'breakers',subtotalBusbar:'busbar',subtotalLugs:'lugs'}[field]];assert.ok(Math.abs(total-expected)<1e-8);}
 table.push({case:index+1,rating:c.input.rating,nema:c.input.nema,cubicles:c.input.cubicles,expected:reference.price,actual:r.price});
 const addresses=new Set();for(const row of r.lines)for(const key of ['cell','qtyCell','unitCell'])if(/^[^!]+![A-Z]+\d+$/.test(row[key]||''))addresses.add(row[key]);for(const key of ['E47','E53','E54','E55','E56','E58','E59','L12',...Array.from({length:7},(_,j)=>'AY'+(15+j))])addresses.add('BRADSMART!'+key);
 cases.push({id:'panel-'+(index+1),type:'panelboard',input:{...c.input,profile:'BRADSMART',panelType:'PANELBOARD'},addresses:[...addresses]});
}
const zero=fixtures.screenshot_cases[0].input;
for(const blank of ['',undefined,null,0]){const r=E.priceItem({type:'panelboard',input:{...zero,main:{...zero.main,qty:8},branches:zero.branches.map(b=>({...b,qty:blank}))}},seed.plates,{});assert.equal(r.price,26630);assert.equal(r.dims.W,485);assert.equal(r.breakerGrid.main.qty,1);assert.ok(r.breakerGrid.branches.every(b=>b.totalBreakers===0&&b.subtotalBusbar===0&&b.subtotalLugs===0&&b.widthTotal===0));}
for(const qty of [-1,1.5,NaN,Infinity])assert.throws(()=>E.priceItem({type:'panelboard',input:{...zero,branches:[{...zero.branches[0],qty}]}},seed.plates,{}));
const other=[['enclosure',{kind:'ENCLOSURE',nema:'NEMA 12',h:2000,w:1100,d:600,plate:'G.I. 2.0mm ( ga # 14 )'},116555],['pullbox',{nema:'NEMA 1 ( SCREW TYPE COVER)',h:2200,w:300,d:250},16850],['specialFab',{plate:'G.I. 1.5MM (16)',h:900,w:60},600],['line',{price:154.1058,qty:3},205]];
for(const [type,input,price]of other){const r=E.priceItem({type,input},seed.plates,{});assert.equal(r.price??r.unit,price);assert.equal(r.breakdown.at(-1).amount,price);assert.ok(r.breakdown.every(row=>['section','label','quantity','unit','unitCost','amount','note','source'].every(key=>key in row)));const addresses=new Set();for(const row of r.lines)for(const key of ['cell','qtyCell','unitCell'])if(/^[^!]+![A-Z]+\d+$/.test(row[key]||''))addresses.add(row[key]);cases.push({id:type,type,input,addresses:[...addresses]});}
const summary={cases:table.length,comparisons,mismatches:0,worstRelativeDifference,screenshotPrices:table.slice(0,4).map(row=>row.actual)};
fs.writeFileSync(path.join(out,'oracle-results.json'),JSON.stringify({summary,table,fieldComparisons},null,2));fs.writeFileSync(path.join(out,'source-inputs.json'),JSON.stringify(cases));console.log(JSON.stringify(summary,null,2));
