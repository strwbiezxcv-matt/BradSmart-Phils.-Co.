const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),zlib=require('node:zlib'),{spawn}=require('node:child_process'),{Writable}=require('node:stream'),{pipeline}=require('node:stream/promises'),{once}=require('node:events');
const E=require('../public/engine'),seed=require('../seed.json');
const {cableSubtotalReference}=require('../fixtures/cable-subtotal-reference');
const args=process.argv.slice(2),value=key=>args[args.indexOf(key)+1],worker=+value('--worker')||0,workers=+value('--workers')||1,limit=args.includes('--limit')?+value('--limit'):0,replay=args.includes('--replay');
const bytes=fs.readFileSync('improvement-delivery/cartesian/plan.json'),plan=JSON.parse(bytes),planHash=crypto.createHash('sha256').update(bytes).digest('hex'),suffix=worker+(limit?'.smoke':'');
if(!replay&&plan.sourceHash!==E.workbook.sourceHash)throw Error('Regenerate the Cartesian plan for the current workbook before calculating a new oracle');
function decode(index){const values={};for(let j=plan.axes.length-1;j>=0;j--){const [key,options]=plan.axes[j];values[key]=options[index%options.length];index=Math.floor(index/options.length);}const {material,cutLength,...rest}=values;return {...plan.base,...rest,...material,size:{length:cutLength}};}
const summary={worker,workers,priceBasis:'subtotal',cases:0,comparisons:0,expectedErrors:0,mismatches:0,worstRelativeDifference:0,diagnostics:[],sourceHash:E.workbook.sourceHash,oracleSourceHash:plan.sourceHash,planHash};
let child,stderr='',carry='',header=false,lastProgress=Date.now();
const csv=zlib.createGzip({level:1}),destination=fs.createWriteStream('improvement-delivery/cartesian/results-'+suffix+'.csv.gz');csv.pipe(destination);
csv.write('case,component,expected subtotal,quoted unit price,relative diff\n');
function mismatch(info){summary.mismatches++;if(summary.diagnostics.length<20)summary.diagnostics.push(info);}
async function record(line){
 if(!line)return;
 const c=JSON.parse(line);
 if(c.meta){if(c.meta.sourceHash!==plan.sourceHash||c.meta.planHash!==planHash||c.meta.worker!==worker||c.meta.workers!==workers)throw Error('Oracle metadata does not match the Cartesian plan');summary.oracle=c.meta.oracle;header=true;return;}
 if(!header)throw Error('Missing independent oracle header');
 if(c.index!==worker+summary.cases*workers)throw Error('Missing, duplicate or mispartitioned case '+c.index);
 const input=decode(c.index),reference=plan.sourceHash===E.workbook.sourceHash&&c.oracle.priceBasis==='subtotal'?c.oracle:cableSubtotalReference(input);
 let result,error;try{result=E.priceItem({type:'cabletray',input},seed.plates,{});}catch(e){error=e;}
 if(reference.error||reference.errors){
  summary.expectedErrors++;if(!error||!/#N\/A|invalid price in the workbook|#DIV\/0|#NUM|#VALUE|#REF/.test(error.message))mismatch({index:c.index,error:'Source subtotal error did not propagate',engine:error?.message});
  const quote=value=>'"'+String(value).replace(/"/g,'""')+'"';
  if(!csv.write([c.index,'workbook error',quote(JSON.stringify(reference.errors||reference.error)),quote(error?.message||''),'expected error'].join(',')+'\n'))await once(csv,'drain');
 }
 else if(error)mismatch({index:c.index,error:error.message});
 else{
  let text='';
  for(const [key,expected]of Object.entries(reference.prices)){
   const actual=result.prices[key],relative=actual===null||expected===null?(actual===expected?0:Infinity):Math.abs(actual-expected)/Math.max(1,Math.abs(expected));
   summary.worstRelativeDifference=Math.max(summary.worstRelativeDifference,relative);summary.comparisons++;
   text+=[c.index,key,expected,actual,relative].join(',')+'\n';
   if(!Number.isFinite(relative)||relative>1e-9)mismatch({index:c.index,component:key,expected,actual,relative,input});
  }
  for(const [cell,expected]of Object.entries(reference.blocks)){
   const actual=result.sourceBlocks[cell];
   if(typeof expected!=='number'){if(actual!==null)mismatch({index:c.index,cell,error:'Source block error did not propagate',expected,actual});}
   else if(!Number.isFinite(actual)||Math.abs(actual-expected)>1e-9*Math.max(1,Math.abs(expected)))mismatch({index:c.index,cell,expected,actual});
  }
  if(result.dims.used.length!==reference.usedLength||result.dims.standard.length!==reference.standardLength)mismatch({index:c.index,error:'Dimension mismatch'});
  if(!csv.write(text))await once(csv,'drain');
 }
 summary.cases++;
 if(Date.now()-lastProgress>10000){process.stdout.write(JSON.stringify({worker,cases:summary.cases,mismatches:summary.mismatches})+'\n');lastProgress=Date.now();}
}
(async()=>{
 let source;
 if(replay)source=fs.createReadStream('improvement-delivery/cartesian/oracle-'+suffix+'.jsonl.gz').pipe(zlib.createGunzip());
 else{
  child=spawn('C:/Program Files/LibreOffice/program/python.exe',['tools/cable-cartesian-worker.py',process.env.ORACLE_WORKBOOK||'C:/Users/jramv/Downloads/playground sample.xlsx','--worker',String(worker),'--workers',String(workers),...(limit?['--limit',String(limit)]:[])],{windowsHide:true});
  child.stderr.on('data',d=>stderr=(stderr+d).slice(-6000));source=child.stdout;
 }
 const exit=child?new Promise((resolve,reject)=>{child.on('error',reject);child.on('exit',code=>code===0?resolve():reject(Error('LibreOffice oracle failed '+code+': '+stderr)));}):Promise.resolve();
 const sink=new Writable({write(chunk,encoding,callback){carry+=chunk.toString('utf8');const lines=carry.split('\n');carry=lines.pop();(async()=>{for(const line of lines)await record(line);})().then(()=>callback(),callback);}});
 await Promise.all([pipeline(source,sink),exit]);if(carry)await record(carry);
 const expected=limit||Math.floor((plan.total-1-worker)/workers)+1;if(summary.cases!==expected)throw Error('Incomplete worker: '+summary.cases+' != '+expected);
 csv.end();await once(destination,'finish');fs.writeFileSync('improvement-delivery/cartesian/summary-'+suffix+'.json',JSON.stringify(summary,null,2));
 process.stdout.write(JSON.stringify({worker,cases:summary.cases,mismatches:summary.mismatches,complete:true})+'\n');if(summary.mismatches)process.exitCode=1;
})().catch(error=>{csv.destroy();destination.destroy();child?.kill();console.error(error);process.exitCode=1;});
