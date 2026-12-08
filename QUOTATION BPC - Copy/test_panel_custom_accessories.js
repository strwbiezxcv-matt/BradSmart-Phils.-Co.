const assert = require('node:assert/strict');
const Engine = require('./public/engine');
const standard = require('./panel_standard_data.json');
const { plates } = require('./seed.json');

const defaults = Engine.workbook.defaults();
const cfg = { panelStandard: { busbarStandard: standard.busbar_length_table, panelClearances: standard.panel_clearances } };
const quote = (input = {}, settings = cfg) => Engine.priceItem(
  { type: 'panelboard', input: { ...defaults, ...input } }, plates, settings
);
const detail = (quoteResult, cell) => quoteResult.breakdown.find(row => row.source === 'BRADSMART!' + cell);
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, actual + ' != ' + expected);

const orig = quote();
const swing = quote({ hingeType: 'swing' });
const screw = quote({ hingeType: 'screw' });
assert.equal(orig.price, 8855);
assert.equal(swing.price, orig.price);
assert.equal(detail(swing, 'E43').quantity, 4);
assert.equal(detail(swing, 'E43').amount, 320);
assert.equal(detail(screw, 'E43').quantity, 2);
assert.equal(detail(screw, 'E43').amount, 160);
assert.ok(screw.price < swing.price);
const twoCubicles = quote({ hingeType: 'screw', cubicles: 2 }, { ...cfg, workbook: { BRADSMART: { D43: 100 } } });
assert.equal(detail(twoCubicles, 'E43').quantity, 4);
assert.equal(detail(twoCubicles, 'E43').amount, 400);

const accessories = quote({
  extras: 20,
  customAccessories: [{ name: 'SPD T2', qty: 3, unitPrice: 150 }, { name: 'Door latch', unitPrice: 30 }]
});
near(accessories.accessories - orig.accessories, (20 + 3 * 150 + 30) * 1.15);
assert.equal(detail(accessories, 'E76').label, 'SPD T2');
assert.equal(detail(accessories, 'E76').quantity, 3);
assert.equal(detail(accessories, 'E76').unitCost, 150);
assert.equal(detail(accessories, 'E76').amount, 450);
assert.equal(detail(accessories, 'E77').amount, 30);
assert.equal(detail(accessories, 'E106:extras').amount, 20);
assert.equal(detail(accessories, 'E106').amount, 500);
assert.throws(() => quote({ customAccessories: [{ name: ' ' }] }), /name for custom accessory/);
assert.throws(() => quote({ customAccessories: [{ name: 'Latch', unitPrice: '' }] }), /unit price/);
assert.throws(() => quote({ customAccessories: [{ name: 'Latch', qty: 0, unitPrice: 5 }] }), /whole number/);
assert.throws(() => quote({ customAccessories: Array(31).fill({ name: 'Latch', unitPrice: 0 }) }), /30 custom accessories/);
assert.throws(() => quote({ hingeType: 'other' }), /Swing type or Screw type/);

const main = standard.breakers.find(row => row.model === 'EZ9F56332');
const loaded = quote({ main, cubicles: 2, busbarMethod: 'standard' });
const bars = ['E32', 'E33', 'E34'].map(cell => detail(loaded, cell));
assert.deepEqual(bars.map(row => row.label), ['Ground busbar', 'Neutral busbar', 'Common busbar']);
assert.deepEqual(bars.map(row => row.quantity), [802, loaded.dims.H * 2, 1000]);
for (const [index, rate] of [main.busbar / 2, main.busbar, main.pole * main.busbar].entries()) {
  const row = bars[index];
  near(row.unitCost, rate);
  near(row.amount, row.quantity * rate);
}
const commissioned = quote({ main, busbarMethod: 'standard' }, { ...cfg, pnl: { commDiv: 0.8 } });
near(commissioned.subtotal, commissioned.cells.E56 / 0.8);

const otherDefaults = Engine.workbook.defaults('MCP');
const mcp = quote(otherDefaults);
const mcpCustom = quote({ ...otherDefaults, hingeType: 'screw', customAccessories: [{ name: 'Latch', unitPrice: 500 }] });
assert.equal(mcp.price, mcpCustom.price);

console.log(JSON.stringify({ swing: swing.price, screw: screw.price, accessorySubtotal: detail(accessories, 'E106').amount,
  accessorySellingCost: accessories.accessories, fabricationBusbars: bars.map(row => ({ label: row.label, mm: row.quantity,
    rate: row.unitCost, amount: row.amount })) }, null, 2));
