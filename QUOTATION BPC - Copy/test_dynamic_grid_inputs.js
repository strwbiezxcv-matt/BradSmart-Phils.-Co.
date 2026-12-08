// Execute the captured old editor/validation and the current real ES modules.
// Browser persistence/rendering is verified separately by the browser suite.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),E=require('./public/engine'),seed=require('./seed.json');
const records=require('./dynamic-grid-delivery/old-compact-equality.json').cases,catalog=seed.catalog.map((row,index)=>({...row,id:index+1})),boot={catalog,plates:seed.plates,cfg:E.DEFAULT_CFG};
const memory=new Map(),request=value=>{const r={result:value};queueMicrotask(()=>r.onsuccess?.());return r;};
globalThis.localStorage={};globalThis.indexedDB={open(){return request({createObjectStore(){},transaction(){return{objectStore(){return{get:key=>request(memory.get(key)),put(value,key){memory.set(key,value);return request(key);}};}};}});}};
globalThis.Engine=E;globalThis.document={querySelector:()=>null,querySelectorAll:()=>[],activeElement:null};
const target=(slot,kind,value)=>({dataset:{gridItem:'0',gridSlot:String(slot)},value:String(value),type:kind==='qty'?'number':'text',hasAttribute:name=>name==='data-grid-'+kind,closest:()=>null,setAttribute(){},removeAttribute(){}});
const sha=text=>crypto.createHash('sha256').update(text).digest('hex');
(async()=>{
 assert.notEqual(sha(fs.readFileSync('public/modules/breaker-grid.js')),sha(fs.readFileSync('dynamic-grid-delivery/engine-baseline/breaker-grid.js')),'Run final equality verification after the dynamic-grid implementation replaces the captured fixed-grid source');
 const {S}=await import(pathToFileURL(path.resolve('public/modules/state.js')).href),current=await import(pathToFileURL(path.resolve('public/modules/breaker-grid.js')).href),validation=await import(pathToFileURL(path.resolve('public/modules/validation.js')).href),editor=await import(pathToFileURL(path.resolve('public/modules/breaker-rows.js')).href);
 S.boot=boot;S.pick={};S.online=true;
 const oldS={boot,draft:{items:[]}},box={exports:{}},oldText=fs.readFileSync('dynamic-grid-delivery/engine-baseline/validation.js','utf8').replace(/^import .+;\r?\n/gm,'').replace(/^export \{[^\n]+\};?\r?$/gm,'');vm.runInNewContext(oldText+'\nmodule.exports={calc};',{S:oldS,Engine:E,module:box});
 const results=[];
 for(const record of records){
  const input=structuredClone(record.oldInput);input.main=null;input.branches=[];const item={type:'panelboard',qty:1,label:'Panel / ATS / MTS / ECB',input};S.draft={items:[item],discount_pct:0};
  editor.initializePanelRows(item);current.breakerGrid(item,0,{r:E.priceItem(item,seed.plates,{})});
  await current.editGrid(target('main','model',record.oldInput.main.model));
  for(const [slot,row]of record.oldInput.branches.entries()){await current.editGrid(target(slot,'model',row.model));await current.editGrid(target(slot,'qty',row.qty));}
  assert.deepEqual(JSON.parse(JSON.stringify(item.input)),record.oldInput,'Current editGrid must retain identical ordered filled input '+record.id);
  assert.equal(item.input.branches.length,3);assert.ok(item.input.branches.every(Boolean));
  let oldInput,currentInput;const native=E.priceItem;
  try{
   oldS.draft.items=[{type:'panelboard',input:structuredClone(record.oldInput)}];E.priceItem=(it,...args)=>{oldInput=structuredClone(it.input);return native(it,...args);};const oldPrice=box.exports.calc(oldS.draft.items[0]);assert.ok(!oldPrice.err,oldPrice.err);
   E.priceItem=(it,...args)=>{currentInput=structuredClone(it.input);return native(it,...args);};const currentPrice=validation.calc(item);assert.ok(!currentPrice.err,currentPrice.err);assert.equal(currentPrice.unit,oldPrice.unit);assert.equal(currentPrice.unit,record.oldPrice);
   assert.deepEqual(currentInput,oldInput,'Actual calc() engine inputs must remain identical '+record.id);
   results.push({case:record.id,oldPrice:oldPrice.unit,newPrice:currentPrice.unit,oldInput,currentInput,filledBranchRows:3});
  }finally{E.priceItem=native;}
 }
 const result={cases:results.length,inputEqualities:results.length,priceEqualities:results.length,currentGridSourceHash:sha(fs.readFileSync('public/modules/breaker-grid.js')),capturedOldGridSourceHash:sha(fs.readFileSync('dynamic-grid-delivery/engine-baseline/breaker-grid.js')),results};
 fs.writeFileSync('dynamic-grid-delivery/actual-grid-equality.json',JSON.stringify(result,null,2));console.log('PASS: '+results.length+' old/current editor and calc() paths preserve identical filled engine inputs and prices across3breaker sets and4panel types.');
})().catch(error=>{console.error(error);process.exitCode=1;});
