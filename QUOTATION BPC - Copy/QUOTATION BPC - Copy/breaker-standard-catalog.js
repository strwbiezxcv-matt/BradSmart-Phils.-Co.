'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { backupDatabase } = require('./migrate');

const migrationKey = 'standard_breaker_catalog_v1';
const columns = ['kaic230', 'kaic380', 'kaic400', 'kaic440', 'kaic480N', 'kaic600',
 'busbar_size', 'origin_series', 'standard_family'];
const pricingFields = ['pole', 'atf', 'h', 'w', 'd', 'price', 'mult', 'net', 'busbar', 'lugs', 'type'];
const normalized = value => String(value ?? '').trim().replace(/\s+/g, ' ').toUpperCase();
const rating = value => normalized(value).replace(/\s/g, '').replace(/^630AF\/630AF$/, '630AT/630AF');
const sameValue = (before, after) => typeof before === 'number' && typeof after === 'number'
 ? Math.abs(before - after) <= 1e-9 * Math.max(1, Math.abs(before), Math.abs(after))
 : before === after;

function migration(c, source) {
 const { db, DB_FILE, q, q1, run, tx, audit } = c;
 const prior = () => q1('SELECT v FROM meta WHERE k=?', migrationKey);
 if (prior()) return JSON.parse(prior().v);
 return tx(() => {
  if (prior()) return JSON.parse(prior().v);
  const breakers = source.breakers;
  if (!Array.isArray(breakers) || breakers.length !== 208) throw Error('Expected 208 breaker rows in STANDARD.xlsx');
  const backup = path.join(path.dirname(DB_FILE), path.basename(DB_FILE) + '.before-breaker-standard-' + crypto.randomUUID() + '.db');
  backupDatabase(DB_FILE, backup);
  const sql = fs.readFileSync(path.join(__dirname, 'breaker-standard-migration.sql'), 'utf8');
  const installed = new Set(q('PRAGMA table_info(catalog)').map(row => row.name.toLowerCase()));
  for (const statement of sql.split(';').map(part => part.trim()).filter(Boolean)) {
   const added = statement.match(/^ALTER TABLE catalog ADD COLUMN (\w+)/i)?.[1];
   if (!added || !installed.has(added.toLowerCase())) db.exec(statement);
  }

  const oldRows = q('SELECT * FROM catalog ORDER BY seq,id');
  const grouped = new Map();
  for (const row of oldRows) {
   const key = normalized(row.model);
   if (!grouped.has(key)) grouped.set(key, []);
   grouped.get(key).push(row);
  }
  const used = new Set();
  const standardModels = new Set();
  const changed = Object.create(null);
  const counts = { updated: 0, added: 0, unchanged: 0, addedNewModels: 0 };
  let seq = oldRows.reduce((last, row) => Math.max(last, row.seq), 0);
  for (const sourceRow of breakers) {
   const key = normalized(sourceRow.model);
   const candidates = (grouped.get(key) || []).filter(row =>
    row.pole === sourceRow.pole && rating(row.atf) === rating(sourceRow.atf)
   );
   const free = candidates.filter(row => !used.has(row.id));
   const existing = free.find(row => normalized(row.origin_series) === normalized(sourceRow.origin_series))
    || free.find(row => sameValue(row.price, sourceRow.price ?? 0))
    || free[0];
   const previous = existing || candidates[0];
   const values = {
    pole: sourceRow.pole, atf: sourceRow.atf, h: sourceRow.h, w: sourceRow.w, d: sourceRow.d,
    price: sourceRow.price ?? 0, mult: sourceRow.mult ?? null, net: sourceRow.net ?? 0,
    busbar: sourceRow.busbar ?? previous?.busbar ?? null,
    lugs: sourceRow.lugs ?? previous?.lugs ?? null,
    type: sourceRow.type
   };
   const details = columns.map(column => sourceRow[column] ?? null);
   const args = [...pricingFields.map(field => values[field]), ...details];
   let id;
   if (existing) {
    id = existing.id;
    used.add(id);
    const differences = pricingFields.filter(field => !sameValue(existing[field], values[field]));
    if (differences.length) {
     counts.updated++;
     for (const field of differences) changed[field] = (changed[field] || 0) + 1;
    } else counts.unchanged++;
    run('UPDATE catalog SET ' + [...pricingFields, ...columns].map(field => field + '=?').join(',') + ' WHERE id=?', ...args, id);
   } else {
    counts.added++;
    if (!grouped.has(key) && !standardModels.has(key)) counts.addedNewModels++;
    const fields = ['seq', 'section', 'model', 'kaic240', 'kaic480', ...pricingFields, ...columns];
    id = Number(run('INSERT INTO catalog(' + fields.join(',') + ') VALUES(' + fields.map(() => '?').join(',') + ')',
     ++seq, previous?.section ?? sourceRow.type, sourceRow.model,
     previous?.kaic240 ?? sourceRow.kaic230 ?? null, previous?.kaic480 ?? sourceRow.kaic480N ?? null, ...args).lastInsertRowid);
   }
   standardModels.add(key);
   run('INSERT INTO catalog_standard_source(catalog_id,standard_source_row,standard_list_price,unpriced) VALUES(?,?,?,?)',
    id, sourceRow.source_row, sourceRow.price ?? null, Number(sourceRow.price == null));
  }
  const report = { ...counts, sourceRows: breakers.length, uniqueModels: standardModels.size,
   untouched: oldRows.length - used.size, changedFields: changed, backup };
  run('INSERT INTO meta(k,v) VALUES(?,?)', migrationKey, JSON.stringify(report));
  audit(null, 'standard.breaker-catalog.import', report);
  console.log('Breaker standard import: ' + JSON.stringify(report));
  return report;
 });
}

const select = `SELECT c.*,s.source_row,s.source_price,st.standard_source_row,
 COALESCE(st.unpriced,s.unpriced,0) source_unpriced
 FROM catalog c LEFT JOIN catalog_source_meta s ON s.catalog_id=c.id
 LEFT JOIN catalog_standard_source st ON st.catalog_id=c.id`;

function catalogRow(row) {
 if (!row) return null;
 const standardMissing = row.standard_source_row != null && Boolean(row.source_unpriced);
 const missing = standardMissing || Boolean(row.source_unpriced && row.price === 0 && row.net === 0);
 return { ...row, price: missing ? null : row.price, no_price: missing, unpriced: missing };
}

function catalogRows(q, sourceOrder = false) {
 const order = sourceOrder ? 'COALESCE(s.source_row,100000+c.seq),c.id' : 'c.seq,c.id';
 return q(select + ' ORDER BY ' + order).map(catalogRow);
}

function catalogSelection(q, breaker, httpErr) {
 const rows = breaker.catalog_id != null
  ? q(select + ' WHERE c.id=?', Number(breaker.catalog_id))
  : q(select + ' WHERE c.model=? ORDER BY c.seq,c.id', breaker.model || '');
 if (breaker.catalog_id == null && rows.filter(row => row.standard_source_row != null).length > 1) {
  throw httpErr(400, 'Choose the breaker series from the catalog');
 }
 const row = catalogRow(rows[0]);
 if (row?.standard_source_row != null && row.unpriced) throw httpErr(400, 'Set a list price for this breaker before quoting it');
 return row;
}

function updateCatalogPrice(c, actor, id, body, legacy = false) {
 const { q1, run, tx, audit, httpErr } = c;
 return tx(() => {
  const row = q1(select + ' WHERE c.id=?', id);
  if (!row) throw httpErr(404, 'Breaker not found');
  const price = body.price == null ? row.price : Number(body.price);
  const net = body.net == null
   ? row.mult != null ? price * row.mult : row.standard_source_row != null || legacy ? row.net : price
   : Number(body.net);
  if (!Number.isFinite(price) || price < 0 || !Number.isFinite(net) || net < 0) {
   throw httpErr(400, 'Finite nonnegative price/net required');
  }
  if (row.standard_source_row != null && row.source_unpriced && !(price > 0)) {
   throw httpErr(400, 'Enter a positive list price for this breaker');
  }
  run('UPDATE catalog SET price=?,net=? WHERE id=?', price, net, row.id);
  if (!legacy) run('UPDATE catalog_source_meta SET unpriced=0 WHERE catalog_id=?', row.id);
  if (price > 0) run('UPDATE catalog_standard_source SET unpriced=0 WHERE catalog_id=?', row.id);
  audit(actor, 'catalog.update', { id: row.id, model: row.model, price, net });
 });
}

module.exports = { migration, catalogRows, catalogSelection, updateCatalogPrice };
