const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto'),{spawn}=require('node:child_process'),{DatabaseSync}=require('node:sqlite');
const E=require('./public/engine'),Docs=require('./public/document-defaults');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'bpc-documents-')),dbFile=path.join(dir,'quotes.db'),password=crypto.randomBytes(20).toString('hex');let server,checks=0;
async function start(legacy=false){
 const args=legacy?['-e',"eval(require('node:fs').readFileSync('seven-step-delivery/baseline/server.js','utf8'))"]:['server.js'];
 server=spawn(process.execPath,args,{cwd:__dirname,env:{...process.env,DB_FILE:dbFile,PORT:'0',ADMIN_PASSWORD:password},windowsHide:true});
 return new Promise((resolve,reject)=>{let out='',err='';const timer=setTimeout(()=>reject(Error('Server timeout '+err)),30000);server.stdout.on('data',d=>{out+=d;const m=out.match(/Quotation server on (http:\/\/localhost:\d+)/);if(m){clearTimeout(timer);resolve(m[1]);}});server.stderr.on('data',d=>err+=d);server.on('exit',code=>{clearTimeout(timer);if(!out.includes('Quotation server on'))reject(Error('Server exited '+code+' '+err));});server.on('error',reject);});
}
async function stop(){if(server?.exitCode===null){const exit=new Promise(resolve=>server.once('exit',resolve));server.kill();await exit;}}
(async()=>{
 let base=await start(true);
 async function req(method,url,body,token,status=200){const response=await fetch(base+url,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body===undefined?undefined:JSON.stringify(body)}),data=await response.json();assert.equal(response.status,status,JSON.stringify(data));checks++;return data;}
 const admin=(await req('POST','/api/login',{username:'admin',password})).token,bootOld=await req('GET','/api/bootstrap',undefined,admin);
 for(const username of ['docuser','otheruser'])await req('POST','/api/users',{username,password,role:'user'},admin);
 const user=(await req('POST','/api/login',{username:'docuser',password})).token,other=(await req('POST','/api/login',{username:'otheruser',password})).token;
 const legacy=await req('POST','/api/quotes',{uuid:crypto.randomUUID(),client_id:bootOld.clients[0].id,items:[{type:'panelboard',qty:1,input:E.workbook.defaults()}]},user);
 await stop();let db=new DatabaseSync(dbFile);
 const old4xInput={nema:'NEMA 4X ( SCREW TYPE COVER )',h:900,w:600,d:250},old4x=Number(db.prepare('INSERT INTO quotes(uuid,number,client_id,user_id,total,engine_version,cfg_hash) VALUES(?,?,?,?,?,?,?)').run(crypto.randomUUID(),'Q-2026-LEGACY4X',legacy.client_id,legacy.user_id,33260,'2.0.0','legacy-before-approved-4x-correction').lastInsertRowid);
 db.prepare('INSERT INTO quote_items(quote_id,pos,type,label,qty,input,result,unit_price) VALUES(?,1,?,?,1,?,?,?)').run(old4x,'pullbox','Saved NEMA 4X',JSON.stringify(old4xInput),JSON.stringify({price:33260}),33260);
 const oldCatalog=JSON.stringify(db.prepare('SELECT * FROM catalog ORDER BY id').all()),oldQuote=JSON.stringify(db.prepare('SELECT * FROM quotes WHERE id=?').get(legacy.id)),oldItems=JSON.stringify(db.prepare('SELECT * FROM quote_items WHERE quote_id=?').all(legacy.id));db.close();
 base=await start();db=new DatabaseSync(dbFile);const migration=db.prepare('SELECT * FROM document_migrations').get();assert.ok(fs.existsSync(migration.backup_path));checks++;
 const backup=new DatabaseSync(migration.backup_path,{readOnly:true});assert.equal(backup.prepare('PRAGMA integrity_check').get().integrity_check,'ok');assert.equal(JSON.stringify(backup.prepare('SELECT * FROM catalog ORDER BY id').all()),oldCatalog);assert.equal(JSON.stringify(backup.prepare('SELECT * FROM quotes WHERE id=?').get(legacy.id)),oldQuote);backup.close();checks+=3;
 const originalCatalog=JSON.parse(oldCatalog),standardReport=JSON.parse(db.prepare("SELECT v FROM meta WHERE k='standard_breaker_catalog_v1'").get().v);
 const standardIds=new Set(db.prepare('SELECT catalog_id FROM catalog_standard_source').all().map(row=>row.catalog_id));
 for(const original of originalCatalog.filter(row=>!standardIds.has(row.id))){
  const columns=Object.keys(original).join(',');
  assert.deepEqual({...db.prepare('SELECT '+columns+' FROM catalog WHERE id=?').get(original.id)},original);
 }
 assert.equal(db.prepare('SELECT COUNT(*) n FROM catalog_source_meta').get().n,2621);assert.equal(db.prepare('SELECT COUNT(*) n FROM catalog_source_meta WHERE source_price IS NULL').get().n,261);assert.equal(db.prepare('SELECT COUNT(*) n FROM catalog').get().n,2621+standardReport.added);assert.equal(standardIds.size,208);checks+=5;
 let boot=await req('GET','/api/v2/bootstrap',undefined,user);const missing=boot.catalog.find(b=>b.model==='A9F84332');assert.equal(missing.price,null);assert.equal(missing.net,0);assert.equal(missing.unpriced,true);assert.equal(boot.catalog.filter(b=>b.standard_source_row!=null&&b.price===null).length,9);checks+=4;
 await req('PUT','/api/reference-counter',{year:2026,next_seq:439},user,403);
 await req('PUT','/api/reference-counter',{year:2026,next_seq:439},admin);
 const saved4x=await req('GET','/api/v2/quotes/'+old4x,undefined,user);assert.equal(saved4x.total,33260);assert.equal(saved4x.items[0].unit_price,33260);checks+=2;
 const corrected4x=await req('POST','/api/v2/quotes',{uuid:crypto.randomUUID(),client_id:legacy.client_id,parent_id:old4x,revision_reason:'Apply approved source correction',items:[{type:'pullbox',qty:1,input:old4xInput}]},user);assert.equal(corrected4x.total,25990);assert.equal(db.prepare('SELECT total FROM quotes WHERE id=?').get(old4x).total,33260);assert.equal(db.prepare('SELECT unit_price FROM quote_items WHERE quote_id=?').get(old4x).unit_price,33260);checks+=3;
 await req('PUT','/api/v2/clients/'+boot.clients[0].id,{address:'Saved address',tin:'TIN-123',email:'quote@example.test',tel:'123-456'},user,403);
 await req('PUT','/api/v2/clients/'+boot.clients[0].id,{address:'Saved address',tin:'TIN-123',email:'quote@example.test',tel:'123-456'},admin);
 const payload={schema:2,uuid:crypto.randomUUID(),client_id:boot.clients[0].id,project:'Saved project',discount_pct:0,header:{quote_date:'2026-12-04',delivery_date:'2026-12-16',attn:'Client contact',delivery_address:'Site address',quotation_of:'Panel supply',note:'Saved note',validity_days:5,delivery_text:Docs.DELIVERY_TEXT,closing_note:'One Year Warranty / Supply Only'},items:[{type:'panelboard',qty:1,input:{...E.workbook.defaults(),designation:'2PB (2F)',unit:'assy'}}]};
 for(const delivery_date of ['2026-12-03','2026-12-32']){
  await req('POST','/api/v2/quotes',{...payload,header:{...payload.header,delivery_date}},user,400);
 }
 const original=await req('POST','/api/v2/quotes',payload,user);assert.equal(original.header.ref_no,'2026-439');assert.equal(original.header.rev_no,0);assert.equal(original.total,8855);assert.equal(original.client_details.tin,'TIN-123');assert.equal(original.header.attn,'Client contact');checks+=5;
 const clause='Delivery shall be made within Eight (8) working days from the date of purchase order and receipt of advance payment.';
 assert.equal(original.header.delivery_date,'2026-12-16');
 assert.equal(original.header.delivery_days,8);
 assert.equal(original.header.delivery_clause,clause);
 assert.equal(require('./public/pdf').normalized(original).terms[3],'4. Delivery Timeline: '+clause);checks++;
 assert.equal(Docs.deliveryTimeline({delivery_text:'Manual delivery'}),'Manual delivery');
 assert.equal(Docs.businessDaysBetween('2026-12-04','2026-12-05'),0);checks+=5;
 db.prepare('INSERT INTO reference_counter(year,next_seq) VALUES(?,?)').run(2027,2035);
 const issuedId=Number(db.prepare('INSERT INTO quotes(uuid,number,client_id,user_id,total,engine_version,cfg_hash) VALUES(?,?,?,?,?,?,?)')
  .run(crypto.randomUUID(),'Q-2027-CARRIED',original.client_id,original.user_id,original.total,original.engine_version,original.cfg_hash).lastInsertRowid);
 db.prepare('INSERT INTO quote_header(quote_id,ref_no,root_id,quote_date,client_snapshot,document_snapshot,created_by,delivery_date,delivery_days) VALUES(?,?,?,?,?,?,?,?,?)')
  .run(issuedId,'2027-2034',issuedId,'2027-01-04',JSON.stringify(original.client_details),JSON.stringify(original.document_settings),original.user_id,'2027-01-06',2);
 assert.equal((await req('GET','/api/reference-counter?year=2027',undefined,admin)).next_seq,1);checks++;
 const newYear={...payload,header:{...payload.header,quote_date:'2027-01-04',delivery_date:'2027-01-04'}};
 const nextYear=await req('POST','/api/v2/quotes',{...newYear,uuid:crypto.randomUUID()},user);
 assert.equal(nextYear.header.ref_no,'2027-001');assert.equal(nextYear.header.delivery_days,0);
 const second=await req('POST','/api/v2/quotes',{...newYear,uuid:crypto.randomUUID(),header:{...newYear.header,delivery_date:''}},user);
 assert.equal(second.header.ref_no,'2027-002');assert.equal(second.header.delivery_date,null);
 assert.equal((await req('GET','/api/reference-counter?year=2027',undefined,admin)).next_seq,3);checks+=5;
 await req('PUT','/api/reference-counter',{year:2027,next_seq:2},admin,409);
 await req('PUT','/api/reference-counter',{year:2027,next_seq:2034},admin,409);
 const previouslyIssued=await req('GET','/api/v2/quotes/'+issuedId,undefined,user);
 assert.equal(previouslyIssued.header.ref_no,'2027-2034');
 assert.match(Docs.termsFor(previouslyIssued.header,previouslyIssued.document_settings,true)[3],/Expected delivery on January 6, 2027 \(2 working days/);checks+=2;
 const originalRows=JSON.stringify(db.prepare('SELECT * FROM quotes WHERE id=?').get(original.id)),originalLines=JSON.stringify(db.prepare('SELECT * FROM quote_items WHERE quote_id=?').all(original.id));
 const dup=await req('POST','/api/v2/quotes',{...payload,items:[]},user);assert.equal(dup.id,original.id);checks++;await req('POST','/api/v2/quotes',payload,other,404);
 const settings=await req('GET','/api/document-settings',undefined,user);settings.form_code='BPC-SALES26 - F001';await req('PUT','/api/document-settings',settings,user,403);
 const changed=structuredClone(settings);changed.terms[1]='2. Payment Terms: saved new payment terms.';await req('PUT','/api/document-settings',changed,admin);
 const frozen=await req('GET','/api/v2/quotes/'+original.id,undefined,user);assert.deepEqual(frozen.document_settings,original.document_settings);checks++;
 const png=structuredClone(settings);png.images.leftBadge={mime:'image/png',data:'AAAA',width:1,height:1};await req('PUT','/api/document-settings',png,admin,400);
 const img=structuredClone(settings);img.images.leftBadge={mime:'image/jpeg',data:fs.readFileSync('public/brand.jpg').toString('base64'),width:1,height:1};const uploaded=await req('PUT','/api/document-settings',img,admin);assert.equal(uploaded.images.leftBadge.width,673);assert.equal(uploaded.images.leftBadge.height,159);checks+=2;
 const incomplete=structuredClone(img);incomplete.images.leftBadge.data=fs.readFileSync('public/brand.jpg').subarray(0,-2).toString('base64');await req('PUT','/api/document-settings',incomplete,admin,400);
 await req('PUT','/api/document-settings',settings,admin);
 const revBody={...payload,uuid:crypto.randomUUID(),parent_id:original.id,parent_uuid:original.uuid,revision_reason:'Client changed quantity',items:payload.items.map(i=>({...i,qty:2})),discount_pct:10};
 await req('POST','/api/v2/quotes',{...revBody,revision_reason:''},user,400);
 const rev1=await req('POST','/api/v2/quotes',revBody,user);assert.equal(rev1.header.ref_no,original.header.ref_no);assert.equal(rev1.header.rev_no,1);assert.equal(rev1.total,15939);assert.equal(rev1.parent_id,original.id);assert.equal(rev1.items[0].input.document_line_id,original.items[0].input.document_line_id);checks+=5;
 const cfg=structuredClone(boot.cfg);cfg.pnl.paint+=0.1;await req('PUT','/api/config',{pricing:cfg},admin);
 const rev2=await req('POST','/api/v2/quotes',{...revBody,uuid:crypto.randomUUID(),parent_id:rev1.id,parent_uuid:rev1.uuid,revision_reason:'Second revision'},user);assert.equal(rev2.header.rev_no,2);assert.notEqual(rev2.cfg_hash,rev1.cfg_hash);assert.notEqual(rev2.total,rev1.total);checks+=3;
 const comparison=await req('GET',`/api/v2/quotes/${original.id}/compare/${rev2.id}`,undefined,user);assert.equal(comparison.total_difference,rev2.total-original.total);assert.ok(comparison.lines[0].changes.includes('qty'));assert.ok(comparison.lines[0].changes.includes('unit_price'));checks+=3;
 await req('GET','/api/v2/quotes/'+original.id,undefined,other,404);await req('GET',`/api/v2/quotes/${original.id}/revisions`,undefined,other,404);await req('POST','/api/v2/quotes',{...revBody,uuid:crypto.randomUUID(),parent_id:rev2.id,parent_uuid:rev2.uuid},other,404);
 await req('POST','/api/v2/quotes',{...revBody,uuid:crypto.randomUUID()},user,409);
 await req('POST','/api/quotes',{...revBody,uuid:crypto.randomUUID()},user,409);
 const concurrent=[0,1].map(n=>({...revBody,uuid:crypto.randomUUID(),parent_id:rev2.id,parent_uuid:rev2.uuid,revision_reason:'Concurrent '+n}));
 const results=await Promise.all(concurrent.map(body=>fetch(base+'/api/v2/quotes',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+user},body:JSON.stringify(body)})));assert.deepEqual(results.map(r=>r.status).sort(),[200,409]);checks++;
 const latest=(await req('GET',`/api/v2/quotes/${original.id}/revisions`,undefined,user)).revisions.at(-1);assert.equal(latest.header.rev_no,3);checks++;
 const adminRev=await req('POST','/api/v2/quotes',{...revBody,uuid:crypto.randomUUID(),parent_id:latest.id,parent_uuid:latest.uuid,revision_reason:'Administrator revision'},admin);assert.equal(adminRev.user_id,original.user_id);assert.equal(adminRev.author,'admin');checks+=2;await req('GET','/api/v2/quotes/'+adminRev.id,undefined,user);
 const missingBody={...payload,uuid:crypto.randomUUID(),items:[{type:'panelboard',qty:1,input:{...E.workbook.defaults(),branches:[{catalog_id:missing.id,model:missing.model,qty:1}]}}]};
 await req('POST','/api/v2/quotes',missingBody,user,400);const unpriced=await req('POST','/api/v2/quotes',{...missingBody,confirm_unpriced:true},user);assert.equal(unpriced.items[0].input.branches[0].net,0);checks++;
 await req('POST','/api/v2/quotes',{...payload,uuid:crypto.randomUUID(),items:[{...payload.items[0],input:{...payload.items[0].input,branches:Array(19).fill(null)}}]},user,400);
 await req('POST','/api/v2/quotes',{...payload,uuid:crypto.randomUUID(),parent_uuid:crypto.randomUUID(),revision_reason:'Offline parent not synced'},user,409);
 await req('PUT','/api/v2/catalog/'+missing.id,{price:1000},user,403);boot=await req('PUT','/api/v2/catalog/'+missing.id,{price:1000},admin);assert.equal(boot.catalog.find(b=>b.id===missing.id).unpriced,false);assert.equal(boot.catalog.find(b=>b.id===missing.id).net,1120);checks+=2;
 await req('POST','/api/quotes/'+original.id+'/status',{status:'Approved'},admin);const statuses=await req('GET','/api/quote-statuses',undefined,user);assert.equal(statuses.find(s=>s.quote_id===original.id).status,'Approved');assert.equal(statuses.find(s=>s.quote_id===adminRev.id).status,'Pending');checks+=2;
 assert.equal(JSON.stringify(db.prepare('SELECT * FROM quotes WHERE id=?').get(original.id)),originalRows);assert.equal(JSON.stringify(db.prepare('SELECT * FROM quote_items WHERE quote_id=?').all(original.id)),originalLines);assert.equal(JSON.stringify(db.prepare('SELECT * FROM quotes WHERE id=?').get(legacy.id)),oldQuote);assert.equal(JSON.stringify(db.prepare('SELECT * FROM quote_items WHERE quote_id=?').all(legacy.id)),oldItems);checks+=4;
 for(const sql of ['UPDATE quotes SET total=total','UPDATE quote_items SET qty=qty','DELETE FROM quotes','DELETE FROM quote_items','UPDATE quote_header SET attn=attn','DELETE FROM quote_header']){assert.throws(()=>db.exec(sql),/immutable/);checks++;}
 const twoLines=await req('POST','/api/v2/quotes',{...payload,uuid:crypto.randomUUID(),items:[{...payload.items[0],input:{...payload.items[0].input,name:'Removed panel'}},{...payload.items[0],input:{...payload.items[0].input,name:'Retained panel'}}]},user);
 const edited=await req('POST','/api/v2/quotes',{...payload,uuid:crypto.randomUUID(),parent_id:twoLines.id,revision_reason:'Remove first panel and add another',items:[twoLines.items[1],{...payload.items[0],input:{...payload.items[0].input,name:'New panel',document_line_id:crypto.randomUUID()}}]},user);
 const lineDiff=await req('GET',`/api/v2/quotes/${twoLines.id}/compare/${edited.id}`,undefined,user);assert.deepEqual(lineDiff.lines.map(l=>l.kind).sort(),['added','removed','unchanged']);checks++;
 assert.equal(db.prepare("SELECT COUNT(*) n FROM audit WHERE action='quote.revise'").get().n,6);checks++;
 const count=db.prepare('SELECT COUNT(*) n FROM catalog').get().n,backups=fs.readdirSync(dir).filter(n=>n.includes('before-documents')).length;db.close();await stop();base=await start();db=new DatabaseSync(dbFile);assert.equal(db.prepare('SELECT COUNT(*) n FROM catalog').get().n,count);assert.equal(fs.readdirSync(dir).filter(n=>n.includes('before-documents')).length,backups);db.close();checks+=2;
 const routes=file=>[...fs.readFileSync(file,'utf8').matchAll(/on\(\s*'([A-Z]+)'\s*,\s*'(\/api\/[^']+)'/g)].map(match=>match[1]+' '+match[2]);
 assert.ok(routes('seven-step-delivery/baseline/server.js').every(route=>routes('server.js').includes(route)));checks++;
 const result={checks,fullCatalog:count,missingListPrices:261,unpricedListEntries:boot.catalog.filter(b=>b.price===null).length,revisions:6,concurrentConflict:true,stableLineComparison:true,consistentBackup:true,originalRecordsImmutable:true,saved4xPricePreserved:true,revision4xSourcePriceCorrect:true,migrationIdempotent:true,originalRoutesPresent:true};fs.mkdirSync('seven-step-delivery',{recursive:true});fs.writeFileSync('seven-step-delivery/api-results.json',JSON.stringify(result,null,2));console.log('PASS: '+checks+' document, catalog, snapshot, revision, concurrency, ownership, migration and route checks.');
})().catch(error=>{console.error(error);process.exitCode=1;}).finally(stop);
