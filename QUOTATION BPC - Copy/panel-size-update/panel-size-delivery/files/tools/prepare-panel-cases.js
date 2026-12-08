// Input matrix only. Expected prices are produced independently by LibreOffice.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const E=require('../public/engine'),seed=require('../seed.json');
const out=path.join(__dirname,'../panel-size-delivery');fs.mkdirSync(out,{recursive:true});
const files=['public/engine.js','public/workbook-calculators.js','public/workbook-runtime.js','public/workbook-data.js','public/app.js','public/style.css','public/index.html','public/pdf.js','public/sw.js','server.js','seed.json','migrate.js','test_engine.js'];
const baseline={};for(const file of files){const buf=fs.readFileSync(path.join(__dirname,'..',file));baseline[file]=crypto.createHash('sha256').update(buf).digest('hex');}
const manifest=path.join(out,'baseline-hashes.json');if(!fs.existsSync(manifest))fs.writeFileSync(manifest,JSON.stringify(baseline,null,2));
const catalog=seed.catalog.filter(b=>b.model&&b.net>0&&b.h>0&&b.w>0&&b.d>0);
const selected=[];for(const b of catalog)if(!selected.some(x=>x.model===b.model)){selected.push({...b,catalog_id:b.id??b.seq,qty:1});if(selected.length===4)break;}
if(selected.length!==4)throw Error('Need four different catalog breakers');
const cases=[];
function add(profile,panelType,rating,voltage,cubicles,nema,loaded){
 const input={...E.workbook.defaults(profile,panelType),rating,voltage,cubicles,nema,main:loaded?selected[0]:null,branches:loaded?selected.slice(1):[]};
 const r=E.priceItem({type:'panelboard',input},seed.plates,{}),standard={h:r.dims.H,w:r.dims.W,d:r.dims.D};
 const id=[profile,panelType,rating,voltage,'C'+cubicles,nema,loaded?'loaded':'empty'].join('|');
 const bigger=Object.fromEntries(Object.entries(standard).map(([k,v])=>[k,v+123.5]));
 const smaller=Object.fromEntries(Object.entries(standard).map(([k,v])=>[k,v*0.8]));
 for(const [variant,size]of [['standard',null],['larger',bigger],['smaller',smaller],['H',{h:bigger.h}],['W',{w:bigger.w}],['D',{d:bigger.d}]])cases.push({id:id+'|'+variant,input:{...input,...(size?{size}:{})}});
}
for(const type of E.workbook.PANEL_TYPES)for(const rating of E.workbook.choices('BRADSMART',type).ratings)for(const v of ['230V','480V'])for(const c of [1,2])for(const n of ['NEMA 12','NEMA 3R'])for(const loaded of [false,true])add('BRADSMART',type,rating,v,c,n,loaded);
for(const p of ['MCP','LCP','SYNCHRONIZING'])for(const t of E.workbook.PANEL_TYPES)add(p,t,E.workbook.choices(p,t).ratings[0],'230V',1,'NEMA 12',true);
fs.mkdirSync(path.join(__dirname,'../fixtures'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'../fixtures/panel-inputs.json'),JSON.stringify(cases,null,2));
fs.writeFileSync(path.join(out,'smoke-inputs.json'),JSON.stringify(cases.filter(c=>c.id.endsWith('|standard')).slice(0,1),null,2));
console.log(cases.length+' cases; breaker models: '+selected.map(b=>b.model).join(', '));
