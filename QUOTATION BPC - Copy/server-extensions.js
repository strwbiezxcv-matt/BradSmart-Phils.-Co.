'use strict';
// Additive quotation documents/revisions. Original endpoints and immutable
// quotation tables are deliberately left in server.js without replacement.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const Docs=require('./public/document-defaults');
const BreakerCatalog=require('./breaker-standard-catalog');

function install(c){
 const {db,DB_FILE,on,q,q1,run,tx,audit,bootstrap,priceQuote,getQuote,cfgHash,httpErr,Engine}=c;
 const today=()=>{const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Manila',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());return ['year','month','day'].map(k=>parts.find(p=>p.type===k).value).join('-');};
 const parse=(value,fallback)=>{try{return JSON.parse(value);}catch{return fallback;}};
 const clean=(value,name,limit=4000)=>{if(value==null)return '';if(typeof value!=='string'||value.length>limit)throw httpErr(400,name+' must be text of at most '+limit+' characters');return value;};
 const defaults=()=>structuredClone(Docs.DEFAULT_HEADER||{});
 const settings=()=>Docs.settings(parse(q1('SELECT value FROM document_settings WHERE id=1')?.value,null));
 function sourceCatalog(){
  const data=JSON.parse(fs.readFileSync(path.join(__dirname,'catalog-additions.json'),'utf8'));
  if(data.sourceHash!==Engine.workbook.sourceHash)throw Error('Pricing workbook and breaker catalog source hashes differ');
  return data.catalog;
 }
 const sourceBreakerUnpriced=row=>row.price===null||(row.price===0&&row.net===0);
 function addSourceBreaker(row,seq){
  return Number(run('INSERT INTO catalog(seq,section,pole,atf,h,w,d,model,kaic240,kaic480,price,mult,net,busbar,lugs,type) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
   seq,row.section,row.pole,row.atf,row.h,row.w,row.d,row.model,row.kaic240,row.kaic480,row.price??0,row.mult,row.net??0,row.busbar,row.lugs,row.type).lastInsertRowid);
 }
 function linkSourceBreaker(id,row){
  run('INSERT INTO catalog_source_meta(catalog_id,source_row,source_price,unpriced) VALUES(?,?,?,?)',id,row.source_row,row.price,Number(sourceBreakerUnpriced(row)));
 }
 function migrate(){
  if(q1("SELECT v FROM meta WHERE k='seven_steps_schema_v1'"))return;
  tx(()=>{
   if(q1("SELECT v FROM meta WHERE k='seven_steps_schema_v1'"))return;
   const backup=path.join(path.dirname(DB_FILE),path.basename(DB_FILE)+'.before-documents-'+new Date().toISOString().replace(/[:.]/g,'-')+'-'+crypto.randomBytes(3).toString('hex')+'.db');
   require('./migrate').backupDatabase(DB_FILE,backup);
   db.exec(`CREATE TABLE IF NOT EXISTS quote_header(
    quote_id INTEGER PRIMARY KEY REFERENCES quotes(id),ref_no TEXT NOT NULL,root_id INTEGER NOT NULL REFERENCES quotes(id),rev_no INTEGER NOT NULL DEFAULT 0,
    revision_reason TEXT NOT NULL DEFAULT '',attn TEXT NOT NULL DEFAULT '',delivery_address TEXT NOT NULL DEFAULT '',quotation_of TEXT NOT NULL DEFAULT '',note TEXT NOT NULL DEFAULT '',
    delivery_text TEXT NOT NULL DEFAULT '',validity_days INTEGER NOT NULL DEFAULT 5,closing_note TEXT NOT NULL DEFAULT '',quote_date TEXT NOT NULL,
    client_snapshot TEXT NOT NULL,document_snapshot TEXT NOT NULL,created_by INTEGER NOT NULL REFERENCES users(id));
    CREATE INDEX IF NOT EXISTS quote_header_root ON quote_header(root_id,rev_no);
    CREATE UNIQUE INDEX IF NOT EXISTS quote_header_revision ON quote_header(root_id,rev_no);
    CREATE TRIGGER IF NOT EXISTS quote_header_no_update BEFORE UPDATE ON quote_header BEGIN SELECT RAISE(ABORT,'quote headers are immutable; create a revision'); END;
    CREATE TRIGGER IF NOT EXISTS quote_header_no_delete BEFORE DELETE ON quote_header BEGIN SELECT RAISE(ABORT,'quote headers are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS quote_revision_latest BEFORE INSERT ON quotes WHEN NEW.parent_id IS NOT NULL BEGIN
     SELECT CASE WHEN NEW.parent_id != (
      WITH RECURSIVE ancestors(id,parent_id) AS (
       SELECT id,parent_id FROM quotes WHERE id=NEW.parent_id UNION ALL SELECT p.id,p.parent_id FROM quotes p JOIN ancestors a ON p.id=a.parent_id),
      chain(id) AS (SELECT id FROM ancestors WHERE parent_id IS NULL UNION ALL SELECT q.id FROM quotes q JOIN chain p ON q.parent_id=p.id)
      SELECT MAX(id) FROM chain) THEN RAISE(ABORT,'A newer revision exists; load the latest quotation') END;
    END;
    CREATE TABLE IF NOT EXISTS document_settings(id INTEGER PRIMARY KEY CHECK(id=1),value TEXT NOT NULL,updated_by INTEGER REFERENCES users(id),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
    CREATE TABLE IF NOT EXISTS reference_counter(year INTEGER PRIMARY KEY,next_seq INTEGER NOT NULL CHECK(next_seq>0));
    CREATE TABLE IF NOT EXISTS catalog_source_meta(catalog_id INTEGER PRIMARY KEY REFERENCES catalog(id),source_row INTEGER NOT NULL UNIQUE,source_price REAL,unpriced INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS document_migrations(version INTEGER PRIMARY KEY,backup_path TEXT NOT NULL,applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);`);
   const columns=new Set(q("PRAGMA table_info('clients')").map(r=>r.name));
   for(const field of ['tin','email','tel'])if(!columns.has(field))db.exec('ALTER TABLE clients ADD COLUMN '+field+" TEXT NOT NULL DEFAULT ''");
   const all=sourceCatalog();
   const seeds=JSON.parse(fs.readFileSync(path.join(__dirname,'seed.json'),'utf8')).catalog;
   const existing=q('SELECT * FROM catalog ORDER BY seq,id'),used=new Set();let pricedIndex=0,seq=existing.reduce((n,r)=>Math.max(n,r.seq),0),added=0;
   const same=(a,b)=>a&&String(a.model).trim()===String(b.model).trim()&&a.pole===b.pole&&String(a.atf||'').trim()===String(b.atf||'').trim();
   const seededIds=new Set(seeds.map(s=>existing.find(r=>r.seq===s.seq&&same(r,s))?.id).filter(Boolean));
   for(const source of all){
    let row;
    if(source.price!==null){const seed=seeds[pricedIndex++];row=existing.find(r=>!used.has(r.id)&&r.seq===seed?.seq&&same(r,source));}
    if(!row)row=existing.find(r=>!used.has(r.id)&&(source.price!==null||!seededIds.has(r.id))&&same(r,source)&&r.h===source.h&&r.w===source.w&&r.d===source.d);
    if(!row){
     // Legacy price/net are NOT NULL. The source's absent list price is retained
     // as NULL in the additive metadata; source Q evaluates to 0 for these rows.
     row={id:addSourceBreaker(source,++seq)};added++;
    }
    used.add(row.id);
    linkSourceBreaker(row.id,source);
   }
   run('INSERT INTO document_migrations(version,backup_path) VALUES(1,?)',backup);
   run("INSERT INTO meta(k,v) VALUES('seven_steps_schema_v1',?)",JSON.stringify({catalogAdded:added,sourceRows:all.length}));
   console.log('Document migration: consistent backup '+backup+'; added '+added+' missing catalog rows; existing catalog rows unchanged.');
  });
 }
 migrate();
 function refreshWorkbookPricing(){
  const key='workbook_pricing_2026_08_12';
  if(q1('SELECT 1 FROM meta WHERE k=?',key))return;
  tx(()=>{
   if(q1('SELECT 1 FROM meta WHERE k=?',key))return;
   const rows=sourceCatalog(),mapped=new Map(q('SELECT source_row,unpriced FROM catalog_source_meta').map(row=>[row.source_row,row]));
   // The former import ended at BRADSMART row 2946. Keep every existing ID.
   const additions=rows.filter(row=>row.source_row>2946&&!mapped.has(row.source_row));
   const flags=rows.filter(row=>mapped.get(row.source_row)?.unpriced===0&&sourceBreakerUnpriced(row));
   const pricing=JSON.parse(q1("SELECT v FROM config WHERE k='pricing'").v);
   const commissionUpdated=pricing.pnl?.commDiv===0.75;
   if(commissionUpdated)pricing.pnl.commDiv=Engine.DEFAULT_CFG.pnl.commDiv;
   if(additions.length||flags.length||commissionUpdated){
    const backup=path.join(path.dirname(DB_FILE),path.basename(DB_FILE)+'.before-workbook-pricing-'+crypto.randomUUID()+'.db');
    require('./migrate').backupDatabase(DB_FILE,backup);
    let seq=q1('SELECT COALESCE(MAX(seq),0) AS seq FROM catalog').seq;
    for(const row of additions)linkSourceBreaker(addSourceBreaker(row,++seq),row);
    for(const row of flags)run('UPDATE catalog_source_meta SET unpriced=1 WHERE source_row=?',row.source_row);
    if(commissionUpdated)run("UPDATE config SET v=?,updated_at=CURRENT_TIMESTAMP WHERE k='pricing'",JSON.stringify(pricing));
    audit(null,'workbook.pricing.refresh',{source:Engine.workbook.Data.source,sha256:Engine.workbook.sourceHash,addedBreakers:additions.length,updatedUnpricedFlags:flags.length,commissionUpdated,backup});
    console.log('Workbook pricing backup: '+backup);
   }
   run('INSERT INTO meta(k,v) VALUES(?,?)',key,Engine.workbook.sourceHash);
  });
 }
 refreshWorkbookPricing();
 BreakerCatalog.migration(c,require('./panel_standard_data.json'));
 tx(()=>{
  const columns=new Set(q('PRAGMA table_info(quote_header)').map(column=>column.name));
  if(!columns.has('delivery_date'))db.exec('ALTER TABLE quote_header ADD COLUMN delivery_date TEXT');
  if(!columns.has('delivery_days'))db.exec('ALTER TABLE quote_header ADD COLUMN delivery_days INTEGER CHECK(delivery_days >= 0)');
  if(!columns.has('delivery_clause'))db.exec('ALTER TABLE quote_header ADD COLUMN delivery_clause TEXT');
  db.exec('CREATE TABLE IF NOT EXISTS yearly_reference_counter (year INTEGER PRIMARY KEY, next_seq INTEGER NOT NULL CHECK(next_seq > 0))');
 });
 const catalog=()=>BreakerCatalog.catalogRows(q,true);
 function issuedSequences(year){
  const prefix=String(year).padStart(4,'0')+'-';
  const rows=q('SELECT ref_no FROM quote_header WHERE rev_no=0 AND ref_no LIKE ?',prefix+'%');
  return new Set(rows.map(({ref_no})=>ref_no.slice(prefix.length)).filter(suffix=>/^\d+$/.test(suffix)).map(Number));
 }
 function counter(year){
  year=Number(year)||Number(today().slice(0,4));
  const row=q1('SELECT next_seq FROM yearly_reference_counter WHERE year=?',year);
  const used=issuedSequences(year);
  let next=row?.next_seq??1;
  while(used.has(next)&&Number.isSafeInteger(next))next++;
  return {year,next_seq:next,configured:Boolean(row)};
 }
 const setCounter=(year,seq)=>run('INSERT INTO yearly_reference_counter(year,next_seq) VALUES(?,?) ON CONFLICT(year) DO UPDATE SET next_seq=excluded.next_seq',year,seq);
 const clientSnapshot=id=>{const row=q1('SELECT * FROM clients WHERE id=?',id);if(!row)throw httpErr(400,'Unknown client');return {name:row.name,address:row.address||'',contact:row.contact||'',tin:row.tin||'',email:row.email||'',tel:row.tel||''};};
 function rootOf(id){const seen=new Set();let row=q1('SELECT id,parent_id FROM quotes WHERE id=?',id);while(row?.parent_id){if(seen.has(row.id))throw httpErr(409,'Invalid quotation chain');seen.add(row.id);row=q1('SELECT id,parent_id FROM quotes WHERE id=?',row.parent_id);}if(!row)throw httpErr(404,'Not found');return row.id;}
 function chainIds(root){return q(`WITH RECURSIVE chain(id,parent_id) AS (SELECT id,parent_id FROM quotes WHERE id=? UNION ALL SELECT q.id,q.parent_id FROM quotes q JOIN chain p ON q.parent_id=p.id) SELECT id FROM chain ORDER BY id`,root).map(r=>r.id);}
 function headerRecord(quote){
  const stored=q1('SELECT * FROM quote_header WHERE quote_id=?',quote.id);
  if(stored)return stored;
  const root=rootOf(quote.id),ids=chainIds(root),base=q1('SELECT * FROM quotes WHERE id=?',root),d=defaults();
  return {quote_id:quote.id,ref_no:base.number,root_id:root,rev_no:Math.max(0,ids.indexOf(quote.id)),revision_reason:'',attn:'',delivery_address:clientSnapshot(quote.client_id).address,quotation_of:'',note:'',delivery_text:d.delivery_text||Docs.DELIVERY_TEXT,validity_days:d.validity_days??5,closing_note:d.closing_note||'One Year Warranty / Supply Only',quote_date:String(quote.created_at||today()).slice(0,10),client_snapshot:JSON.stringify(clientSnapshot(quote.client_id)),document_snapshot:JSON.stringify(settings()),created_by:quote.user_id};
 }
 function enhanced(id,user){
  const quote=getQuote(id,user),h=headerRecord(quote),ids=chainIds(h.root_id),latest=ids.at(-1),{client_snapshot,document_snapshot,...header}=h;
  const client=parse(client_snapshot,clientSnapshot(quote.client_id)),author=q1('SELECT username FROM users WHERE id=?',h.created_by)?.username||quote.author;
  return {...quote,client:client.name||quote.client,author,header:{delivery_date:null,delivery_days:null,...header,revision_author:author},client_details:client,document_settings:parse(document_snapshot,settings()),is_latest:quote.id===latest,latest_id:latest,latest_uuid:q1('SELECT uuid FROM quotes WHERE id=?',latest).uuid};
 }
 function validateHeader(value,client){
  if(value!==undefined&&(!value||typeof value!=='object'||Array.isArray(value)))throw httpErr(400,'Quotation header must be an object');
  const h={...defaults(),...(value||{})};
  const date=clean(h.quote_date||today(),'Quotation date',10);
  if(Docs.businessDaysBetween(date,date)===null)throw httpErr(400,'Valid quotation date required');
  const deliveryDate=clean(h.delivery_date,'Delivery date',10)||null;
  const deliveryDays=deliveryDate===null?null:Docs.businessDaysBetween(date,deliveryDate);
  if(deliveryDate!==null&&deliveryDays===null)throw httpErr(400,'Select a valid delivery date on or after the quotation date.');
  const days=Number(h.validity_days??5);if(!Number.isInteger(days)||days<1||days>3650)throw httpErr(400,'Price validity must be 1 to 3650 days');
  return {attn:clean(h.attn,'Attn'),delivery_address:clean(h.delivery_address??client.address,'Delivery address'),quotation_of:clean(h.quotation_of,'Quotation of'),note:clean(h.note,'Note',10000),delivery_text:clean(h.delivery_text??Docs.DELIVERY_TEXT,'Delivery timeline',10000),validity_days:days,closing_note:clean(h.closing_note??'One Year Warranty / Supply Only','Closing note'),quote_date:date,delivery_date:deliveryDate,delivery_days:deliveryDays,delivery_clause:deliveryDays===null?null:Docs.deliveryClause(deliveryDays)};
 }
 function persistHeader(id,h,ref,root,rev,reason,client,doc,actor){
  run('INSERT INTO quote_header(quote_id,ref_no,root_id,rev_no,revision_reason,attn,delivery_address,quotation_of,note,delivery_text,validity_days,closing_note,quote_date,client_snapshot,document_snapshot,created_by,delivery_date,delivery_days,delivery_clause) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',id,ref,root,rev,reason,h.attn,h.delivery_address,h.quotation_of,h.note,h.delivery_text,h.validity_days,h.closing_note,h.quote_date,JSON.stringify(client),JSON.stringify(doc),actor,h.delivery_date??null,h.delivery_days??null,h.delivery_clause??null);
 }
 function rowUnpriced(b){return Boolean(b&&BreakerCatalog.catalogSelection(q,b,httpErr)?.unpriced);}
 function validateItems(b){
  if(!b.uuid||typeof b.uuid!=='string'||b.uuid.length>200||!Array.isArray(b.items)||!b.items.length||b.items.length>1000)throw httpErr(400,'uuid and quotation items required');
  let hasMissing=false;
  for(const item of b.items){
   if(!item||!item.input)throw httpErr(400,'Item inputs required');
   if(['panelboard','breakerBusbar'].includes(item.type)){
    const branches=item.input.branches||[];if(!Array.isArray(branches)||branches.length>18)throw httpErr(400,'The workbook supports at most 18 branch rows');
    if(item.input.main&&Number(item.input.main.qty??1)!==1)throw httpErr(400,'Main breaker quantity must be 1');
    for(const breaker of [item.input.main,...branches])if(breaker){const panelBranch=item.type==='panelboard'&&breaker!==item.input.main,qty=Number(breaker.qty??(panelBranch?0:1));if(!Number.isFinite(qty)||(panelBranch?qty<0:qty<=0))throw httpErr(400,panelBranch?'CB PCS must be zero or positive':'Breaker quantity must be positive');if(rowUnpriced(breaker))hasMissing=true;}
   }
  }
  if(hasMissing&&b.confirm_unpriced!==true)throw httpErr(400,'Confirm the unpriced breakers before saving. Their source net price is zero.');
  const discount=Number(b.discount_pct??0);if(!Number.isFinite(discount)||discount<0||discount>100)throw httpErr(400,'Discount must be 0 to 100');
  return discount;
 }
 function save(user,b){
  // Same UUID ownership/idempotency rule as the unchanged original endpoint.
  const existing=b.uuid&&q1('SELECT id FROM quotes WHERE uuid=?',b.uuid);if(existing)return enhanced(existing.id,user);
  const discount=validateItems(b),client=clientSnapshot(Number(b.client_id)),h=validateHeader(b.header,client),doc=settings();
  let parent=null;
  if(b.parent_uuid){const found=q1('SELECT id FROM quotes WHERE uuid=?',String(b.parent_uuid));if(!found)throw httpErr(409,'Parent quotation has not synced yet');parent=getQuote(found.id,user);if(b.parent_id&&Number(b.parent_id)!==parent.id)throw httpErr(400,'Revision parent does not match');}
  else if(b.parent_id)parent=getQuote(Number(b.parent_id),user);
  const reason=clean(b.revision_reason??b.header?.revision_reason,'Revision reason',4000).trim();if(parent&&!reason)throw httpErr(400,'Revision reason required');
   const lineIds=new Set(),pricingItems=b.items.map((item,index)=>{
    const lineId=item.input.document_line_id||parent?.items[index]?.input.document_line_id||(parent?.items[index]?'legacy-position-'+parent.items[index].pos:crypto.randomUUID());
    if(typeof lineId!=='string'||!/^[A-Za-z0-9._-]{1,100}$/.test(lineId)||lineIds.has(lineId))throw httpErr(400,'Quotation line identities must be unique');lineIds.add(lineId);
    const input={...item.input,document_line_id:lineId};
    // A modeled panel branch with no CB PCS is retained for row-21 sizing.
    // Normalize before the unchanged shared catalog/re-pricing path defaults qty.
    if(item.type==='panelboard')input.branches=(input.branches||[]).map(row=>row?{...row,qty:row.qty??0}:row);
    return {...item,input};
   });
  return tx(()=>{
   const duplicate=q1('SELECT id FROM quotes WHERE uuid=?',b.uuid);if(duplicate)return enhanced(duplicate.id,user);
   const priced=priceQuote(pricingItems,discount,Boolean(parent)); // Same locked current config/catalog as cfgHash below.
   // Lock the chain/counter through insertion: a competing revision gets 409.
   let root,ref,rev=0,owner=user.uid;
   if(parent){
    const oldHeader=headerRecord(parent);root=oldHeader.root_id;const ids=chainIds(root),latest=ids.at(-1);if(latest!==parent.id)throw httpErr(409,'A newer revision exists. Load latest revision (ID '+latest+').');
    ref=oldHeader.ref_no;rev=Math.max(...ids.map(id=>headerRecord(getQuote(id,user)).rev_no))+1;owner=q1('SELECT user_id FROM quotes WHERE id=?',root).user_id;
    // Legacy roots receive additive metadata on first revision, never an UPDATE.
    for(const id of ids)if(!q1('SELECT 1 x FROM quote_header WHERE quote_id=?',id)){
     const old=getQuote(id,user),oh=headerRecord(old);persistHeader(id,oh,oh.ref_no,root,oh.rev_no,oh.revision_reason,parse(oh.client_snapshot,{}),parse(oh.document_snapshot,doc),oh.created_by);
    }
   }else{
    const year=Number(h.quote_date.slice(0,4)),{next_seq}=counter(year);
    if(!Number.isSafeInteger(next_seq+1))throw httpErr(409,'Quotation sequence has reached its limit.');
    ref=Docs.formatReference(year,next_seq);setCounter(year,next_seq+1);
   }
   const idNext=q1('SELECT COALESCE(MAX(id),0)+1 n FROM quotes').n,number=`Q-${new Date().getFullYear()}-${String(idNext).padStart(6,'0')}`;
   const id=Number(run('INSERT INTO quotes(uuid,number,client_id,user_id,parent_id,project,discount_pct,total,engine_version,cfg_hash,created_offline_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)',b.uuid,number,Number(b.client_id),owner,parent?.id||null,clean(b.project,'Project name'),discount,priced.total,Engine.VERSION,cfgHash(),b.created_offline_at||null).lastInsertRowid);
   root=root||id;
   priced.items.forEach(i=>run('INSERT INTO quote_items(quote_id,pos,type,label,qty,input,result,unit_price) VALUES(?,?,?,?,?,?,?,?)',id,i.pos,i.type,i.label,i.qty,JSON.stringify(i.input),JSON.stringify(i.result),i.unit_price));
   persistHeader(id,h,ref,root,rev,reason,client,doc,user.uid);
   audit(user.uid,parent?'quote.revise':'quote.create',{id,number,ref_no:ref,root_id:root,rev_no:rev,parent_id:parent?.id||null,reason,total:priced.total,confirmed_unpriced:b.confirm_unpriced===true});
   return enhanced(id,user);
  });
 }
 function jpeg(value){
  if(value==null)return null;if(!value||value.mime!=='image/jpeg'||typeof value.data!=='string'||!/^[A-Za-z0-9+/]*={0,2}$/.test(value.data))throw httpErr(400,'Upload JPEG images only. PNG images must be converted to JPEG first.');
  const bytes=Buffer.from(value.data,'base64');if(bytes.length>262144||bytes[0]!==255||bytes[1]!==216||bytes.at(-2)!==255||bytes.at(-1)!==217)throw httpErr(400,'Upload a complete JPEG image no larger than 256 KB');
  let offset=2,width=0,height=0;
  while(offset+4<bytes.length){if(bytes[offset]!==255){offset++;continue;}const marker=bytes[offset+1];offset+=2;if(marker===217||marker===218)break;if(marker===1||marker>=208&&marker<=215)continue;const length=bytes.readUInt16BE(offset);if(length<2||offset+length>bytes.length)break;
   if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker)&&length>=8){height=bytes.readUInt16BE(offset+3);width=bytes.readUInt16BE(offset+5);break;}offset+=length;}
  if(!width||!height||width>6000||height>6000)throw httpErr(400,'Invalid JPEG dimensions');return {mime:'image/jpeg',data:bytes.toString('base64'),width,height};
 }
 function validateSettings(value){
  if(!value||typeof value!=='object'||Array.isArray(value))throw httpErr(400,'Document settings required');const s=Docs.settings(value);
   for(const key of ['tagline','form_code','greeting','introduction','query_note','vat_label','standards_heading'])s[key]=clean(s[key],key,10000);
  for(const [key,size]of [['terms',12],['standards',5]]){if(!Array.isArray(s[key])||s[key].length!==size)throw httpErr(400,key+' must contain '+size+' entries');s[key]=s[key].map(v=>clean(v,key,12000));}
  if(!Array.isArray(s.contacts)||s.contacts.length>6)throw httpErr(400,'Contact lines required');s.contacts=s.contacts.map(v=>clean(v,'Contact line'));
  if(!Array.isArray(s.signatures)||s.signatures.length!==4)throw httpErr(400,'Four signature columns required');
  s.signatures=s.signatures.map(v=>({heading:clean(v.heading,'Signature heading'),name:clean(v.name,'Signature name'),title:clean(v.title,'Signature title'),contact:clean(v.contact,'Signature contact'),image:jpeg(v.image)}));
  s.images={leftBadge:jpeg(s.images?.leftBadge),rightBadge:jpeg(s.images?.rightBadge)};return s;
 }
 on('GET','/api/v2/bootstrap',()=>({...bootstrap(),catalog:catalog(),document_settings:settings(),counter:counter()}));
 on('GET','/api/document-settings',()=>settings());
 on('PUT','/api/document-settings',(u,b)=>{const value=validateSettings(b.settings||b);run('INSERT INTO document_settings(id,value,updated_by) VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET value=excluded.value,updated_by=excluded.updated_by,updated_at=CURRENT_TIMESTAMP',JSON.stringify(value),u.uid);audit(u.uid,'document-settings.update',{imageCount:value.signatures.filter(s=>s.image).length+Object.values(value.images).filter(Boolean).length});return value;},'admin');
 on('GET','/api/reference-counter',(_,__,___,query)=>counter(query.get('year')),'admin');
 on('PUT','/api/reference-counter',(u,b)=>tx(()=>{
  const year=Number(b.year)||Number(today().slice(0,4)),seq=Number(b.next_seq);
  if(!Number.isInteger(year)||year<1900||year>9999||!Number.isSafeInteger(seq+1)||seq<1)throw httpErr(400,'Valid year and positive next sequence required');
  if(issuedSequences(year).has(seq))throw httpErr(409,'This reference has already been issued for the selected year.');
  setCounter(year,seq);audit(u.uid,'reference-counter.update',{year,next_seq:seq});return counter(year);
 }),'admin');
 on('PUT','/api/v2/clients/(\\d+)',(u,b,m)=>{const old=q1('SELECT * FROM clients WHERE id=?',Number(m[1]));if(!old)throw httpErr(404,'Client not found');const value={...old};for(const key of ['name','address','contact','tin','email','tel'])if(Object.hasOwn(b,key))value[key]=clean(b[key],key);if(!value.name.trim())throw httpErr(400,'Client name required');run('UPDATE clients SET name=?,address=?,contact=?,tin=?,email=?,tel=? WHERE id=?',value.name.trim(),value.address,value.contact,value.tin,value.email,value.tel,old.id);audit(u.uid,'client.update',{id:old.id});return {...bootstrap(),catalog:catalog(),document_settings:settings(),counter:counter()};},'admin');
 on('PUT','/api/v2/catalog/(\\d+)',(u,b,m)=>{BreakerCatalog.updateCatalogPrice(c,u.uid,Number(m[1]),b);return {...bootstrap(),catalog:catalog(),document_settings:settings(),counter:counter()};},'admin');
 on('POST','/api/v2/quotes',(u,b)=>save(u,b));
 on('GET','/api/v2/quotes',u=>q(`SELECT id FROM quotes ${u.role==='admin'?'':'WHERE user_id='+Number(u.uid)} ORDER BY id DESC LIMIT 500`).map(r=>enhanced(r.id,u)));
 on('GET','/api/v2/quotes/(\\d+)',(u,_,m)=>enhanced(Number(m[1]),u));
 on('GET','/api/v2/quotes/(\\d+)/revisions',(u,_,m)=>{getQuote(Number(m[1]),u);return {revisions:chainIds(rootOf(Number(m[1]))).map(id=>enhanced(id,u))};});
 on('GET','/api/v2/quotes/(\\d+)/compare/(\\d+)',(u,_,m)=>{
  const left=enhanced(Number(m[1]),u),right=enhanced(Number(m[2]),u);if(left.header.root_id!==right.header.root_id)throw httpErr(400,'Select two revisions of the same quotation');
  const key=item=>item.input.document_line_id||'legacy-position-'+item.pos,beforeByKey=new Map(left.items.map(item=>[key(item),item])),matched=new Set();
  const lines=right.items.map(after=>{const id=key(after),before=beforeByKey.get(id)||null,changes=[];matched.add(id);if(before){for(const field of ['type','label','qty','unit_price'])if(JSON.stringify(before[field])!==JSON.stringify(after[field]))changes.push(field);if(JSON.stringify(before.input)!==JSON.stringify(after.input))changes.push('input');}return {pos:after.pos,kind:!before?'added':changes.length?'changed':'unchanged',before,after,changes};});
  for(const before of left.items)if(!matched.has(key(before)))lines.push({pos:before.pos,kind:'removed',before,after:null,changes:[]});
  return {left,right,lines,total_difference:right.total-left.total,config_changed:left.cfg_hash!==right.cfg_hash};
 });
 return {enhanced,save,catalog};
}
module.exports={install};
