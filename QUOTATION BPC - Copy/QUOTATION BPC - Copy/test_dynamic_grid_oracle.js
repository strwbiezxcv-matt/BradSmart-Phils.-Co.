// Independent source oracle + captured old-editor input equality. No runtime edits.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),E=require('./public/engine'),seed=require('./seed.json');
const output=path.resolve('dynamic-grid-delivery'),fixture=JSON.parse(fs.readFileSync(path.join(output,'oracle.json'),'utf8')),equality=JSON.parse(fs.readFileSync(path.join(output,'old-compact-equality.json'),'utf8'));
assert.equal(fixture.sourceHash,E.workbook.sourceHash,'Use the exact supplied source workbook');assert.equal(fixture.cases.length,12);assert.equal(equality.cases.length,12);
const protectedFiles=JSON.parse(fs.readFileSync(path.join(output,'protected-file-hashes.json'),'utf8'));
for(const [file,hash]of Object.entries(protectedFiles))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),hash,file+' must remain untouched for dynamic rows');
let values=0,comparisons=0,worst=0;const mismatches=[],rows=['case,cell,oracle,old_grid_engine,compact_engine,old_diff,compact_diff'],prices=[];
const quoted=value=>'"'+String(value).replace(/"/g,'""')+'"';
for(const c of fixture.cases){
 const record=equality.cases.find(row=>row.id===c.id);assert.ok(record);assert.deepEqual(record.oldInput,record.compactInput,'Same filled rows must have identical engine inputs');assert.equal(record.oldRenderedBranchRows,18);assert.equal(record.oldInput.branches.length,3);assert.ok(record.oldInput.branches.every(row=>row&&row.model&&Number.isInteger(row.qty)&&row.qty>=1));assert.deepEqual(c.input,record.oldInput,'Oracle places the same three filled rows in21/22/23');
 assert.deepEqual(c.oracle.errors,{},'Unexpected source error');
 const oldSnapshot=JSON.stringify(record.oldInput),compactSnapshot=JSON.stringify(record.compactInput),old=E.priceItem({type:'panelboard',input:record.oldInput},seed.plates,{}),compact=E.priceItem({type:'panelboard',input:record.compactInput},seed.plates,{});
 assert.equal(old.price,record.oldPrice,'Protected engine must preserve captured pre-edit price');assert.equal(compact.price,record.compactPrice);assert.equal(old.price,compact.price);
 for(const cell of ['L12','C12','C13','C14','E48','E49','E50','E59']){
  const oracle=c.oracle.values['BRADSMART!'+cell],a=cell==='L12'?old.price:old.cells[cell],b=cell==='L12'?compact.price:compact.cells[cell];assert.equal(typeof oracle,'number');values++;
  for(const [representation,actual]of [['old',a],['compact',b]]){
   comparisons++;const diff=actual-oracle,relative=Math.abs(diff)/Math.max(1,Math.abs(oracle));worst=Math.max(worst,relative);
   if(!Number.isFinite(actual)||(cell==='L12'?actual!==oracle:relative>1e-9))mismatches.push({case:c.id,cell,representation,oracle,engine:actual,diff});
  }
  rows.push([c.id,cell,oracle,a,b,a-oracle,b-oracle].map(quoted).join(','));
 }
 assert.equal(JSON.stringify(record.oldInput),oldSnapshot,'Old captured input not mutated');assert.equal(JSON.stringify(record.compactInput),compactSnapshot,'Compact input not mutated');
 prices.push({case:c.id,oldPrice:old.price,compactPrice:compact.price,oraclePrice:c.oracle.values['BRADSMART!L12'],branches:record.compactInput.branches.map(({model,qty})=>({model,qty})),main:record.compactInput.main.model});
}
const summary={cases:fixture.cases.length,sets:3,panelTypes:4,oracleValues:values,oldAndCompactComparisons:comparisons,inputEqualities:12,mismatches:mismatches.length,worstRelativeDifference:worst,firstMismatches:mismatches.slice(0,12),protectedFilesUnchanged:Object.keys(protectedFiles),prices};
fs.writeFileSync(path.join(output,'oracle-results.csv'),rows.join('\n')+'\n');fs.writeFileSync(path.join(output,'oracle-summary.json'),JSON.stringify(summary,null,2));console.log(JSON.stringify({...summary,prices:undefined},null,2));assert.equal(mismatches.length,0,'Source oracle mismatches; never widen tolerance');
