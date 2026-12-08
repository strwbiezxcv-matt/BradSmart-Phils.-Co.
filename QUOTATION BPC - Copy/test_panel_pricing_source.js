// Independently recalculated workbook cost cells, produced by details-oracle.py.
const fs=require('node:fs'),assert=require('node:assert/strict'),E=require('./public/engine'),seed=require('./seed.json');
const {previousWorkbookHash,augustWorkbookHash,panelCellReference}=require('./fixtures/panel-price-reference');
const fixture=require('./panel-pricing-delivery/source-oracle.json');let comparisons=0,worstRelativeDifference=0;
assert.equal(fixture.sourceHash,previousWorkbookHash);
assert.equal(E.workbook.sourceHash,augustWorkbookHash);
function compare(actual,expected,message){if(typeof expected!=='number')expected=Number(expected)||0;const relative=Math.abs(actual-expected)/Math.max(1,Math.abs(expected));worstRelativeDifference=Math.max(worstRelativeDifference,relative);assert.ok(Number.isFinite(actual)&&relative<=1e-9,`${message}: ${actual} != ${expected}`);comparisons++;}
for(const c of fixture.cases){const r=E.priceItem({type:c.type,input:c.input},seed.plates,{}),values=c.type==='panelboard'?panelCellReference(c.input,c.oracle.values):c.oracle.values;
 for(const row of r.lines){if(values[row.cell]!==undefined)compare(row.amount,values[row.cell],c.id+' '+row.cell);for(const [field,address]of [['qty','qtyCell'],['unit','unitCell']])if(values[row[address]]!==undefined)compare(row[field],values[row[address]],c.id+' '+row[address]);}
 if(c.type==='panelboard')for(let row=15;row<=21;row++)compare(r.labor,values['BRADSMART!AY'+row],c.id+' labor at rating row '+row);
 assert.equal(r.breakdown.at(-1).amount,r.price??r.unit);
}
const summary={cases:fixture.cases.length,comparisons,mismatches:0,worstRelativeDifference};fs.writeFileSync('panel-pricing-delivery/source-comparison.json',JSON.stringify(summary,null,2));console.log(summary);
