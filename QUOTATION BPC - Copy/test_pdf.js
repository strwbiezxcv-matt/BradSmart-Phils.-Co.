const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),PDF=require('./public/pdf');
const output=path.join(__dirname,'pdf-delivery');fs.mkdirSync(output,{recursive:true});
const quote={id:1,uuid:'fixture-uuid',number:'Q-2026-TEST',client:'Núñez & Sons (Electrical) \\ Branch',project:'Panel upgrade — Phase 2',created_at:'2026-11-12 10:30:00',author:'Test Engineer',user_id:1,discount_pct:7.125,total:114321.45,items:[
 {pos:1,type:'enclosure',qty:1,unit_price:116555,input:{kind:'ENCLOSURE',nema:'NEMA 12',h:2000,w:1100,d:600,plate:'G.I. 2.0mm ( ga # 14 )'},result:{overhead:901.23,markup:999999,commission:888888,labor:777777}},
 {pos:2,type:'specialFab',qty:3,unit_price:600,input:{h:900,w:60,plate:'G.I. 1.5MM (16)'},result:{internal_secret_cost:'DO NOT PRINT'}},
 {pos:3,type:'panelboard',qty:1,unit_price:8265,input:{rating:'15A-100A',nema:'NEMA 12',cubicles:1,main:{model:'EZC100N',qty:1,net:987654321,price:123456789},branches:[{model:'EZ9F56363',qty:4,net:654321}]}}
]};
let checks=0;
function validate(name,q,options={}){
 const built=PDF.build(q,options),bytes=Buffer.from(built.bytes),text=bytes.toString('latin1');assert.ok(text.startsWith('%PDF-1.4'));checks++;
 const start=+text.match(/startxref\n(\d+)/)[1];assert.equal(text.slice(start,start+4),'xref');checks++;
 const entries=[...text.matchAll(/^(\d{10}) 00000 n /gm)];entries.forEach((entry,i)=>{assert.equal(text.slice(+entry[1],+entry[1]+String(i+1).length+6),(i+1)+' 0 obj');checks++;});
 // The approved customer terms contain "commissioning"; only internal costing
 // labels and the deliberately planted private numbers must be absent.
 assert.ok(!/\boverhead\b|\bmarkup\b|\bcommission\b|internal_secret_cost|987654321|123456789|654321|DO NOT PRINT/i.test(text));checks++;
 fs.writeFileSync(path.join(output,name+'.pdf'),bytes);return {name,pageCount:built.pageCount,filename:built.filename,quote:q,options};
}
const fixtures=[validate('fixture-three-types',quote)];
const many={...quote,uuid:'many-lines',number:'Q-2026-MULTIPAGE',items:Array.from({length:45},(_,i)=>({...quote.items[i%3],pos:i+1,input:{...quote.items[i%3].input,...(i===0?{kind:'ENCLOSURE',plate:'Very long specification '.repeat(90)}:{})}}))};fixtures.push(validate('fixture-45-lines',many));assert.ok(fixtures[1].pageCount>1);checks++;
fixtures.push(validate('fixture-provisional',{...quote,number:null,uuid:'offline-1234',provisional:true},{provisional:true}));
assert.equal(PDF.measure('Hello',10,false),22.78);assert.equal(PDF.measure('Hello',10,true),24.45);checks+=2;
for(const bold of [false,true])for(const value of ['A very long description '.repeat(100),'W'.repeat(300),'Núñez – café / € prices (test) \\ end','🙂 漢字 ⟲ unsupported'])for(const line of PDF.wrap(value,227,8.5,bold,8)){assert.ok(PDF.measure(line,8.5,bold)<=227+.00001);checks++;}
assert.ok(PDF.ansi('🙂').includes('?'));assert.ok(PDF.ansi('Núñez').includes('ú'));checks+=2;
assert.equal(PDF.createBlob(quote).type,'application/pdf');assert.equal(PDF.filename(quote),'BradSmart-Q-2026-TEST.pdf');checks+=2;
assert.equal(PDF.normalized(quote).total,quote.total);checks++;
fs.writeFileSync(path.join(output,'pdf-fixtures.json'),JSON.stringify(fixtures,null,2));console.log(checks+' PDF writer assertions passed; three-type, multi-page and provisional fixtures written.');
