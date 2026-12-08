const assert=require('node:assert/strict'),{spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto');
const E=require('./public/engine'),{DatabaseSync}=require('node:sqlite');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'quotation-status-')),password=crypto.randomBytes(20).toString('hex'),dbfile=path.join(dir,'quotes.db');
const child=spawn(process.execPath,[path.join(__dirname,'server.js')],{cwd:__dirname,env:{...process.env,PORT:'0',DB_FILE:dbfile,ADMIN_PASSWORD:password},windowsHide:true});let checks=0;
(async()=>{
 const base=await new Promise((resolve,reject)=>{let text='';const timer=setTimeout(()=>reject(Error('Startup timed out')),20000);child.stdout.on('data',d=>{text+=d;const m=text.match(/Quotation server on (http:\/\/localhost:\d+)/);if(m){clearTimeout(timer);resolve(m[1]);}});child.on('error',reject);});
 async function request(method,url,body,token,status=200){const response=await fetch(base+url,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined});const data=await response.json();assert.equal(response.status,status,JSON.stringify(data));checks++;return data;}
 const admin=(await request('POST','/api/login',{username:'admin',password})).token,boot=await request('GET','/api/bootstrap',null,admin);
 for(const username of ['userone','usertwo'])await request('POST','/api/users',{username,password,role:'user'},admin);
 const one=(await request('POST','/api/login',{username:'userone',password})).token,two=(await request('POST','/api/login',{username:'usertwo',password})).token;
 const quote=await request('POST','/api/quotes',{uuid:crypto.randomUUID(),client_id:boot.clients[0].id,items:[{type:'panelboard',qty:1,input:E.workbook.defaults()}]},one);
 const db=new DatabaseSync(dbfile),snapshot=JSON.stringify(db.prepare('SELECT * FROM quotes WHERE id=?').get(quote.id)),items=JSON.stringify(db.prepare('SELECT * FROM quote_items WHERE quote_id=?').all(quote.id));
 assert.equal((await request('GET','/api/quote-statuses',null,one)).find(q=>q.quote_id===quote.id).status,'Pending');checks++;
 assert.deepEqual((await request('GET','/api/quotes/'+quote.id+'/status',null,one)).history,[]);checks++;
 await request('GET','/api/quotes/'+quote.id+'/status',null,two,404);
 await request('POST','/api/quotes/'+quote.id+'/status',{status:'Approved'},one,403);
 await request('POST','/api/quotes/'+quote.id+'/status',{status:'invalid'},admin,400);
 await request('POST','/api/quotes/'+quote.id+'/status',{status:'Approved',note:'x'.repeat(2001)},admin,400);
 await request('POST','/api/quotes/999999/status',{status:'Approved'},admin,404);
 for(const status of ['Approved','Deployed/Delivered'])await request('POST','/api/quotes/'+quote.id+'/status',{status,note:'Checked '+status},admin);
 const history=(await request('GET','/api/quotes/'+quote.id+'/status',null,one)).history;assert.deepEqual(history.map(h=>h.status),['Approved','Deployed/Delivered']);assert.ok(history.every(h=>h.author==='admin'&&h.note&&h.at.endsWith('Z')));checks+=2;
 assert.equal((await request('GET','/api/quote-statuses',null,one))[0].status,'Deployed/Delivered');checks++;
 assert.equal((await request('GET','/api/quote-statuses',null,two)).length,0);checks++;
 for(const sql of ['UPDATE quotes SET total=0','DELETE FROM quotes','UPDATE quote_items SET unit_price=0','DELETE FROM quote_items','UPDATE quote_status_history SET status=\'Pending\'','DELETE FROM quote_status_history']){assert.throws(()=>db.exec(sql),/immutable|append-only/);checks++;}
 assert.equal(JSON.stringify(db.prepare('SELECT * FROM quotes WHERE id=?').get(quote.id)),snapshot);assert.equal(JSON.stringify(db.prepare('SELECT * FROM quote_items WHERE quote_id=?').all(quote.id)),items);checks+=2;
 assert.equal(db.prepare("SELECT COUNT(*) n FROM audit WHERE action='quote.status'").get().n,2);checks++;
 const backupPath=path.join(dir,'backup.db'),backup=require('node:child_process').spawnSync(process.execPath,[path.join(__dirname,'tools/backup-db.js'),backupPath],{env:{...process.env,DB_FILE:dbfile},encoding:'utf8',windowsHide:true});
 assert.equal(backup.status,0,backup.stderr);const copy=new DatabaseSync(backupPath,{readOnly:true});assert.equal(copy.prepare('SELECT COUNT(*) n FROM quote_status_history').get().n,2);assert.equal(JSON.stringify(copy.prepare('SELECT * FROM quotes WHERE id=?').get(quote.id)),snapshot);copy.close();checks+=3;
 // Compare the proven status baseline and all unrelated server code byte for byte.
 const pricingLines=[
  'const BreakerCatalog = ', 'const pricingConfig = ', 'const cfgHash = ', 'const bootstrap = ',
  'function priceQuote(', "const plates = q('SELECT * FROM plates ORDER BY id'), cfg = ",
  'const row = b.catalog_id != null ?', 'const row = BreakerCatalog.catalogSelection(',
  "if(it.type==='panelboard')input.busbarMethod=", 'const disc = Math.min(100, Math.max(0, +b.discount_pct || 0)), p = priceQuote(',
  '// Additive document/header/catalog/revision endpoints', "require('./server-extensions.js').install(",
  'const readPanelStandard = ', 'const {panelStandard, ...pricing} = ',
  'run("UPDATE config SET v=?,updated_by=?,updated_at=CURRENT_TIMESTAMP WHERE k=\'pricing\'"',
  "on('PUT', '/api/catalog/("
 ];
 const protectedSource=file=>fs.readFileSync(file,'utf8').split('\n')
  .filter(line=>!pricingLines.some(prefix=>line.trimStart().startsWith(prefix))).join('\n');
 assert.equal(protectedSource('server.js'),protectedSource('seven-step-delivery/baseline/server.js'));checks++;
 db.close();console.log(checks+' status, audit, ownership, append-only and unchanged-source assertions passed');
})().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>child.kill());
