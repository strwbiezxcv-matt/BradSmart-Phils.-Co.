const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const Engine = require('./public/engine');
const standard = require('./public/panel-standard');
const seed = require('./seed.json');
const data = require('./panel_standard_data.json');
const figures = require('./public/standard/manifest.json');

const {breakers, busbar_length_table: table, panel_clearances: clearances} = data;
const cfg = {panelStandard: {busbarStandard: table, panelClearances: clearances}};
const fixture = Engine.workbook.defaults();
const quote = (main, branches, busbarMethod = 'standard', options = {}) => Engine.priceItem(
  {type: 'panelboard', input: {...fixture, ...options, main, branches, busbarMethod}},
  seed.plates, cfg
);
const model = name => breakers.find(row => row.model === name);
const near = (actual, expected, label) => {
  assert.ok(Math.abs(actual - expected) < 1e-9, `${label}: ${actual} != ${expected}`);
};

const expectedLengths = [118, 136, 154, 171, 127, 154, 180, 125, 150, 175, 200, 215, 250, 250, 295, 250, 295];
assert.deepEqual(table.map(row => row.total_length), expectedLengths);
assert.equal(new Set(table.map(({type, pole, frame}) => `${type}/${pole}/${frame}`)).size, 17);
for (const row of table) {
  const {type, pole, frame} = row;
  assert.equal(row.total_length, row.breaker_to_breaker + row.lugs_termination + row.bending + row.contingency);
  const branch = breakers.find(breaker => {
    const af = Number(breaker.atf.match(/(\d+)AF$/)[1]);
    return breaker.type === type && breaker.pole === pole && (af === frame || af === 630 && frame === 600);
  }) || {...model('EZ9F56132'), type, pole, atf: `${frame}AT/${frame}AF`, standard_family: null};
  const result = quote(null, [{...branch, qty: 1}]);
  const [detail] = result.busbarDetails;
  assert.equal(detail.method, 'standard');
  assert.equal(detail.length, row.total_length);
  near(detail.amount, row.total_length * branch.busbar, 'Standard branch amount');
  near(result.busbar, detail.amount, 'Panel busbar total');
}

assert.equal(breakers.length, 208);
assert.equal(new Set(breakers.map(row => row.model)).size, 194);
assert.equal(breakers.filter(row => row.price === null).length, 9);
const unsupported = [];
for (const breaker of breakers) {
  const result = quote(null, [{...breaker, qty: 1}]);
  const [detail] = result.busbarDetails;
  if (detail.method === 'legacy') {
    unsupported.push(breaker.model);
    assert.ok(result.breakdown.some(row => row.note.endsWith(standard.fallbackNote)));
    const legacy = quote(null, [{...breaker, qty: 1}], 'legacy');
    near(detail.amount, legacy.busbar, 'Legacy fallback amount');
    assert.ok(detail.amount > 0);
  } else {
    near(result.busbar, detail.length * breaker.busbar, 'Catalog branch amount');
  }
}
assert.deepEqual(unsupported, [125, 160, 175, 200, 225, 250].map(rating => 'EZC250H2' + rating));
const unlistedMCB = seed.catalog.find(row => row.model === 'A9F74463');
assert.ok(unlistedMCB);
assert.equal(standard.familyForBreaker(unlistedMCB), null);
const unlistedBranch = quote(null, [{...unlistedMCB, qty: 1}]);
assert.equal(unlistedBranch.busbarDetails[0].method, 'legacy');
assert.equal(unlistedBranch.busbar, quote(null, [{...unlistedMCB, qty: 1}],'legacy').busbar);
assert.ok(unlistedBranch.breakdown.some(row => row.note.endsWith(standard.fallbackNote)));

for (const [name, expected] of [
  ['EZ9F56132', 41.30], ['EZ9F56332', 53.90], ['EZC100F3100', 203.00], ['EZC250H3200', 397.75]
]) {
  const result = quote(null, [{...model(name), qty: 1}]);
  near(result.busbarDetails[0].amount, expected, name);
}

const main = model('EZ9F56332');
const branch = model('EZ9F56132');
const branches = [{...branch, qty: 8}, {...model('EZ9F56125'), qty: 2}];
const reference = quote(main, branches);
assert.equal(reference.layers, 5);
assert.equal(reference.branchCount, 10);
near(reference.busbarDetails[0].length, 976.5, 'Main example length');
near(reference.busbarDetails[0].amount, 341.775, 'Main example amount');
near(reference.busbarDetails[1].amount, 330.40, 'Eight-branch example');
assert.equal(reference.busbarDetails[0].busbarSize, main.busbar_size);
assert.ok(reference.breakdown.some(row => row.label.startsWith('Main busbar') && row.note.includes('Busbar size') && row.note.includes('PHP 341.78')));
assert.ok(reference.breakdown.some(row => row.label.startsWith(branch.model) && row.note.includes('28 mm breaker spacing') && row.note.includes('PHP 330.40')));
near(reference.busbar, reference.busbarDetails.reduce((total, row) => total + row.amount, 0), 'Busbar details total');
assert.ok(reference.breakdown.some(row => row.note === '10 breakers = 5 layers'));
const legacy = quote(main, branches, 'legacy');
assert.deepEqual(reference.dims, legacy.dims);
assert.notEqual(reference.price, legacy.price);
assert.equal(legacy.busbarMethod, 'legacy');
assert.equal(reference.busbarMethod, 'standard');
for (const [profile,panelType] of [['MCP','PANELBOARD'],['LCP','PANELBOARD'],['SYNCHRONIZING','PANELBOARD'],['BRADSMART','ATS'],['BRADSMART','MTS'],['BRADSMART','ECB']]) {
  const options=Engine.workbook.defaults(profile,panelType);
  const requested=quote(main,branches,'standard',options);
  assert.deepEqual(requested,quote(main,branches,'legacy',options));
  assert.equal(requested.busbarMethod,'legacy');
  assert.equal(requested.layers,undefined);
}
for (const [family, width] of [
  ['MCB 63AF', 53.1], ['MCB 125AF', 80.1], ['MCCB 100AF', 75], ['MCCB 250AF', 105], ['MCCB 300-630AF', 139.7]
]) {
  const mainForFamily = breakers.find(breaker => breaker.standard_family === family && breaker.pole === 3);
  const result = quote(mainForFamily, [{...branch, qty: 2}]);
  assert.equal(result.standardFamily, family);
  const [detail] = result.busbarDetails;
  near(detail.width, width, family + ' breaker width');
  near(detail.length, (width + detail.source.last_branch_extension + detail.source.main_to_branches) * 3, family + ' main busbar length');
}

for (const [count, layers] of [[1, 1], [2, 1], [3, 2], [8, 4], [15, 8]]) {
  const result = quote(main, [{...branch, qty: count}]);
  assert.equal(result.layers, layers);
  assert.equal(result.layout.length, layers);
  assert.equal(result.layout.at(-1).right === null, count % 2 === 1);
}
const third = model('EZ9F56120');
const mixed = quote(main, [{...branch, qty: 1}, {...branches[1], qty: 1}, {...third, qty: 1}]);
assert.deepEqual(mixed.layout.map(({left, right}) => [left.model, right?.model]), [[branch.model, branches[1].model], [third.model, undefined]]);
assert.ok(mixed.price > 0);
const mixedPoles=quote(main,[{...main,qty:1},{...branch,qty:1},{...main,qty:2}]);
assert.deepEqual(mixedPoles.layout.map(row=>[row.left.pole,row.right?.pole]),[[3,undefined],[1,undefined],[3,3]]);
assert.equal(mixedPoles.layers,3);
near(mixedPoles.busbarDetails[0].length,(53.1*3+25+35)*3,'Actual mixed-pole layer count drives main length');
const samePoleAcrossRows=quote(main,[{...branch,qty:1},{...third,qty:1}]);
assert.deepEqual(samePoleAcrossRows.layout.map(row=>[row.left.model,row.right?.model]),[[branch.model,third.model]]);

const kaic = {origin_series: 'EZC100H', kaic230: '1KAIC', kaic380: '2KAIC', kaic400: '3KAIC', kaic440: '4KAIC', kaic480N: '5KAIC', kaic600: '6KAIC'};
for (const [voltage, value] of [[230, '1KAIC'], [380, '2KAIC'], [400, '3KAIC'], [440, '4KAIC'], [480, '5KAIC'], [600, '6KAIC']]) {
  assert.equal(standard.kaicForVoltage(kaic, voltage + 'V'), value);
}
assert.equal(standard.kaicForVoltage({...kaic, kaic400: null}, '400V'), 'N/A');
const schedule = Engine.priceItem({type:'panelboard',input:{
  ...Engine.workbook.defaults(),voltage:'400V',main:{...main,...kaic},
  branches:[{...branch,...kaic,qty:1}]
}},seed.plates,{}).description.schedule;
assert.deepEqual(schedule.map(row=>[row.voltage,row.kaic]),[['400V','3KAIC'],['230V','1KAIC']]);

assert.deepEqual(figures.source, data.source);
assert.deepEqual(figures.families.map(row => row.family), clearances.map(row => row.family));
assert.equal(figures.families.length, 5);
for (const family of figures.families) {
  assert.deepEqual(family.figures.map(figure => figure.number), [1, 2, 3, 4, 5, 6]);
  for (const figure of family.figures) {
    assert.ok(figure.caption);
    const file = fs.readFileSync(path.join(__dirname, 'public', figure.path));
    assert.equal(file.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(crypto.createHash('sha256').update(file).digest('hex'), figure.sha256);
  }
}
console.log(`Verified 17 standard rows, 202 of 208 catalog rows, six explicit legacy fallbacks, five layer counts and 30 original PNG files. Same panel: legacy PHP ${legacy.price}, standard PHP ${reference.price}.`);
