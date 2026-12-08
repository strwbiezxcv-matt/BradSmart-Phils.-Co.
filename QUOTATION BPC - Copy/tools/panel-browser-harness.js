const {spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto');
const pause=ms=>new Promise(r=>setTimeout(r,ms));
function ready(process,pattern,stream='stdout'){return new Promise((resolve,reject)=>{let output='';const timer=setTimeout(()=>reject(Error('Startup timeout: '+output)),30000);process[stream].on('data',d=>{output+=d;const match=output.match(pattern);if(match){clearTimeout(timer);resolve(match[1]);}});process.on('error',reject);process.on('exit',code=>{clearTimeout(timer);reject(Error('Process exited '+code));});});}
exports.start=async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'bradsmart-improvement-')),password=crypto.randomBytes(20).toString('hex'),root=path.join(__dirname,'..');let browser,ws;
 const server=spawn(process.execPath,[path.join(root,'server.js')],{cwd:root,env:{...process.env,PORT:'0',DB_FILE:path.join(dir,'quotes.db'),ADMIN_PASSWORD:password},windowsHide:true});
 try{
  const base=await ready(server,/Quotation server on (http:\/\/localhost:\d+)/);
  browser=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--disable-gpu','--no-first-run','--remote-debugging-port=0','--user-data-dir='+path.join(dir,'edge'),'about:blank'],{windowsHide:true});
  const endpoint=await ready(browser,/DevTools listening on (ws:\/\/[^\s]+)/,'stderr');
  ws=new WebSocket(endpoint);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
  let next=0;const calls=new Map(),errors=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const request=calls.get(m.id);calls.delete(m.id);m.error?request.reject(Error(m.error.message)):request.resolve(m.result);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails);};
  function send(method,params={},sessionId){const id=++next;return new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('CDP timeout '+method)),20000);calls.set(id,{resolve:v=>{clearTimeout(timer);resolve(v);},reject:e=>{clearTimeout(timer);reject(e);}});ws.send(JSON.stringify({id,method,params,...(sessionId?{sessionId}:{})}));});}
  const {targetId}=await send('Target.createTarget',{url:'about:blank'}),{sessionId}=await send('Target.attachToTarget',{targetId,flatten:true});
  const cmd=(method,params)=>send(method,params,sessionId);await cmd('Runtime.enable');await cmd('Network.enable');await cmd('Page.navigate',{url:base});
  const evaluate=async expression=>{const r=await cmd('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;};
  const script=statements=>evaluate('(async()=>{'+statements+'})()');
  const until=async expression=>{for(let attempt=0;attempt<150;attempt++){if(await evaluate(expression))return;await pause(100);}throw Error('Timeout '+expression);};
  const input=(selector,value)=>script(`{const el=document.querySelector(${JSON.stringify(selector)});if(!el)throw Error('Missing field '+${JSON.stringify(selector)});el.focus();el.value=${JSON.stringify(String(value))};el.dispatchEvent(new Event('input',{bubbles:true}));}`);
  return {dir,base,password,cmd,evaluate,script,until,input,errors,pause,close(){ws.close();browser.kill();server.kill();}};
 }catch(e){ws?.close();browser?.kill();server.kill();throw e;}
};

