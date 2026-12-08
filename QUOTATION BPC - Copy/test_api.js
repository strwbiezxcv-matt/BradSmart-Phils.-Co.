const assert=require('node:assert/strict'),{spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto');
const E=require('./public/engine');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'quotation-test-')),password=crypto.randomBytes(20).toString('hex');
const child=spawn(process.execPath,[path.join(__dirname,'server.js')],{cwd:__dirname,env:{...process.env,PORT:'0',DB_FILE:path.join(tmp,'quotes.db'),ADMIN_PASSWORD:password},windowsHide:true,stdio:['ignore','pipe','pipe']});
let checks=0;
(async()=>{
 let stderr='';child.stderr.on('data',d=>stderr+=d);
 const base=await new Promise((resolve,reject)=>{let output='';const t=setTimeout(()=>reject(Error('Server startup timed out '+stderr)),15000);child.stdout.on('data',d=>{output+=d;const m=output.match(/Quotation server on (http:\/\/localhost:\d+)/);if(m){clearTimeout(t);resolve(m[1]);}});child.on('exit',code=>{clearTimeout(t);reject(Error('Server exited '+code+' '+stderr));});});
 async function api(method,url,body,token,status=200){const r=await fetch(base+url,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined});const json=await r.json();assert.equal(r.status,status,JSON.stringify(json));checks++;return json;}
 await api('GET','/api/bootstrap',null,null,401);
 const admin=await api('POST','/api/login',{username:'admin',password}),token=admin.token;
 const boot=await api('GET','/api/bootstrap',null,token);assert.ok(boot.clients.length);checks++;
 await api('POST','/api/users',{username:'tester',password,role:'user'},token);
 const user=(await api('POST','/api/login',{username:'tester',password})).token;
 await api('PUT','/api/config',{pricing:{}},user,403);
 const standard=await api('GET','/api/panel-standard',null,token);
 assert.equal(standard.busbarStandard.length,17);
 assert.equal(standard.panelClearances.length,5);checks+=2;
 await api('GET','/api/panel-standard',null,user,403);
 await api('PUT','/api/panel-standard',standard,user,403);
 const invalid=structuredClone(standard);
 invalid.panelClearances[0].offset=invalid.panelClearances[0].branch_breaker_to_breaker;
 await api('PUT','/api/panel-standard',invalid,token,400);
 const revisedStandard=structuredClone(standard);
 revisedStandard.busbarStandard[0].contingency+=5;
 const updatedStandard=await api('PUT','/api/panel-standard',revisedStandard,token);
 assert.equal(updatedStandard.busbarStandard[0].total_length,standard.busbarStandard[0].total_length+5);
 const afterStandard=await api('GET','/api/bootstrap',null,user);
 assert.deepEqual(afterStandard.cfg.panelStandard,updatedStandard);
 assert.notEqual(afterStandard.cfgHash,boot.cfgHash);checks+=3;
 assert.ok((await api('GET','/api/audit',null,token)).some(row=>row.action==='panel_standard.update'));checks++;
 await api('PUT','/api/panel-standard',standard,token);
 await api('PUT','/api/config',{pricing:{workbook:{MCP:{D30:{formula:'process.exit()'}}}}},token,400);
 const inputs=E.workbook.PROFILES.map(profile=>({type:'panelboard',qty:1,input:E.workbook.defaults(profile)}));
 inputs.push({type:'cabletray',qty:2,input:E.workbook.cableDefaults()},{type:'breakerBusbar',qty:1,input:E.workbook.gutterDefaults()});
 const uuid=crypto.randomUUID(),body={uuid,client_id:boot.clients[0].id,items:inputs};
 const saved=await api('POST','/api/quotes',body,user);assert.equal(saved.items.length,6);checks++;
 for(let j=0;j<inputs.length;j++){const r=E.priceItem(inputs[j],boot.plates,boot.cfg);assert.equal(saved.items[j].unit_price,r.price);assert.ok(saved.items[j].result.formalText);checks+=2;}
 assert.equal(saved.items[0].result.busbarMethod,'standard');checks++;
 for(const row of saved.items.slice(1,4)){
  assert.equal(row.input.busbarMethod,'legacy');
  assert.equal(row.result.busbarMethod,'legacy');checks+=2;
 }
 const main=boot.catalog.find(row=>row.standard_family==='MCB 63AF'&&row.pole===3&&!row.unpriced);
 const branch=boot.catalog.find(row=>row.standard_family==='MCB 63AF'&&row.pole===1&&!row.unpriced);
 const panel={type:'panelboard',qty:1,input:{...E.workbook.defaults(),busbarMethod:'legacy',main:{catalog_id:main.id},branches:[{catalog_id:branch.id,qty:10}]}};
 const old=await api('POST','/api/quotes',{...body,uuid:crypto.randomUUID(),items:[panel]},user);
 const revision=await api('POST','/api/v2/quotes',{...body,uuid:crypto.randomUUID(),parent_id:old.id,revision_reason:'Apply panel standard',items:[panel]},user);
 assert.equal(old.items[0].result.busbarMethod,'legacy');
 assert.equal(revision.items[0].result.busbarMethod,'standard');
 assert.equal(revision.items[0].result.layers,5);
 assert.notEqual(revision.total,old.total);
 assert.deepEqual((await api('GET','/api/quotes/'+old.id,null,user)).items,old.items);checks+=5;
 const comparison=await api('GET',`/api/v2/quotes/${old.id}/compare/${revision.id}`,null,user);
 assert.equal(comparison.total_difference,revision.total-old.total);checks++;
 const customPanel={...panel,input:{...panel.input,busbarMethod:'standard',hingeType:'screw',
  customAccessories:[{name:'Door stop',qty:2,unitPrice:125}],
  branches:[{catalog_id:main.id,qty:1},{catalog_id:branch.id,qty:1}]}};
 const trayWithOldDraftInputs={type:'cabletray',qty:1,input:{...E.workbook.cableDefaults(),
  paintColor:'RAL 7035',paintPackPrice:600,paintPackKg:2}};
 const customQuote=await api('POST','/api/quotes',{...body,uuid:crypto.randomUUID(),items:[customPanel,trayWithOldDraftInputs]},user);
 const [savedPanel,savedTray]=customQuote.items;
 assert.equal(savedPanel.result.layers,2);
 assert.equal(savedPanel.result.breakdown.find(row=>row.source==='BRADSMART!E43').quantity,2);
 assert.equal(savedPanel.result.breakdown.find(row=>row.label==='Door stop').amount,250);
 assert.equal(savedTray.result.paint,undefined);
 assert.equal(savedTray.unit_price,saved.items[4].unit_price);
 checks+=5;
 assert.equal((await api('POST','/api/quotes',body,user)).id,saved.id);checks++;
 const pricing=structuredClone(boot.cfg);pricing.workbook={LCP:{D30:1.6}};
 const changed=await api('PUT','/api/config',{pricing},token);assert.notEqual(changed.cfgHash,boot.cfgHash);checks++;
 assert.equal((await api('GET','/api/quotes/'+saved.id,null,user)).total,saved.total);checks++;
 const breaker=boot.catalog.find(c=>c.net>0&&c.busbar>0),input={...E.workbook.defaults(),main:{catalog_id:breaker.id,model:breaker.model,net:0,qty:1}};
 const repriced=await api('POST','/api/quotes',{...body,uuid:crypto.randomUUID(),items:[{type:'panelboard',qty:1,input}]},user);assert.equal(repriced.items[0].input.main.net,breaker.net);checks++;
 await api('POST','/api/quotes',{...body,uuid:crypto.randomUUID(),items:[{type:'cabletray',qty:0,input:E.workbook.cableDefaults()}]},user,400);
 await api('POST','/api/users',{username:'otheruser',password,role:'user'},token);
 const other=(await api('POST','/api/login',{username:'otheruser',password})).token;
 await api('GET','/api/quotes/'+saved.id,null,other,404);
 await api('POST','/api/quotes',{...body,uuid:crypto.randomUUID(),parent_id:saved.id},other,404);
 // Saved snapshots are immutable at the SQL layer as well.
 const {DatabaseSync}=require('node:sqlite'),db=new DatabaseSync(path.join(tmp,'quotes.db'));
 assert.throws(()=>db.exec('UPDATE quotes SET total=0 WHERE id='+saved.id));assert.throws(()=>db.exec('DELETE FROM quote_items WHERE quote_id='+saved.id));checks+=2;db.close();
 console.log(`${checks} API assertions passed`);
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{child.kill();});
