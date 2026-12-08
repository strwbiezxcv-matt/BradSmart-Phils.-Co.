import { S } from './state.js';
import { esc } from './format.js';
import { cat } from './fields.js';
import { MAX_BRANCH_ROWS,getPanelEditor,commitPanelRows,panelRowIssues,rowIssue,catalogEntry,catalogChoice,chooseBreaker,hasEntry,emptyRow,effectiveQty } from './breaker-rows.js';
import { figureButton } from './panel-standard-view.js';
export { DEFAULT_VISIBLE_BRANCH_ROWS } from './breaker-rows.js';
const columns=['pole','atf','h','w','d','kaic240','kaic480','kaicSelected','price','net','busbar','lugs','totalBreakers','subtotalBusbar','subtotalLugs','widthTotal','total'];
const computed=new Set(['totalBreakers','subtotalBusbar','subtotalLugs','widthTotal','total']);
const fixed=value=>typeof value==='number'&&Number.isFinite(value)?value.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}):'0.00';
const limit='Maximum is 18 branch rows (the Excel workbook limit). Use quantity for repeated breakers, or add another panel line.';
const quantityNotice='Quantity is empty - this breaker is not included in the price (same as the Excel file)';
export const noPrice=b=>Boolean(b&&(b.price===null||b.noPrice||b.no_price||b.unpriced||b.list_price_missing));
const unpricedSignature=()=>JSON.stringify(S.draft.items.flatMap(it=>[it.input.main,...(it.input.branches||[])].filter(Boolean).map(b=>({b,row:S.boot.catalog.find(c=>b.catalog_id!=null?c.id==b.catalog_id:String(c.model).trim()===String(b.model).trim())})).filter(({row})=>noPrice(row)).map(({b,row})=>[row.id,b.qty])));
export function breakerProblems(draft=S.draft){
 const unknown=[],unpriced=[],invalid=[];
 draft.items.forEach((it,i)=>{
  if(it.type==='panelboard'){const issues=panelRowIssues(it,S.boot.catalog);invalid.push(...issues.map(issue=>({...issue,item:i})));if(issues.some(issue=>issue.message==='Unknown model'))unknown.push(i+1);commitPanelRows(it,S.boot.catalog);}
  [it.input.main,...(it.input.branches||[])].filter(Boolean).forEach(b=>{const row=S.boot.catalog.find(c=>b.catalog_id!=null?c.id==b.catalog_id:c.model===b.model);if(!row)unknown.push(i+1);else if(noPrice(row))unpriced.push(i+1);});
 });
 return {unknown:[...new Set(unknown)],unpriced:[...new Set(unpriced)],invalid};
}
export function gridValue(row,key,active,invalid=false){
 if(invalid&&active)return '--';if(!active)return computed.has(key)?'0.00':'';
 const value=row?.[key];if(key==='price'&&value===null)return 'No price';
 if(['pole','atf','kaic240','kaic480','kaicSelected'].includes(key))return value??'';return fixed(value);
}
const modelLabel=(row,found)=>found?catalogChoice(found,S.boot.catalog):row.model;
function rowValues(gridRow,breaker,voltage){
 if(!breaker||!gridRow)return gridRow;
 return {...gridRow,kaicSelected:PanelStandard.kaicForVoltage(breaker,voltage),
  ...((breaker.standard_source_row!=null||breaker.origin_series)?{kaic240:PanelStandard.kaicForVoltage(breaker,240),kaic480:PanelStandard.kaicForVoltage(breaker,480)}:{})};
}
function modelDetails(breaker){
 if(!breaker)return '';
 const family=PanelStandard.familyForBreaker(breaker),info=[breaker.origin_series||breaker.section,family].filter(Boolean).map(esc).join(' · ');
 return `<small class="mut">${info}</small> ${figureButton(breaker)}`;
}
function gridRow(it,index,slot,row,c){
 const main=slot==='main',state=getPanelEditor(it),b=main?state.main:state.rows[slot],active=main?Boolean(b.model.trim()):hasEntry(b),issue=rowIssue(b,S.boot.catalog,main),found=catalogEntry(b,S.boot.catalog);
 const group=main?'main':String(slot),number=main?'19':String(slot+1),label=main?'Main':'Branch '+(slot+1),attrs=`data-grid-item="${index}" data-grid-slot="${group}"`,errorId=`grid-${index}-${group}-error`;
 const values=rowValues(row,found,it.input.voltage);
 const warning=issue?.message||(!main&&b.model.trim()&&effectiveQty(b)===0?quantityNotice:noPrice(found)?'No price':''),cell=key=>`<td class="${computed.has(key)?'grid-computed':''}" data-grid-value="${key}">${esc(gridValue(values,key,active,Boolean(c.err)))}</td>`;
 return `<tr data-grid-row="${group}" data-grid-key="${b.key}" aria-label="${label}"><th class="grid-row-number" scope="row">${number}</th><td class="grid-qty"><input ${attrs} data-grid-qty data-grid-col="qty" ${main?'readonly tabindex="-1"':'type="number" min="0" step="1"'} value="${main?1:b.qty??''}" aria-label="${label} quantity" aria-invalid="${issue?.field==='qty'}" aria-describedby="${errorId}" ${!main?`data-branch="${slot}" data-item="${index}"`:''}></td>${columns.slice(0,5).map(cell).join('')}<td class="grid-model"><input ${attrs} data-grid-model data-grid-col="model" autocomplete="off" list="grid-catalog-${index}" value="${esc(modelLabel(b,found))}" aria-invalid="${issue?.field==='model'}" aria-describedby="${errorId}" aria-label="${label} model"><span id="${errorId}" class="grid-warning ${issue?'err':'mut'}" data-grid-warning role="status">${esc(warning)}</span><div class="grid-model-meta" data-grid-model-meta data-breaker-id="${esc(found?.id??'')}">${modelDetails(found)}</div></td>${columns.slice(5).map(cell).join('')}<td><button type="button" ${attrs} data-grid-clear data-act="${main?'rmm':'rmb'}" data-i="${index}" ${main?'':`data-j="${slot}"`} title="${main?'Clear main':'Delete '+label}" aria-label="${main?'Clear main':'Delete '+label}">${main?'Clear':'×'}</button></td></tr>`;
}
function controls(index,state){return `<div class="breaker-grid-controls"><button type="button" data-grid-item="${index}" data-grid-add="1" aria-label="Add branch row">+ Add row</button><button type="button" data-grid-item="${index}" data-grid-add="5" aria-label="Add five branch rows">+ Add 5 rows</button><span data-grid-counter role="status">${state.rows.length} of 18 branch rows</span><button type="button" data-grid-item="${index}" data-grid-clear-all aria-label="Clear all branches">Clear all branches</button></div><p class="grid-limit mut" role="status" ${state.rows.length<MAX_BRANCH_ROWS?'hidden':''}>${limit}</p><p class="grid-first-branch-note mut">The first branch row affects the enclosure size, as in the Excel file</p>`;}
export function breakerGrid(it,index,c){
 const state=getPanelEditor(it),grid=c.r?.breakerGrid;
 const catalog=S.boot.catalog.map(b=>{
  const family=PanelStandard.familyForBreaker(b),series=b.origin_series||b.section,unavailable=noPrice(b)&&b.standard_source_row!=null;
  const voltage=it.input.voltage||'230V',kaic=PanelStandard.kaicForVoltage(b,voltage);
  const info=[b.atf,series,family,kaic?`${voltage} ${kaic}`:'',noPrice(b)?'No price':''].filter(Boolean).join(' · ');
  return `<option value="${esc(catalogChoice(b,S.boot.catalog))}" label="${esc(info)}" ${unavailable?'disabled':''}></option>`;
 }).join('');
 const header=`<tr><th rowspan="2" class="grid-row-number">#</th><th rowspan="2" class="grid-qty">CB PCS</th><th rowspan="2">POLE</th><th rowspan="2">AT/AF</th><th colspan="3">DIMENSION</th><th rowspan="2" class="grid-model">MODEL</th><th rowspan="2">KAIC 240V</th><th rowspan="2">KAIC 480V</th><th rowspan="2" data-grid-kaic-title>KAIC ${esc(it.input.voltage||'230V')}</th><th rowspan="2">CKT BKR PHP</th><th rowspan="2">NET</th><th rowspan="2">BUS BAR C/MM</th><th rowspan="2">T LUGS AMT (net)</th><th rowspan="2">TOTAL BREAKERS</th><th colspan="2">SUB-TOTAL</th><th rowspan="2">W</th><th rowspan="2">TOTAL</th><th rowspan="2">CLEAR</th></tr><tr><th>H</th><th>W</th><th>D</th><th>Busbar</th><th>T. Lugs</th></tr>`;
 return `<section class="breaker-grid-block" data-breaker-grid="${index}"><h3>Breakers</h3><p class="mut">Search MODEL by model, AT/AF or series. Main quantity is 1 when selected.</p><p class="grid-main-note mut" ${state.main.model.trim()?'hidden':''}>No main breaker selected</p><datalist id="grid-catalog-${index}">${catalog}</datalist><div class="breaker-grid-scroll" role="region" aria-label="Breaker input grid" tabindex="0"><table class="breaker-grid"><thead>${header}</thead><tbody><tr class="grid-section"><th colspan="21"><span class="grid-section-label">${it.input.panelType==='ECB'?'RATING':'MAIN'}</span></th></tr>${gridRow(it,index,'main',grid?.main,c)}<tr class="grid-section" data-grid-branches><th colspan="21"><span class="grid-section-label">BRANCHES</span></th></tr>${state.rows.map((_,slot)=>gridRow(it,index,slot,grid?.branches?.[slot],c)).join('')}</tbody></table></div>${controls(index,state)}<div class="breaker-grid-summary">${[['breakers','Breakers total'],['busbar','Busbar total'],['lugs','Lugs total'],['width','Width total']].map(([key,label])=>`<span>${label}<strong data-grid-total="${key}">${esc(fixed(grid?.totals?.[key]))}</strong></span>`).join('')}</div></section>`;
}
function changed(before){if(before!==unpricedSignature())S.draft.unpriced_confirmed=false;}
export function editGrid(target){
 const index=+target.dataset.gridItem,it=S.draft.items[index],main=target.dataset.gridSlot==='main',slot=+target.dataset.gridSlot;if(!it||it.type!=='panelboard')return false;
 const before=unpricedSignature(),state=getPanelEditor(it);if(!main){if(!Number.isInteger(slot)||slot<0||slot>=MAX_BRANCH_ROWS)return false;while(state.rows.length<=slot)state.rows.push(emptyRow());}const row=main?state.main:state.rows[slot];
 if(target.hasAttribute('data-grid-model')){const model=target.value,found=chooseBreaker(model,S.boot.catalog);row.model=model;row.data=found?cat(found):{model};}
 else if(target.hasAttribute('data-grid-qty'))row.qty=target.validity?.badInput?NaN:target.value;
 else if(target.hasAttribute('data-grid-clear')){if(main)state.main={...row,model:'',qty:'',data:{}};else state.rows.splice(slot,1);}
 commitPanelRows(it,S.boot.catalog);changed(before);return true;
}
export function gridAction(target){
 const index=+target.dataset.gridItem,it=S.draft.items[index];if(!it)return null;
 const state=getPanelEditor(it),before=unpricedSignature();let key=null;
 if(target.hasAttribute('data-grid-add')){for(let n=0,count=Math.min(Number(target.dataset.gridAdd),MAX_BRANCH_ROWS-state.rows.length);n<count;n++){const row=emptyRow();state.rows.push(row);key||=row.key;}}
 else if(target.hasAttribute('data-grid-clear-all')){if(!confirm('Clear all branches?'))return null;state.rows=[];}
 else if(target.hasAttribute('data-grid-clear')){const slot=target.dataset.gridSlot;if(slot==='main'){editGrid(target);return {index,main:true};}const pos=Number(slot);editGrid(target);key=state.rows[pos]?.key||null;}
 commitPanelRows(it,S.boot.catalog);changed(before);return {index,key};
}
export function focusGrid(action){if(!action)return;const block=document.querySelector(`[data-breaker-grid="${action.index}"]`),field=action.main?block?.querySelector('[data-grid-slot="main"][data-grid-model]'):action.key?block?.querySelector(`[data-grid-key="${action.key}"] [data-grid-model]`):block?.querySelector('[data-grid-add="1"]');field?.focus({preventScroll:true});}
export function refreshGrid(index,c){
 const block=document.querySelector(`[data-breaker-grid="${index}"]`),it=S.draft.items[index];if(!block||it.type!=='panelboard')return;
 const state=getPanelEditor(it),body=block.querySelector('tbody'),section=body.querySelector('[data-grid-branches]'),scroll=block.querySelector('.breaker-grid-scroll');
 const active=document.activeElement,selection=active?.selectionStart,end=active?.selectionEnd,position=[scroll.scrollLeft,scroll.scrollTop],existing=new Map([...body.querySelectorAll('[data-grid-row]:not([data-grid-row="main"])')].map(tr=>[tr.dataset.gridKey,tr]));
 let anchor=section.nextElementSibling;
 state.rows.forEach((row,slot)=>{let tr=existing.get(row.key);if(!tr){const template=document.createElement('template');template.innerHTML=gridRow(it,index,slot,c.r?.breakerGrid?.branches?.[slot],c).trim();tr=template.content.firstElementChild;tr.classList.add('grid-row-added');}if(tr!==anchor)body.insertBefore(tr,anchor);else anchor=anchor.nextElementSibling;existing.delete(row.key);});
 existing.forEach(tr=>tr.remove());
 const trs=[...body.querySelectorAll('[data-grid-row]:not([data-grid-row="main"])')];
 const update=(tr,row,slot,source,main=false)=>{
  const group=main?'main':String(slot),label=main?'Main':'Branch '+(slot+1),errorId=`grid-${index}-${group}-error`,issue=rowIssue(row,S.boot.catalog,main),found=catalogEntry(row,S.boot.catalog),used=main?Boolean(row.model.trim()):hasEntry(row);
  tr.dataset.gridRow=group;tr.setAttribute('aria-label',label);tr.querySelector('.grid-row-number').textContent=main?'19':String(slot+1);tr.querySelectorAll('[data-grid-slot]').forEach(el=>{el.dataset.gridSlot=group;});
  const model=tr.querySelector('[data-grid-model]'),qty=tr.querySelector('[data-grid-qty]'),warning=tr.querySelector('[data-grid-warning]'),button=tr.querySelector('[data-grid-clear]');
  model.setAttribute('aria-label',label+' model');qty.setAttribute('aria-label',label+' quantity');button.setAttribute('aria-label',main?'Clear main':'Delete '+label);button.title=main?'Clear main':'Delete '+label;
  if(!main){qty.dataset.branch=slot;button.dataset.j=slot;}
  for(const [field,node]of [['model',model],['qty',qty]]){node.setAttribute('aria-invalid',String(issue?.field===field));node.setAttribute('aria-describedby',errorId);}
  warning.id=errorId;warning.textContent=issue?.message||(!main&&row.model.trim()&&effectiveQty(row)===0?quantityNotice:noPrice(found)?'No price':'');warning.classList.toggle('err',Boolean(issue));
  if(active!==model)model.value=modelLabel(row,found);if(active!==qty)qty.value=main?1:!hasEntry(row)?'':row.qty;
  const values=rowValues(source,found,it.input.voltage),meta=tr.querySelector('[data-grid-model-meta]');
  if(meta.dataset.breakerId!==String(found?.id??'')){meta.innerHTML=modelDetails(found);meta.dataset.breakerId=String(found?.id??'');}
  tr.querySelectorAll('[data-grid-value]').forEach(td=>{td.textContent=gridValue(values,td.dataset.gridValue,used,Boolean(c.err));});
 };
 update(body.querySelector('[data-grid-row="main"]'),state.main,'main',c.r?.breakerGrid?.main,true);trs.forEach((tr,slot)=>update(tr,state.rows[slot],slot,c.r?.breakerGrid?.branches?.[slot]));
 block.querySelector('[data-grid-kaic-title]').textContent='KAIC '+(it.input.voltage||'230V');
 block.querySelector('.grid-main-note').hidden=Boolean(state.main.model.trim());block.querySelectorAll('[data-grid-add]').forEach(button=>button.disabled=state.rows.length>=MAX_BRANCH_ROWS);
 block.querySelector('[data-grid-counter]').textContent=state.rows.length+' of 18 branch rows';block.querySelector('.grid-limit').hidden=state.rows.length<MAX_BRANCH_ROWS;
 block.querySelectorAll('[data-grid-total]').forEach(el=>el.textContent=c.err?'--':fixed(c.r?.breakerGrid?.totals?.[el.dataset.gridTotal]));
 if(active?.isConnected&&block.contains(active)&&document.activeElement!==active){active.focus({preventScroll:true});if(selection!==null)active.setSelectionRange?.(selection,end);}
 [scroll.scrollLeft,scroll.scrollTop]=position;
}
export function navigateGrid(event){
 const target=event.target,table=target.closest?.('.breaker-grid');if(!table)return null;
 const rows=[...table.querySelectorAll('[data-grid-row]')],row=target.closest('[data-grid-row]');if(!row)return null;
 const position=rows.indexOf(row),col=target.dataset.gridCol,index=Number(target.dataset.gridItem),it=S.draft.items[index],state=getPanelEditor(it),last=row.dataset.gridRow!=='main'&&Number(row.dataset.gridRow)===state.rows.length-1;
 const append=(event.key==='Enter'&&col==='model'||event.key==='Tab'&&!event.shiftKey&&target.hasAttribute('data-grid-clear'))&&last&&hasEntry(state.rows.at(-1))&&!rowIssue(state.rows.at(-1),S.boot.catalog)&&state.rows.length<MAX_BRANCH_ROWS;
 if(append){event.preventDefault();return gridAction({dataset:{gridItem:index,gridAdd:'1'},hasAttribute:key=>key==='data-grid-add'});}
 if(!col)return null;let next;
 if(event.key==='Enter'||event.key==='ArrowDown')next=rows[Math.min(position+1,rows.length-1)]?.querySelector(`[data-grid-col="${col}"]:not([readonly])`);
 else if(event.key==='ArrowUp')next=rows[Math.max(position-1,0)]?.querySelector(`[data-grid-col="${col}"]:not([readonly])`);
 else if(event.key==='ArrowLeft'&&(target.selectionStart===0||col==='qty'))next=row.querySelector('[data-grid-col="qty"]:not([readonly])');
 else if(event.key==='ArrowRight'&&(target.selectionStart===target.value.length||col==='qty'))next=row.querySelector('[data-grid-col="model"]');
 if(next){event.preventDefault();next.focus({preventScroll:true});next.select?.();}return null;
}
// Empty CB PCS stays empty on blur; pricing treats it as zero.
export function finishGridQuantity(target){}
