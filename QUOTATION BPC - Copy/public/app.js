import { $, esc, money } from './modules/format.js';
import { S, kv } from './modules/state.js';
import { api, isNet, logout, loadBoot, saveDraft, syncOutbox } from './modules/api.js';
import { dimensionKeys, dimensionNames, dimensionValue, dimensionErrors, dimensionInputId, panelSizeKeys, customSize, invalidDimensionItems, dimensionSummary, calc, totals } from './modules/validation.js';
import { TYPES, quotePlateAllowed, quoteCableChoices } from './modules/products.js';
import { cat, panelStandards, MAX_CUSTOM_ACCESSORIES, customAccessoryRows } from './modules/fields.js';
import { detailValue, costLines } from './modules/item-cards.js';
import { view, ADMIN, LBL } from './modules/views.js';
import { loadTimeline, loadStatusList, changeStatus, statusOf } from './modules/status.js';
import { configureUI } from './modules/ui-hooks.js';
import { breakerProblems, editGrid, refreshGrid, navigateGrid,gridAction,focusGrid,finishGridQuantity } from './modules/breaker-grid.js';
import { initializePanelRows,commitPanelRows,compactPanelInput } from './modules/breaker-rows.js';
import { descriptionHtml } from './modules/item-description.js';
import { ensureDraft,emptyDraft,draftFromQuote,deliveryDaysLabel } from './modules/quotation-header.js';
import { setDocumentValue,readJpeg } from './modules/document-settings.js';
import { loadStandardFigures,openStandardFigures,refreshPanelStandardDetails,savePanelStandard } from './modules/panel-standard-view.js';

configureUI({render,paint});
let renderGeneration=0;

async function render() {
  const generation=++renderGeneration,owner=S.user?.id,tab=S.tab;
  const current=()=>generation===renderGeneration&&owner===S.user?.id&&tab===S.tab;
  const app = $('#app'); paint();
  if (!S.user) { $('#sidebar-login').innerHTML = view.login(); app.innerHTML = UI.welcome(); UI.loginReady(); return; }
  $('#sidebar-login').innerHTML = '';
  if (!S.boot) { app.innerHTML = UI.state('Loading your workspace', 'Preparing your quotation tools and catalog.'); try{await loadBoot();}catch(error){if(current())app.innerHTML=UI.state('Unable to open this page',esc(error.message),'warning');return;}if(!current())return;if (!S.boot) { app.innerHTML = UI.state('Connect to get started', 'No cached data. Connect to the internet once to download the catalog.', 'warning'); return; } }
  if (S.tab === 'new') {
    ensureDraft();
    if(S.draft.items.some(it=>it.type==='panelboard'))await loadStandardFigures();
    if(!current())return;
    let changed = false;
    for (const it of S.draft.items) {
      if(it.type==='panelboard'){
        if(!it.input.busbarMethod){it.input.busbarMethod='standard';changed=true;}
        if(commitPanelRows(it,S.boot.catalog))changed=true;
      }
      if (it.type === 'cabletray') {
        it.input.size ||= {};
        let choices = quoteCableChoices(it.input);
        if (!choices.finish.includes(it.input.finish)) { it.input.finish = TYPES.cabletray.def.finish; choices = quoteCableChoices(it.input); changed = true; }
        if (!quotePlateAllowed(it.input.plate)||!choices.availablePlates.includes(it.input.plate)) { it.input.plate = choices.availablePlates[0] || ''; changed = true; }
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
  try { if (tab !== 'new' && !S.online && ADMIN.includes(tab)) throw Object.assign(new Error('Administration requires a connection.'), {}); const html=await view[tab]();if(!current())return;app.innerHTML=html; } catch (e) { if(!current())return;app.innerHTML = UI.state('Unable to open this page', esc(e.message), 'warning'); }
  if(S.tab==='new')refreshDimensionValidation();
}
function paint() {
  $('#net').textContent = S.online ? '● online' : '○ offline'; $('#who').textContent = S.user ? `${S.user.username} (${S.user.role})` : ''; $('#out').hidden = !S.user;
  $('#pend').hidden = !S.outbox.length; $('#pend').textContent = S.outbox.length + ' pending sync';
  UI.userBlock(S.user, S.online);
}
function setDisplayText(element, value) { if (element && element.textContent !== String(value)) element.textContent = value; }
function invalidDiscount(){return Boolean($('#ds')?.validity.badInput)||!Number.isFinite(S.draft.discount_pct)||S.draft.discount_pct<0||S.draft.discount_pct>100;}
function refreshDeliveryDate(header){
  const field=$('[data-header="delivery_date"]');
  if(!field)return '';
  field.min=header.quote_date||'';
  const selected=Boolean(header.delivery_date);
  const days=selected?DocumentDefaults.businessDaysBetween(header.quote_date,header.delivery_date):null;
  const message=field.validity.badInput?'Enter a valid delivery date.'
    :selected&&days===null?'Enter a delivery date on or after the quotation date.':'';
  field.setCustomValidity(message);
  field.setAttribute('aria-invalid',String(Boolean(message)));
  const status=$('#delivery-working-days');
  setDisplayText(status,message||(days===null?'':deliveryDaysLabel(days)));
  status.classList.toggle('err',Boolean(message));
  const timeline=$('[data-header="delivery_text"]');
  const text=selected?(message?'':DocumentDefaults.deliveryClause(days)):header.delivery_text??DocumentDefaults.DELIVERY_TEXT;
  timeline.readOnly=selected;
  if(timeline.value!==text)timeline.value=text;
  return message;
}
function refreshDimensionValidation() {
  const invalid = invalidDimensionItems();
  const calculationErrors=S.draft.items.map((it,i)=>({i,invalid:calc(it).err&&!dimensionErrors(it).length})).filter(row=>row.invalid);
  const problems=breakerProblems(),unconfirmed=problems.unpriced.length&&!S.draft.unpriced_confirmed,reasonMissing=S.draft.parent_id&&!S.draft.revision_reason?.trim();
  const header=S.draft.header||{},headerBad=!header.quote_date||!Number.isInteger(Number(header.validity_days))||Number(header.validity_days)<1||Number(header.validity_days)>3650;
  const deliveryError=refreshDeliveryDate(header);
  const discountBad=invalidDiscount(),blocked=Boolean(invalid.length||calculationErrors.length||discountBad||unconfirmed||reasonMissing||headerBad||deliveryError);
  const notice=$('.unpriced-confirmation');if(notice){notice.hidden=!problems.unpriced.length;setDisplayText(notice.querySelector('[data-unpriced-items]'),problems.unpriced.join(', '));const confirm=notice.querySelector('#unpriced-confirmed');if(confirm)confirm.checked=Boolean(S.draft.unpriced_confirmed);}
  const discount=$('#ds');if(discount){discount.setAttribute('aria-invalid',String(discountBad));discount.setCustomValidity(discountBad?'Enter a discount from 0 to 100%.':'');}
  setDisplayText($('#discount-error'),discountBad?'Enter a discount from 0 to 100%.':'');
  if(discountBad)setDisplayText($('#total'),'--');
  S.draft.items.forEach((it, i) => (it.type === 'panelboard' ? panelSizeKeys : dimensionKeys(it.type,it.input)).forEach(k => {
    const id = dimensionInputId(it, i, k), field = $(`#${id}`), bad = dimensionErrors(it).includes(k), message = bad ? dimensionNames[k] + ' is required. Enter a number greater than 0.' : '';
    if (field) { field.setAttribute('aria-invalid', String(bad)); field.setCustomValidity(message); }
    setDisplayText($(`#${id}-error`), message);
  }));
  const save = $('#save'), summary = $('#dimension-summary');
  if (save) { save.disabled = blocked; if (blocked) save.setAttribute('aria-describedby', 'dimension-summary'); else save.removeAttribute('aria-describedby'); }
  if (summary) { summary.hidden = !blocked; setDisplayText(summary, invalid.length?dimensionSummary(invalid):problems.invalid.length?'Item '+(problems.invalid[0].item+1)+': '+problems.invalid[0].message:calculationErrors.length?'Resolve workbook calculation errors on item '+calculationErrors.map(row=>row.i+1).join(', '):discountBad?'Enter a discount from 0 to 100%.':unconfirmed?'Confirm the unpriced breakers before saving.':reasonMissing?'Enter a revision reason.':deliveryError||'Enter a valid quotation date and price validity from 1 to 3650 days.'); }
  return invalid;
}
function focusInvalidDimension() {
  const first = invalidDimensionItems()[0], errorIndex=S.draft.items.findIndex(it=>calc(it).err);
  const field = first ? $('#' + dimensionInputId(S.draft.items[first.i], first.i, first.keys[0])) : errorIndex>=0 ? ($(`#item-${errorIndex} [data-breaker-grid] input[aria-invalid="true"]`)||$(`#item-${errorIndex} .dimension-group input, #item-${errorIndex} [data-k="plate"], #item-${errorIndex} input`)) : invalidDiscount()?$('#ds'):$('[data-header="delivery_date"][aria-invalid="true"]');
  if (field) { field.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); field.focus({ preventScroll: true }); }
}
function recalcUi() {
  const t = totals(); setDisplayText($('#sub'), money(t.sub)); setDisplayText($('#total'), money(t.total));
  S.draft.items.forEach((it, i) => {
    const c = calc(it), price = $('#p' + i), card = $('#item-' + i), details = $('#breakdown' + i);
    setDisplayText(price, c.err ? '--' : money(c.unit * it.qty));
    if(it.type==='cabletray'&&!Object.hasOwn(it.input.size||{},'length')){
      const field=$(`#dim-${i}-length`),value=dimensionValue(it,'length');if(field&&field.value!==String(value??''))field.value=value??'';
    }
    if (card && it.type === 'panelboard') {
      const standard = panelStandards(it, c);
      card.querySelectorAll('[data-calculated-dimension]').forEach(el => {
        const k = el.dataset.size, custom = customSize(it, k);
        if (!custom) { const value = String(standard[k] ?? ''); if (el.value !== value) el.value = value; }
        setDisplayText(card.querySelector(`[data-size-badge="${k}"]`), custom ? 'Custom' : 'Standard');
        setDisplayText($('#' + el.id + '-warning'), custom && !dimensionErrors(it).includes(k) && it.input.size[k] < standard[k] ? 'Smaller than the standard size for this rating; breakers may not fit' : '');
      });
      refreshPanelStandardDetails(card,it.input,c.r);
    }
    if (details) {
      const complete=details.querySelector('[data-complete-costs]');if(complete)complete.innerHTML=costLines(c);
      details.querySelectorAll('[data-result]').forEach(el => setDisplayText(el, detailValue(c, el.dataset.result)));
      details.querySelectorAll('[data-cost]').forEach(el => setDisplayText(el, detailValue(c, el.dataset.cost)));
      details.querySelectorAll('[data-component]').forEach(el => setDisplayText(el, Number.isFinite(c.r?.prices?.[el.dataset.component]) ? money(c.r.prices[el.dataset.component]) : '--'));
      const error = details.querySelector('[data-calculation-error]'), description = details.querySelector('[data-result-description]');
      if (error) { error.hidden = !c.err || Boolean(c.invalidDimensions); setDisplayText(error, c.err && !c.invalidDimensions ? c.err : ''); }
      if (description) { description.hidden = !c.r?.formalText; setDisplayText(description, c.r?.formalText || ''); }
    }
    refreshGrid(i,c);
    const preview=$(`[data-item-description="${i}"]`);if(preview)preview.innerHTML=c.err?'':descriptionHtml(it,c.r);
  });
  refreshDimensionValidation(); saveDraft();
}
async function reload() { await loadBoot(); render(); }
async function admin(m, p, b, okMsg) { try { await api(m, p, b); await loadBoot(); return true; } catch (e) { alert(e.message); return false; } }
async function fetchQuote(id){
 const owner=S.user.id,key=`quote:${owner}:${id}`;let quote;
 try{quote=await api('GET','/api/v2/quotes/'+id);if(S.user?.id===owner)await kv(key,quote);}
 catch(error){if(S.user?.id!==owner)throw error;if(!isNet(error))throw error;quote=await kv(key);if(!quote)throw Error('Open this quotation online once to make its details available offline.');}
 if(S.user?.id!==owner)throw Error('Your session changed.');if(S.user.role!=='admin'&&quote.user_id!==owner)throw Error('You are not allowed to open this quotation.');return quote;
}
async function beginRevision(id){
 let q=await fetchQuote(id);if(q.is_latest===false)q=await fetchQuote(q.latest_id);
 S.draft=draftFromQuote(q);S.tab='new';S.conflictLatest=null;S.msg='';await saveDraft();return render();
}

// ---------- events ----------
document.addEventListener('input', e => {
  const t = e.target, i = t.dataset.i;
  if(t.hasAttribute('data-grid-model')||t.hasAttribute('data-grid-qty')){editGrid(t);recalcUi();return;}
  if(t.dataset.accessoryField){
    const row=S.draft.items[i]?.input.customAccessories?.[t.dataset.customAccessory];
    if(!row)return;
    const field=t.dataset.accessoryField;
    row[field]=t.type==='number'&&t.value!==''?Number(t.value):t.value;
    recalcUi();
    return;
  }
  if(t.dataset.header){if(t.readOnly)return;ensureDraft();S.draft.header[t.dataset.header]=t.type==='number'?Number(t.value):t.value;saveDraft();refreshDimensionValidation();return;}
  if(t.id==='revision-reason'){S.draft.revision_reason=t.value;saveDraft();refreshDimensionValidation();return;}
  if(t.id==='unpriced-confirmed'){S.draft.unpriced_confirmed=t.checked;saveDraft();refreshDimensionValidation();return;}
  if(t.dataset.doc){setDocumentValue(t.dataset.doc,t.value);return;}
  if(t.id==='status-filter'){S.statusFilter=t.value;render();return;}
  if(t.dataset.k==='length'&&S.draft.items[i]?.type==='cabletray'){(S.draft.items[i].input.size ||= {}).length=t.value===''||t.validity.badInput?'':Number(t.value);recalcUi();return;}
  if (t.dataset.size && i != null) { const it = S.draft.items[i]; (it.input.size ||= {})[t.dataset.size] = t.value === '' || t.validity.badInput ? '' : Number(t.value); recalcUi(); return; }
  if (t.dataset.branch !== undefined) { S.draft.items[t.dataset.item].input.branches[t.dataset.branch].qty = +t.value; recalcUi(); return; }
  if (t.dataset.k && i != null) { const it = S.draft.items[i], v = t.dataset.t === 'chk' ? t.checked : t.dataset.t === 'num' ? (t.value === '' ? '' : +t.value) : t.value;
    if (t.dataset.k === 'qty') it.qty = v; else it.input[t.dataset.k] = v;
    if (t.dataset.k === 'profile') { const previous = it.input; it.input = { ...Engine.workbook.defaults(v, previous.panelType || 'PANELBOARD'), main: previous.main, branches: previous.branches || [],name:previous.name,unit:previous.unit,busbarMethod:previous.busbarMethod||'standard',hingeType:previous.hingeType,customAccessories:previous.customAccessories, ...(previous.size ? {size:previous.size} : {}) }; saveDraft(); render(); return; }
    if (t.dataset.k === 'panelType') { it.input.rating = Engine.workbook.choices(it.input.profile || 'BRADSMART', v, S.boot.cfg).ratings[0]; saveDraft(); render(); return; }
    if(it.type==='panelboard'&&t.dataset.k==='voltage'){saveDraft();render();return;}
    if (it.type === 'cabletray' && t.dataset.k === 'finish') { const choices = quoteCableChoices(it.input); if (!choices.plate.includes(it.input.plate)) it.input.plate = choices.availablePlates[0] || choices.plate[0]; saveDraft(); render(); return; }
    if(it.type==='cabletray'&&['product','shape','component','cover','separator','construction','stopper'].includes(t.dataset.k)){saveDraft();render().then(()=>$(`[data-i="${i}"][data-k="${t.dataset.k}"]`)?.focus({preventScroll:true}));return;}
    if (t.dataset.k === 'ct') it.input.ctPrice = (S.boot.ct.find(c => c.name === v) || {}).price || 0; recalcUi(); }
  else if (t.id === 'pj') { S.draft.project = t.value; saveDraft(); } else if (t.id === 'ds') { S.draft.discount_pct = +t.value; recalcUi(); } else if (t.id === 'cl') { S.draft.client_id = t.value;const address=S.boot.clients.find(c=>c.id==t.value)?.address||'';S.draft.header.delivery_address=address;const field=$('[data-header="delivery_address"]');if(field)field.value=address;saveDraft(); }
  else if (t.dataset.pick != null) { (S.pick ||= {})[t.dataset.pick] = t.value; const pos = t.selectionStart; render().then(() => { const n = document.querySelector(`[data-pick="${t.dataset.pick}"]`); n.focus(); n.setSelectionRange(pos, pos); }); }
  else if (t.id === 'cq') { S.cq = t.value; const pos = t.selectionStart; render().then(() => { const n = $('#cq'); n.focus(); n.setSelectionRange(pos, pos); }); }
  else if (t.id === 'rateQuery') { S.rateQuery = t.value; const pos = t.selectionStart; render().then(() => { const n = $('#rateQuery'); n?.focus(); n?.setSelectionRange(pos, pos); }); }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if(t.dataset.k==='plate'&&S.draft?.items?.[t.dataset.i]?.type==='cabletray'){
    const input=S.draft.items[t.dataset.i].input;
    if(input.plate!==t.value){input.plate=t.value;recalcUi();}
    return;
  }
  if(t.dataset.docImage){try{setDocumentValue(t.dataset.docImage,await readJpeg(t.files[0]));await render();}catch(error){alert(error.message);t.value='';}return;}
  if (t.id === 'rateProfile') { S.rateProfile = t.value; return render(); }
  if (t.dataset.rate) {
    try { const pricing = JSON.parse(JSON.stringify(S.boot.cfg)), profile = S.rateProfile || 'BRADSMART', text = t.value.trim(), v = text.startsWith('=') ? {formula:text.slice(1)} : Number(text); if (!text || typeof v === 'number' && !Number.isFinite(v)) throw Error('Enter a number or a formula beginning with =.'); ((pricing.workbook ||= {})[profile] ||= {})[t.dataset.rate] = v; Engine.workbook.validateConfig(pricing); await admin('PUT','/api/config',{pricing}); } catch (x) { alert(x.message); } return render();
  }
  if (t.dataset.plate) { await admin('PUT', '/api/plates/' + t.dataset.plate, { price: t.value }); }
  else if (t.dataset.cat) {const row=S.boot.catalog.find(c=>c.id==t.dataset.cat);if(t.value===''||t.validity.badInput){alert('Enter a list or net price. Zero is allowed.');return render();}if(t.dataset.f==='net'&&row.price===null){alert('Set a list price before setting the net price.');return render();}await admin('PUT', '/api/v2/catalog/' + t.dataset.cat, {price:t.dataset.f==='price'?t.value:row.price,...(t.dataset.f==='net'?{net:t.value}:{})});render();}
  else if (t.dataset.ur) { try { await api('PUT', '/api/users/' + t.dataset.ur, { role: t.value }); } catch (x) { alert(x.message); } render(); }
  else if (t.dataset.k === 'nema' || t.dataset.k === 'rating' || t.dataset.k === 'kind') recalcUi();
});
document.addEventListener('submit',async e=>{
  if(e.target.id!=='panel-standard-form')return;
  e.preventDefault();
  if(await savePanelStandard(e.target))await loadBoot();
});
document.addEventListener('click', async e => {
  const t = e.target.closest('button,a'); if (!t) return; const d = t.dataset;
  if(t.hasAttribute('data-accessory-add')||d.accessoryRemove!==undefined){
    const item=S.draft.items[d.i],list=$(`[data-custom-accessory-rows="${d.i}"]`);
    if(item?.type!=='panelboard'||!PanelStandard.appliesToPanel(item.input)||!list)return;
    const rows=item.input.customAccessories||=[];
    const add=t.hasAttribute('data-accessory-add');
    if(add&&rows.length<MAX_CUSTOM_ACCESSORIES)rows.push({name:'',qty:1,unitPrice:''});
    if(!add)rows.splice(Number(d.accessoryRemove),1);
    list.innerHTML=customAccessoryRows(rows,d.i);
    const addButton=list.parentElement.querySelector('[data-accessory-add]');
    addButton.disabled=rows.length>=MAX_CUSTOM_ACCESSORIES;
    (add?list.lastElementChild?.querySelector('input'):addButton)?.focus();
    recalcUi();
    return;
  }
  if(d.standardFigures!==undefined)return openStandardFigures(d.standardFigures);
  if(d.pickerFigures!==undefined){
    const selected=$('#pk'+d.pickerFigures)?.value;
    const breaker=S.boot.catalog.find(row=>String(row.id)===selected);
    return openStandardFigures(PanelStandard.familyForBreaker(breaker)||'');
  }
  if(t.hasAttribute('data-grid-add')||t.hasAttribute('data-grid-clear-all')||t.hasAttribute('data-grid-clear')){
    if(t.hasAttribute('data-grid-clear')&&t.dataset.gridSlot!=='main'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const row=t.closest('[data-grid-row]'),item=S.draft.items[Number(t.dataset.gridItem)];t.disabled=true;if(row?.animate)await row.animate([{opacity:1},{opacity:0}],{duration:140,easing:'ease-out'}).finished.catch(()=>{});if(S.draft.items[Number(t.dataset.gridItem)]!==item||S.tab!=='new')return;}
    const action=gridAction(t);if(action){recalcUi();focusGrid(action);}return;
  }
  if(d.revise||d.conflictLatest){try{await beginRevision(+(d.revise||d.conflictLatest));}catch(error){alert(error.message);}return;}
  if(d.pendingConflict){const pending=S.outbox.find(q=>q.uuid===d.pendingConflict);try{const chain=(await api('GET',`/api/v2/quotes/${pending.parent_id}/revisions`)).revisions;await beginRevision(chain.at(-1).id);S.msg='The conflicting queued revision is retained in History. Review and save a new revision from the latest version.';return render();}catch(error){alert(error.message);}return;}
  if(d.compare){const owner=S.user.id;try{const compared=await api('GET',`/api/v2/quotes/${d.compare}/compare/${d.compareOther}`);if(S.user?.id!==owner)return;S.compare=compared;S.tab='compare';return render();}catch(error){if(S.user?.id===owner)alert(error.message);}return;}
  if(d.docImageClear){setDocumentValue(d.docImageClear,null);return render();}
  if(t.id==='document-settings-save'){try{const value=await api('PUT','/api/document-settings',S.documentEdit);S.documentEdit=value;S.boot.document_settings=value;await kv('boot',S.boot);$('#document-settings-message').textContent='Document settings saved.';}catch(error){$('#document-settings-message').textContent=error.message;}return;}
  if(t.id==='counter-save'){try{const value=await api('PUT','/api/reference-counter',{year:Number($('#counter-year').value),next_seq:Number($('#counter-next').value)});S.referenceCounter=value;S.boot.counter=value;await kv('boot',S.boot);$('#counter-message').textContent=` Next reference: ${DocumentDefaults.formatReference(value.year,value.next_seq)}`;}catch(error){$('#counter-message').textContent=error.message;}return;}
  if(d.clientSave){const value={};document.querySelectorAll(`[data-client="${d.clientSave}"][data-client-field]`).forEach(input=>value[input.dataset.clientField]=input.value);if(await admin('PUT','/api/v2/clients/'+d.clientSave,value))return render();return;}
  if(t.id==='quote-status-save'){await changeStatus($('#quote-status').value,$('#quote-status-note').value);return;}
  if(d.approveQuote){
    const id=Number(d.approveQuote);
    if(S.tab!=='history'||!S.online||S.statusBusy||!QuoteStatusConfig.changeRoles.includes(S.user?.role)||statusOf(id)!==QuoteStatusConfig.defaultStatus)return;
    t.disabled=true;t.textContent='Approving…';
    await changeStatus('Approved','',id);
    if(S.tab==='history'){
      const chain=$(`[data-q="${id}"]`)?.closest('details');
      if(chain)chain.open=true;
    }
    return;
  }
  if (d.sizeReset !== undefined) { S.draft.items[d.sizeReset].input.size = {}; recalcUi(); return; }
  if (t.id === 'dimension-summary') { focusInvalidDimension(); return; }
  if (d.rateReset) { const pricing = JSON.parse(JSON.stringify(S.boot.cfg)); if (pricing.workbook?.[S.rateProfile || 'BRADSMART']) delete pricing.workbook[S.rateProfile || 'BRADSMART'][d.rateReset]; await admin('PUT','/api/config',{pricing}); return render(); }
  if (d.go) { if(d.go==='documentSettings'&&S.tab!==d.go){S.documentEdit=null;S.referenceCounter=null;}S.tab = d.go; S.view = null; return render(); }
  if (d.q) {
    e.preventDefault();const owner=S.user.id,key=`quote:${owner}:${d.q}`;let quote;
    try{quote=await api('GET','/api/v2/quotes/'+d.q);await kv(key,quote);}
    catch(error){if(S.user?.id!==owner)return;if(!isNet(error))return alert(error.message);quote=await kv(key);if(!quote){S.msg='Open this quotation online once to make its details available offline.';return alert(S.msg);}}
    if(S.user?.id!==owner)return;if(S.user.role!=='admin'&&quote.user_id!==owner)return alert('You are not allowed to open this quotation.');S.view=quote;
    await loadStatusList();if(S.user?.id!==owner)return;await loadTimeline(+d.q);if(S.user?.id!==owner)return;S.statusMessage='';S.statusError=false;S.tab='quote';return render();
  }
  if (d.act) { const it = S.draft.items[d.i]; if (d.act === 'rm') S.draft.items.splice(d.i, 1); else if (d.act === 'rmb') it.input.branches.splice(d.j, 1); else if (d.act === 'rmm') it.input.main = null;
    else { const c = S.boot.catalog.find(x => x.id == $('#pk' + d.i).value); if (!c) return; const qty = +$('#pq' + d.i).value; if (!(qty > 0) || !Number.isInteger(qty)) return alert('Enter a positive whole breaker quantity.'); if (d.act === 'main') it.input.main = { ...cat(c), qty:1 }; else { const max = it.type === 'breakerBusbar' ? 14 : 18,empty=it.input.branches.findIndex(row=>!row); if(empty>=0)it.input.branches[empty]={...cat(c),qty};else {if (it.input.branches.length >= max) return alert('Maximum ' + max + ' breaker rows.'); it.input.branches.push({ ...cat(c), qty });} } } await saveDraft(); return render(); }
  if (t.id === 'add') { const k = $('#addt').value,item={ type: k, qty: 1, label: TYPES[k].name, input: {...JSON.parse(JSON.stringify(TYPES[k].def)),unit:k==='panelboard'?'assy':'',document_line_id:crypto.randomUUID()} };if(k==='panelboard')initializePanelRows(item);S.draft.items.push(item);await saveDraft();return render(); }
  if (t.id === 'clr') { S.draft = emptyDraft(); S.msg = '';S.conflictLatest=null; await saveDraft(); return render(); }
  if (t.id === 'rev') {try{return await beginRevision(S.view.is_latest===false?S.view.latest_id:S.view.id);}catch(error){alert(error.message);}return;}
  if (t.id === 'save') {
    if (refreshDimensionValidation().length) { focusInvalidDimension(); return; }
    if(invalidDiscount()){focusInvalidDimension();return;}
    const d = S.draft; if (!d.client_id) return (S.msg = 'Select a client.', render()); if (!d.items.length) return (S.msg = 'Add at least one item.', render());
    if (d.items.some(i => calc(i).err)) return (S.msg = 'Fix item errors first.', render());
    if (d.items.some(i => !Number.isFinite(+i.qty) || +i.qty <= 0 || (i.input.branches || []).some(b => b&&(!Number.isInteger(+b.qty) || (i.type==='panelboard'?+b.qty<0:+b.qty<=0))))) return (S.msg = 'Enter positive item quantities and valid CB PCS (zero is allowed for panel branches).', render());
    if(d.parent_id&&!d.revision_reason.trim())return (S.msg='Enter a revision reason.',render());
    if(breakerProblems().unpriced.length&&!d.unpriced_confirmed)return (S.msg='Confirm the unpriced breakers before saving.',render());
    const q = { uuid: crypto.randomUUID(), client_id: +d.client_id, project: d.project, discount_pct: +d.discount_pct || 0, parent_id: d.parent_id,parent_uuid:d.parent_uuid||null,revision_reason:d.revision_reason||'',header:structuredClone(d.header),confirm_unpriced:Boolean(d.unpriced_confirmed), created_offline_at: new Date().toISOString(), items: d.items.map(i => ({ type: i.type, label: i.label, qty: +i.qty || 1, input: i.type==='panelboard'?compactPanelInput(i.input):i.input })) };
    const owner=S.user.id;
    try { const r = await api('POST', '/api/v2/quotes', q);if(S.user?.id!==owner)return; S.msg = `✓ Saved as ${r.header.ref_no}${r.header.rev_no?' Rev. '+r.header.rev_no:''} — total ${money(r.total)}`; }
    catch (x) {if(S.user?.id!==owner)return; if (!isNet(x)) { S.msg = x.message;if(x.status===409){const match=x.message.match(/\(ID (\d+)\)/);if(match)S.conflictLatest=Number(match[1]);else if(d.parent_id){try{const chain=(await api('GET',`/api/v2/quotes/${d.parent_id}/revisions`)).revisions;if(S.user?.id===owner)S.conflictLatest=chain.at(-1).id;}catch{}}}return render(); } S.online = false; S.outbox = [...((await kv('outbox')) || []), q]; await kv('outbox', S.outbox); S.msg = '✓ Saved on this device; it will sync automatically when online.'; }
    S.draft = emptyDraft();S.conflictLatest=null; await saveDraft(); return render();
  }
  if (t.id === 'go') { try { const r = await api('POST', '/api/login', { username: $('#lu').value, password: $('#lp').value }); S.user = r.user; S.token = r.token; localStorage.u = JSON.stringify(r.user); localStorage.t = r.token; S.boot = null; S.draft = (await kv('draft')) || S.draft; await syncOutbox(); render(); } catch (x) { $('#le').textContent = isNet(x) ? 'Offline: no stored session on this device.' : x.message; } return; }
  if (t.id === 'out') return logout();
  if (t.id === 'cfgsave') { try { const p = JSON.parse($('#cfg').value); Engine.workbook.validateConfig(p); if (await admin('PUT', '/api/config', { pricing: p })) $('#cfgm').textContent = '✓ saved'; } catch (x) { $('#cfgm').textContent = 'Invalid configuration: ' + x.message; } return; }
  if (t.id === 'cadd') {const value={name:$('#cn').value,contact:$('#cc').value,address:$('#ca').value,tin:$('#ctin').value,email:$('#ce').value,tel:$('#ctel').value};if(await admin('POST','/api/clients',value)){const client=S.boot.clients.find(c=>c.name===value.name.trim());if(client)await admin('PUT','/api/v2/clients/'+client.id,value);render();}return;}
  if (t.id === 'uadd') { try { await api('POST', '/api/users', { username: $('#nu').value, full_name: $('#nf').value, password: $('#np').value, role: $('#nr').value }); render(); } catch (x) { $('#um').textContent = x.message; } return; }
  if (d.ut) { try { await api('PUT', '/api/users/' + d.ut, { active: +d.a }); } catch (x) { alert(x.message); } return render(); }
  if (d.upw) { const p = prompt('New password (min 8 chars)'); if (p) try { await api('PUT', '/api/users/' + d.upw, { password: p }); alert('Password updated'); } catch (x) { alert(x.message); } }
});
$('#out').onclick = logout;
document.addEventListener('keydown',event=>{const action=navigateGrid(event);if(action){recalcUi();focusGrid(action);}});
document.addEventListener('focusout',event=>finishGridQuantity(event.target));
addEventListener('online', async () => { S.online = true; await syncOutbox(); await loadBoot(); if(S.tab==='quote'){await loadStatusList();await loadTimeline(S.view.id);} render(); }); addEventListener('offline', () => { S.online = false; if(S.tab==='quote'||S.tab==='history')render();else paint(); });

Object.assign(window,{S,api,kv,calc,totals,TYPES,money,render,paint,logout,loadBoot,syncOutbox,saveDraft,dimensionErrors,dimensionKeys,recalcUi,cat,view});
window.QuotationApp={state:S,calc,totals};
(async () => { if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js'); S.draft = (await kv('draft')) || S.draft; S.outbox = (await kv('outbox')) || []; if (S.user) { await loadBoot(); await syncOutbox(); } render(); })();

export { render, paint };
