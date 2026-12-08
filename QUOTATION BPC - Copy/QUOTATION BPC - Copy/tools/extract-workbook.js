// Dependency-free OOXML reader. Never runs workbook macros, links, or instructions.
const fs = require('node:fs'), zlib = require('node:zlib'), crypto = require('node:crypto');
const filename = process.argv[2] || 'C:/Users/ADMIN/Desktop/playground sample.xlsx';
const buf = fs.readFileSync(filename), entries = {};
let e = buf.length - 22; while (buf.readUInt32LE(e) !== 0x06054b50) e--;
let p = buf.readUInt32LE(e + 16);
for(let i=0,n=buf.readUInt16LE(e+10);i<n;i++) {
  const method=buf.readUInt16LE(p+10), size=buf.readUInt32LE(p+20), nl=buf.readUInt16LE(p+28), xl=buf.readUInt16LE(p+30), cl=buf.readUInt16LE(p+32), off=buf.readUInt32LE(p+42);
  entries[buf.toString('utf8',p+46,p+46+nl)]={method,size,off}; p+=46+nl+xl+cl;
}
function read(name) { const {method,size,off}=entries[name]; const start=off+30+buf.readUInt16LE(off+26)+buf.readUInt16LE(off+28), b=buf.subarray(start,start+size); return (method===8?zlib.inflateRawSync(b):b).toString('utf8'); }
const unesc=s=>s.replace(/&(?:amp|lt|gt|quot|apos);|&#(?:x[0-9a-f]+|\d+);/gi,x=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&apos;':"'"}[x] || String.fromCodePoint(x[2]==='x'?parseInt(x.slice(3),16):parseInt(x.slice(2),10))));
const attr=(s,k)=>unesc(s.match(new RegExp('(?:^|\\s)'+k+'="([^"]*)"'))?.[1]||'');
const texts=s=>[...s.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map(x=>unesc(x[1])).join('');
const strings=[...read('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)].map(x=>texts(x[1]));
const rels={}; for(const m of read('xl/_rels/workbook.xml.rels').matchAll(/<Relationship\s([^>]+)\/?\s*>/g)) rels[attr(m[1],'Id')]=attr(m[1],'Target');
const sheets={};
for(const m of read('xl/workbook.xml').matchAll(/<sheet\s([^>]+)\/?\s*>/g)) {
  const name=attr(m[1],'name'), target=rels[attr(m[1],'r:id')], xml=read(target.startsWith('/')?target.slice(1):'xl/'+target), cells={};
  for(const c of xml.matchAll(/<c\s([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
    const a=attr(c[1],'r'), type=attr(c[1],'t'), body=c[2]||'', vm=body.match(/<v(?:\s[^>]*)?>([\s\S]*?)<\/v>/), fm=body.match(/<f([^>]*?)(?:\/>|>([\s\S]*?)<\/f>)/);
    let v=vm?unesc(vm[1]):null;
    if(type==='s') v=strings[+v]; else if(type==='inlineStr') v=texts(body); else if(type==='b') v=v==='1'; else if(v!==null&&type!=='str'&&type!=='e') v=+v;
    if(fm||v!==null) { const cell=cells[a]={v}; if(fm) { cell.f=unesc(fm[2]||''); if(attr(fm[1],'si'))cell.si=attr(fm[1],'si'); } }
  }
  const validations=[...xml.matchAll(/<dataValidation\s([^>]*)>([\s\S]*?)<\/dataValidation>/g)].map(x=>({range:attr(x[1],'sqref'),type:attr(x[1],'type'),formula:unesc(x[2].match(/<formula1>([\s\S]*?)<\/formula1>/)?.[1]||'')}));
  sheets[name]={cells,validations};
}
fs.writeFileSync(__dirname+'/workbook.json',JSON.stringify({source:filename.split(/[\\/]/).pop(),sha256:crypto.createHash('sha256').update(buf).digest('hex'),sheets}));
console.log('Extracted',Object.keys(sheets).length,'sheets');
