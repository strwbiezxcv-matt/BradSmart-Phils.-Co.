import { S } from './state.js';
import { $, esc, money } from './format.js';
import { TYPES, quotePlateAllowed, quoteCableChoices } from './products.js';
import { dimensionNames, dimensionValue, dimensionErrors, dimensionInputId, panelSizeKeys, customSize } from './validation.js';
const fld = (i, [k, t, a, auto], v) => {
  const available=k==='plate'&&S.draft.items[i]?.type==='cabletray'?new Set(quoteCableChoices(S.draft.items[i].input).availablePlates):null;
  const d = `data-i="${i}" data-k="${k}" data-t="${t}"`, lab = x => `<label>${esc(x)}`;
  if (t === 'sel') return `${lab(k)}<select ${d}>${(k === 'plate' ? a.filter(quotePlateAllowed) : a).map(o => {const unavailable=available&&!available.has(o);return `<option value="${esc(o)}" ${o === v ? 'selected' : ''} ${unavailable?'disabled':''}>${esc(o)}${unavailable?' — unavailable (workbook price)':''}</option>`;}).join('')}</select></label>`;
  if (t === 'plate') return `${lab('plate')}<select ${d}>${auto ? '<option value="">(auto)</option>' : ''}${S.boot.plates.filter(p => p.sheet === a && quotePlateAllowed(p.name)).map(p => `<option ${p.name === v ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>`;
  if (t === 'ct') return `${lab('CT (if metering)')}<select ${d}><option value="">-</option>${S.boot.ct.map(c => `<option ${c.name === v ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>`;
  if (t === 'chk') return `<label><br><input type="checkbox" style="width:auto" ${d} ${v ? 'checked' : ''}> ${esc(a)}</label>`;
  return `${lab(a)}<input ${t === 'num' ? 'type="number" step="any" min="0"' : ''} ${d} value="${esc(v)}"></label>`;
};
const cat = r => ({ catalog_id: r.id, model: r.model, atf: r.atf, pole: r.pole, h: r.h, w: r.w, d: r.d, price: r.price, net: r.net, busbar: r.busbar, lugs: r.lugs, kaic240: r.kaic240, kaic480: r.kaic480, type:r.type,section:r.section,unpriced:Boolean(r.unpriced||r.price===null),
  ...Object.fromEntries(['standard_source_row','origin_series','standard_family','busbar_size','kaic230','kaic380','kaic400','kaic440','kaic480N','kaic600'].map(key=>[key,r[key]]).filter(([,value])=>value!==undefined))
});
function dimensionField(it, i, k) {
  const name = dimensionNames[k], invalid = dimensionErrors(it).includes(k), id = `dim-${i}-${k}`;
  return `<div class="dimension-field"><label for="${id}">${name} <span class="required-mark" aria-hidden="true">*</span><span class="dimension-unit">mm</span></label><input id="${id}" type="number" inputmode="decimal" step="any" min="5e-324" required aria-required="true" aria-invalid="${invalid}" aria-describedby="${id}-error" data-i="${i}" data-k="${k}" data-t="num" value="${esc(dimensionValue(it,k))}"><span id="${id}-error" class="dimension-error" aria-live="polite">${invalid ? name + ' is required. Enter a number greater than 0.' : ''}</span></div>`;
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
  const q = (S.pick?.[i] || '').toLowerCase(), rows = q.length < 2 ? [] : S.boot.catalog.filter(c => [c.model,c.atf,c.origin_series||c.section].join(' ').toLowerCase().includes(q)).slice(0, 40);
  return `<div class="card"><h3>Breakers</h3><div class="row"><div style="flex:2"><label class="search-field">Search model / rating / series${UI.icon('search')}<input data-pick="${i}" value="${esc(S.pick?.[i] || '')}" placeholder="e.g. EZC100N, 63AT, NSX250"></label></div>
  <div style="flex:3"><label>Result<select id="pk${i}">${rows.map(c => {
    const series=c.origin_series||c.section,family=PanelStandard.familyForBreaker(c),unpriced=c.price===null||c.unpriced;
    return `<option value="${c.id}" ${unpriced&&c.standard_source_row!=null?'disabled':''}>${esc([c.model,c.atf,c.pole+'P',series,family,unpriced?'No price':'net '+money(c.net)].filter(Boolean).join(' · '))}</option>`;
  }).join('')}</select></label>${rows.length?`<button type="button" data-picker-figures="${i}" aria-haspopup="dialog">Figures</button>`:''}</div>
  <div style="width:70px"><label>Qty<input id="pq${i}" type="number" min="1" value="1"></label></div>${S.draft.items[i].type === 'panelboard' ? `<button data-act="main" data-i="${i}">Set main</button>` : ''}<button data-act="branch" data-i="${i}">Add breaker row</button></div></div>`;
}

export { fld, cat, dimensionField, panelStandards, calculatedSize, pickerHtml };
