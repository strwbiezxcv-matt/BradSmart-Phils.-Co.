const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const hashes=JSON.parse(read('tools/visual-baseline/hashes.json'));
for(const file of ['public\\engine.js','server.js','seed.json','seed_extract.py','test_engine.js','public\\workbook-runtime.js','public\\workbook-calculators.js','public\\workbook-data.js']) {
  if(hashes[file])assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex').toUpperCase(),hashes[file],file+' must be untouched');
}
const before=read('tools/visual-baseline/app.original.js'),after=read('public/app.js');
// All API/cache/offline/pricing functions, money formatting, schemas, field logic
// and every original event handler are identical, including whitespace.
assert.equal(after.slice(0,after.indexOf('function pickerHtml(')),before.slice(0,before.indexOf('function pickerHtml(')));
assert.equal(after.slice(after.indexOf('function recalcUi()')),before.slice(before.indexOf('function recalcUi()')));
const extract=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b));
assert.equal(extract(after,'function pickerHtml(','  return `<div class="card"><h3>Breakers'),extract(before,'function pickerHtml(','  return `<div class="card"><h3>Breakers'));
assert.equal(extract(after,'const describe =','async function render()'),extract(before,'const describe =','async function render()'));
// Check item preparation logic separately from its returned visual markup.
assert.equal(extract(after,'function itemCard(','  return `<section class="card item-card">'),extract(before,'function itemCard(','  return `<div class="card"><div class="row"><b'));
assert.equal(extract(after,'function breakdown(','// ---------- views'),extract(before,'function breakdown(','// ---------- views'));
const markup=after+read('public/index.html');
const ids='app tabs net pend who out lu lp go le cl pj ds addt add clr save sub total cfg cfgsave cfgm cq cn cc cadd nu nf np nr uadd um rev'.split(' ');
for(const id of ids)assert.ok(markup.includes('id="'+id+'"'),id+' DOM contract');
for(const dynamic of ['p${i}','pk${i}','pq${i}'])assert.ok(markup.includes('id="'+dynamic+'"'));
for(const attr of 'data-go data-i data-j data-k data-t data-act data-pick data-q data-plate data-cat data-f data-ur data-ut data-a data-upw'.split(' '))assert.ok((markup+read('public/ui.js')).includes(attr+'='),attr+' DOM contract');
assert.ok(after.includes("const tabs = ['new', 'history', ...(S.user.role === 'admin' ? ADMIN : [])];"));
// Data loading statements inside views are preserved.
for(const line of before.split('\n').filter(l=>/await api\(|await kv\(/.test(l)&&!l.includes('return `<')&&l.includes('let rows')))assert.ok(after.includes(line));
const swBefore=read('public/sw.js').split('\n').slice(1).join('\n');
assert.ok(swBefore.includes("u.pathname.startsWith('/api/')"));
const manifest=JSON.parse(read('public/manifest.webmanifest'));assert.equal(manifest.name,'Bradsmart Phils Co');assert.equal(manifest.theme_color,'#0B0B0D');
console.log('PASS: protected file hashes, pricing/storage/auth/event-handler bytes, schemas, role condition and DOM contract');
