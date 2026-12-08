import { S, kv } from './state.js';
import { api, isNet } from './api.js';
import { esc } from './format.js';
import { render } from './ui-hooks.js';
const config=window.QuoteStatusConfig;

let listGeneration=0,timelineGeneration=0;
export const statusOf=id=>S.statuses?.[id]?.status || config.defaultStatus;
export function statusChip(id){const status=statusOf(id),kind=status===config.defaultStatus?'pending':status==='Approved'?'approved':status==='Deployed/Delivered'?'delivered':'other';return `<span class="status-chip status-${kind}">${esc(status)}</span>`;}
export async function loadStatusList(){
 const owner=S.user?.id,key=`status:${owner}`,generation=++listGeneration;if(!owner)return;
 try{const rows=await api('GET','/api/quote-statuses');if(S.user?.id!==owner||generation!==listGeneration)return;const next=Object.fromEntries(rows.map(row=>[row.quote_id,row]));if(S.statusBusy&&S.pendingStatusQuote&&S.statuses?.[S.pendingStatusQuote])next[S.pendingStatusQuote]=S.statuses[S.pendingStatusQuote];S.statuses=next;await kv(key,next);}
 catch(e){if(!isNet(e))throw e;const cached=(await kv(key))||{};if(S.user?.id===owner&&generation===listGeneration)S.statuses=cached;}
}
export async function loadTimeline(id){
 const owner=S.user?.id,key=`status:${owner}:${id}`,generation=++timelineGeneration;if(!owner)return;
 const assign=history=>{if(S.user?.id===owner&&generation===timelineGeneration&&S.view?.id===id){S.statusTimeline=history;S.statusTimelineQuote=id;S.statusTimelineOwner=owner;}};
 try{const history=(await api('GET',`/api/quotes/${id}/status`)).history;assign(history);await kv(key,history);}
 catch(e){if(!isNet(e))throw e;assign((await kv(key))||[]);}
}
export function statusCard(q){
 const allowed=config.changeRoles.includes(S.user.role),history=S.statusTimelineQuote===q.id&&S.statusTimelineOwner===S.user.id?S.statusTimeline||[]:[];
 return `<section class="card status-tracker noprint" aria-label="Quotation status"><div class="card-heading"><h2>Status</h2>${statusChip(q.id)}</div><p id="status-message" role="status" class="${S.statusError?'err':'mut'}">${esc(S.statusMessage||'')}</p>${allowed?`<div class="grid"><label>Status<select id="quote-status" ${!S.online||S.statusBusy?'disabled':''}>${config.statuses.map(v=>`<option ${v===statusOf(q.id)?'selected':''}>${esc(v)}</option>`).join('')}</select></label><label>Note<input id="quote-status-note" maxlength="2000" ${!S.online||S.statusBusy?'disabled':''}></label></div><button id="quote-status-save" class="pri" ${!S.online||S.statusBusy?'disabled':''}>${S.statusBusy?'Saving status…':'Update status'}</button>`:'<p class="mut">Status changes are managed by administrators.</p>'}${!S.online?'<p class="mut">Offline: status is read-only. Reconnect to change it.</p>':''}<ol class="status-timeline"><li><strong>${esc(config.defaultStatus)}</strong><span>Created · ${esc(q.author)} · ${esc(q.created_at)}</span></li>${history.map(h=>`<li><strong>${esc(h.status)}${h.pending?' · saving':''}</strong><span>${esc(h.author)} · ${esc(h.at)}</span>${h.note?`<p>${esc(h.note)}</p>`:''}</li>`).join('')}</ol></section>`;
}
export async function changeStatus(status,note,id=S.view?.id){
 if(!id||!S.online||S.statusBusy||!config.changeRoles.includes(S.user?.role))return;
 const detail=S.tab==='quote'&&S.view?.id===id;
 const owner=S.user.id,key=`status:${owner}`,previous=S.statuses?.[id],timeline=S.statusTimeline||[];
 ++listGeneration;S.statusBusy=true;S.pendingStatusQuote=id;S.statusError=false;S.statusMessage='Saving status…';
 if(detail){
  (S.statuses||={})[id]={quote_id:id,status};
  S.statusTimeline=[...timeline,{status,note,author:S.user.username,at:new Date().toISOString(),pending:true}];S.statusTimelineQuote=id;S.statusTimelineOwner=owner;
  await render();
 }
 if(S.user?.id!==owner)return;
 try{
  const r=await api('POST',`/api/quotes/${id}/status`,{status,note});if(S.user?.id!==owner)return;
  (S.statuses||={})[id]=r.history.at(-1);
  if(S.view?.id===id){++timelineGeneration;S.statusTimeline=r.history;S.statusTimelineQuote=id;S.statusTimelineOwner=owner;}
  S.statusMessage=detail?'Status updated.':'Quotation approved.';
  await Promise.allSettled([kv(key,S.statuses),kv(`${key}:${id}`,r.history)]);
 }
 catch(e){
  if(S.user?.id!==owner)return;
  if(detail){if(previous)S.statuses[id]=previous;else delete S.statuses[id];if(S.view?.id===id)S.statusTimeline=timeline;}
  S.statusError=true;S.statusMessage='Status was not changed: '+e.message;if(isNet(e))S.online=false;
 }
 finally{
  ++listGeneration;if(S.user?.id===owner){S.statusBusy=false;S.pendingStatusQuote=null;if(S.tab==='history'||(S.tab==='quote'&&S.view?.id===id))await render();}
 }
}
