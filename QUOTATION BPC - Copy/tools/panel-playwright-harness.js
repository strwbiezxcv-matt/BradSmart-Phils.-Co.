// Test-only Playwright Core may live in TEMP; the app remains dependency-free.
const {spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto');
exports.start=async()=>{
 const {chromium}=require(process.env.PLAYWRIGHT_CORE||path.join(os.tmpdir(),'bradsmart-panel-playwright','package'));
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'bradsmart-panel-check-')),password=crypto.randomBytes(20).toString('hex');
 const server=spawn(process.execPath,[path.resolve('server.js')],{cwd:path.resolve('.'),env:{...process.env,PORT:'0',DB_FILE:path.join(dir,'quotes.db'),ADMIN_PASSWORD:password},windowsHide:true});
 let browser;
 try{
  const base=await new Promise((resolve,reject)=>{let output='';const timer=setTimeout(()=>reject(Error('Server startup timeout')),30000);server.stdout.on('data',data=>{output+=data;const match=output.match(/Quotation server on (http:\/\/localhost:\d+)/);if(match){clearTimeout(timer);resolve(match[1]);}});server.on('error',reject);});
  browser=await chromium.launch({channel:'msedge',headless:true});const page=await browser.newPage(),errors=[];page.on('pageerror',error=>errors.push(error.message));await page.goto(base);
  const evaluate=expression=>page.evaluate(expression),script=statements=>evaluate('(async()=>{'+statements+'})()'),until=expression=>page.waitForFunction(expression),cdp=await page.context().newCDPSession(page);
  const input=async(selector,value)=>{const locator=page.locator(selector);if(await locator.evaluate(el=>el.tagName==='SELECT'))await locator.selectOption(String(value));else await locator.fill(String(value));};
  return {dir,password,base,page,evaluate,script,until,input,errors,cmd:(method,params)=>cdp.send(method,params),async close(){await browser.close();server.kill();}};
 }catch(error){await browser?.close();server.kill();throw error;}
};
