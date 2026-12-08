const fs=require('node:fs'),assert=require('node:assert/strict'),E=require('./public/engine'),seed=require('./seed.json');
const {cableSubtotalReference}=require('./fixtures/cable-subtotal-reference');

const filename=process.argv[2]||'fixtures/cable-oracle.json',fixture=JSON.parse(fs.readFileSync(filename,'utf8'));
const prefix=filename.includes('component')?'cable-components':filename.includes('smoke')?'cable-smoke':'cable';
const historicalSource='72dc368f048b383c600d0c69b90a2a5ce224a786926ca75cf23b1dff6fd5acaf';
assert.ok([historicalSource,E.workbook.sourceHash].includes(fixture.sourceHash),'Unrecognized cable oracle workbook');
if(!process.argv[2])assert.equal(fixture.cases.length,JSON.parse(fs.readFileSync('fixtures/cable-inputs.json','utf8')).length,'Full generated fixture matrix must be present');

const csv=value=>'"'+String(value??'').replace(/"/g,'""')+'"';
const rows=['case,component,expected subtotal,quoted unit price,relative diff'];
const mismatches=[],expectedErrors=[];
let comparisons=0,worst=0;
for(const c of fixture.cases){
 const reference=cableSubtotalReference(c.input);
 const captured=fixture.sourceHash===E.workbook.sourceHash&&c.oracle.priceBasis==='subtotal'?c.oracle:null;
 let actual,error;
 try{actual=E.priceItem({type:'cabletray',input:c.input},seed.plates,{});}catch(e){error=e;}
 const expectedError=reference.error||captured?.errors;
 if(expectedError){
  if(!error||!/#N\/A|invalid price in the workbook|#DIV\/0|#NUM|#VALUE|#REF/.test(error.message))mismatches.push({id:c.id,error:'Subtotal workbook error was not reproduced',expectedError,actual:error?.message});
  else expectedErrors.push({id:c.id,plate:c.input.plate,error:error.message});
  continue;
 }
 if(error){mismatches.push({id:c.id,error:error.message});continue;}
 const selected=c.input.component||'body';
 const compare=(key,value,expected)=>{
  const relative=expected===null||value===null?(expected===value?0:Infinity):Math.abs(value-expected)/Math.max(1,Math.abs(expected));
  worst=Math.max(worst,relative);comparisons++;
  rows.push([c.id,key,expected,value,relative].map(csv).join(','));
  if(relative>1e-9||!Number.isFinite(relative))mismatches.push({id:c.id,key,expected,value,relative});
 };
 const expectedPrices={...(captured?.prices||reference.prices),body:reference.prices.body};
 for(const [key,expected]of Object.entries(expectedPrices))compare(key,actual.prices[key],expected);
 compare(selected+' quote',actual.price,expectedPrices[selected]);
 for(const [cell,expected]of Object.entries(captured?.blocks||reference.blocks))compare(cell,actual.sourceBlocks[cell],expected);
 assert.equal(actual.dims.used.length,reference.usedLength);
 assert.equal(actual.dims.standard.length,reference.standardLength);
 if(Object.hasOwn(c.input.size||{},'length'))assert.equal(actual.cells.C12,c.input.size.length,'C12 trace must show the actual override');
}

// The Body quote is the red fabrication subtotal shown in the workbook.
const example={...E.workbook.cableDefaults(),h:100,size:{}};
const result=E.priceItem({type:'cabletray',input:example},seed.plates,{});
assert.equal(result.subtotalCell,'F42');
assert.equal(result.price.toFixed(2),'2320.52');
assert.ok(Math.abs(result.materials-966.5788766460629)<1e-8);
assert.equal(result.price,result.fabrication);
const cablePlates=E.workbook.cableChoices(example).plate;
const pricedThicknesses=['1.0','1.2','1.3','1.5','2.0','2.3','2.5','3.2'];
const plateInput=thickness=>({type:'cabletray',input:{...example,plate:cablePlates.find(plate=>plate.startsWith('G.I. '+thickness+'mm'))}});
const bodyPrices=pricedThicknesses.map(thickness=>E.priceItem(plateInput(thickness),seed.plates,{}).price);
assert.equal(new Set(bodyPrices.map(price=>price.toFixed(2))).size,pricedThicknesses.length);
assert.throws(()=>E.priceItem(plateInput('3.0'),seed.plates,{}),/invalid price in the workbook/);
const testSheetPrice=5000;
const priced3mm=E.priceItem(plateInput('3.0'),seed.plates,{workbook:{CABLETRAY:{AE25:testSheetPrice}}});
assert.equal(priced3mm.cells.AC39,testSheetPrice/(1220*2440));
const stalePaintInput={...example,paintColor:'Industrial Gray',paintPackPrice:5000,paintPackKg:25};
assert.deepEqual(E.priceItem({type:'cabletray',input:stalePaintInput},seed.plates,{}),result,'Old draft paint inputs must not affect the rolled-back engine');
const invalidLaterCells=Object.fromEntries(['F44','F45','F46','F47','F48','F49','F50','F51','AL34','O2','AU34','O4','AZ34','O6','BI34','O8','BI56','BI77','O14'].map(cell=>[cell,{formula:'1/0'}]));
const ignored=E.priceItem({type:'cabletray',input:example},seed.plates,{workbook:{CABLETRAY:invalidLaterCells}});
assert.deepEqual(ignored.prices,result.prices,'Post-subtotal formulas cannot affect any component quote');
assert.ok(Object.keys(ignored.cells).every(cell=>!Object.hasOwn(invalidLaterCells,cell)),'Post-subtotal pricing cells must not be evaluated');

const summary={cases:fixture.cases.length,comparisons,expectedErrors:expectedErrors.length,mismatches:mismatches.length,worstRelativeDifference:worst,firstMismatches:mismatches.slice(0,20)};
fs.writeFileSync('improvement-delivery/'+prefix+'-results.csv',rows.join('\n')+'\n');
fs.writeFileSync('improvement-delivery/'+prefix+'-summary.json',JSON.stringify(summary,null,2));
fs.writeFileSync('improvement-delivery/'+prefix+'-expected-errors.json',JSON.stringify(expectedErrors,null,2));
console.log(JSON.stringify(summary,null,2));
assert.equal(mismatches.length,0,'Cable-tray workbook subtotal mismatches');
