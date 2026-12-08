// Baseline source is kept independently of the new additive detail fields.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),E=require('./public/engine'),seed=require('./seed.json'),runtime=require('./public/workbook-runtime');
const {cableSubtotalReference}=require('./fixtures/cable-subtotal-reference');
function compile(file,require){const box={exports:{}};vm.runInNewContext(fs.readFileSync(file,'utf8'),{module:box,require});return box.exports;}
const oldWorkbook=compile('engine-delivery/baseline/workbook-calculators.js',()=>runtime),oldEngine=compile('engine-delivery/baseline/engine.js',()=>oldWorkbook);
const inputs=JSON.parse(fs.readFileSync('engine-delivery/details-inputs.json','utf8')),oracle=JSON.parse(fs.readFileSync('engine-delivery/details-oracle.json','utf8'));let cases=0,values=0,approvedCases=0,approvedValues=0;
function same(original,current,key='result'){
 if(original===null||['number','string','boolean','undefined'].includes(typeof original)){assert.equal(current,original,key);values++;return;}
 if(Array.isArray(original)){assert.equal(current.length,original.length,key+'.length');original.forEach((v,j)=>same(v,current[j],key+'['+j+']'));return;}
 for(const [name,value]of Object.entries(original))same(value,current[name],key+'.'+name);
}
for(const c of inputs){const original=oldEngine.priceItem({type:c.type,input:c.input},seed.plates,{}),current=E.priceItem({type:c.type,input:c.input},seed.plates,{});
 if(c.type==='cabletray'){
  const selected=c.input.component||'body',reference=cableSubtotalReference(c.input);
  for(const field of ['materials','area','plate','profile','formalText','workbookSource'])same(original[field],current[field],c.id+'.'+field);
  if(current.fabrication!==undefined)same(reference.prices.body,current.fabrication,c.id+'.fabrication');
  same(reference.prices,current.prices,c.id+'.prices');
  same(reference.prices[selected],current.price,c.id+'.price');
  cases++;continue;
 }
 if(c.type==='pullbox'&&/NEMA 4X/.test(c.input.nema)&&original.price!==current.price){
  const source=oracle.cases.find(row=>row.id===c.id).oracle.values;
  for(const [key,cell]of Object.entries({subOther:'F36',grand:'F38',overhead:'F39',markup:'F40',F41:'F41',selling:'F44',price:'K12'})){assert.ok(Math.abs(current[key]-source['PULLBOX!'+cell])<=1e-9*Math.max(1,Math.abs(current[key])),'Approved4X source correction '+key);original[key]=current[key];approvedValues++;}approvedCases++;
 }
 same(original,current,c.id);cases++;}
console.log(cases+' baseline calculator cases verify '+values+' scalar/string/array values, including cable subtotals and '+approvedValues+' NEMA4X dependent outputs across '+approvedCases+' cases.');
