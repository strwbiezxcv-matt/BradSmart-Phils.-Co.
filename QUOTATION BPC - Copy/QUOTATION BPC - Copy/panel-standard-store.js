const fs = require('node:fs');
const path = require('node:path');
const data = require('./panel_standard_data.json');

const busbarKey = ['type', 'pole', 'frame'];
const lengths = ['breaker_to_breaker', 'lugs_termination', 'bending', 'contingency'];
const busbarValues = [...lengths, 'total_length', 'last_branch_extension', 'main_to_branches'];
const clearanceKey = ['family'];
const clearanceValues = [
  'top_to_main_lugs', 'side_to_branch_lugs', 'last_branch_extension',
  'main_bus_to_grounding_bus', 'grounding_bus_to_bottom', 'main_to_first_branch',
  'offset', 'branch_breaker_to_breaker', 'minimum_depth'
];

function install({db, q, q1, run, tx, audit, on, httpErr}) {
  function write(table, key, fields, rows) {
    const columns = [...key, ...fields];
    const sql = `INSERT INTO ${table}(${columns.join(',')}) VALUES(${columns.map(() => '?').join(',')})
      ON CONFLICT(${key.join(',')}) DO UPDATE SET ${fields.map(field => field+'=excluded.'+field).join(',')}`;
    for (const row of rows) run(sql, ...columns.map(field => field === 'minimum_depth' ? JSON.stringify(row[field]) : row[field]));
  }

  function read() {
    return {
      busbarStandard: q('SELECT * FROM busbar_standard ORDER BY rowid'),
      panelClearances: q('SELECT * FROM panel_clearances ORDER BY rowid').map(row => ({
        ...row, minimum_depth: JSON.parse(row.minimum_depth)
      }))
    };
  }

  tx(() => {
    db.exec(fs.readFileSync(path.join(__dirname, 'panel-standard-migration.sql'), 'utf8'));
    if (q1("SELECT 1 FROM meta WHERE k='panel_standard_tables_v1'")) return;
    write('busbar_standard', busbarKey, busbarValues, data.busbar_length_table);
    write('panel_clearances', clearanceKey, clearanceValues, data.panel_clearances);
    run("INSERT INTO meta(k,v) VALUES('panel_standard_tables_v1','1')");
  });

  const validNumber = value => typeof value === 'number' && Number.isFinite(value) && value >= 0;
  function inputs(rows, current, keys, fields, validate) {
    const keyOf = row => JSON.stringify(keys.map(key => row?.[key]));
    if (!Array.isArray(rows) || rows.length !== current.length) throw httpErr(400, 'Keep every existing standard row.');
    const indexed = new Map(rows.map(row => [keyOf(row), row]));
    return current.map(previous => {
      const row = indexed.get(keyOf(previous));
      if (!row) throw httpErr(400, 'Keep the existing standard row identifiers.');
      if (fields.some(field => field !== 'minimum_depth' && !validNumber(row[field])))
        throw httpErr(400, 'Enter nonnegative millimeter values for all measurements.');
      return validate(row, previous);
    });
  }

  on('GET', '/api/panel-standard', read, 'admin');
  on('PUT', '/api/panel-standard', (user, body) => tx(() => {
    const previous = read();
    const busbar = inputs(body.busbarStandard, previous.busbarStandard, busbarKey, busbarValues, row => {
      const total_length = lengths.reduce((total, field) => total + row[field], 0);
      if (!Number.isFinite(total_length) || total_length <= 0) throw httpErr(400, 'Busbar length must be greater than zero.');
      return {...row, total_length};
    });
    const clearances = inputs(body.panelClearances, previous.panelClearances, clearanceKey, clearanceValues, (row, old) => {
      if (row.branch_breaker_to_breaker <= 2 * row.offset) throw httpErr(400, 'Breaker spacing must exceed twice the offset.');
      if (!Array.isArray(row.minimum_depth) || row.minimum_depth.length !== old.minimum_depth.length ||
          row.minimum_depth.some((depth, index) => depth?.nema !== old.minimum_depth[index].nema ||
            !validNumber(depth.one_shot) || (depth.bridge !== null && !validNumber(depth.bridge))))
        throw httpErr(400, 'Enter valid minimum depths for each existing enclosure type.');
      return row;
    });
    write('busbar_standard', busbarKey, busbarValues, busbar);
    write('panel_clearances', clearanceKey, clearanceValues, clearances);
    const updated = read();
    audit(user.uid, 'panel_standard.update', {previous, updated});
    return updated;
  }), 'admin');
  return read;
}

module.exports = {install};
