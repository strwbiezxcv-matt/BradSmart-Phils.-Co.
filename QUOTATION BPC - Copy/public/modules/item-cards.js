import { S } from './state.js';
import { esc, money } from './format.js';
import { TYPES, quoteCableChoices } from './products.js';
import { calc, dimensionKeys } from './validation.js';
import { fld, dimensionField, calculatedSize, pickerHtml, panelCustomization } from './fields.js';
import { breakerGrid } from './breaker-grid.js';
import { descriptionHtml } from './item-description.js';
import { layerLabel, panelStandardDetails } from './panel-standard-view.js';
function itemCard(it, i) {
  const T = TYPES[it.type], c = calc(it), inp = it.input;
  const hasPanelStandard = it.type==='panelboard' && PanelStandard.appliesToPanel(inp);
  let fields = T.f.map(f => [...f]);
  if (it.type === 'panelboard') {
    const choices = Engine.workbook.choices(inp.profile || 'BRADSMART', inp.panelType || 'PANELBOARD', S.boot.cfg);
    fields = fields.map(f => f[0] === 'rating' ? [f[0], 'sel', choices.ratings] : f[0] === 'plate' && inp.profile && inp.profile !== 'BRADSMART' ? ['plate', 'sel', ['', ...choices.plates]] : f);
  } else if (it.type === 'cabletray' || it.type === 'breakerBusbar') {
    const choices = it.type === 'cabletray' ? quoteCableChoices(inp) : Engine.workbook.gutterChoices(S.boot.cfg);
    fields = fields.map(f => f[1] === 'sel' ? [f[0], 'sel', choices[f[0]]] : f);
  }
  const dimensions = dimensionKeys(it.type,it.input);
  if(it.type==='cabletray'){
    const activeInputs=c.r?.activeInputs||Engine.workbook.cableDimensions(inp,S.boot.cfg)?.activeInputs;
    fields=fields.filter(f=>!['w','h','length','hangerWidth','hangerHeight'].includes(f[0])&&(!['cover','separator','construction','stopper','batchQty'].includes(f[0])||!activeInputs||activeInputs.includes(f[0])));
  }
  let body = (dimensions.length ? `<fieldset class="dimension-group"><legend>Dimensions (mm)</legend><div class="dimension-grid">${dimensions.map(k => dimensionField(it, i, k)).join('')}</div>${it.type === 'specialFab' ? '<p class="dimension-note">Depth is not part of this profile\'s pricing.</p>' : ''}</fieldset>` : it.type === 'panelboard' ? calculatedSize(c, i) : '') + `<div class="grid">${fields.filter(f => !dimensions.includes(f[0])).map(f => fld(i, f, inp[f[0]])).join('')}</div>`;
  if(hasPanelStandard)body+=panelCustomization(inp,i);
  body += `<div class="grid item-document-fields">${it.type==='panelboard'?'':`<label>Designation<input data-i="${i}" data-k="name" data-t="txt" value="${esc(inp.name||'')}"></label>`}<label>Unit<input data-i="${i}" data-k="unit" data-t="txt" value="${esc(inp.unit??(it.type==='panelboard'?'assy':''))}" placeholder="${it.type==='panelboard'?'assy':''}"></label></div>`;
  if (it.type === 'panelboard') body += breakerGrid(it,i,c)+(hasPanelStandard?panelStandardDetails(inp,c.r):'')+`<div hidden data-legacy-breaker-picker>${pickerHtml(i)}</div>`;
  else if(it.type === 'breakerBusbar') body += pickerHtml(i) + ((inp.branches || []).length ? `<table><tr><th>Breaker row</th><th class="r">Qty</th><th class="r">Net</th><th></th></tr>${inp.branches.map((b, j) => b?`<tr><td>${esc(b.model)}</td><td class="r"><input type="number" min="1" step="1" data-branch="${j}" data-item="${i}" value="${b.qty}" aria-label="Breaker quantity"></td><td class="r">${money(b.net)}</td><td><button class="bad" data-act="rmb" data-i="${i}" data-j="${j}">Remove</button></td></tr>`:'').join('')}</table>` : '');
  body += `<section class="item-description-section" data-item-description="${i}">${c.err?'':descriptionHtml(it,c.r)}</section>`;
  if (it.type === 'line') body += `<div class="mut">Unit = CEILING(price × ${S.boot.cfg.vat}, ${S.boot.cfg.ceilStep})</div>`;
  return `<section class="card item-card" id="item-${i}" data-visual-key="${Motion.key(it)}"><header class="item-head"><div class="item-title"><span class="item-number">${i + 1}</span><b>${esc(T.name)}</b>${hasPanelStandard?`<small class="mut" data-panel-layer-count>${layerLabel(c.r)}</small>`:''}</div><div class="item-qty"><label>${it.type==='panelboard'?'Number of panels (assemblies)':'Quantity'}<input data-i="${i}" data-k="qty" data-t="num" type="number" min="1" value="${it.qty}" aria-label="Item ${i + 1} quantity"></label></div><div class="tot item-price" id="p${i}">${c.err ? '--' : money(c.unit * it.qty)}</div><button class="bad" data-act="rm" data-i="${i}" aria-label="Remove item ${i + 1}">Remove</button></header><div class="item-body">${body}<div id="breakdown${i}">${breakdown(c)}</div></div></section>`;
}
const detailValue = (c, key) => {
  if (c.err) return '--';
  if (key === 'plate') return c.r?.plate || 'Not provided by this profile';
  if (key === 'selling' && c.r?.sellingBeforeRounding !== undefined) return money(c.r.sellingBeforeRounding);
  const value = key === 'price' ? (c.r?.price ?? c.r?.unit) : c.r?.[key];
  return typeof value === 'number' && Number.isFinite(value) ? key === 'area' ? String(value) + ' mm²' : money(value) : '--';
};
function breakdown(c) {
  const fields = ['materials','fabrication','frame','breakers','busbar','lugs','accessories','labor','markup'];
  return `<p class="calculation-error err" data-calculation-error role="status" ${c.err && !c.invalidDimensions ? '' : 'hidden'}>${c.err && !c.invalidDimensions ? esc(c.err) : ''}</p><details class="calculation-details noprint"><summary>Calculation details</summary><div data-complete-costs>${costLines(c)}</div><div hidden><dl class="costs"><dt>Area</dt><dd data-result="area">${esc(detailValue(c,'area'))}</dd><dt>Plate</dt><dd data-result="plate">${esc(detailValue(c,'plate'))}</dd><dt>Selling price before rounding</dt><dd data-result="selling">${esc(detailValue(c,'selling'))}</dd><dt>Final rounded unit price</dt><dd data-result="price">${esc(detailValue(c,'price'))}</dd></dl><dl class="costs additional-costs">${fields.map(k => `<dt>${esc(k)}</dt><dd data-cost="${k}">${esc(detailValue(c,k))}</dd>`).join('')}</dl>${c.r?.prices ? `<dl class="costs">${Object.entries(c.r.prices).map(([k,v]) => `<dt>${esc(k)}</dt><dd data-component="${esc(k)}">${(Number.isFinite(v)?money(v):'--')}</dd>`).join('')}</dl>` : ''}<p class="mut" data-result-description ${c.r?.formalText ? '' : 'hidden'}>${esc(c.r?.formalText || '')}</p></div></details>`;
}
const detailNumber=(value,precise=false)=>value==null||value===0?'-':Number(value).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:precise?6:2});
const detailMoney=(value,precise=false)=>value==null||value===0?'-':'PHP '+Number(value).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:precise&&Math.abs(value)<0.01?10:2});
function costLines(c){
 if(c.err)return '<p class="mut">Complete valid item inputs to view the calculation.</p>';
 let section='';
 const rows=(c.r?.breakdown||[]).map(line=>{
  const heading=section!==line.section?`<tr class="cost-section"><th colspan="4" scope="colgroup">${esc(line.section)}</th></tr>`:'';section=line.section;
  const paintWeight=line.unit==='kg'&&(line.section==='Painting'||/^powder coat/i.test(line.label));
  return heading+`<tr class="cost-kind-${esc(line.kind||'cost')}" data-cost-line="${esc(line.source)}"><td>${esc(line.label)}${line.note?`<small class="mut cost-note">${esc(line.note)}</small>`:''}</td><td class="r">${esc(detailNumber(line.quantity,paintWeight))}${line.quantity&&line.unit?' '+esc(line.unit):''}</td><td class="r">${esc(detailMoney(line.unitCost,true))}</td><td class="r">${esc(detailMoney(line.amount))}</td></tr>`;
 }).join('');
 return `<div class="scroll"><table class="complete-cost-lines"><thead><tr><th>Description</th><th class="r">Quantity</th><th class="r">Unit cost</th><th class="r">Amount</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}


export { itemCard, detailValue, breakdown, costLines };
