// Capture the old18-row editor and emit inputs only; Calc supplies the oracle.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),E=require('../public/engine'),seed=require('../seed.json');
const root=path.resolve(__dirname,'..'),out=path.join(root,'dynamic-grid-delivery'),baseline=path.join(out,'engine-baseline');fs.mkdirSync(baseline,{recursive:true});
const sha=buffer=>crypto.createHash('sha256').update(buffer).digest('hex');
const protectedFiles=['public/engine.js','public/workbook-calculators.js','public/workbook-runtime.js','public/workbook-data.js','server.js','seed.json','test_engine.js','public/pdf.js'];
const hashFile=path.join(out,'protected-file-hashes.json');if(!fs.existsSync(hashFile))fs.writeFileSync(hashFile,JSON.stringify(Object.fromEntries(protectedFiles.map(name=>[name,sha(fs.readFileSync(path.join(root,name)))])),null,2));
const oldGrid=fs.readFileSync(path.join(baseline,'breaker-grid.js'),'utf8'),fields=fs.readFileSync(path.join(baseline,'fields.js'),'utf8'),catDeclaration=fields.match(/^const cat = .+;$/m)?.[0];if(!catDeclaration)throw Error('Missing captured catalog mapper');
const moduleSource=oldGrid.replace(/^import .+;\r?\n/gm,'').replace(/^export /gm,'');
const catalog=seed.catalog.map((row,index)=>({...row,id:index+1})),S={boot:{catalog,plates:seed.plates,cfg:E.DEFAULT_CFG},draft:{items:[]},pick:{}};
const box={exports:{}};vm.runInNewContext(catDeclaration+'\n'+moduleSource+'\nmodule.exports={editGrid,breakerGrid,cat};',{S,module:box,esc:value=>String(value??'')});const old=box.exports;
const sets=[
 {id:'MCB',voltage:'230V',cubicles:1,nema:'NEMA 12',ratingPrefix:'',main:['EZC100N3060',1],branches:[['EZ9F56120',3],['EZ9F56232',2],['EZ9F56363',1]]},
 {id:'MIXED',voltage:'400V',cubicles:1,nema:'NEMA 12',ratingPrefix:'125',main:['EZC250N3250',1],branches:[['EZC100H3100',1],['EZC250N3250',2],['A9F74120',5]]},
 {id:'TALL_FIRST',voltage:'480V',cubicles:2,nema:'NEMA 3R',ratingPrefix:'500',main:['EZC630N3630N',1],branches:[['EZC630N3630N',1],['EZC100N3060',3],['A9F74163',4]]}
];
const target=(slot,kind,value)=>({dataset:{gridItem:'0',gridSlot:String(slot)},value:String(value),hasAttribute:name=>name==='data-grid-'+kind});
const cases=[],equality=[];
for(const set of sets)for(const panelType of ['PANELBOARD','ATS','MTS','ECB']){
 const options=E.workbook.choices('BRADSMART',panelType),rating=options.ratings.find(value=>String(value).startsWith(set.ratingPrefix))||options.ratings[0],input={...E.workbook.defaults('BRADSMART',panelType),rating,voltage:set.voltage,cubicles:set.cubicles,nema:set.nema};
 S.draft.items=[{type:'panelboard',qty:1,label:'Panel / ATS / MTS / ECB',input}];
 const empty=E.priceItem(S.draft.items[0],seed.plates,{}),html=old.breakerGrid(S.draft.items[0],0,{r:empty});if((html.match(/data-grid-row="\d+"/g)||[]).length!==18)throw Error('Captured source is not the old18-row renderer');
 const fill=(slot,[model,qty])=>{const found=catalog.find(row=>String(row.model).trim()===model);if(!found||found.price===null||found.unpriced||found.price<=0)throw Error('Need a priced source breaker '+model);old.editGrid(target(slot,'model',model));if(slot!=='main')old.editGrid(target(slot,'qty',qty));};
 fill('main',set.main);set.branches.forEach((row,index)=>fill(index,row));for(let index=3;index<18;index++)old.editGrid(target(index,'model',''));
 const oldInput=JSON.parse(JSON.stringify(input)),compactInput={...oldInput,branches:oldInput.branches.filter(row=>row&&row.model)};if(JSON.stringify(oldInput)!==JSON.stringify(compactInput))throw Error('Contiguous old grid must produce the same compact payload');
 const oldResult=E.priceItem({type:'panelboard',input:oldInput},seed.plates,{}),compactResult=E.priceItem({type:'panelboard',input:compactInput},seed.plates,{});if(oldResult.price!==compactResult.price)throw Error('Price changed when hiding empty rows');
 const id=set.id+'|'+panelType;
 cases.push({id,type:'panelboard',input:oldInput,addresses:['L12','C12','C13','C14','E48','E49','E50','E59'].map(cell=>'BRADSMART!'+cell)});
 equality.push({id,set:set.id,panelType,oldRenderedBranchRows:18,filledBranchRows:3,oldInput,compactInput,oldPrice:oldResult.price,compactPrice:compactResult.price,dims:oldResult.dims.used});
}
fs.writeFileSync(path.join(out,'oracle-inputs.json'),JSON.stringify(cases,null,2));fs.writeFileSync(path.join(out,'old-compact-equality.json'),JSON.stringify({sets,cases:equality},null,2));
fs.writeFileSync(path.join(out,'baseline-source-hashes.json'),JSON.stringify({grid:sha(Buffer.from(oldGrid)),fields:sha(Buffer.from(fields)),capturedFiles:fs.readdirSync(baseline)},null,2));
console.log('Prepared12 source-oracle inputs; old18-row editor and compact arrays contain the same3 filled branches for all3 breaker sets x4 panel types.');
