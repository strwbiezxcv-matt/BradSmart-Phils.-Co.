const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
for(const [file,expected]of Object.entries(JSON.parse(read('tools/refinement-baseline/hashes.json'))))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex').toUpperCase(),expected,file+' must be untouched');
const original=read('tools/refinement-baseline/app.original.js'),actual=read('public/app.js');
assert.equal(actual.replace(' data-visual-key="${Motion.key(it)}"',''),original,'Only the visual identity attribute may change in app.js');
assert.equal(read('server.js'),read('tools/refinement-baseline/server.original.js'));
for(const match of read('public/style.css').matchAll(/transition:([^;}]+)/g))assert.ok(match[1]==='none!important'||match[1]==='none'||match[1].split(',').filter(t=>!/^\d/.test(t)).every(t=>/^\s*(transform|opacity|\.\d)/.test(t)),'Unexpected animated CSS property '+match[1]);
assert.ok(read('public/sw.js').includes("'/motion.js'"));
console.log('PASS: engine/server/seed/tests/workbook modules byte-identical; calc/totals/TYPES/save/auth/API/outbox and all app logic unchanged. Only one presentation attribute added.');
