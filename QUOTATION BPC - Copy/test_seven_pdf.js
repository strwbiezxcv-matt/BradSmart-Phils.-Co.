const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const Engine=require('./public/engine'),PDF=require('./public/pdf'),Defaults=require('./public/document-defaults'),{describeItem}=require('./public/describe-item');
const root=path.join(__dirname,'pdf-seven-delivery');fs.mkdirSync(root,{recursive:true});
const seed=JSON.parse(fs.readFileSync(path.join(__dirname,'seed.json'),'utf8')),catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'catalog-additions.json'),'utf8')).catalog;
const breaker=(model,qty=1)=>{const source=catalog.find(row=>row.model===model);assert.ok(source,model);return {...source,qty};};
const specs=[
 ['2PB (2F)','EZC100N3060',[['A9F74120',8],['A9F74132',8]],'400V'],
 ['1PB (GF)','EZC100H3100',[['A9N18357',1],['A9F74163',1],['A9F74132',12],['A9F74120',6]],'400V'],
 ['1BPB (LL1)','EZC100H3075',[['A9F74140',1],['A9F74132',15],['A9F74120',4]],'400V'],
 ['2BPB (LL2)','EZC100N3100',[['A9F84332',2],['A9F74140',1],['A9N18357',2],['A9F74163',1],['A9F74132',6],['A9F74120',4]],'400V'],
 ['ACCU','EZC100F3075',[['A9F84332',6],['A9F74132',2]],'400V'],
 ['ELEV','EZC100F3050',[['A9F84332',1],['A9F74120',1],['A9F74132',2]],'380V']
];
const items=specs.map(([name,main,branches,voltage],index)=>{
 const input={...Engine.workbook.defaults('BRADSMART','PANELBOARD'),name,rating:'15A-100A',nema:'NEMA 12',voltage,cubicles:1,unit:'assy',main:breaker(main),branches:branches.map(([model,qty])=>breaker(model,qty))};
 const result=Engine.priceItem({type:'panelboard',input},seed.plates,Engine.DEFAULT_CFG);
 return {pos:index+1,type:'panelboard',label:'Panel / ATS / MTS / ECB',qty:1,input,result,unit_price:result.price};
});
const quote={id:439,uuid:'jeco-reference-fixture',number:'Q-2026-000439',client:'JECO DEVELOPMENT CORPORATION',project:'',user_id:1,author:'admin',created_at:'2026-11-05 09:00:00',discount_pct:0,total:items.reduce((sum,item)=>sum+item.unit_price,0),items,header:{...Defaults.DEFAULT_HEADER,ref_no:'BPC2026 - J439',quote_date:'2026-11-05',rev_no:0},client_details:{address:'',tin:'',email:'',tel:''},document_settings:Defaults.settings()};
let checks=0;
function verify(name,q){
 const built=PDF.build(q),text=Buffer.from(built.bytes).toString('latin1');
 assert.ok(text.startsWith('%PDF-1.4'));checks++;
 const xref=+text.match(/startxref\n(\d+)/)[1];assert.equal(text.slice(xref,xref+4),'xref');checks++;
 const offsets=[...text.matchAll(/^(\d{10}) 00000 n /gm)];offsets.forEach((row,index)=>{assert.equal(text.slice(+row[1],+row[1]+String(index+1).length+6),(index+1)+' 0 obj');checks++;});
 assert.ok(!/\boverhead\b|\bmarkup\b|\bcommission\b|net price|internal_secret_cost|DO NOT PRINT/i.test(text));checks++;
 for(const font of ['Helvetica','Helvetica-Bold','Times-Roman','Times-Bold','Times-Italic']){assert.ok(text.includes('/BaseFont /'+font));checks++;}
 assert.ok(!/\/FontFile\b/.test(text));checks++;
 for(const block of built.blocks){assert.ok(block.top+block.height<=801.001);checks++;}
 const print=PDF.printHTML(q);assert.equal((print.match(/<section class="doc-page">/g)||[]).length,built.pageCount);checks++;
 for(let page=1;page<=built.pageCount;page++){assert.ok(print.includes('Page '+page+' of '+built.pageCount));checks++;}
 assert.ok(!/\boverhead\b|\bmarkup\b|\bcommission\b|internal_secret_cost|DO NOT PRINT/i.test(print));checks++;
 fs.writeFileSync(path.join(root,name+'.pdf'),built.bytes);return {name,quote:q,pageCount:built.pageCount,filename:built.filename,blocks:built.blocks,pageKinds:built.pageKinds};
}
const fixtures=[verify('sample-six-panels',quote)];
const schedule=items.flatMap(item=>describeItem(item,item.result).schedule.map(row=>({designation:item.input.name,...row})));
assert.equal(schedule.length,26);checks++;
for(const row of schedule){assert.ok(row.kaic.endsWith('KAIC'));assert.ok(row.model);checks+=2;}
const sourceText=fs.readFileSync(path.join(__dirname,'logo-pdf-delivery/reference/sample-text.txt'),'utf8'),actual=[];
for(const line of sourceText.split(/\r?\n/)){const m=line.trim().match(/^(?:(MAIN|BRANCHES)\s*:\s*)?(\d+)\s+(\S+AT\/\S+AF)\s+(\dP)\s+(\d+V)\s+(\S+KAIC)\s+(MCB|MCCB|ACB)\s+(\S+)$/);if(m)actual.push({group:m[1]?m[1]+' :':'',qty:+m[2],atf:m[3],pole:m[4],voltage:m[5],kaic:m[6],type:m[7],model:m[8]});}
assert.equal(actual.length,26);checks++;
const differences=[];schedule.forEach((row,index)=>{for(const key of ['qty','atf','pole','voltage','kaic','type','model'])if(String(row[key])!==String(actual[index][key]))differences.push({index,designation:row.designation,field:key,sample:actual[index][key],workbook:row[key]});});
assert.deepEqual(differences,[{index:23,designation:'ELEV',field:'voltage',sample:'400V',workbook:'380V'}]);checks++;
const fullHeader={...quote,uuid:'revision-full-header',header:{...quote.header,rev_no:2,attn:'Engr. Maria Cruz',delivery_address:'Project delivery site, Bulacan',quotation_of:'Six panelboards',note:'For project review.\nConfirm final dimensions before fabrication.',validity_days:10,delivery_text:'Delivery shall be made within Fifteen (15) working days from the date of purchase order and receipt of advance payment.',closing_note:'One Year Warranty / Supply Only'},client_details:{address:'Office address',tin:'123-456-789-000',email:'client@example.test',tel:'02 8123 4567'},project:'JECO panel schedule'};
fixtures.push(verify('full-header-revision',fullHeader));assert.equal(fixtures[1].filename,'BradSmart-BPC2026-J439-R2.pdf');checks++;
assert.throws(()=>PDF.build({...fullHeader,header:{...fullHeader.header,note:'Long note '.repeat(1000)}}),/header and note are too long/);checks++;
const forty={...fullHeader,uuid:'forty-panel-items',header:{...fullHeader.header,rev_no:0},items:Array.from({length:40},(_,index)=>({...items[index%items.length],pos:index+1,input:{...items[index%items.length].input,name:'Panel '+(index+1)}}))};forty.total=forty.items.reduce((sum,item)=>sum+item.unit_price*item.qty,0);fixtures.push(verify('forty-items',forty));assert.ok(fixtures[2].pageCount>2);checks++;
const provisional={...fullHeader,uuid:'offline-fixture',number:null,provisional:true,header:{...fullHeader.header,ref_no:null,rev_no:0}};fixtures.push(verify('provisional',provisional));assert.ok(fixtures[3].filename.includes('PROVISIONAL'));checks++;
const zero={...quote,uuid:'accounting-zero-layout-fixture',items:items.map(item=>({...item,unit_price:0})),total:0};fixtures.push(verify('accounting-zero',zero));
const jpeg=fs.readFileSync(path.join(__dirname,'public/brand.jpg')).toString('base64'),withImages={...quote,uuid:'uploaded-images-fixture',document_settings:Defaults.settings()};withImages.document_settings.images.leftBadge={mime:'image/jpeg',data:jpeg,width:673,height:159};withImages.document_settings.signatures[0].image={mime:'image/jpeg',data:jpeg,width:673,height:159};fixtures.push(verify('uploaded-jpeg-images',withImages));
assert.throws(()=>PDF.build({...withImages,document_settings:{...withImages.document_settings,images:{leftBadge:{mime:'image/png',data:'bad',width:1,height:1}}}}),/JPEG/);checks++;
fs.writeFileSync(path.join(root,'fixtures.json'),JSON.stringify(fixtures,null,2));
fs.writeFileSync(path.join(root,'sample-schedule-comparison.json'),JSON.stringify({rows:26,fields:182,differences,prices:'Source sample has dashes; rendered prices are source engine outputs, not inferred sample prices.',schedule},null,2));
console.log(checks+' PDF template assertions passed; six source panels/26 schedule rows, full headers, revision, provisional, 40-item pagination and JPEG settings verified. One documented ELEV voltage difference retained from workbook.');
