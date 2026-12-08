const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const E=require('./public/engine'),seed=require('./seed.json'),PDF=require('./public/pdf');
const {previousWorkbookHash,augustWorkbookHash,panelPriceReference}=require('./fixtures/panel-price-reference');
const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/panel-oracle.json'),'utf8'));
const inputs=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/panel-inputs.json'),'utf8'));
const partial=process.argv.includes('--partial');
assert.equal(fixture.sourceHash,previousWorkbookHash,'Historical LibreOffice oracle source');
assert.equal(E.workbook.sourceHash,augustWorkbookHash,'August pricing source');
if(!partial)assert.equal(fixture.cases.length,inputs.length,'Complete mandatory oracle matrix');
const rows=['case,oracle price,engine price,diff,oracle selling,engine selling,relative selling diff'];
const failures=[];let worst=0;
function near(a,b){return Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b));}
for(const c of fixture.cases){
 try{
  const snapshot=JSON.stringify(c.input),r=E.priceItem({type:'panelboard',input:c.input},seed.plates,{}),o=panelPriceReference(c.input,c.oracle);
  const relative=Math.abs(r.selling-o.selling)/Math.max(1,Math.abs(o.selling));worst=Math.max(worst,relative);
  rows.push([JSON.stringify(c.id),o.price,r.price,r.price-o.price,o.selling,r.selling,relative].join(','));
  assert.equal(r.price,o.price,'Final rounded price');assert.ok(near(r.selling,o.selling),'Selling before rounding: '+r.selling+' vs '+o.selling);
  for(const k of ['h','w','d']){assert.ok(near(r.dims.standard[k],o.standard[k]),'Standard '+k);assert.ok(near(r.dims.used[k],o.used[k]),'Used '+k);}
  assert.equal(JSON.stringify(c.input),snapshot,'Engine must not mutate input.size');
  const custom=Object.values(c.input.size||{}).some(v=>v!==''&&v!==null&&v!==undefined);assert.equal(r.dims.customized,custom);
  for(const [key,cell]of Object.entries({h:'C12',w:'C13',d:'C14'}))if(c.input.size?.[key]!=null&&c.input.size[key]!=='')assert.equal(r.cells[cell],r.dims.used[key],'Dimension trace '+cell);
  const text=PDF.description({type:'panelboard',input:c.input,result:r});
  assert.ok(text.includes([r.dims.used.h,r.dims.used.w,r.dims.used.d].join(' x ')+' mm (H x W x D)'),'PDF actual dimensions');
  assert.equal(text.includes('custom size'),custom);assert.ok(!text.includes('Calculation details'));
 }catch(e){failures.push({case:c.id,error:e.message});}
}
fs.writeFileSync(path.join(__dirname,'panel-size-delivery/oracle-results.csv'),rows.join('\n')+'\n');
fs.writeFileSync(path.join(__dirname,'panel-size-delivery/oracle-summary.json'),JSON.stringify({cases:fixture.cases.length,required:inputs.length,failures:failures.length,worstRelativeSellingDiff:worst,firstFailures:failures.slice(0,20)},null,2));
const input=E.workbook.defaults(),price=size=>E.priceItem({type:'panelboard',input:{...input,size}},seed.plates,{});
assert.equal(price(undefined).price,8855);assert.equal(price({h:null,w:'',d:null}).price,8855);
assert.equal(price({h:null,w:'',d:null}).dims.customized,false);
for(const bad of [0,-1,NaN,Infinity,-Infinity,'10',{},true])assert.throws(()=>price({h:bad}),/finite number greater than 0/);
for(const bad of [[],1,'x'])assert.throws(()=>price(bad),/Size must be an object/);
assert.equal(price({h:350}).dims.customized,true,'Explicit standard-valued override stays custom');
console.log(JSON.stringify({cases:fixture.cases.length,required:inputs.length,failures:failures.length,worstRelativeSellingDiff:worst,firstFailures:failures.slice(0,8)},null,2));
assert.equal(failures.length,0,'LibreOffice oracle mismatches; see panel-size-delivery/oracle-summary.json');
console.log('Panel size oracle, dimensions, validation, immutable inputs and PDF descriptions passed');
