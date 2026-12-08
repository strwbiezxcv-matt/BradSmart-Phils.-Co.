import { S } from './state.js';
import { esc,money } from './format.js';
export function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
export function headerDefaults(){return {...window.DocumentDefaults.DEFAULT_HEADER,quote_date:today()};}
export function ensureDraft(){S.draft.header={...headerDefaults(),...S.draft.header};S.draft.revision_reason??='';}
export function emptyDraft(){return {client_id:'',project:'',discount_pct:0,items:[],parent_id:null,parent_uuid:null,header:headerDefaults(),revision_reason:'',unpriced_confirmed:false};}
export const deliveryDaysLabel=days=>`${days} working ${days===1?'day':'days'}`;
export function headerFields(d){
 ensureDraft();const h=d.header;
 const field=(key,label,type='text')=>`<label>${label}<input data-header="${key}" type="${type}" ${type==='number'?'min="1" step="1"':''} value="${esc(h[key]??'')}"></label>`;
 const delivery=`<label>Delivery date<input data-header="delivery_date" type="date" value="${esc(h.delivery_date??'')}" min="${esc(h.quote_date??'')}" aria-describedby="delivery-working-days"><span id="delivery-working-days" class="mut" role="status"></span></label>`;
 return `${d.parent_id?`<p class="mut">${esc(h.ref_no||d.parent_number||'')} · New revision of Rev. ${esc(d.parent_rev_no??0)}</p><label>Revision reason <span class="required-mark">*</span><input id="revision-reason" required value="${esc(d.revision_reason)}" placeholder="Explain the requested change"></label>`:''}<div class="grid quotation-header-fields">${field('quote_date','Quotation date','date')}${delivery}${field('attn','Attn')}${field('delivery_address','Delivery address')}${field('quotation_of','Quotation of')}${field('validity_days','Price validity in days','number')}${field('closing_note','Closing note')}</div><label>Note<textarea data-header="note" rows="3">${esc(h.note||'')}</textarea></label><label>Delivery timeline<textarea data-header="delivery_text" rows="2" ${h.delivery_date?'readonly':''}>${esc(DocumentDefaults.deliveryTimeline(h))}</textarea></label>`;
}
export function draftFromQuote(q){
 return {client_id:q.client_id,project:q.project||'',discount_pct:q.discount_pct,parent_id:q.id,parent_uuid:q.uuid,parent_number:q.header?.ref_no||q.number,parent_rev_no:q.header?.rev_no||0,parent_cfg_hash:q.cfg_hash,parent_total:q.total,parent_items:structuredClone(q.items),header:{...headerDefaults(),...structuredClone(q.header||{})},revision_reason:'',unpriced_confirmed:false,items:q.items.map(i=>({type:i.type,qty:i.qty,label:i.label,unit:i.unit||i.input?.unit,input:{...structuredClone(i.input),...(i.type==='panelboard'?{busbarMethod:'standard'}:{}),document_line_id:i.input?.document_line_id||'legacy-position-'+i.pos}}))};
}
export function priceChanges(d,calculate){
 if(!d.parent_id||!d.parent_cfg_hash||d.parent_cfg_hash===S.boot.cfgHash)return '';
 const previous=it=>(d.parent_items||[]).find(p=>(p.input.document_line_id||'legacy-position-'+p.pos)===it.input.document_line_id);
 return `<aside class="revision-price-warning"><strong>Price list changed since the previous revision</strong><table><thead><tr><th>Line</th><th>Previous unit price</th><th>Current unit price</th></tr></thead><tbody>${d.items.map((it,i)=>`<tr><td>${i+1}</td><td>${previous(it)?money(previous(it).unit_price):'Added'}</td><td>${calculate(it).err?'--':money(calculate(it).unit)}</td></tr>`).join('')}</tbody></table></aside>`;
}
