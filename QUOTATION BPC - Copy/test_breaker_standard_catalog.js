'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { backupDatabase } = require('./migrate');
const catalog = require('./breaker-standard-catalog');
const standard = require('./panel_standard_data.json');

const sourceFile = path.resolve(process.argv[2] || 'quotes.db');
const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'breaker-standard-'));
const DB_FILE = path.join(directory, 'test.db');
backupDatabase(sourceFile, DB_FILE);
const db = new DatabaseSync(DB_FILE);
db.exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000');
const q = (sql, ...parameters) => db.prepare(sql).all(...parameters);
const q1 = (sql, ...parameters) => db.prepare(sql).get(...parameters);
const run = (sql, ...parameters) => db.prepare(sql).run(...parameters);
function tx(action) {
 db.exec('BEGIN IMMEDIATE');
 try { const result = action(); db.exec('COMMIT'); return result; }
 catch (error) { db.exec('ROLLBACK'); throw error; }
}
const audit = (actor, action, obj) => run('INSERT INTO audit(user_id,action,detail) VALUES(?,?,?)', actor, action, JSON.stringify(obj));
const httpErr = (status, message) => Object.assign(new Error(message), { status });
const ctx = { db, DB_FILE, q, q1, run, tx, audit, httpErr };

try {
 const before = new Map(q('SELECT * FROM catalog ORDER BY id').map(row => [row.id, row]));
 const quotes = q('SELECT * FROM quotes ORDER BY id');
 const quoteItems = q('SELECT * FROM quote_items ORDER BY id');
 const hadMigration = Boolean(q1("SELECT v FROM meta WHERE k='standard_breaker_catalog_v1'"));
 const report = catalog.migration(ctx, standard);
 const rows = catalog.catalogRows(q);
 assert.equal(rows.filter(row => row.standard_source_row != null).length, 208);
 assert.equal(new Set(standard.breakers.map(row => row.model)).size, 194);
 assert.equal(report.updated + report.unchanged + report.added, 208);
 if (!hadMigration) assert.equal(rows.length, before.size + report.added);
 const untouched = rows.filter(row => row.standard_source_row == null);
 assert.equal(untouched.length, report.untouched);
 for (const row of untouched) {
  const old = before.get(row.id);
  for (const field of Object.keys(old)) {
   if (field === 'price' && row.unpriced) assert.equal(row[field], null);
   else assert.equal(row[field], old[field], row.model + ' ' + field);
  }
 }
 const standardRows = new Map(rows.filter(row => row.standard_source_row != null).map(row => [row.standard_source_row, row]));
 const byModel = new Map();
 for (const row of standard.breakers) {
  const actual = standardRows.get(row.source_row);
  if (!byModel.has(row.model)) byModel.set(row.model, []);
  byModel.get(row.model).push(actual);
  for (const field of ['atf', 'h', 'w', 'd', 'busbar', 'mult', 'kaic230', 'kaic380', 'kaic400', 'kaic440',
   'kaic480N', 'kaic600', 'origin_series', 'standard_family', 'busbar_size']) {
   assert.equal(actual[field], row[field], row.model + ' ' + field);
  }
  if (!hadMigration) {
   assert.equal(actual.price, row.price);
   assert.equal(actual.net, row.net);
  }
 }
 const duplicateGroups = [...byModel.values()].filter(group => group.length > 1);
 assert.equal(duplicateGroups.length, 14);
 for (const group of duplicateGroups) {
  assert.equal(group.length, 2);
  assert.notEqual(group[0].id, group[1].id);
  assert.notEqual(group[0].origin_series + group[0].atf, group[1].origin_series + group[1].atf);
 }
 const duplicates = rows.filter(row => row.model === 'EZC400N3320N' && row.standard_source_row != null);
 assert.deepEqual(duplicates.map(row => row.origin_series).sort(), ['EZC400H', 'EZC400N']);
 assert.notEqual(duplicates[0].id, duplicates[1].id);
 for (const duplicate of duplicates) {
  assert.equal(catalog.catalogSelection(q, { catalog_id: duplicate.id }, httpErr).price, duplicate.price);
 }
 assert.throws(() => catalog.catalogSelection(q, { model: duplicates[0].model }, httpErr), /Choose the breaker series/);
 const missing = rows.find(row => row.standard_source_row != null && row.unpriced);
 if (missing) {
  assert.equal(missing.price, null);
  assert.throws(() => catalog.catalogSelection(q, { catalog_id: missing.id }, httpErr), /Set a list price/);
  assert.throws(() => catalog.updateCatalogPrice(ctx, null, missing.id, { price: 0 }), /positive list price/);
  catalog.updateCatalogPrice(ctx, null, missing.id, { price: 100 });
  assert.equal(catalog.catalogSelection(q, { catalog_id: missing.id }, httpErr).net, 100 * missing.mult);
 }
 const beforeRetry = q('SELECT * FROM catalog ORDER BY id');
 assert.deepEqual(catalog.migration(ctx, standard), JSON.parse(JSON.stringify(report)));
 assert.deepEqual(q('SELECT * FROM catalog ORDER BY id'), beforeRetry);
 assert.deepEqual(q('SELECT * FROM quotes ORDER BY id'), quotes);
 assert.deepEqual(q('SELECT * FROM quote_items ORDER BY id'), quoteItems);
 assert.equal(q('PRAGMA foreign_key_check').length, 0);
 console.log(JSON.stringify({ ...report, duplicateRows: duplicates.map(({ id, origin_series, price }) => ({ id, origin_series, price })),
  preservedQuotes: quotes.length, preservedQuoteItems: quoteItems.length, idempotent: true }, null, 2));
} finally {
 db.close();
 for (const entry of fs.readdirSync(directory)) fs.unlinkSync(path.join(directory, entry));
 fs.rmdirSync(directory);
}
