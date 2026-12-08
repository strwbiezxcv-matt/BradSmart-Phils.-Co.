const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{DatabaseSync}=require('node:sqlite');
const {migrate,backupDatabase}=require('./migrate');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'bradsmart-migration-'));
const fixtureSQL=fs.readFileSync(path.join(__dirname,'server.js'),'utf8').match(/db\.exec\(`([\s\S]*?)`\);/)[1];
function make(name,empty=false){const file=path.join(dir,name+'.db'),db=new DatabaseSync(file);db.exec('PRAGMA journal_mode=WAL;PRAGMA foreign_keys=ON;'+fixtureSQL);if(!empty){db.exec("INSERT INTO users(id,username,role,pw_hash) VALUES(1,'test','admin','test-only');INSERT INTO clients(id,name) VALUES(1,'Migration test');INSERT INTO quotes(id,uuid,number,client_id,user_id,total,engine_version,cfg_hash) VALUES(1,'test-uuid','TEST-1',1,1,100,'test','test');INSERT INTO quote_items(quote_id,pos,type,qty,input,result,unit_price) VALUES(1,1,'enclosure',2,'{\"h\":2000,\"w\":1100,\"d\":600}','{}',50)");}return {file,db};}
const logs=[];let checks=0;
// WAL writer remains open and uncheckpointed; backup must include its committed rows.
const {file,db}=make('wal-source');const original=db.prepare('SELECT * FROM quote_items').all();
const first=migrate({dbFile:file,log:s=>logs.push(s)});assert.equal(first.status,'applied');assert.ok(fs.existsSync(first.backupFile));checks+=2;
const backup=new DatabaseSync(first.backupFile,{readOnly:true});assert.deepEqual(backup.prepare('SELECT * FROM quote_items').all(),original);assert.equal(backup.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE name='schema_migrations'").get().n,0);backup.close();checks+=2;
assert.deepEqual({...db.prepare('SELECT h_mm,w_mm,d_mm,qty,unit_price,line_total FROM v_quote_lines').get()},{h_mm:2000,w_mm:1100,d_mm:600,qty:2,unit_price:50,line_total:100});checks++;
assert.deepEqual(db.prepare('SELECT id,quote_id,pos,type,label,qty,input,result,unit_price FROM quote_items').all(),original);checks++;
assert.throws(()=>db.exec('UPDATE quotes SET total=total'),/immutable/);assert.throws(()=>db.exec('UPDATE quote_items SET unit_price=unit_price'),/immutable/);checks+=2;
const second=migrate({dbFile:file,log:s=>logs.push(s)});assert.equal(second.status,'already applied');assert.equal(second.backupFile,null);assert.equal(db.prepare('SELECT COUNT(*) n FROM schema_migrations').get().n,1);checks+=3;db.close();
const empty=make('empty',true),emptyResult=migrate({dbFile:empty.file,log:s=>logs.push(s)});assert.equal(emptyResult.viewRows,0);assert.equal(empty.db.prepare('SELECT COUNT(*) n FROM users').get().n,0);assert.equal(empty.db.prepare('SELECT COUNT(*) n FROM clients').get().n,0);assert.equal(empty.db.prepare('SELECT COUNT(*) n FROM quotes').get().n,0);assert.equal(empty.db.prepare('SELECT COUNT(*) n FROM quote_items').get().n,0);checks+=5;empty.db.close();
// Conflicting columns and views must roll back the bookkeeping table and DDL.
for(const conflict of ['column','view','bad-trigger','wrong-generated']) {
 const f=make(conflict,conflict==='wrong-generated');if(conflict==='column')f.db.exec('ALTER TABLE quote_items ADD COLUMN w_mm TEXT');
 if(conflict==='wrong-generated')f.db.exec("ALTER TABLE quote_items ADD COLUMN w_mm GENERATED ALWAYS AS (json_extract(input,'$.W')) VIRTUAL");
 if(conflict==='view')f.db.exec('CREATE VIEW v_quote_lines AS SELECT 1 x');
 if(conflict==='bad-trigger')f.db.exec("DROP TRIGGER quotes_immutable;CREATE TRIGGER quotes_immutable BEFORE UPDATE ON quotes WHEN 0 BEGIN SELECT RAISE(ABORT,'quotes are immutable'); END");
 assert.throws(()=>migrate({dbFile:f.file,log:s=>logs.push(s)}));
 assert.equal(f.db.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE name='schema_migrations'").get().n,0);
 assert.equal(f.db.prepare("PRAGMA table_xinfo('quote_items')").all().filter(c=>c.name==='h_mm').length,0);checks+=3;f.db.close();
}
// Verify the migration on a consistent copy of the actual workspace database.
const actual=path.join(__dirname,'quotes.db');
let actualCopy=null;
if(fs.existsSync(actual)) {
 actualCopy=path.join(dir,'existing-app-copy.db');backupDatabase(actual,actualCopy);
 const before=new DatabaseSync(actualCopy,{readOnly:true}),headers=before.prepare('SELECT * FROM quotes ORDER BY id').all(),items=before.prepare('SELECT * FROM quote_items ORDER BY id').all();before.close();
 const result=migrate({dbFile:actualCopy,log:s=>logs.push(s)}),after=new DatabaseSync(actualCopy,{readOnly:true});
 assert.deepEqual(after.prepare('SELECT * FROM quotes ORDER BY id').all(),headers);assert.deepEqual(after.prepare('SELECT id,quote_id,pos,type,label,qty,input,result,unit_price FROM quote_items ORDER BY id').all(),items);assert.equal(after.prepare('SELECT COUNT(*) n FROM v_quote_lines').get().n,items.length);checks+=3;after.close();
 console.log('PASS: existing database copy preserved',headers.length,'quotes and',items.length,'items; view rows',result.viewRows);
}
const output={checks,temporaryDirectory:dir,migratedExistingCopy:actualCopy,log:logs};
fs.mkdirSync(path.join(__dirname,'refinement-delivery'),{recursive:true});fs.writeFileSync(path.join(__dirname,'refinement-delivery','migration-checks.json'),JSON.stringify(output,null,2));
console.log(`${checks} migration assertions passed; WAL backup, rerun, empty-table trigger checks, conflict rollback, and existing-row preservation passed.`);
