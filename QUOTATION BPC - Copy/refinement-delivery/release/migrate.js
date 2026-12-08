'use strict';
// Optional, additive reporting migration. No server routes or pricing code change.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');
const VERSION = 1, NAME = 'queryable-quote-dimensions';
const identifier = value => '"' + value.replace(/"/g, '""') + '"';
const literal = value => "'" + value.replace(/'/g, "''") + "'";
const VIEW_SQL = `CREATE VIEW v_quote_lines AS
SELECT q.id AS quote_id, q.number AS quote_number, q.uuid AS quote_uuid,
       q.client_id, c.name AS client_name, q.user_id, u.username AS prepared_by,
       q.project, q.created_at, q.discount_pct, q.total AS quote_total,
       q.engine_version, q.cfg_hash, qi.id AS quote_item_id, qi.pos,
       qi.type, qi.label, qi.h_mm, qi.w_mm, qi.d_mm,
       qi.qty, qi.unit_price, qi.qty * qi.unit_price AS line_total
FROM quotes AS q
JOIN clients AS c ON c.id = q.client_id
JOIN users AS u ON u.id = q.user_id
JOIN quote_items AS qi ON qi.quote_id = q.id`;
const INDEXES = [
  ['ix_quotes_client_id', 'quotes', ['client_id']],
  ['ix_quotes_user_id', 'quotes', ['user_id']],
  ['ix_quotes_created_at', 'quotes', ['created_at']],
  ['ix_quote_items_quote_type', 'quote_items', ['quote_id', 'type']]
];
const normalize = sql => sql.replace(/\s+/g, ' ').replace(/;$/, '').trim().toLowerCase();
function tableCounts(db) {
  return Object.fromEntries(db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name").all().map(({name}) => [name, db.prepare('SELECT COUNT(*) AS n FROM ' + identifier(name)).get().n]));
}
function backupDatabase(dbFile, backupFile) {
  // A raw copy of quotes.db alone can omit committed WAL transactions.
  // VACUUM INTO takes a consistent SQLite snapshot, including committed WAL data.
  // The caller holds BEGIN IMMEDIATE, preventing writes while this reader copies.
  if (fs.existsSync(backupFile)) throw Error('Backup already exists: ' + backupFile);
  const reader = new DatabaseSync(dbFile, { readOnly: true });
  try { reader.exec('PRAGMA busy_timeout=5000'); reader.exec('VACUUM INTO ' + literal(backupFile)); }
  finally { reader.close(); }
  const handle = fs.openSync(backupFile, 'r+');
  try { fs.fsyncSync(handle); } finally { fs.closeSync(handle); }
  const snapshot = new DatabaseSync(backupFile, { readOnly: true });
  try {
    const rows = snapshot.prepare('PRAGMA integrity_check').all();
    if (rows.length !== 1 || rows[0].integrity_check !== 'ok') throw Error('Backup integrity check failed');
    return tableCounts(snapshot);
  } finally { snapshot.close(); }
}
function verifyTriggers(db) {
  db.exec('SAVEPOINT migration_trigger_check');
  try {
    // Existing rows can be tested with a harmless self-assignment. On an empty
    // database, create a fixture inside this savepoint, then roll it all back.
    let quote = db.prepare('SELECT id FROM quotes LIMIT 1').get();
    if (!quote) {
      const tag = crypto.randomUUID();
      let user = db.prepare('SELECT id FROM users LIMIT 1').get();
      if (!user) user = { id: Number(db.prepare("INSERT INTO users(username,full_name,role,pw_hash,active) VALUES(?,?,'user',?,0)").run('migration-' + tag, 'Migration verification', 'not-a-login-hash').lastInsertRowid) };
      let client = db.prepare('SELECT id FROM clients LIMIT 1').get();
      if (!client) client = { id: Number(db.prepare('INSERT INTO clients(name) VALUES(?)').run('Migration verification ' + tag).lastInsertRowid) };
      quote = { id: Number(db.prepare('INSERT INTO quotes(uuid,number,client_id,user_id,total,engine_version,cfg_hash) VALUES(?,?,?,?,0,?,?)').run(tag, 'MIGRATION-CHECK-' + tag, client.id, user.id, 'verification-only', 'verification-only').lastInsertRowid) };
    }
    let item = db.prepare('SELECT id FROM quote_items LIMIT 1').get();
    if (!item) item = { id: Number(db.prepare('INSERT INTO quote_items(quote_id,pos,type,qty,input,result,unit_price) VALUES(?,1,?,1,?,?,0)').run(quote.id, 'enclosure', '{"h":1,"w":2,"d":3}', '{}').lastInsertRowid) };
    for (const [table, column, id, expected] of [['quotes','total',quote.id,'quotes are immutable'],['quote_items','unit_price',item.id,'quote items are immutable']]) {
      let blocked = false;
      try { db.prepare(`UPDATE ${identifier(table)} SET ${identifier(column)}=${identifier(column)} WHERE id=?`).run(id); }
      catch (e) { if (!e.message.includes(expected)) throw e; blocked = true; }
      if (!blocked) throw Error(table + ' immutability trigger did not block UPDATE');
    }
  } finally { db.exec('ROLLBACK TO migration_trigger_check; RELEASE migration_trigger_check'); }
}
function verifySchema(db) {
  const columns = db.prepare("PRAGMA table_xinfo('quote_items')").all();
  const tableSQL = db.prepare("SELECT sql FROM sqlite_master WHERE type='table' AND name='quote_items'").get().sql.split(/('(?:[^']|'')*')/g).map((part,i)=>i%2?part:part.toLowerCase().replace(/["`\[\]\s]/g,'')).join('');
  for (const [name,key] of [['h_mm','h'],['w_mm','w'],['d_mm','d']]) {
    if (!columns.some(c => c.name === name && c.hidden === 2)) throw Error(name + ' must be a VIRTUAL generated column');
    if (!tableSQL.includes(name + "generatedalwaysas(json_extract(input,'$." + key + "'))virtual")) throw Error('Generated expression mismatch: ' + name);
  }
  const expected = db.prepare("SELECT sql FROM sqlite_master WHERE type='view' AND name='v_quote_lines'").get();
  if (!expected || normalize(expected.sql) !== normalize(VIEW_SQL)) throw Error('v_quote_lines definition differs from migration 1');
  for (const [name, table, fields] of INDEXES) {
    const index = db.prepare("SELECT tbl_name FROM sqlite_master WHERE type='index' AND name=?").get(name);
    const actual = db.prepare('PRAGMA index_info(' + literal(name) + ')').all().map(c => c.name);
    if (!index || index.tbl_name !== table || JSON.stringify(actual) !== JSON.stringify(fields)) throw Error('Index definition mismatch: ' + name);
  }
  const bad = db.prepare("SELECT COUNT(*) AS n FROM quote_items WHERE h_mm IS NOT json_extract(input,'$.h') OR w_mm IS NOT json_extract(input,'$.w') OR d_mm IS NOT json_extract(input,'$.d')").get().n;
  if (bad) throw Error('Generated dimensions do not match stored JSON');
  const count = db.prepare('SELECT COUNT(*) AS n FROM v_quote_lines').get().n;
  if (count !== db.prepare('SELECT COUNT(*) AS n FROM quote_items').get().n) throw Error('v_quote_lines is missing quotation lines');
  return count;
}
function migrate({ dbFile = process.env.DB_FILE || path.join(__dirname, 'quotes.db'), log = console.log } = {}) {
  dbFile = path.resolve(dbFile);
  if (!fs.existsSync(dbFile)) throw Error('Database not found: ' + dbFile + '. Start the existing app once to initialize it.');
  const db = new DatabaseSync(dbFile); let transaction = false, backupFile = null;
  try {
    db.exec('PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON; BEGIN IMMEDIATE'); transaction = true;
    const before = tableCounts(db);
    for (const table of ['users','clients','plates','catalog','config','quotes','quote_items','audit','meta']) if (!(table in before)) throw Error('Required existing table is missing: ' + table);
    const triggerNames = ['quotes_immutable','items_immutable'];
    const triggers = Object.fromEntries(triggerNames.map(name => {
      const row = db.prepare("SELECT sql FROM sqlite_master WHERE type='trigger' AND name=?").get(name);
      if (!row) throw Error('Required immutability trigger missing: ' + name);
      return [name, row.sql];
    }));
    const applied = 'schema_migrations' in before ? db.prepare('SELECT version,name FROM schema_migrations WHERE version=?').get(VERSION) : null;
    if (applied && applied.name !== NAME) throw Error('Migration version 1 has a different name');
    if (!applied) {
      const stamp = new Date().toISOString().replace(/[:.]/g, '-');
      backupFile = path.join(path.dirname(dbFile), path.basename(dbFile, path.extname(dbFile)) + '.backup-' + stamp + '-' + process.pid + '.db');
      const counts = backupDatabase(dbFile, backupFile);
      if (JSON.stringify(counts) !== JSON.stringify(before)) throw Error('Backup row counts differ from the locked source');
      log('PASS — consistent timestamped backup: ' + backupFile);
      db.exec('CREATE TABLE IF NOT EXISTS schema_migrations(version INTEGER PRIMARY KEY,name TEXT,applied_at TEXT DEFAULT CURRENT_TIMESTAMP)');
      const columns = db.prepare("PRAGMA table_xinfo('quote_items')").all();
      for (const [name, key] of [['h_mm','h'],['w_mm','w'],['d_mm','d']]) {
        const existing = columns.find(c => c.name === name);
        if (existing && existing.hidden !== 2) throw Error('Existing column conflicts with migration: ' + name);
        if (!existing) db.exec(`ALTER TABLE quote_items ADD COLUMN ${identifier(name)} GENERATED ALWAYS AS (json_extract(input,'$.${key}')) VIRTUAL`);
      }
      const view = db.prepare("SELECT sql FROM sqlite_master WHERE name='v_quote_lines'").get();
      if (view && normalize(view.sql) !== normalize(VIEW_SQL)) throw Error('Existing v_quote_lines conflicts with migration');
      if (!view) db.exec(VIEW_SQL);
      for (const [name, table, fields] of INDEXES) db.exec(`CREATE INDEX IF NOT EXISTS ${identifier(name)} ON ${identifier(table)} (${fields.map(identifier).join(',')})`);
      db.prepare('INSERT INTO schema_migrations(version,name) VALUES(?,?)').run(VERSION, NAME);
    } else log('Migration 1 already applied — verifying existing schema.');
    const viewRows = verifySchema(db); log('PASS — virtual dimensions, quote-line view and four indexes (' + viewRows + ' lines)');
    const integrity = db.prepare('PRAGMA integrity_check').all();
    if (integrity.length !== 1 || integrity[0].integrity_check !== 'ok') throw Error('PRAGMA integrity_check failed');
    log('PASS — PRAGMA integrity_check = ok');
    if (db.prepare('PRAGMA foreign_key_check').all().length) throw Error('PRAGMA foreign_key_check found violations');
    log('PASS — PRAGMA foreign_key_check is empty');
    for (const name of triggerNames) if (db.prepare("SELECT sql FROM sqlite_master WHERE type='trigger' AND name=?").get(name)?.sql !== triggers[name]) throw Error('Immutability trigger changed: ' + name);
    verifyTriggers(db); log('PASS — both original immutability triggers still block UPDATE');
    const after = tableCounts(db);
    for (const [table, count] of Object.entries(before)) if (after[table] !== count) throw Error('Row count changed in existing table: ' + table);
    log('PASS — row counts unchanged in all ' + Object.keys(before).length + ' pre-existing tables');
    db.exec('COMMIT'); transaction = false;
    log(applied ? 'PASS — migration 1 already applied; verification complete.' : 'PASS — migration 1 committed. App remains compatible with or without this reporting migration.');
    return { version: VERSION, status: applied ? 'already applied' : 'applied', dbFile, backupFile, counts: before, viewRows };
  } catch (error) {
    if (transaction) try { db.exec('ROLLBACK'); } catch { /* Preserve the original verification failure. */ }
    log('FAIL — migration rolled back: ' + error.message);
    if (backupFile) log('Backup retained: ' + backupFile);
    throw error;
  } finally { db.close(); }
}
if (require.main === module) {
  try { migrate(); } catch (error) { console.error('FAIL — ' + error.message); process.exitCode = 1; }
}
module.exports = { migrate, backupDatabase, VERSION, NAME };
