import { S } from './state.js';
import { esc } from './format.js';
import { cat } from './fields.js';
const columns=['pole','atf','h','w','d','kaic240','kaic480','price','net','busbar','lugs','totalBreakers','subtotalBusbar','subtotalLugs','widthTotal','total'];
const computed=new Set(['totalBreakers','subtotalBusbar','subtotalLugs','widthTotal','total']);
const fixed=value=>typeof value==='number'&&Number.isFinite(value)?value.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}):'0.00';
export const noPrice=b=>Boolean(b&&(b.price===null||b.noPrice||b.no_price||b.unpriced||b.list_price_missing));
export function breakerProblems(draft=S.draft){
 const unknown=[],unpriced=[];
 draft.items.forEach((it,i)=>[it.input.main,...(it.input.branches||[])].filter(Boolean).forEach(b=>{
  const row=S.boot.catalog.find(c=>b.catalog_id!=null?c.id==b.catalog_id:c.model===b.model);
  if(!row)unknown.push(i+1);else if(noPrice(row))unpriced.push(i+1);
 }));
 return {unknown:[...new Set(unknown)],unpriced:[...new Set(unpriced)]};
}
export function gridValue(row,key,active,invalid=false){
 if(invalid&&active)return '--';
 if(!active&&!computed.has(key))return '';
 const value=row?.[key];
 if(key==='price'&&value===null)return 'No price';
 if(['pole','atf','kaic240','kaic480'].includes(key))return value??'';
 return fixed(value);
}
function gridRow(it,index,slot,row,c){
 const main=slot==='main',b=main?it.input.main:it.input.branches?.[slot],active=Boolean(b),catalogRow=active?S.boot.catalog.find(c=>b.catalog_id!=null?c.id==b.catalog_id:c.model===b.model):null,unknown=active&&!catalogRow;
 const group=main?'main':String(slot),num=main?'19':String(21+slot),attrs=`data-grid-item="${index}" data-grid-slot="${group}"`,warning=unknown?'Unknown model':noPrice(catalogRow)?'No price':'';
 const cell=key=>`<td class="${computed.has(key)?'grid-computed':''}" data-grid-value="${key}">${esc(gridValue(row,key,active,Boolean(c.err)))}</td>`;
 return `<tr data-grid-row="${group}"><th class="grid-row-number" scope="row">${num}</th><td class="grid-qty"><input ${attrs} data-grid-qty data-grid-col="qty" ${main?'readonly tabindex="-1"':'type="number" min="1" step="1"'} value="${main?1:b?.qty??''}" aria-label="${main?'Main':'Branch '+(slot+1)} quantity" ${!main?`data-branch="${slot}" data-item="${index}"`:''}></td>${columns.slice(0,5).map(cell).join('')}<td class="grid-model"><input ${attrs} data-grid-model data-grid-col="model" autocomplete="off" list="grid-catalog-${index}" value="${esc(b?.model||'')}" aria-invalid="${unknown}" aria-label="${main?'Main':'Branch '+(slot+1)} model"><span class="grid-warning ${unknown?'err':'mut'}" data-grid-warning role="status">${warning}</span></td>${columns.slice(5).map(cell).join('')}<td><button type="button" ${attrs} data-grid-clear data-act="${main?'rmm':'rmb'}" data-i="${index}" ${main?'':`data-j="${slot}"`} aria-label="Clear ${main?'main':'branch '+(slot+1)}">Clear</button></td></tr>`;
}
export function breakerGrid(it,index,c){
 const grid=c.r?.breakerGrid;
 const catalog=S.boot.catalog.map(b=>`<option value="${esc(b.model)}" label="${esc(b.atf+' · '+(b.section||'')+(noPrice(b)?' · No price':''))}"></option>`).join('');
 const header='<tr><th rowspan="2" class="grid-row-number">#</th><th rowspan="2" class="grid-qty">CB PC</th><th rowspan="2">POLE</th><th rowspan="2">AT/AF</th><th colspan="3">DIMENSION</th><th rowspan="2" class="grid-model">MODEL</th><th rowspan="2">KAIC 240V</th><th rowspan="2">KAIC 480V</th><th rowspan="2">CKT BKR PHP</th><th rowspan="2">NET</th><th rowspan="2">BUS BAR C/MM</th><th rowspan="2">T LUGS AMT (net)</th><th rowspan="2">TOTAL BREAKERS</th><th colspan="2">SUB-TOTAL</th><th rowspan="2">W</th><th rowspan="2">TOTAL</th><th rowspan="2">CLEAR</th></tr><tr><th>H</th><th>W</th><th>D</th><th>Busbar</th><th>T. Lugs</th></tr>';
 return `<section class="breaker-grid-block" data-breaker-grid="${index}"><h3>Breakers</h3><p class="mut">Search MODEL by model, AT/AF or series. Main quantity is 1. Maximum 18 branch rows.</p><datalist id="grid-catalog-${index}">${catalog}</datalist><div class="breaker-grid-scroll" role="region" aria-label="Breaker input grid" tabindex="0"><table class="breaker-grid"><thead>${header}</thead><tbody><tr class="grid-section"><th colspan="20">${it.input.panelType==='ECB'?'RATING':'MAIN'}</th></tr>${gridRow(it,index,'main',grid?.main,c)}<tr class="grid-section"><th colspan="20">BRANCHES</th></tr>${Array.from({length:18},(_,slot)=>gridRow(it,index,slot,grid?.branches?.[slot],c)).join('')}</tbody></table></div><div class="breaker-grid-summary">${[['breakers','Breakers total'],['busbar','Busbar total'],['lugs','Lugs total'],['width','Width total']].map(([key,label])=>`<span>${label}<strong data-grid-total="${key}">${esc(fixed(grid?.totals?.[key]))}</strong></span>`).join('')}</div><p class="grid-limit mut" role="status">18 branch rows maximum. Clear an existing row before adding another.</p></section>`;
}
export function editGrid(target){
 const index=+target.dataset.gridItem,it=S.draft.items[index],main=target.dataset.gridSlot==='main',slot=+target.dataset.gridSlot;
 if(!it)return false;
 const previous=main?it.input.main:it.input.branches?.[slot];
 let next=previous;
 if(target.hasAttribute('data-grid-model')){
  const model=target.value.trim(),found=S.boot.catalog.find(b=>String(b.model).trim()===model);
  next=model?{...(found?cat(found):{model}),qty:main?1:previous?.qty||1}:null;
 }else if(target.hasAttribute('data-grid-qty')){
  next=target.value===''&&!previous?.model?null:{...(previous||{model:''}),qty:target.value===''?'':Number(target.value)};
 }else if(target.hasAttribute('data-grid-clear'))next=null;
 if(main)it.input.main=next;else{
  it.input.branches||=[];while(it.input.branches.length<=slot)it.input.branches.push(null);it.input.branches[slot]=next;
  while(it.input.branches.length&&!it.input.branches.at(-1))it.input.branches.pop();
 }
 S.draft.unpriced_confirmed=false;
 return true;
}
export function refreshGrid(index,c){
 const block=document.querySelector(`[data-breaker-grid="${index}"]`),it=S.draft.items[index];if(!block)return;
 block.querySelectorAll('[data-grid-row]').forEach(tr=>{
  const slot=tr.dataset.gridRow,main=slot==='main',b=main?it.input.main:it.input.branches?.[+slot],row=main?c.r?.breakerGrid?.main:c.r?.breakerGrid?.branches?.[+slot],active=Boolean(b),catalogRow=active?S.boot.catalog.find(x=>b.catalog_id!=null?x.id==b.catalog_id:x.model===b.model):null,unknown=active&&!catalogRow;
  tr.querySelectorAll('[data-grid-value]').forEach(td=>{td.textContent=gridValue(row,td.dataset.gridValue,active,Boolean(c.err));});
  const warning=tr.querySelector('[data-grid-warning]');warning.textContent=unknown?'Unknown model':noPrice(catalogRow)?'No price':'';warning.classList.toggle('err',unknown);
  tr.querySelector('[data-grid-model]').setAttribute('aria-invalid',String(unknown));
  const qty=tr.querySelector('[data-grid-qty]');if(document.activeElement!==qty)qty.value=main?1:b?.qty??'';
 });
 block.querySelectorAll('[data-grid-total]').forEach(el=>el.textContent=c.err?'--':fixed(c.r?.breakerGrid?.totals?.[el.dataset.gridTotal]));
}
export function navigateGrid(event){
 const target=event.target;if(!target.matches('[data-grid-col]'))return;
 const rows=[...target.closest('.breaker-grid').querySelectorAll('[data-grid-row]')],row=target.closest('[data-grid-row]'),position=rows.indexOf(row),col=target.dataset.gridCol;
 let next;
 if(event.key==='Enter'||event.key==='ArrowDown')next=rows[Math.min(position+1,rows.length-1)]?.querySelector(`[data-grid-col="${col}"]`);
 else if(event.key==='ArrowUp')next=rows[Math.max(position-1,0)]?.querySelector(`[data-grid-col="${col}"]`);
 else if(event.key==='ArrowLeft'&&(target.selectionStart===0||col==='qty'))next=row.querySelector('[data-grid-col="qty"]:not([readonly])');
 else if(event.key==='ArrowRight'&&(target.selectionStart===target.value.length||col==='qty'))next=row.querySelector('[data-grid-col="model"]');
 if(next){event.preventDefault();next.focus();next.select?.();}
}
