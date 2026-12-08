const fs=require('node:fs'),{spawn}=require('node:child_process');
const args=process.argv.slice(2),count=args.includes('--workers')?+args[args.indexOf('--workers')+1]:6,limit=args.includes('--limit')?+args[args.indexOf('--limit')+1]:0,replay=args.includes('--replay');
if(!Number.isInteger(count)||count<1||count>12)throw Error('Workers must be an integer 1–12');
const progress={},children=[];let failures=0;
const timer=setInterval(()=>{const cases=Object.values(progress).reduce((n,p)=>n+p.cases,0),mismatches=Object.values(progress).reduce((n,p)=>n+p.mismatches,0);console.log('Cartesian progress: '+cases+' cases; '+mismatches+' mismatches');fs.writeFileSync('improvement-delivery/cartesian/progress.json',JSON.stringify({cases,mismatches,workers:progress},null,2));},30000);
(async()=>{
 await Promise.all(Array.from({length:count},(_,worker)=>new Promise(resolve=>{
  const child=spawn(process.execPath,['tools/cable-cartesian-verify.js','--worker',String(worker),'--workers',String(count),...(limit?['--limit',String(limit)]:[]),...(replay?['--replay']:[])],{env:process.env,windowsHide:true});children.push(child);let text='',errors='';
  child.stdout.on('data',chunk=>{text+=chunk;const lines=text.split('\n');text=lines.pop();for(const line of lines)if(line){const row=JSON.parse(line);progress[worker]=row;}});
  child.stderr.on('data',d=>errors=(errors+d).slice(-6000));child.on('error',e=>{failures++;console.error(e);resolve();});
  child.on('exit',code=>{if(code){failures++;console.error('Worker '+worker+' failed: '+errors);}resolve();});
 })));
 const summaries=Array.from({length:count},(_,worker)=>{const p='improvement-delivery/cartesian/summary-'+worker+(limit?'.smoke':'')+'.json';return fs.existsSync(p)?JSON.parse(fs.readFileSync(p)):null;});
 const combined={scope:'Full Cartesian matrix',workers:count,smokeLimit:limit,cases:summaries.reduce((n,s)=>n+(s?.cases||0),0),comparisons:summaries.reduce((n,s)=>n+(s?.comparisons||0),0),expectedErrors:summaries.reduce((n,s)=>n+(s?.expectedErrors||0),0),mismatches:summaries.reduce((n,s)=>n+(s?.mismatches||0),0),worstRelativeDifference:Math.max(...summaries.map(s=>s?.worstRelativeDifference||0)),workerFailures:failures,complete:!failures&&summaries.every(Boolean),summaries};
 fs.writeFileSync('improvement-delivery/cartesian/'+(limit?'smoke-summary.json':'summary.json'),JSON.stringify(combined,null,2));
 if(!limit)fs.writeFileSync('improvement-delivery/cartesian/progress.json',JSON.stringify({cases:combined.cases,mismatches:combined.mismatches,complete:combined.complete,workers:progress},null,2));
 console.log(JSON.stringify({...combined,summaries:undefined},null,2));if(failures||combined.mismatches)process.exitCode=1;
})().catch(e=>{console.error(e);for(const child of children)child.kill();process.exitCode=1;}).finally(()=>clearInterval(timer));
