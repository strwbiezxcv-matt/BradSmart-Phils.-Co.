const fs=require('node:fs'), w=require('./workbook.json');
const col=s=>[...s].reduce((n,c)=>n*26+c.charCodeAt(0)-64,0);
const letters=n=>{let s='';for(;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s;};
function shift(f,from,to) {
  const a=from.match(/([A-Z]+)(\d+)/),b=to.match(/([A-Z]+)(\d+)/),dx=col(b[1])-col(a[1]),dy=+b[2]-a[2];
  return f.split(/("(?:[^"]|"")*")/g).map((s,i)=>i%2?s:s.replace(/(\$?)([A-Z]{1,3})(\$?)(\d+)/g,(_,ac,c,ar,r)=>ac+letters(col(c)+(ac?0:dx))+ar+(+r+(ar?0:dy)))).join('');
}
for(const s of Object.values(w.sheets)) {
  const masters={}; for(const [a,c] of Object.entries(s.cells))if(c.si!==undefined&&c.f)masters[c.si]=[a,c.f];
  for(const [a,c] of Object.entries(s.cells))if(c.si!==undefined){if(!c.f){const m=masters[c.si];if(!m)throw Error('Missing shared formula '+a);c.f=shift(m[1],m[0],a);}delete c.si;}
}
const sheets={};
for(const name of ['BRADSMART','SYNCHRONIZING','MCP','LCP','MC_BREAKER_BUSBAR','CABLETRAY']) {
  const s=w.sheets[name], cells={};
  // Catalogs are supplied from the database. Pricing and text depend on the small
  // input/table region; quoted breaker rows are populated explicitly by the adapter.
  for(const [a,c] of Object.entries(s.cells)) {
    const m=a.match(/([A-Z]+)(\d+)/),x=col(m[1]),y=+m[2];
    if(name==='CABLETRAY'|| (name==='MC_BREAKER_BUSBAR' ? (x<8&&y<72)||(x>=8&&y<40)||x>=26 : (x<8&&y<=116)||(x>=8&&y<=39)||x>=26))cells[a]=c;
  }
  sheets[name]={cells,validations:s.validations};
}
const data={source:w.source,sha256:w.sha256,sheets};
fs.writeFileSync(__dirname+'/../public/workbook-data.js','/* Extracted workbook pricing tables and formulas; see tools/build-workbook.js. */\n(function(r,f){typeof module==="object"?module.exports=f():r.WorkbookData=f();})(this,function(){return '+JSON.stringify(data)+';});\n');
console.log('Workbook data bytes',fs.statSync(__dirname+'/../public/workbook-data.js').size);
