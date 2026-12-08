const assert = require('node:assert/strict');
const Engine = require('./public/engine');
const { plates } = require('./seed.json');

const defaults = Engine.workbook.defaults();
const quote = (plate, stock=plates, cfg={}) => Engine.priceItem(
  { type:'panelboard', input:{...defaults,plate} }, stock, cfg
);
const options = Engine.workbook.panelPlateOptions(plates);
const near = (actual, expected) => assert.ok(Math.abs(actual-expected)<1e-9, actual+' != '+expected);
const sheetArea = 1220*2440;
const expected = [1560,2021,2365,2365,3130,3628,4053,null,5540];
const samples = options.filter(option=>option.row>=92&&option.row<=100);
assert.equal(new Set(samples.map(option=>option.selection)).size,expected.length);
const results = samples.map((option,index)=>{
  const expectedPrice = expected[index];
  assert.equal(option.available,expectedPrice!==null);
  if(expectedPrice===null){
    assert.equal(option.sheetPrice,null);
    assert.throws(()=>quote(option.selection), /No sheet price is set/);
    return null;
  }
  near(option.sheetPrice,expectedPrice);
  const result=quote(option.selection);
  near(result.plateSheetPrice,expectedPrice);
  near(result.materials, result.area*expectedPrice/sheetArea);
  assert.equal(result.plate,option.name);
  return result;
});
assert.equal(results[2].price,results[3].price);
assert.ok(results[6].price>results[5].price);
assert.equal(quote(samples[6].name).price,results[5].price);
assert.equal(quote('').price,8855);
assert.ok(Engine.workbook.panelDescription({ ...defaults,plate:samples[6].selection }).paragraph.includes(samples[6].name));
assert.throws(()=>quote(samples[1].selection,plates,{workbook:{BRADSMART:{D23:0}}}),/No sheet price is set/);

// Temporary test rates verify administrator edits without setting production prices.
const updated = plates.map(p=>p.sheet==='PANEL'&&p.name===samples[7].name?{...p,price:4500}:p);
near(quote(samples[7].selection,updated).plateSheetPrice,4500);
near(quote(samples[7].selection,plates,{workbook:{BRADSMART:{AL99:4600}}}).plateSheetPrice,4600);
near(quote(samples[6].selection,plates,{workbook:{BRADSMART:{AL98:4200}}}).plateSheetPrice,4200);
near(quote(samples[5].selection,plates,{workbook:{BRADSMART:{AL98:4200}}}).plateSheetPrice,3628);
console.log('BRADSMART G.I. stock prices, distinct selections, defaults, and missing-price guard passed.');
