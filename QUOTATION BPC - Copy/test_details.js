const fs=require('node:fs'),path=require('node:path'),E=require('./public/engine'),seed=require('./seed.json'),{describeItem}=require('./public/describe-item');
const {previousWorkbookHash,panelCellReference}=require('./fixtures/panel-price-reference');
const {cableSubtotalReference}=require('./fixtures/cable-subtotal-reference');
const file=path.resolve(process.argv[2]||'engine-delivery/details-oracle.json'),fixture=JSON.parse(fs.readFileSync(file,'utf8')),out=path.resolve('engine-delivery');
let comparisons=0,worst=0;const failures=[],table=['case,field,cell,oracle,engine,diff'];
const csv=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
function numeric(value){if(typeof value==='number')return value;return typeof value==='string'&&value.trim()&&Number.isFinite(+value)?+value:0;}
for(const c of fixture.cases){
 const result=E.priceItem({type:c.type,input:c.input},seed.plates,{}),values=c.type==='panelboard'&&fixture.sourceHash===previousWorkbookHash?panelCellReference(c.input,c.oracle.values):c.oracle.values,errors=c.oracle.errors||{};
 const cable=c.type==='cabletray'?cableSubtotalReference(c.input):null;
 function compare(field,cell,actual,expected,rounded=false){
  comparisons++;let diff=typeof expected==='number'&&typeof actual==='number'?actual-expected:actual===expected?0:'text';const relative=typeof diff==='number'?Math.abs(diff)/Math.max(1,Math.abs(expected)):Infinity;
  if(Number.isFinite(relative))worst=Math.max(worst,relative);
  if((typeof expected==='number'?(rounded?actual!==expected:relative>1e-9):actual!==expected))failures.push({case:c.id,field,cell,oracle:expected,engine:actual,diff});
  table.push([c.id,field,cell,expected,actual,diff].map(csv).join(','));
 }
 for(const line of result.lines){
  if(cable&&line.cell==='CABLETRAY!F41')compare('material contingency',line.cell,line.amount,cable.contingency);
  else if(cable&&line.cell==='CABLETRAY!F42')compare('fabrication subtotal',line.cell,line.amount,cable.prices.body);
  else if(values[line.cell]!==undefined||errors[line.cell]){
   if(errors[line.cell])compare('amount source error',line.cell,line.amount,null);
   else compare('amount',line.cell,line.amount,numeric(values[line.cell]),/!(?:K9|K12|L12|C17|O(?:2|4|6|8|14))$/.test(line.cell));
  }else if(line.cell.endsWith('*1.3'))compare('before rounding',line.cell,line.amount,numeric(values[line.cell.split('*')[0]])*1.3);
  else if(line.kind==='divisor'){
   const operand=numeric(values[line.operandCell]),total=numeric(values[line.resultCell]);compare('divisor numerator',line.operandCell,line.qty,operand);compare('divisor total',line.resultCell,line.amount,total);if(total)compare('divisor',line.cell,line.unit,operand/total);
  }
  for(const [field,key]of [['qty','qtyCell'],['unit','unitCell']])if(line[key]&&values[line[key]]!==undefined)compare(field,line[key],line[field],numeric(values[line[key]]));
 }
 if(c.type==='cabletray'){
  const key=c.input.component||'body',cell='CABLETRAY!'+cable.sourceCells[key];
  const expected=key==='body'||key==='cover'&&cable.prices.cover===0?cable.prices[key]:Object.hasOwn(values,cell)?numeric(values[cell]):cable.prices[key];
  compare('quoted subtotal',cell,result.price,expected);
  compare('displayed subtotal',cell,result.breakdown.find(row=>row.section==='Price build-up'&&row.source===cell)?.amount,expected);
 }
 if(c.type==='panelboard'){
  const profile=c.input.profile||'BRADSMART',description=describeItem({type:c.type,input:c.input},result);
  compare('paragraph',profile+'!Z17',description.paragraph,values[profile+'!Z17']);
  const actual=description.schedule,expected=[];let hasBranch=false;
  for(const row of [20,...Array.from({length:18},(_,j)=>21+j)]){
   const get=col=>values[profile+'!'+col+row],qty=numeric(get('AA')),model=String(get('AG')||'');if(!qty||!model)continue;
   expected.push({group:row===20?(c.input.panelType==='ECB'?'RATING :':'MAIN :'):hasBranch?'':'BRANCHES :',qty,atf:String(get('AB')||''),pole:String(get('AC')||''),voltage:String(get('AD')||''),kaic:String(get('AE')||''),type:String(get('AF')||''),model});if(row!==20)hasBranch=true;
  }
  compare('schedule',profile+'!AA20:AG38',JSON.stringify(actual),JSON.stringify(expected));
  const rows=[result.breakerGrid.main,...result.breakerGrid.branches];
  for(const row of rows)for(const [field,col]of Object.entries({totalBreakers:'T',subtotalBusbar:'U',subtotalLugs:'V',widthTotal:'W',total:'X'}))compare('grid.'+field,profile+'!'+col+row.row,row[field],numeric(values[profile+'!'+col+row.row]));
 }
}
const summary={cases:fixture.cases.length,comparisons,mismatches:failures.length,worstRelativeDifference:worst,firstMismatches:failures.slice(0,30)};
fs.writeFileSync(path.join(out,path.basename(file).replace('.json','-results.csv')),table.join('\n')+'\n');fs.writeFileSync(path.join(out,path.basename(file).replace('.json','-summary.json')),JSON.stringify(summary,null,2));
console.log(JSON.stringify(summary,null,2));if(failures.length)process.exitCode=1;
