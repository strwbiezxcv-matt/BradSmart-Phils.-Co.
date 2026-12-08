// Independent baseline adapter, same unmodified source interpreter/data/config.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),E=require('./public/engine'),seed=require('./seed.json');
const {cableSubtotalReference}=require('./fixtures/cable-subtotal-reference');
const moduleBox={exports:{}};vm.runInNewContext(fs.readFileSync('improvement-delivery/baseline/workbook-calculators.js','utf8'),{module:moduleBox,require:()=>require('./public/workbook-runtime')});
const old=moduleBox.exports,db=E.mkDb(seed.plates,{}),options=E.workbook.cableChoices(),base=E.workbook.cableDefaults();let cases=0,valid=0;
for(const product of options.product)for(const shape of options.shape)for(const w of [49,50,75,99,100,101,1201])for(const h of [50,175.5])for(const cover of options.cover)for(const construction of options.construction)for(const length of [1200,2440])for(const batchQty of [1,3]){
 const input={...base,product,shape,w,h,cover,construction,length,batchQty};let a,b,eb;
 const reference=cableSubtotalReference(input);
 try{a=old.cabletray(input,db);}catch{/* Historical selling formulas can fail independently. */}
 try{b=E.priceItem({type:'cabletray',input},seed.plates,{});}catch(e){eb=e;}
 assert.equal(Boolean(eb),Boolean(reference.error),JSON.stringify({input,source:reference.error,current:eb?.message}));
 if(!eb){
  assert.deepEqual(b.prices,reference.prices,JSON.stringify(input));
  assert.equal(b.price,reference.prices.body);
  assert.equal(b.plate,input.plate);
  if(a)for(const key of ['materials','area','profile','formalText','workbookSource'])assert.equal(b[key],a[key],key+' '+JSON.stringify(input));
  valid++;
 }
 cases++;
}
console.log(cases+' legacy cable inputs checked against workbook subtotals ('+valid+' numeric cases) and original descriptions and geometry.');
