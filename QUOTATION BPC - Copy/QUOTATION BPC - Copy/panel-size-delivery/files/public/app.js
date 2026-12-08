'use strict';
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '₱' + Number(n || 0).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const idb = new Promise((res, rej) => { const r = indexedDB.open('qb', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const kv = async (k, v) => { const d = await idb; return new Promise((res, rej) => { const s = d.transaction('kv', v === undefined ? 'readonly' : 'readwrite').objectStore('kv'), q = v === undefined ? s.get(k) : s.put(v, k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); };
const S = { user: JSON.parse(localStorage.u || 'null'), token: localStorage.t || '', boot: null, draft: { client_id: '', project: '', discount_pct: 0, items: [], parent_id: null }, tab: 'new', online: navigator.onLine, outbox: [], msg: '', view: null };

async function api(m, p, b) {
  const r = await fetch(p, { method: m, headers: { 'Content-Type': 'application/json', ...(S.token ? { Authorization: 'Bearer ' + S.token } : {}) }, body: b ? JSON.stringify(b) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { if (r.status === 401 && p !== '/api/login') logout(); throw Object.assign(new Error(j.error || r.statusText), { status: r.status }); }
  return j;
}
const isNet = e => !e.status;                                      // fetch failure => offline
function logout() { S.user = null; S.token = ''; localStorage.removeItem('u'); localStorage.removeItem('t'); render(); }
async function loadBoot() { try { S.boot = await api('GET', '/api/bootstrap'); await kv('boot', S.boot); S.online = true; } catch (e) { if (!isNet(e)) throw e; S.online = false; S.boot = await kv('boot'); } }
async function saveDraft() { await kv('draft', S.draft); }
async function syncOutbox() {
  S.outbox = (await kv('outbox')) || []; if (!S.outbox.length || !S.token) return paint();
  const keep = [];
  for (const q of S.outbox) { try { await api('POST', '/api/quotes', q); } catch (e) { if (isNet(e)) { keep.push(q, ...S.outbox.slice(S.outbox.indexOf(q) + 1)); break; } keep.push({ ...q, error: e.message }); } }
  S.outbox = keep.filter((q, i, a) => a.indexOf(q) === i); await kv('outbox', S.outbox); paint(); if (S.tab === 'history') render();
}
const dimensionKeys = type => type === 'enclosure' || type === 'pullbox' ? ['h', 'w', 'd'] : type === 'specialFab' ? ['h', 'w'] : [];
const dimensionNames = { h: 'Height', w: 'Width', d: 'Depth' };
const panelSizeKeys = ['h', 'w', 'd'];
const customSize = (it, k) => it.input.size?.[k] !== undefined && it.input.size?.[k] !== null;
const dimensionErrors = it => it.type === 'panelboard' ? panelSizeKeys.filter(k => customSize(it, k) && (typeof it.input.size[k] !== 'number' || !Number.isFinite(it.input.size[k]) || it.input.size[k] <= 0)) : dimensionKeys(it.type).filter(k => typeof it.input[k] !== 'number' || !Number.isFinite(it.input[k]) || it.input[k] <= 0);
const dimensionInputId = (it, i, k) => it.type === 'panelboard' ? `size-${i}-${k.toUpperCase()}` : `dim-${i}-${k}`;
const invalidDimensionItems = () => S.draft.items.map((it, i) => ({ i, keys: dimensionErrors(it) })).filter(row => row.keys.length);
const dimensionSummary = invalid => invalid.length ? 'Complete required dimensions on ' + (invalid.length === 1 ? 'item ' : 'items ') + invalid.map(row => row.i + 1).join(' and ') : '';
const calc = it => { const invalidDimensions = dimensionErrors(it); if (invalidDimensions.length) return { invalidDimensions, err: 'Complete required dimensions.', unit: 0 }; try { const r = Engine.priceItem({ type: it.type, input: it.input }, S.boot.plates, S.boot.cfg); return { r, unit: it.type === 'line' ? r.unit : r.price }; } catch (e) { return { err: e.message, unit: 0 }; } };
const totals = () => { const sub = S.draft.items.reduce((s, it) => s + calc(it).unit * (+it.qty || 0), 0); return { sub, total: Math.round(sub * (1 - (+S.draft.discount_pct || 0) / 100) * 100) / 100 }; };

// ---------- item schemas ----------
const NEMA = ['NEMA 1', 'NEMA 12', 'NEMA 3R', 'NEMA 4X'], PBN = ['NEMA 1 ( SCREW TYPE COVER)', 'NEMA 1 ( HINGED TYPE COVER)', 'NEMA 12 ( SCREW TYPE COVER )', 'NEMA 12 ( HINGED TYPE COVER )', 'NEMA 3R ( SCREW TYPE COVER )', 'NEMA 3R ( HINGED TYPE COVER )', 'NEMA 4X ( SCREW TYPE COVER )', 'NEMA 4X ( HINGED TYPE COVER )'];
const VOLTS = ['220V', '230V', '240V', '380V', '400V', '415V', '440V', '460V', '480V', '600V'];
const quotePlateAllowed = name => !/^\s*B\.?\s*I\.?(?=\s|\d|$)/i.test(String(name));
function quoteCableChoices(input) {
  const choices = Engine.workbook.cableChoices(input, S.boot.cfg);
  return {...choices, plate:choices.plate.filter(quotePlateAllowed), availablePlates:choices.availablePlates.filter(quotePlateAllowed),
    finish:choices.finish.filter(finish => Engine.workbook.cableChoices({...input,finish}, S.boot.cfg).plate.some(quotePlateAllowed))};
}
const TYPES = {
  enclosure: { name: 'Enclosure / TTC', def: { kind: 'ENCLOSURE', nema: 'NEMA 12', w: 1100, h: 2000, d: 600, plate: 'G.I. 2.0mm ( ga # 14 )' }, f: [['kind', 'sel', ['ENCLOSURE', 'TTC']], ['nema', 'sel', NEMA], ['w', 'num', 'Width (mm)'], ['h', 'num', 'Height (mm)'], ['d', 'num', 'Depth (mm)'], ['plate', 'plate', 'ENCLOSURE']] },
  pullbox: { name: 'Pull box / Wire gutter', def: { nema: PBN[0], h: 2200, w: 300, d: 250, plate: '', finish: 'POWDER COATED FINISHED' }, f: [['nema', 'sel', PBN], ['h', 'num', 'H (mm)'], ['w', 'num', 'W (mm)'], ['d', 'num', 'D (mm)'], ['plate', 'plate', 'PULLBOX', 1], ['finish', 'sel', ['POWDER COATED FINISHED', 'HOT DIPPED GALVANIZED FINISHED']]] },
  specialFab: { name: 'Special fabrication (plate)', def: { plate: 'G.I. 1.5MM (16)', h: 900, w: 60, punches: 3, bends: 15 }, f: [['plate', 'plate', 'SPECIAL'], ['h', 'num', 'H (mm)'], ['w', 'num', 'W (mm)'], ['punches', 'num', 'Punching pts'], ['bends', 'num', 'Bending pts']] },
  line: { name: 'Accessory / Breaker line', def: { desc: '', price: 0 }, f: [['desc', 'txt', 'Description / model'], ['price', 'num', 'Net / price w/ VAT (PHP)']] },
  panelboard: { name: 'Panel / ATS / MTS / ECB', def: Engine.workbook.defaults(),
    f: [['profile', 'sel', Engine.workbook.PROFILES], ['panelType', 'sel', Engine.workbook.PANEL_TYPES], ['name', 'txt', 'Panel name'], ['rating', 'sel', Engine.PB.map(r => r[0])], ['nema', 'sel', NEMA], ['cubicles', 'num', 'Cubicles'], ['voltage', 'sel', VOLTS], ['build', 'sel', ['', 'ENCLOSURE AND BUSBAR', 'ENCLOSURE, BUSBAR AND LUGS', 'BREAKER, BUSBAR AND LUGS']], ['plate', 'plate', 'PANEL', 1], ['metering', 'chk', 'Metering'], ['ct', 'ct'], ['pilot', 'chk', 'Pilot light'], ['extras', 'num', 'Other accessories (PHP)']] },
  cabletray: { name: 'Cable tray / Wireway / Raceway', def: Engine.workbook.cableDefaults(), f: [['component','sel',[]],['product','sel',[]],['shape','sel',[]],['finish','sel',[]],['cover','sel',[]],['plate','sel',[]],['separator','sel',[]],['construction','sel',[]],['w','num','Width (mm)'],['h','num','Height (mm)'],['length','num','Stock length (mm)'],['hangerWidth','num','Hanger width (mm)'],['hangerHeight','num','Hanger height (mm)'],['stopper','sel',[]],['batchQty','num','Fabrication batch quantity']] },
  breakerBusbar: { name: 'Breaker / Busbar gutter', def: Engine.workbook.gutterDefaults(), f: [['component','sel',[]],['nema','sel',[]],['rating','sel',[]],['ground','sel',[]],['build','sel',[]],['plate','sel',[]],['includeBreaker','chk','Include breaker gutter'],['includeBusbar','chk','Include busbar gutter']] }
};
const fld = (i, [k, t, a, auto], v) => {
  const d = `data-i="${i}" data-k="${k}" data-t="${t}"`, lab = x => `<label>${esc(x)}`;
  if (t === 'sel') return `${lab(k)}<select ${d}>${(k === 'plate' ? a.filter(quotePlateAllowed) : a).map(o => `<option ${o === v ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`;
  if (t === 'plate') return `${lab('plate')}<select ${d}>${auto ? '<option value="">(auto)</option>' : ''}${S.boot.plates.filter(p => p.sheet === a && quotePlateAllowed(p.name)).map(p => `<option ${p.name === v ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>`;
  if (t === 'ct') return `${lab('CT (if metering)')}<select ${d}><option value="">-</option>${S.boot.ct.map(c => `<option ${c.name === v ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>`;
  if (t === 'chk') return `<label><br><input type="checkbox" style="width:auto" ${d} ${v ? 'checked' : ''}> ${esc(a)}</label>`;
  return `${lab(a)}<input ${t === 'num' ? 'type="number" step="any" min="0"' : ''} ${d} value="${esc(v)}"></label>`;
};
const cat = r => ({ catalog_id: r.id, model: r.model, atf: r.atf, pole: r.pole, h: r.h, w: r.w, d: r.d, price: r.price, net: r.net, busbar: r.busbar, lugs: r.lugs, kaic240: r.kaic240, kaic480: r.kaic480 });
function dimensionField(it, i, k) {
  const name = dimensionNames[k], invalid = dimensionErrors(it).includes(k), id = `dim-${i}-${k}`;
  return `<div class="dimension-field"><label for="${id}">${name} <span class="required-mark" aria-hidden="true">*</span><span class="dimension-unit">mm</span></label><input id="${id}" type="number" inputmode="decimal" step="any" min="5e-324" required aria-required="true" aria-invalid="${invalid}" aria-describedby="${id}-error" data-i="${i}" data-k="${k}" data-t="num" value="${esc(it.input[k])}"><span id="${id}-error" class="dimension-error" aria-live="polite">${invalid ? name + ' is required. Enter a number greater than 0.' : ''}</span></div>`;
}
function panelStandards(it, c) {
  if (c.r?.dims?.standard) return c.r.dims.standard;
  try { return Engine.priceItem({type:it.type,input:{...it.input,size:undefined}}, S.boot.plates, S.boot.cfg).dims.standard; } catch { return {}; }
}
function calculatedSize(c, i) {
  const it = S.draft.items[i], standard = panelStandards(it, c);
  return `<fieldset class="dimension-group calculated-size"><legend>Enclosure size (mm)</legend><p class="dimension-note">Standard dimensions follow the rating and breakers. Edit any dimension to customize it.</p><div class="dimension-grid">${panelSizeKeys.map(k => {
    const id = dimensionInputId(it, i, k), custom = customSize(it, k), invalid = dimensionErrors(it).includes(k);
    return `<div class="dimension-field"><label for="${id}">${dimensionNames[k]}<span class="size-badge" data-size-badge="${k}">${custom ? 'Custom' : 'Standard'}</span><span class="dimension-unit">mm</span></label><input id="${id}" class="calculated-dimension" type="number" inputmode="decimal" step="any" min="5e-324" required aria-required="true" aria-invalid="${invalid}" aria-describedby="${id}-error ${id}-warning" data-i="${i}" data-size="${k}" data-calculated-dimension="${k.toUpperCase()}" value="${esc(custom ? it.input.size[k] : standard[k] ?? '')}"><span id="${id}-error" class="dimension-error" aria-live="polite">${invalid ? dimensionNames[k] + ' is required. Enter a number greater than 0.' : ''}</span><span id="${id}-warning" class="size-warning" aria-live="polite">${custom && !invalid && it.input.size[k] < standard[k] ? 'Smaller than the standard size for this rating; breakers may not fit' : ''}</span></div>`;
  }).join('')}</div><button type="button" data-size-reset="${i}">Reset to standard</button></fieldset>`;
}
function pickerHtml(i) {
  const q = (S.pick?.[i] || '').toLowerCase(), rows = q.length < 2 ? [] : S.boot.catalog.filter(c => (c.model + ' ' + c.atf + ' ' + c.section).toLowerCase().includes(q)).slice(0, 40);
  return `<div class="card"><h3>Breakers</h3><div class="row"><div style="flex:2"><label class="search-field">Search model / rating / series${UI.icon('search')}<input data-pick="${i}" value="${esc(S.pick?.[i] || '')}" placeholder="e.g. EZC100N, 63AT, NSX250"></label></div>
  <div style="flex:3"><label>Result<select id="pk${i}">${rows.map(c => `<option value="${c.id}">${esc(c.model)} · ${esc(c.atf)} · ${c.pole}P · net ${money(c.net)}</option>`).join('')}</select></label></div>
  <div style="width:70px"><label>Qty<input id="pq${i}" type="number" min="1" value="1"></label></div>${S.draft.items[i].type === 'panelboard' ? `<button data-act="main" data-i="${i}">Set main</button>` : ''}<button data-act="branch" data-i="${i}">Add breaker row</button></div></div>`;
}
function itemCard(it, i) {
  const T = TYPES[it.type], c = calc(it), inp = it.input;
  let fields = T.f.map(f => [...f]);
  if (it.type === 'panelboard') {
    const choices = Engine.workbook.choices(inp.profile || 'BRADSMART', inp.panelType || 'PANELBOARD', S.boot.cfg);
    fields = fields.map(f => f[0] === 'rating' ? [f[0], 'sel', choices.ratings] : f[0] === 'plate' && inp.profile && inp.profile !== 'BRADSMART' ? ['plate', 'sel', ['', ...choices.plates]] : f);
  } else if (it.type === 'cabletray' || it.type === 'breakerBusbar') {
    const choices = it.type === 'cabletray' ? quoteCableChoices(inp) : Engine.workbook.gutterChoices(S.boot.cfg);
    fields = fields.map(f => f[1] === 'sel' ? [f[0], 'sel', choices[f[0]]] : f);
  }
  const dimensions = dimensionKeys(it.type);
  let body = (dimensions.length ? `<fieldset class="dimension-group"><legend>Dimensions (mm)</legend><div class="dimension-grid">${dimensions.map(k => dimensionField(it, i, k)).join('')}</div>${it.type === 'specialFab' ? '<p class="dimension-note">Depth is not part of this profile\'s pricing.</p>' : ''}</fieldset>` : it.type === 'panelboard' ? calculatedSize(c, i) : '') + `<div class="grid">${fields.filter(f => !dimensions.includes(f[0])).map(f => fld(i, f, inp[f[0]])).join('')}</div>`;
  if (it.type === 'panelboard' || it.type === 'breakerBusbar') body += pickerHtml(i) + (it.type === 'panelboard' ? `<div class="mut">Main: ${inp.main ? `${esc(inp.main.model)} × ${esc(inp.main.qty || 1)} <button data-act="rmm" data-i="${i}">Remove main</button>` : '<i>none</i>'}</div>` : '') + ((inp.branches || []).length ? `<table><tr><th>Breaker row</th><th class="r">Qty</th><th class="r">Net</th><th></th></tr>${inp.branches.map((b, j) => `<tr><td>${esc(b.model)}</td><td class="r"><input type="number" min="1" step="1" data-branch="${j}" data-item="${i}" value="${b.qty}" aria-label="Breaker quantity"></td><td class="r">${money(b.net)}</td><td><button class="bad" data-act="rmb" data-i="${i}" data-j="${j}">Remove</button></td></tr>`).join('')}</table>` : '');
  if (it.type === 'line') body += `<div class="mut">Unit = CEILING(price × ${S.boot.cfg.vat}, ${S.boot.cfg.ceilStep})</div>`;
  return `<section class="card item-card" id="item-${i}" data-visual-key="${Motion.key(it)}"><header class="item-head"><div class="item-title"><span class="item-number">${i + 1}</span><b>${esc(T.name)}</b></div><div class="item-qty"><label>Quantity<input data-i="${i}" data-k="qty" data-t="num" type="number" min="1" value="${it.qty}" aria-label="Item ${i + 1} quantity"></label></div><div class="tot item-price" id="p${i}">${c.invalidDimensions ? '--' : c.err ? `<span class="err" title="${esc(c.err)}">error</span>` : money(c.unit * it.qty)}</div><button class="bad" data-act="rm" data-i="${i}" aria-label="Remove item ${i + 1}">Remove</button></header><div class="item-body">${body}<div id="breakdown${i}">${breakdown(c)}</div></div></section>`;
}
const detailValue = (c, key) => {
  if (c.err) return '--';
  if (key === 'plate') return c.r?.plate || 'Not provided by this profile';
  const value = key === 'price' ? (c.r?.price ?? c.r?.unit) : c.r?.[key];
  return typeof value === 'number' && Number.isFinite(value) ? key === 'area' ? String(value) + ' mm²' : money(value) : c.err ? '--' : 'Not provided by this profile';
};
function breakdown(c) {
  const fields = ['materials','fabrication','frame','breakers','busbar','lugs','accessories','labor','markup'];
  return `<p class="calculation-error err" data-calculation-error role="status" ${c.err && !c.invalidDimensions ? '' : 'hidden'}>${c.err && !c.invalidDimensions ? esc(c.err) : ''}</p><details class="calculation-details noprint"><summary>Calculation details</summary><dl class="costs"><dt>Area</dt><dd data-result="area">${esc(detailValue(c,'area'))}</dd><dt>Plate</dt><dd data-result="plate">${esc(detailValue(c,'plate'))}</dd><dt>Selling price before rounding</dt><dd data-result="selling">${esc(detailValue(c,'selling'))}</dd><dt>Final rounded unit price</dt><dd data-result="price">${esc(detailValue(c,'price'))}</dd></dl><dl class="costs additional-costs">${fields.map(k => `<dt>${esc(k)}</dt><dd data-cost="${k}">${esc(detailValue(c,k))}</dd>`).join('')}</dl>${c.r?.prices ? `<dl class="costs">${Object.entries(c.r.prices).map(([k,v]) => `<dt>${esc(k)}</dt><dd data-component="${esc(k)}">${money(v)}</dd>`).join('')}</dl>` : ''}<p class="mut" data-result-description ${c.r?.formalText ? '' : 'hidden'}>${esc(c.r?.formalText || '')}</p></details>`;
}

// ---------- views ----------
const view = {
  login: () => `<section class="login" aria-labelledby="signin-title"><p class="eyebrow">YOUR WORKSPACE</p><h2 id="signin-title">Welcome back.</h2><p class="login-intro">Sign in to create and manage<br>your electrical quotations.</p><label>Username<input id="lu" autocomplete="username" placeholder="Enter your username"></label><label>Password<input id="lp" type="password" autocomplete="current-password" placeholder="Enter your password"></label><button class="pri" id="go">Sign in ${UI.icon('arrow')}</button><div class="err" id="le" role="alert"></div><div class="login-note">${UI.icon('lock')}<span>Sign in once online. Your saved session lets you keep working offline.</span></div></section>`,
  new: () => {
    const d = S.draft, t = totals(), invalid = invalidDimensionItems();
    return `${UI.header('New quotation' + (d.parent_id ? ' <span class="status-chip">Revision</span>' : ''), 'Choose a client and build your quotation.', `<a class="button pri" href="#addt">${UI.icon('plus')} Add line item</a>`)}
    <section class="card quote-basics"><div class="card-heading"><span class="step-tag">01</span><h2>Quotation details</h2><span class="mut">Start here</span></div><div class="grid"><label>Client<select id="cl"><option value="">Select a client</option>${S.boot.clients.map(c => `<option value="${c.id}" ${c.id == d.client_id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
    <label>Project<input id="pj" value="${esc(d.project)}" placeholder="Project or reference name"></label><label>Discount (%)<input id="ds" type="number" min="0" max="100" step="any" value="${d.discount_pct}"></label></div></section>
    ${d.items.length ? d.items.map(itemCard).join('') : `<div class="empty-items">${UI.icon('empty')}<h3>Your quotation starts here</h3><p>Choose equipment below to add your first line item.</p></div>`}
    <section class="card add-item-card noprint"><div class="row"><label>Equipment type<select id="addt">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('')}</select></label><button class="pri" id="add">${UI.icon('plus')} Add item</button></div></section>
    <section class="card quote-summary" aria-label="Quotation summary"><div class="summary-main"><div class="summary-small"><span>Subtotal</span><strong id="sub">${money(t.sub)}</strong></div><div class="summary-small"><span>Discount</span><strong id="summary-discount">${esc(d.discount_pct)}%</strong></div><div class="summary-total"><span>TOTAL AMOUNT</span><strong class="tot" id="total" aria-live="polite" aria-atomic="true">${money(t.total)}</strong></div><div class="summary-actions noprint"><button id="clr">Clear</button><button class="pri" id="save" ${invalid.length ? 'disabled aria-describedby="dimension-summary"' : ''}>${UI.icon('save')}${S.online ? 'Save quotation' : 'Save offline (sync later)'}</button></div></div><div class="dimension-summary" aria-live="polite"><button id="dimension-summary" class="validation-link" type="button" ${invalid.length ? '' : 'hidden'}>${esc(dimensionSummary(invalid))}</button></div><div role="status" aria-live="polite" class="save-message ${S.msg.startsWith('✓') ? 'ok' : 'err'}">${esc(S.msg)}</div></section>`;
  },
  history: async () => {
    let rows = []; try { rows = await api('GET', '/api/quotes'); await kv('qlist', rows); } catch (e) { if (!isNet(e)) throw e; rows = (await kv('qlist')) || []; }
    return `${UI.header('Quotation history', 'Your saved quotations, ready to review or revise.', `<button class="pri" data-go="new">${UI.icon('plus')} New quote</button>`)}${S.outbox.length ? `<div class="pending-notice"><span class="status-chip pending">Pending sync</span> ${S.outbox.map(q => esc(q.project || q.uuid.slice(0, 8)) + (q.error ? ' ⚠ ' + esc(q.error) : '')).join(', ')}</div>` : ''}<section class="card table-card"><div class="card-heading">${UI.icon('history')}<h2>Saved quotations</h2><span class="mut">${rows.length} records</span></div>${rows.length ? `<div class="scroll" role="region" aria-label="Quotation history" tabindex="0"><table><tr><th>Quotation</th><th>Client</th><th>Project</th><th>Prepared by</th><th>Date</th><th>Status</th><th class="r">Total</th></tr>${rows.map(q => `<tr><td><a href="#" data-q="${q.id}">${esc(q.number)}</a></td><td>${esc(q.client)}</td><td>${esc(q.project)}</td><td>${esc(q.author)}</td><td>${esc(q.created_at)}</td><td><span class="status-chip">Saved</span></td><td class="r">${money(q.total)}</td></tr>`).join('')}</table></div>` : UI.state('No quotations yet', 'Saved quotations will appear here. Start with a new quote.')}</section>`;
  },
  quote: () => {
    const q = S.view; return `${UI.header('Quotation ' + esc(q.number), 'Review, print or download your saved quotation.', `<button data-go="history">← Back</button><button id="rev">Revise</button><button onclick="print()">${UI.icon('print')} Print</button><button class="pri" id="download-pdf" type="button" data-pdf-action="download" data-pdf-context="view">${UI.icon('save')} Download PDF</button>`)}<p id="pdf-status" class="pdf-export-status noprint" role="status" aria-live="polite"></p><article class="card quote-paper"><div class="card-heading"><h2>${esc(q.number)}</h2><span class="status-chip">Saved quotation</span></div><div class="quote-meta"><div><span>CLIENT</span><strong>${esc(q.client)}</strong></div><div><span>PROJECT</span><strong>${esc(q.project)}</strong></div><div><span>PREPARED BY</span><strong>${esc(q.author)}</strong></div><div><span>DATE</span><strong>${esc(q.created_at)}</strong></div></div>
    <div class="scroll" role="region" aria-label="Quotation items" tabindex="0"><table><tr><th>#</th><th>Item</th><th class="r">Qty</th><th class="r">Unit price</th><th class="r">Amount</th></tr>${q.items.map(i => `<tr><td>${i.pos}</td><td>${esc(TYPES[i.type]?.name)} ${esc(describe(i))}${i.result?.formalText ? `<p>${esc(i.result.formalText)}</p>` : ''}</td><td class="r">${i.qty}</td><td class="r">${money(i.unit_price)}</td><td class="r">${money(i.unit_price * i.qty)}</td></tr>`).join('')}</table></div>
    ${q.discount_pct ? `<div class="r" style="text-align:right">Discount ${q.discount_pct}%</div>` : ''}<div class="tot">Total ${money(q.total)}</div><div class="mut noprint">Engine v${esc(q.engine_version)} · price-config ${esc(q.cfg_hash)}</div></article>`;
  },
  pricing: () => `${UI.header('Pricing configuration', 'Manage rates and markups for new quotations.', `<button class="pri" id="cfgsave">${UI.icon('save')} Save configuration</button>`)}<section class="card"><div class="card-heading">${UI.icon('pricing')}<h2>Rates &amp; markups</h2></div><p class="mut">Changes affect new quotations only; saved quotations remain unchanged.</p><label for="cfg">Pricing configuration (JSON)</label><textarea id="cfg" rows="22" spellcheck="false" style="font-family:ui-monospace,SFMono-Regular,Consolas,monospace">${esc(JSON.stringify(S.boot.cfg, null, 2))}</textarea><div id="cfgm" role="status" class="save-message"></div></section>`,
  workbookRates: () => {
    const profile = S.rateProfile || 'BRADSMART', cells = Engine.workbook.Data.sheets[profile].cells, overrides = S.boot.cfg.workbook?.[profile] || {}, query = (S.rateQuery || '').toLowerCase();
    const label = a => { const row = a.match(/\d+$/)[0]; return ['B','C','I','M','AC','AH'].map(col => cells[col + row]?.v).filter(v => typeof v === 'string').join(' · '); };
    const rows = Object.entries(cells).filter(([a,c]) => (typeof c.v === 'number' || c.f) && (!query || (a + ' ' + label(a) + ' ' + (c.f || '')).toLowerCase().includes(query))).slice(0, 60);
    return `${UI.header('Workbook rates', 'Manage the imported pricing tables and formulas.')}<section class="card"><div class="card-heading">${UI.icon('workbookRates')}<h2>Pricing tables</h2></div><p class="mut">Changes affect new quotes and are recorded in the audit log. Enter a number, or start with = to change a formula. Reset restores the imported workbook value.</p><div class="grid"><label>Profile<select id="rateProfile">${Object.keys(Engine.workbook.Data.sheets).map(s => `<option ${s === profile ? 'selected' : ''}>${s}</option>`).join('')}</select></label><label class="search-field">Find address, label or formula${UI.icon('search')}<input id="rateQuery" value="${esc(S.rateQuery || '')}" placeholder="e.g. paint, D30, markup"></label></div><p class="mut">Showing up to 60 matching cells. Configured overrides: ${Object.keys(overrides).length}.</p><div class="scroll" role="region" aria-label="Workbook rates" tabindex="0"><table><tr><th>Cell / label</th><th>Value or formula</th><th>Action</th></tr>${rows.map(([a,c]) => { const v = Object.hasOwn(overrides,a) ? overrides[a] : c.f ? {formula:c.f} : c.v; return `<tr><td>${esc(a)}<div class="mut">${esc(label(a))}</div></td><td><input style="min-width:280px" data-rate="${a}" value="${esc(v && typeof v === 'object' ? '=' + v.formula : v)}" aria-label="${esc(a)} pricing value"></td><td><button data-rate-reset="${a}">Reset</button></td></tr>`; }).join('')}</table></div></section>`;
  },
  plates: () => `${UI.header('Plate inventory', 'Maintain material prices across your quotation sheets.')}<section class="card table-card"><div class="card-heading">${UI.icon('plates')}<h2>Plate price list</h2><span class="mut">${S.boot.plates.length} plates</span></div><div class="scroll" role="region" aria-label="Plate inventory" tabindex="0"><table><tr><th>Sheet</th><th>Plate</th><th class="r">Price / sheet</th></tr>${S.boot.plates.map(p => `<tr><td>${p.sheet}</td><td>${esc(p.name)}</td><td class="r"><input style="width:110px" type="number" step="any" data-plate="${p.id}" value="${p.price}" aria-label="${esc(p.name)} price"></td></tr>`).join('')}</table></div><div class="table-note">Edit a price to update the inventory.</div></section>`,
  catalog: () => { const q = (S.cq || '').toLowerCase(), rows = (q.length < 2 ? S.boot.catalog.slice(0, 50) : S.boot.catalog.filter(c => (c.model + c.atf + c.section).toLowerCase().includes(q)).slice(0, 100));
    return `${UI.header('Breaker catalog', 'Find equipment and maintain list and net prices.')}<section class="card"><div class="card-heading">${UI.icon('catalog')}<h2>Circuit breakers</h2><span class="mut">${S.boot.catalog.length} models</span></div><label class="search-field">Search model, rating or series${UI.icon('search')}<input id="cq" value="${esc(S.cq || '')}" placeholder="Search the breaker catalog"></label><div class="scroll" role="region" aria-label="Breaker catalog" tabindex="0"><table><tr><th>Model</th><th>Rating</th><th>Pole</th><th class="r">List</th><th class="r">Net</th></tr>${rows.map(c => `<tr><td>${esc(c.model)}<div class="mut">${esc(c.section)}</div></td><td>${esc(c.atf)}</td><td>${c.pole}</td><td class="r"><input style="width:100px" type="number" step="any" data-cat="${c.id}" data-f="price" value="${c.price}" aria-label="${esc(c.model)} list price"></td><td class="r"><input style="width:100px" type="number" step="any" data-cat="${c.id}" data-f="net" value="${+c.net.toFixed(4)}" aria-label="${esc(c.model)} net price"></td></tr>`).join('')}</table></div>${rows.length ? '' : UI.state('No matching breakers', 'Try another model, rating or series.')}</section>`; },
  clients: () => `${UI.header('Clients', 'Keep your client directory ready for the next quotation.', `<button class="pri" id="cadd">${UI.icon('plus')} Add client</button>`)}<section class="card"><div class="card-heading">${UI.icon('clients')}<h2>New client</h2></div><div class="row form-row"><label>Name<input id="cn" placeholder="Company or client name"></label><label>Contact<input id="cc" placeholder="Contact details"></label></div></section><section class="card table-card"><div class="card-heading"><h2>Client directory</h2><span class="mut">${S.boot.clients.length} clients</span></div><div class="scroll" role="region" aria-label="Client directory" tabindex="0"><table><tr><th>Name</th><th>Contact</th></tr>${S.boot.clients.map(c => `<tr><td>${esc(c.name)}</td><td>${esc(c.contact)}</td></tr>`).join('')}</table></div></section>`,
  users: async () => { const u = await api('GET', '/api/users'); return `${UI.header('User accounts', 'Manage access to the quotation workspace.', `<button class="pri" id="uadd">${UI.icon('plus')} Create user</button>`)}<section class="card"><div class="card-heading">${UI.icon('users')}<h2>New user</h2></div><div class="grid"><label>Username<input id="nu"></label><label>Full name<input id="nf"></label><label>Password (8+)<input id="np" type="password"></label><label>Role<select id="nr"><option value="user">Standard user</option><option value="admin">Administrator</option></select></label></div><div id="um" class="err save-message" role="alert"></div></section><section class="card table-card"><div class="card-heading"><h2>Team members</h2><span class="mut">${u.length} accounts</span></div><div class="scroll" role="region" aria-label="User accounts" tabindex="0">
    <table><tr><th>User</th><th>Role</th><th>Status</th><th>Actions</th></tr>${u.map(x => `<tr><td>${esc(x.username)} <span class="mut">${esc(x.full_name)}</span></td><td><select data-ur="${x.id}" aria-label="${esc(x.username)} role"><option value="user" ${x.role === 'user' ? 'selected' : ''}>user</option><option value="admin" ${x.role === 'admin' ? 'selected' : ''}>admin</option></select></td><td><span class="status-chip ${x.active ? '' : 'pending'}">${x.active ? 'active' : 'disabled'}</span></td><td><button class="${x.active ? 'bad' : ''}" data-ut="${x.id}" data-a="${x.active ? 0 : 1}">${x.active ? 'Disable' : 'Enable'}</button> <button data-upw="${x.id}">Reset password</button></td></tr>`).join('')}</table></div></section>`; },
  audit: async () => { const a = await api('GET', '/api/audit'); return `${UI.header('Audit log', 'A record of activity and changes in your workspace.')}<section class="card table-card"><div class="card-heading">${UI.icon('audit')}<h2>Recent activity</h2></div><div class="scroll" role="region" aria-label="Audit log" tabindex="0"><table><tr><th>Time</th><th>User</th><th>Action</th><th>Details</th></tr>${a.map(x => `<tr><td>${esc(x.at)}</td><td>${x.user_id}</td><td>${esc(x.action)}</td><td class="mut">${esc((x.detail || '').slice(0, 120))}</td></tr>`).join('')}</table></div>${a.length ? '' : UI.state('No activity yet', 'Workspace activity will appear here.')}</section>`; }
};
const describe = i => i.type === 'enclosure' ? `${i.input.nema} ${i.input.w}×${i.input.h}×${i.input.d} mm, ${i.input.plate}` : i.type === 'pullbox' ? `${i.input.nema} ${i.input.h}×${i.input.w}×${i.input.d} mm` : i.type === 'panelboard' ? QuotePDF.description(i) : i.type === 'specialFab' ? `${i.input.plate} ${i.input.h}×${i.input.w} mm` : i.type === 'cabletray' ? `${i.input.component}, ${i.input.shape}, ${i.input.w}×${i.input.h} mm` : i.type === 'breakerBusbar' ? `${i.input.component}, ${i.input.rating}, ${i.input.nema}` : i.input.desc || '';
const ADMIN = ['pricing', 'workbookRates', 'plates', 'catalog', 'clients', 'users', 'audit'], LBL = { new: 'New quote', history: 'History', pricing: 'Pricing', workbookRates: 'Workbook rates', plates: 'Plates', catalog: 'Breakers', clients: 'Clients', users: 'Users', audit: 'Audit' };

async function render() {
  const app = $('#app'); paint();
  if (!S.user) { $('#sidebar-login').innerHTML = view.login(); app.innerHTML = UI.welcome(); UI.loginReady(); return; }
  $('#sidebar-login').innerHTML = '';
  if (!S.boot) { app.innerHTML = UI.state('Loading your workspace', 'Preparing your quotation tools and catalog.'); await loadBoot(); if (!S.boot) { app.innerHTML = UI.state('Connect to get started', 'No cached data. Connect to the internet once to download the catalog.', 'warning'); return; } }
  if (S.tab === 'new') {
    let changed = false;
    for (const it of S.draft.items) {
      if (it.type === 'cabletray') {
        let choices = quoteCableChoices(it.input);
        if (!choices.finish.includes(it.input.finish)) { it.input.finish = TYPES.cabletray.def.finish; choices = quoteCableChoices(it.input); changed = true; }
        if (!quotePlateAllowed(it.input.plate)) { it.input.plate = choices.availablePlates[0] || choices.plate[0] || ''; changed = true; }
      } else if (!quotePlateAllowed(it.input.plate)) {
        const field = TYPES[it.type]?.f.find(f => f[0] === 'plate');
        it.input.plate = field?.[1] === 'plate' && !field[3] ? S.boot.plates.find(p => p.sheet === field[2] && quotePlateAllowed(p.name))?.name || '' : '';
        changed = true;
      }
    }
    if (changed) await saveDraft();
  }
  const tabs = ['new', 'history', ...(S.user.role === 'admin' ? ADMIN : [])];
  $('#tabs').hidden = false; $('#tabs').innerHTML = UI.navigation(tabs, LBL, S.tab);
  try { if (S.tab !== 'new' && !S.online && ADMIN.includes(S.tab)) throw Object.assign(new Error('Administration requires a connection.'), {}); app.innerHTML = await view[S.tab](); } catch (e) { app.innerHTML = UI.state('Unable to open this page', esc(e.message), 'warning'); }
}
function paint() {
  $('#net').textContent = S.online ? '● online' : '○ offline'; $('#who').textContent = S.user ? `${S.user.username} (${S.user.role})` : ''; $('#out').hidden = !S.user;
  $('#pend').hidden = !S.outbox.length; $('#pend').textContent = S.outbox.length + ' pending sync';
  UI.userBlock(S.user, S.online);
}
function setDisplayText(element, value) { if (element && element.textContent !== String(value)) element.textContent = value; }
function refreshDimensionValidation() {
  const invalid = invalidDimensionItems();
  S.draft.items.forEach((it, i) => (it.type === 'panelboard' ? panelSizeKeys : dimensionKeys(it.type)).forEach(k => {
    const id = dimensionInputId(it, i, k), field = $(`#${id}`), bad = dimensionErrors(it).includes(k), message = bad ? dimensionNames[k] + ' is required. Enter a number greater than 0.' : '';
    if (field) { field.setAttribute('aria-invalid', String(bad)); field.setCustomValidity(message); }
    setDisplayText($(`#${id}-error`), message);
  }));
  const save = $('#save'), summary = $('#dimension-summary');
  if (save) { save.disabled = invalid.length > 0; if (invalid.length) save.setAttribute('aria-describedby', 'dimension-summary'); else save.removeAttribute('aria-describedby'); }
  if (summary) { summary.hidden = !invalid.length; setDisplayText(summary, dimensionSummary(invalid)); }
  return invalid;
}
function focusInvalidDimension() {
  const first = invalidDimensionItems()[0], field = first && $('#' + dimensionInputId(S.draft.items[first.i], first.i, first.keys[0]));
  if (field) { field.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); field.focus({ preventScroll: true }); }
}
function recalcUi() {
  const t = totals(); setDisplayText($('#sub'), money(t.sub)); setDisplayText($('#total'), money(t.total));
  S.draft.items.forEach((it, i) => {
    const c = calc(it), price = $('#p' + i), card = $('#item-' + i), details = $('#breakdown' + i);
    if (c.err && !c.invalidDimensions) { const error = '<span class="err">error</span>'; if (price && price.innerHTML !== error) price.innerHTML = error; }
    else setDisplayText(price, c.invalidDimensions ? '--' : money(c.unit * it.qty));
    if (card && it.type === 'panelboard') {
      const standard = panelStandards(it, c);
      card.querySelectorAll('[data-calculated-dimension]').forEach(el => {
        const k = el.dataset.size, custom = customSize(it, k);
        if (!custom) { const value = String(standard[k] ?? ''); if (el.value !== value) el.value = value; }
        setDisplayText(card.querySelector(`[data-size-badge="${k}"]`), custom ? 'Custom' : 'Standard');
        setDisplayText($('#' + el.id + '-warning'), custom && !dimensionErrors(it).includes(k) && it.input.size[k] < standard[k] ? 'Smaller than the standard size for this rating; breakers may not fit' : '');
      });
    }
    if (details) {
      details.querySelectorAll('[data-result]').forEach(el => setDisplayText(el, detailValue(c, el.dataset.result)));
      details.querySelectorAll('[data-cost]').forEach(el => setDisplayText(el, detailValue(c, el.dataset.cost)));
      details.querySelectorAll('[data-component]').forEach(el => setDisplayText(el, c.r?.prices ? money(c.r.prices[el.dataset.component]) : '--'));
      const error = details.querySelector('[data-calculation-error]'), description = details.querySelector('[data-result-description]');
      if (error) { error.hidden = !c.err || Boolean(c.invalidDimensions); setDisplayText(error, c.err && !c.invalidDimensions ? c.err : ''); }
      if (description) { description.hidden = !c.r?.formalText; setDisplayText(description, c.r?.formalText || ''); }
    }
  });
  refreshDimensionValidation(); saveDraft();
}
async function reload() { await loadBoot(); render(); }
async function admin(m, p, b, okMsg) { try { S.boot = await api(m, p, b); await kv('boot', S.boot); return true; } catch (e) { alert(e.message); return false; } }

// ---------- events ----------
document.addEventListener('input', e => {
  const t = e.target, i = t.dataset.i;
  if (t.dataset.size && i != null) { const it = S.draft.items[i]; (it.input.size ||= {})[t.dataset.size] = t.value === '' || t.validity.badInput ? '' : Number(t.value); recalcUi(); return; }
  if (t.dataset.branch !== undefined) { S.draft.items[t.dataset.item].input.branches[t.dataset.branch].qty = +t.value; recalcUi(); return; }
  if (t.dataset.k && i != null) { const it = S.draft.items[i], v = t.dataset.t === 'chk' ? t.checked : t.dataset.t === 'num' ? (t.value === '' ? '' : +t.value) : t.value; if (t.dataset.k === 'qty') it.qty = v; else it.input[t.dataset.k] = v;
    if (t.dataset.k === 'profile') { const previous = it.input; it.input = { ...Engine.workbook.defaults(v, previous.panelType || 'PANELBOARD'), main: previous.main, branches: previous.branches || [], ...(previous.size ? {size:previous.size} : {}) }; saveDraft(); render(); return; }
    if (t.dataset.k === 'panelType') { it.input.rating = Engine.workbook.choices(it.input.profile || 'BRADSMART', v, S.boot.cfg).ratings[0]; saveDraft(); render(); return; }
    if (it.type === 'cabletray' && t.dataset.k === 'finish') { const choices = quoteCableChoices(it.input); if (!choices.plate.includes(it.input.plate)) it.input.plate = choices.availablePlates[0] || choices.plate[0]; saveDraft(); render(); return; }
    if (t.dataset.k === 'ct') it.input.ctPrice = (S.boot.ct.find(c => c.name === v) || {}).price || 0; recalcUi(); }
  else if (t.id === 'pj') { S.draft.project = t.value; saveDraft(); } else if (t.id === 'ds') { S.draft.discount_pct = +t.value; recalcUi(); } else if (t.id === 'cl') { S.draft.client_id = t.value; saveDraft(); }
  else if (t.dataset.pick != null) { (S.pick ||= {})[t.dataset.pick] = t.value; const pos = t.selectionStart; render().then(() => { const n = document.querySelector(`[data-pick="${t.dataset.pick}"]`); n.focus(); n.setSelectionRange(pos, pos); }); }
  else if (t.id === 'cq') { S.cq = t.value; const pos = t.selectionStart; render().then(() => { const n = $('#cq'); n.focus(); n.setSelectionRange(pos, pos); }); }
  else if (t.id === 'rateQuery') { S.rateQuery = t.value; const pos = t.selectionStart; render().then(() => { const n = $('#rateQuery'); n?.focus(); n?.setSelectionRange(pos, pos); }); }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'rateProfile') { S.rateProfile = t.value; return render(); }
  if (t.dataset.rate) {
    try { const pricing = JSON.parse(JSON.stringify(S.boot.cfg)), profile = S.rateProfile || 'BRADSMART', text = t.value.trim(), v = text.startsWith('=') ? {formula:text.slice(1)} : Number(text); if (!text || typeof v === 'number' && !Number.isFinite(v)) throw Error('Enter a number or a formula beginning with =.'); ((pricing.workbook ||= {})[profile] ||= {})[t.dataset.rate] = v; Engine.workbook.validateConfig(pricing); await admin('PUT','/api/config',{pricing}); } catch (x) { alert(x.message); } return render();
  }
  if (t.dataset.plate) { await admin('PUT', '/api/plates/' + t.dataset.plate, { price: t.value }); }
  else if (t.dataset.cat) { await admin('PUT', '/api/catalog/' + t.dataset.cat, { [t.dataset.f]: t.value }); render(); }
  else if (t.dataset.ur) { try { await api('PUT', '/api/users/' + t.dataset.ur, { role: t.value }); } catch (x) { alert(x.message); } render(); }
  else if (t.dataset.k === 'nema' || t.dataset.k === 'rating' || t.dataset.k === 'kind') recalcUi();
});
document.addEventListener('click', async e => {
  const t = e.target.closest('button,a'); if (!t) return; const d = t.dataset;
  if (d.sizeReset !== undefined) { S.draft.items[d.sizeReset].input.size = {}; recalcUi(); return; }
  if (t.id === 'dimension-summary') { focusInvalidDimension(); return; }
  if (d.rateReset) { const pricing = JSON.parse(JSON.stringify(S.boot.cfg)); if (pricing.workbook?.[S.rateProfile || 'BRADSMART']) delete pricing.workbook[S.rateProfile || 'BRADSMART'][d.rateReset]; await admin('PUT','/api/config',{pricing}); return render(); }
  if (d.go) { S.tab = d.go; S.view = null; return render(); }
  if (d.q) { e.preventDefault(); S.view = await api('GET', '/api/quotes/' + d.q); S.tab = 'quote'; return render(); }
  if (d.act) { const it = S.draft.items[d.i]; if (d.act === 'rm') S.draft.items.splice(d.i, 1); else if (d.act === 'rmb') it.input.branches.splice(d.j, 1); else if (d.act === 'rmm') it.input.main = null;
    else { const c = S.boot.catalog.find(x => x.id == $('#pk' + d.i).value); if (!c) return; const qty = +$('#pq' + d.i).value; if (!(qty > 0) || !Number.isInteger(qty)) return alert('Enter a positive whole breaker quantity.'); if (d.act === 'main') it.input.main = { ...cat(c), qty }; else { const max = it.type === 'breakerBusbar' ? 14 : 18; if (it.input.branches.length >= max) return alert('Maximum ' + max + ' breaker rows.'); it.input.branches.push({ ...cat(c), qty }); } } await saveDraft(); return render(); }
  if (t.id === 'add') { const k = $('#addt').value; S.draft.items.push({ type: k, qty: 1, label: TYPES[k].name, input: JSON.parse(JSON.stringify(TYPES[k].def)) }); await saveDraft(); return render(); }
  if (t.id === 'clr') { S.draft = { client_id: '', project: '', discount_pct: 0, items: [], parent_id: null }; S.msg = ''; await saveDraft(); return render(); }
  if (t.id === 'rev') { const q = S.view; S.draft = { client_id: q.client_id, project: q.project, discount_pct: q.discount_pct, parent_id: q.id, items: q.items.map(i => ({ type: i.type, qty: i.qty, label: i.label, input: i.input })) }; S.tab = 'new'; await saveDraft(); return render(); }
  if (t.id === 'save') {
    if (refreshDimensionValidation().length) { focusInvalidDimension(); return; }
    const d = S.draft; if (!d.client_id) return (S.msg = 'Select a client.', render()); if (!d.items.length) return (S.msg = 'Add at least one item.', render());
    if (d.items.some(i => calc(i).err)) return (S.msg = 'Fix item errors first.', render());
    if (d.items.some(i => !Number.isFinite(+i.qty) || +i.qty <= 0 || (i.input.branches || []).some(b => !Number.isInteger(+b.qty) || +b.qty <= 0))) return (S.msg = 'Enter positive quantities for all items and breakers.', render());
    const q = { uuid: crypto.randomUUID(), client_id: +d.client_id, project: d.project, discount_pct: +d.discount_pct || 0, parent_id: d.parent_id, created_offline_at: new Date().toISOString(), items: d.items.map(i => ({ type: i.type, label: i.label, qty: +i.qty || 1, input: i.input })) };
    try { const r = await api('POST', '/api/quotes', q); S.msg = `✓ Saved as ${r.number} — total ${money(r.total)}`; }
    catch (x) { if (!isNet(x)) { S.msg = x.message; return render(); } S.online = false; S.outbox = [...((await kv('outbox')) || []), q]; await kv('outbox', S.outbox); S.msg = '✓ Saved on this device; it will sync automatically when online.'; }
    S.draft = { client_id: '', project: '', discount_pct: 0, items: [], parent_id: null }; await saveDraft(); return render();
  }
  if (t.id === 'go') { try { const r = await api('POST', '/api/login', { username: $('#lu').value, password: $('#lp').value }); S.user = r.user; S.token = r.token; localStorage.u = JSON.stringify(r.user); localStorage.t = r.token; S.boot = null; S.draft = (await kv('draft')) || S.draft; await syncOutbox(); render(); } catch (x) { $('#le').textContent = isNet(x) ? 'Offline: no stored session on this device.' : x.message; } return; }
  if (t.id === 'out') return logout();
  if (t.id === 'cfgsave') { try { const p = JSON.parse($('#cfg').value); Engine.workbook.validateConfig(p); if (await admin('PUT', '/api/config', { pricing: p })) $('#cfgm').textContent = '✓ saved'; } catch (x) { $('#cfgm').textContent = 'Invalid configuration: ' + x.message; } return; }
  if (t.id === 'cadd') { if (await admin('POST', '/api/clients', { name: $('#cn').value, contact: $('#cc').value })) render(); return; }
  if (t.id === 'uadd') { try { await api('POST', '/api/users', { username: $('#nu').value, full_name: $('#nf').value, password: $('#np').value, role: $('#nr').value }); render(); } catch (x) { $('#um').textContent = x.message; } return; }
  if (d.ut) { try { await api('PUT', '/api/users/' + d.ut, { active: +d.a }); } catch (x) { alert(x.message); } return render(); }
  if (d.upw) { const p = prompt('New password (min 8 chars)'); if (p) try { await api('PUT', '/api/users/' + d.upw, { password: p }); alert('Password updated'); } catch (x) { alert(x.message); } }
});
$('#out').onclick = logout;
addEventListener('online', async () => { S.online = true; await syncOutbox(); await loadBoot(); render(); }); addEventListener('offline', () => { S.online = false; paint(); });
(async () => { if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js'); S.draft = (await kv('draft')) || S.draft; S.outbox = (await kv('outbox')) || []; if (S.user) { await loadBoot(); await syncOutbox(); } render(); })();
