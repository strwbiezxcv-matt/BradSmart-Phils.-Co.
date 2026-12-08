// Quotation server: zero dependencies (Node >= 22). SQLite via node:sqlite, scrypt passwords, HMAC tokens, RBAC.
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const { DatabaseSync } = require('node:sqlite');
const Engine = require('./public/engine.js');
const BreakerCatalog = require('./breaker-standard-catalog');
const PORT = process.env.PORT === undefined ? 3000 : Number(process.env.PORT), DB_FILE = process.env.DB_FILE || path.join(__dirname, 'quotes.db'), PUB = path.join(__dirname, 'public');
const db = new DatabaseSync(DB_FILE); db.exec('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;');
db.exec(`
CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY, v TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, username TEXT UNIQUE NOT NULL COLLATE NOCASE, full_name TEXT, role TEXT NOT NULL CHECK(role IN('admin','user')), pw_hash TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS clients(id INTEGER PRIMARY KEY, name TEXT UNIQUE NOT NULL, address TEXT, contact TEXT);
CREATE TABLE IF NOT EXISTS plates(id INTEGER PRIMARY KEY, sheet TEXT NOT NULL, seq INTEGER NOT NULL, name TEXT NOT NULL, area REAL NOT NULL, price REAL NOT NULL, pdiv REAL NOT NULL, wt REAL NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS catalog(id INTEGER PRIMARY KEY, seq INTEGER NOT NULL, section TEXT, pole INTEGER, atf TEXT, h REAL, w REAL, d REAL, model TEXT NOT NULL, kaic240 TEXT, kaic480 TEXT, price REAL NOT NULL, mult REAL, net REAL NOT NULL, busbar REAL, lugs REAL, type TEXT);
CREATE INDEX IF NOT EXISTS ix_cat_model ON catalog(model);
CREATE TABLE IF NOT EXISTS config(k TEXT PRIMARY KEY, v TEXT NOT NULL, updated_by INTEGER, updated_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS quotes(id INTEGER PRIMARY KEY, uuid TEXT UNIQUE NOT NULL, number TEXT UNIQUE NOT NULL, client_id INTEGER NOT NULL REFERENCES clients(id), user_id INTEGER NOT NULL REFERENCES users(id), parent_id INTEGER REFERENCES quotes(id), project TEXT, discount_pct REAL NOT NULL DEFAULT 0, total REAL NOT NULL, engine_version TEXT NOT NULL, cfg_hash TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP, created_offline_at TEXT);
CREATE TABLE IF NOT EXISTS quote_items(id INTEGER PRIMARY KEY, quote_id INTEGER NOT NULL REFERENCES quotes(id) ON DELETE CASCADE, pos INTEGER NOT NULL, type TEXT NOT NULL, label TEXT, qty REAL NOT NULL DEFAULT 1, input TEXT NOT NULL, result TEXT NOT NULL, unit_price REAL NOT NULL);
CREATE TABLE IF NOT EXISTS audit(id INTEGER PRIMARY KEY, at TEXT DEFAULT CURRENT_TIMESTAMP, user_id INTEGER, action TEXT, detail TEXT);
CREATE TRIGGER IF NOT EXISTS quotes_immutable BEFORE UPDATE ON quotes BEGIN SELECT RAISE(ABORT,'quotes are immutable; create a revision'); END;
CREATE TRIGGER IF NOT EXISTS items_immutable BEFORE UPDATE ON quote_items BEGIN SELECT RAISE(ABORT,'quote items are immutable'); END;
CREATE TRIGGER IF NOT EXISTS quotes_no_delete BEFORE DELETE ON quotes BEGIN SELECT RAISE(ABORT,'quotes are immutable'); END;
CREATE TRIGGER IF NOT EXISTS items_no_delete BEFORE DELETE ON quote_items BEGIN SELECT RAISE(ABORT,'quote items are immutable'); END;`);
const q = (sql, ...a) => db.prepare(sql).all(...a), q1 = (sql, ...a) => db.prepare(sql).get(...a), run = (sql, ...a) => db.prepare(sql).run(...a);
const tx = f => { db.exec('BEGIN IMMEDIATE'); try { const r = f(); db.exec('COMMIT'); return r; } catch (e) { db.exec('ROLLBACK'); throw e; } };
const audit = (u, action, detail) => run('INSERT INTO audit(user_id,action,detail) VALUES(?,?,?)', u || null, action, JSON.stringify(detail ?? null));
const hashPw = (pw, salt = crypto.randomBytes(16).toString('hex')) => salt + ':' + crypto.scryptSync(pw, salt, 64).toString('hex');
const checkPw = (pw, st) => { const [s, h] = st.split(':'); const a = Buffer.from(h, 'hex'), b = crypto.scryptSync(pw, s, 64); return a.length === b.length && crypto.timingSafeEqual(a, b); };
if (!q1("SELECT 1 x FROM meta WHERE k='secret'")) run("INSERT INTO meta VALUES('secret',?)", crypto.randomBytes(32).toString('hex'));
const SECRET = q1("SELECT v FROM meta WHERE k='secret'").v;
const sign = p => { const b = Buffer.from(JSON.stringify(p)).toString('base64url'); return b + '.' + crypto.createHmac('sha256', SECRET).update(b).digest('base64url'); };
const verify = t => { try { const [b, s] = t.split('.'); const e = crypto.createHmac('sha256', SECRET).update(b).digest('base64url'); if (s.length !== e.length || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(e))) return null; const p = JSON.parse(Buffer.from(b, 'base64url')); return p.exp > Date.now() ? p : null; } catch { return null; } };

// ---- first-run seeding from the workbook extract ----
if (!q1('SELECT 1 x FROM plates LIMIT 1')) tx(() => {
  const s = JSON.parse(fs.readFileSync(path.join(__dirname, 'seed.json'), 'utf8'));
  s.plates.forEach((p, i) => run('INSERT INTO plates(sheet,seq,name,area,price,pdiv,wt) VALUES(?,?,?,?,?,?,?)', p.sheet, i + 1, p.name, p.area, p.price, p.pdiv, p.wt));
  s.catalog.forEach(c => run('INSERT INTO catalog(seq,section,pole,atf,h,w,d,model,kaic240,kaic480,price,mult,net,busbar,lugs,type) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)', c.seq, c.section, c.pole, c.atf, c.h, c.w, c.d, c.model, c.kaic240, c.kaic480, c.price, c.mult, c.net, c.busbar, c.lugs, c.type));
  s.clients.forEach(n => run('INSERT OR IGNORE INTO clients(name) VALUES(?)', n));
  run("INSERT INTO config(k,v) VALUES('pricing',?)", JSON.stringify(Engine.DEFAULT_CFG));
  run("INSERT INTO config(k,v) VALUES('ct',?)", JSON.stringify(s.ct));
  console.log('Seeded', s.plates.length, 'plates,', s.catalog.length, 'breakers,', s.clients.length, 'clients');
});
if (!q1('SELECT 1 x FROM users LIMIT 1')) {
  const pw = process.env.ADMIN_PASSWORD || crypto.randomBytes(9).toString('base64url');
  run("INSERT INTO users(username,full_name,role,pw_hash) VALUES('admin','Administrator','admin',?)", hashPw(pw));
  console.log(`\n*** First run: admin account created -> username: admin   password: ${pw}  (change it after login)\n`);
}

const cfgRow = k => JSON.parse(q1('SELECT v FROM config WHERE k=?', k).v);
const pricingConfig = () => ({...cfgRow('pricing'), panelStandard: readPanelStandard()});
const cfgHash = () => crypto.createHash('sha256').update(JSON.stringify([Engine.VERSION, Engine.workbook.sourceHash, pricingConfig(), cfgRow('ct'), q('SELECT * FROM plates ORDER BY id'), q('SELECT * FROM catalog ORDER BY id'), q('SELECT * FROM catalog_standard_source ORDER BY catalog_id')])).digest('hex');
const bootstrap = () => ({ plates: q('SELECT * FROM plates ORDER BY id'), catalog: BreakerCatalog.catalogRows(q), clients: q('SELECT * FROM clients ORDER BY name'), cfg: pricingConfig(), ct: cfgRow('ct'), cfgHash: cfgHash(), engine: Engine.VERSION });

function priceQuote(items, discount, revision = false) {
  const plates = q('SELECT * FROM plates ORDER BY id'), cfg = pricingConfig(); let sum = 0;
  const out = items.map((it, i) => {
    if (!it || !it.input || typeof it.input !== 'object' || Array.isArray(it.input)) throw httpErr(400, 'Item inputs required');
    const qty = Number(it.qty ?? 1), input = structuredClone(it.input);
    if (!Number.isFinite(qty) || qty <= 0) throw httpErr(400, 'Item quantity must be positive');
    if (it.type === 'panelboard' || it.type === 'breakerBusbar') {
      const authoritative = b => {
        if (!b) return null;
        const row = BreakerCatalog.catalogSelection(q, b, httpErr);
        if (!row) throw httpErr(400, 'Unknown breaker model');
        return { ...row, catalog_id: row.id, qty: b.qty ?? 1 };
      };
      if (!Array.isArray(input.branches || [])) throw httpErr(400, 'Breaker rows must be a list');
      input.main = authoritative(input.main); input.branches = (input.branches || []).map(authoritative);
    }
    if(it.type==='panelboard')input.busbarMethod=Engine.workbook.panelStandardApplies(input)?(revision?'standard':input.busbarMethod??'standard'):'legacy';
    let r;
    try { r = Engine.priceItem({ type: it.type, input }, plates, cfg); } catch (e) { throw httpErr(400, e.message); }
    const unit = it.type === 'line' ? r.unit : r.price;
    if (!Number.isFinite(unit) || unit < 0) throw httpErr(400, 'Invalid item price');
    sum += unit * qty; return { pos: i + 1, type: it.type, label: it.label || it.type, qty, input, result: r, unit_price: unit };
  });
  return { items: out, total: Math.round(sum * (1 - (+discount || 0) / 100) * 100) / 100 };
}
function saveQuote(user, b) {
  if (!b.uuid || !Array.isArray(b.items) || !b.items.length) throw httpErr(400, 'uuid and items required');
  const dup = q1('SELECT id FROM quotes WHERE uuid=?', b.uuid); if (dup) return getQuote(dup.id, user);       // idempotent offline sync
  if (!q1('SELECT 1 x FROM clients WHERE id=?', +b.client_id)) throw httpErr(400, 'Unknown client');
  if (b.parent_id) getQuote(+b.parent_id, user);
  const disc = Math.min(100, Math.max(0, +b.discount_pct || 0)), p = priceQuote(b.items, disc, Boolean(b.parent_id));
  return tx(() => {
    const n = (q1('SELECT COALESCE(MAX(id),0)+1 n FROM quotes').n), number = `Q-${new Date().getFullYear()}-${String(n).padStart(6, '0')}`;
    const id = +run('INSERT INTO quotes(uuid,number,client_id,user_id,parent_id,project,discount_pct,total,engine_version,cfg_hash,created_offline_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)', b.uuid, number, +b.client_id, user.uid, b.parent_id || null, b.project || '', disc, p.total, Engine.VERSION, cfgHash(), b.created_offline_at || null).lastInsertRowid;
    p.items.forEach(i => run('INSERT INTO quote_items(quote_id,pos,type,label,qty,input,result,unit_price) VALUES(?,?,?,?,?,?,?,?)', id, i.pos, i.type, i.label, i.qty, JSON.stringify(i.input), JSON.stringify(i.result), i.unit_price));
    audit(user.uid, 'quote.create', { id, number, total: p.total }); return getQuote(id, user);
  });
}
function getQuote(id, user) {
  const h = q1('SELECT q.*, c.name client, u.username author FROM quotes q JOIN clients c ON c.id=q.client_id JOIN users u ON u.id=q.user_id WHERE q.id=?', id);
  if (!h || (user.role !== 'admin' && h.user_id !== user.uid)) throw httpErr(404, 'Not found');
  return { ...h, items: q('SELECT * FROM quote_items WHERE quote_id=? ORDER BY pos', id).map(i => ({ ...i, input: JSON.parse(i.input), result: JSON.parse(i.result) })) };
}
const httpErr = (s, m) => Object.assign(new Error(m), { status: s });
const need = (u, role) => { if (!u) throw httpErr(401, 'Login required'); if (role && u.role !== role) throw httpErr(403, 'Administrator only'); return u; };
const attempts = new Map();

// ---- routes: [method, regex, handler(user, body, match, query)] ; role enforcement is server-side only ----
const R = [];
const on = (m, re, f, role) => R.push([m, new RegExp('^' + re + '$'), (u, ...r) => f(role === 'public' ? u : need(u, role), ...r)]);
// Additive status tracker. Existing quote routes and immutable tables are unchanged.
const STATUS = require('./public/quote-status-config.js');
db.exec(`CREATE TABLE IF NOT EXISTS quote_status_history(
 id INTEGER PRIMARY KEY, quote_id INTEGER NOT NULL REFERENCES quotes(id),
 status TEXT NOT NULL, note TEXT NOT NULL DEFAULT '', user_id INTEGER NOT NULL REFERENCES users(id),
 at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')));
 CREATE INDEX IF NOT EXISTS quote_status_latest ON quote_status_history(quote_id,id DESC);
 CREATE TRIGGER IF NOT EXISTS quote_status_no_update BEFORE UPDATE ON quote_status_history
 BEGIN SELECT RAISE(ABORT,'quote status history is append-only'); END;
 CREATE TRIGGER IF NOT EXISTS quote_status_no_delete BEFORE DELETE ON quote_status_history
 BEGIN SELECT RAISE(ABORT,'quote status history is append-only'); END;`);
const statusTimeline = id => q(`SELECT h.*,u.username author FROM quote_status_history h JOIN users u ON u.id=h.user_id WHERE h.quote_id=? ORDER BY h.id`,id);
on('GET','/api/quote-statuses',u=>q(`SELECT q.id quote_id,COALESCE(h.status,?) status,h.note,h.user_id,h.at,h.id status_id
 FROM quotes q LEFT JOIN quote_status_history h ON h.id=(SELECT MAX(s.id) FROM quote_status_history s WHERE s.quote_id=q.id)
 WHERE (?='admin' OR q.user_id=?)`,STATUS.defaultStatus,u.role,u.uid));
on('GET','/api/quotes/(\\d+)/status',(u,_,m)=>{getQuote(+m[1],u);return {quote_id:+m[1],history:statusTimeline(+m[1])};});
on('POST','/api/quotes/(\\d+)/status',(u,b,m)=>{
 if(!STATUS.changeRoles.includes(u.role))throw httpErr(403,'Only administrators may change quotation status');
 getQuote(+m[1],u);
 if(!STATUS.statuses.includes(b.status))throw httpErr(400,'Invalid quotation status');
 if(b.note!==undefined&&(typeof b.note!=='string'||b.note.length>2000))throw httpErr(400,'Status note must be at most 2000 characters');
 return tx(()=>{const row=run('INSERT INTO quote_status_history(quote_id,status,note,user_id) VALUES(?,?,?,?)',+m[1],b.status,b.note||'',u.uid);
  audit(u.uid,'quote.status',{quote_id:+m[1],status:b.status,note:b.note||'',status_id:+row.lastInsertRowid});
  return {quote_id:+m[1],history:statusTimeline(+m[1])};});
});
// Additive document/header/catalog/revision endpoints; original routes below stay intact.
require('./server-extensions.js').install({db,DB_FILE,on,q,q1,run,tx,audit,bootstrap,priceQuote,getQuote,cfgHash,httpErr,Engine});
const readPanelStandard = require('./panel-standard-store.js').install({db,q,q1,run,tx,audit,on,httpErr});
on('POST', '/api/login', (_, b, __, ___, ip) => {
  const a = attempts.get(ip) || { n: 0, t: Date.now() }; if (a.n >= 8 && Date.now() - a.t < 600000) throw httpErr(429, 'Too many attempts');
  const u = q1('SELECT * FROM users WHERE username=? AND active=1', String(b.username || ''));
  if (!u || !checkPw(String(b.password || ''), u.pw_hash)) { attempts.set(ip, { n: a.n + 1, t: Date.now() }); throw httpErr(401, 'Invalid credentials'); }
  attempts.delete(ip); audit(u.id, 'login', null);
  return { token: sign({ uid: u.id, role: u.role, name: u.username, exp: Date.now() + 7 * 864e5 }), user: { id: u.id, username: u.username, full_name: u.full_name, role: u.role } };
}, 'public');
on('GET', '/api/bootstrap', () => bootstrap());
on('POST', '/api/quotes', (u, b) => saveQuote(u, b));
on('GET', '/api/quotes', u => q(`SELECT q.id,q.number,q.uuid,q.total,q.created_at,q.project,c.name client,us.username author FROM quotes q JOIN clients c ON c.id=q.client_id JOIN users us ON us.id=q.user_id ${u.role === 'admin' ? '' : 'WHERE q.user_id=' + (+u.uid)} ORDER BY q.id DESC LIMIT 500`));
on('GET', '/api/quotes/(\\d+)', (u, _, m) => getQuote(+m[1], u));
// admin-only: pricing configuration, inventory, clients, users
on('PUT', '/api/config', (u, b) => {
  if (!b.pricing || typeof b.pricing !== 'object' || Array.isArray(b.pricing)) throw httpErr(400, 'Pricing configuration required');
  try { Engine.workbook.validateConfig(b.pricing); } catch(e) { throw httpErr(400,e.message); }
  const {panelStandard, ...pricing} = b.pricing;
  run("UPDATE config SET v=?,updated_by=?,updated_at=CURRENT_TIMESTAMP WHERE k='pricing'", JSON.stringify(pricing), u.uid); audit(u.uid, 'config.update', pricing); return bootstrap();
}, 'admin');
on('PUT', '/api/plates/(\\d+)', (u, b, m) => { const price = +b.price; if (!(price >= 0)) throw httpErr(400, 'price'); run('UPDATE plates SET price=? WHERE id=?', price, +m[1]); audit(u.uid, 'plate.update', { id: +m[1], price }); return bootstrap(); }, 'admin');
on('PUT', '/api/catalog/(\\d+)', (u, b, m) => { BreakerCatalog.updateCatalogPrice({q1,run,tx,audit,httpErr},u.uid,+m[1],b,true); return bootstrap(); }, 'admin');
on('POST', '/api/catalog', (u, b) => { if (!b.model || !(+b.price >= 0)) throw httpErr(400, 'model/price'); const seq = q1('SELECT MAX(seq)+1 s FROM catalog').s; run('INSERT INTO catalog(seq,section,pole,atf,h,w,d,model,kaic240,kaic480,price,mult,net,busbar,lugs,type) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)', seq, b.section || 'CUSTOM', +b.pole || 1, b.atf || '', +b.h || 0, +b.w || 0, +b.d || 0, b.model, b.kaic240 || '', b.kaic480 || '', +b.price, null, +(b.net ?? b.price), +b.busbar || 0, +b.lugs || 0, b.type || 'MCCB'); audit(u.uid, 'catalog.create', b); return bootstrap(); }, 'admin');
on('POST', '/api/clients', (u, b) => { if (!b.name) throw httpErr(400, 'name'); run('INSERT INTO clients(name,address,contact) VALUES(?,?,?)', b.name.trim(), b.address || '', b.contact || ''); audit(u.uid, 'client.create', b); return bootstrap(); }, 'admin');
on('GET', '/api/users', () => q('SELECT id,username,full_name,role,active,created_at FROM users ORDER BY id'), 'admin');
on('POST', '/api/users', (u, b) => { if (!/^[\w.-]{3,32}$/.test(b.username || '') || String(b.password || '').length < 8 || !['admin', 'user'].includes(b.role)) throw httpErr(400, 'username(3-32), password(>=8), role(admin|user) required'); run('INSERT INTO users(username,full_name,role,pw_hash) VALUES(?,?,?,?)', b.username, b.full_name || '', b.role, hashPw(b.password)); audit(u.uid, 'user.create', { username: b.username, role: b.role }); return { ok: true }; }, 'admin');
on('PUT', '/api/users/(\\d+)', (u, b, m) => { const id = +m[1]; if (id === u.uid && (b.active === 0 || (b.role && b.role !== 'admin'))) throw httpErr(400, 'You cannot demote or disable yourself'); if (b.password) { if (b.password.length < 8) throw httpErr(400, 'password>=8'); run('UPDATE users SET pw_hash=? WHERE id=?', hashPw(b.password), id); } if (b.role) run('UPDATE users SET role=? WHERE id=?', b.role, id); if (b.active != null) run('UPDATE users SET active=? WHERE id=?', b.active ? 1 : 0, id); audit(u.uid, 'user.update', { id, role: b.role, active: b.active, pw: !!b.password }); return { ok: true }; }, 'admin');
on('GET', '/api/audit', () => q('SELECT * FROM audit ORDER BY id DESC LIMIT 200'), 'admin');

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x'), send = (s, o, h = {}) => { res.writeHead(s, { 'Content-Type': 'application/json', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store', ...h }); res.end(JSON.stringify(o)); };
  if (url.pathname.startsWith('/api/')) {
    let body = ''; req.on('data', d => { body += d; if (body.length > 5e6) req.destroy(); });
    return req.on('end', () => {
      try {
        const tok = (req.headers.authorization || '').replace(/^Bearer /, ''), user = tok ? verify(tok) : null, hit = R.find(r => r[0] === req.method && r[1].test(url.pathname));
        if (!hit) return send(404, { error: 'No such endpoint' });
        if (user && !q1('SELECT 1 x FROM users WHERE id=? AND active=1', user.uid)) return send(401, { error: 'Account disabled' });
        if (user) user.role = q1('SELECT role FROM users WHERE id=?', user.uid).role;
        send(200, hit[2](user, body ? JSON.parse(body) : {}, url.pathname.match(hit[1]), url.searchParams, req.socket.remoteAddress));
      } catch (e) { send(e.status || (e.code === 'ERR_SQLITE_ERROR' ? 409 : 500), { error: e.status ? e.message : (e.message || 'Server error') }); }
    });
  }
  let f = path.join(PUB, url.pathname === '/' ? 'index.html' : url.pathname); if (!f.startsWith(PUB) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(PUB, 'index.html');
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': f.endsWith('sw.js') ? 'no-cache' : 'public, max-age=300' }); fs.createReadStream(f).pipe(res);
}).listen(PORT, () => console.log('Quotation server on http://localhost:' + server.address().port));
