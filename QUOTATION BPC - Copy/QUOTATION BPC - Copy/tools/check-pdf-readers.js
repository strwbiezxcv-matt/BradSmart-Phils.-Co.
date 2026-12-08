const {spawn}=require('node:child_process'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const output=path.resolve(__dirname,'../pdf-delivery'),results=[];
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function check(name,exe){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'bradsmart-reader-')),child=spawn(exe,['--headless=new','--disable-gpu','--no-first-run','--remote-debugging-port=0','--user-data-dir='+dir,'about:blank'],{windowsHide:true});let ws;
 try{
  const endpoint=await new Promise((resolve,reject)=>{let err='';const timer=setTimeout(()=>reject(Error(err)),20000);child.stderr.on('data',d=>{err+=d;const m=err.match(/DevTools listening on (ws:\/\/[^\s]+)/);if(m){clearTimeout(timer);resolve(m[1]);}});child.on('error',reject);});
  ws=new WebSocket(endpoint);await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject;});let seq=0;const pending=new Map();
  ws.onmessage=event=>{const m=JSON.parse(event.data);if(m.id&&pending.has(m.id)){const {resolve,reject,timer}=pending.get(m.id);clearTimeout(timer);pending.delete(m.id);m.error?reject(Error(m.error.message)):resolve(m.result);}};
  const command=(method,params={},sessionId)=>new Promise((resolve,reject)=>{const id=++seq,timer=setTimeout(()=>reject(Error(method+' timed out')),15000);pending.set(id,{resolve,reject,timer});ws.send(JSON.stringify({id,method,params,...(sessionId?{sessionId}:{})}));});
  for(const filename of ['fixture-three-types.pdf','fixture-45-lines.pdf']){
   const {targetId}=await command('Target.createTarget',{url:pathToFileURL(path.join(output,filename)).href}),{sessionId}=await command('Target.attachToTarget',{targetId,flatten:true});await command('Runtime.enable',{},sessionId);await pause(1500);
   const state=await command('Runtime.evaluate',{expression:`({title:document.title,embed:Boolean(document.querySelector('embed[type="application/pdf"],pdf-viewer')),text:document.body.innerText})`,returnByValue:true},sessionId);assert.ok(!/Failed to load PDF|Error loading PDF/i.test(state.result.value.text));
   // Chrome's MIME-handler guest can render outside the page DOM. Inspect its
   // accessibility output and actual compositor image rather than assuming an
   // <embed> node is exposed (Edge exposes it; current Chrome does not).
   const accessibility=await command('Accessibility.getFullAXTree',{},sessionId);const accessibleText=accessibility.nodes.map(n=>n.name?.value||'').join(' ');assert.ok(!/Failed to load PDF|Error loading PDF/i.test(accessibleText));
   await pause(600);const shot=await command('Page.captureScreenshot',{format:'png'},sessionId),pixels=Buffer.from(shot.data,'base64');assert.ok(pixels.length>12000,name+' native reader did not render document content');fs.writeFileSync(path.join(output,'reader-'+name+'-'+filename.replace('.pdf','.png')),pixels);results.push({browser:name,file:filename,nativeReaderRendered:true,noLoadError:true,embedInDom:state.result.value.embed});await command('Target.closeTarget',{targetId});
  }
 }finally{ws?.close();child.kill();}
}
(async()=>{await check('edge','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe');await check('chrome','C:/Program Files/Google/Chrome/Application/chrome.exe');fs.writeFileSync(path.join(output,'native-reader-checks.json'),JSON.stringify({checks:results,adobeReader:'Not installed; not tested'},null,2));console.log('PASS: single-page and four-page PDFs opened in native Edge and Chrome readers. Adobe Reader not installed.');})().catch(error=>{console.error(error);process.exitCode=1;});
