import { esc } from './format.js';
export function itemDescription(item,result=item.result){return window.ItemDescription.describeItem(item,result);}
export function descriptionHtml(item,result=item.result){
 const d=itemDescription(item,result);
 return `<div class="item-description-preview"><strong>${esc(d.designation)}</strong><p>${esc(d.paragraph)}</p>${d.schedule?.length?`<div class="scroll"><table class="description-schedule"><thead><tr>${['MAIN/BRS','QTY','AT/AF','POLE','VOLTAGE','KAIC','TYPE','BREAKER'].map(s=>`<th>${s}</th>`).join('')}</tr></thead><tbody>${d.schedule.map(r=>`<tr>${['group','qty','atf','pole','voltage','kaic','type','model'].map(k=>`<td>${esc(r[k])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}</div>`;
}
