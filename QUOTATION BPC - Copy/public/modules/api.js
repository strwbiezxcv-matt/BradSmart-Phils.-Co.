import { S, kv } from './state.js';
import { render, paint } from './ui-hooks.js';
import { compactDraft,compactPanelInput } from './breaker-rows.js';
async function api(m, p, b) {
  const requestToken=S.token;
  const r = await fetch(p, { method: m, headers: { 'Content-Type': 'application/json', ...(requestToken ? { Authorization: 'Bearer ' + requestToken } : {}) }, body: b ? JSON.stringify(b) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { if (r.status === 401 && p !== '/api/login' && requestToken===S.token) logout(); throw Object.assign(new Error(j.error || r.statusText), j, { status: r.status }); }
  return j;
}
const isNet = e => !e.status;                                      // fetch failure => offline
function logout() { S.user = null; S.token = ''; S.compare=null;S.documentEdit=null;S.referenceCounter=null;S.historyRows=[];S.conflictLatest=null; S.view=null;S.tab='new';S.statuses={};S.statusTimeline=[];S.statusTimelineQuote=null;S.statusTimelineOwner=null;S.pendingStatusQuote=null;S.statusMessage='';S.statusBusy=false;S.statusFilter='';localStorage.removeItem('u'); localStorage.removeItem('t'); render(); }
async function loadBoot() { try { S.boot = await api('GET', '/api/v2/bootstrap'); await kv('boot', S.boot); S.online = true; } catch (e) { if (!isNet(e)) throw e; S.online = false; S.boot = await kv('boot'); } }
async function saveDraft() { await kv('draft', compactDraft(S.draft,S.boot?.catalog)); }
async function syncOutbox() {
  S.outbox = ((await kv('outbox')) || []).map(q=>({...q,items:q.items?.map(it=>it.type==='panelboard'&&it.input?{...it,input:compactPanelInput(it.input)}:it)})); if (!S.outbox.length || !S.token) return paint();
  const keep = [];
  for (const q of S.outbox) { try { await api('POST', q.header?'/api/v2/quotes':'/api/quotes', q); } catch (e) { if (isNet(e)) { keep.push(q, ...S.outbox.slice(S.outbox.indexOf(q) + 1)); break; } keep.push({ ...q, error: e.message, ...(e.status===409?{conflict:true}:{} ) }); } }
  S.outbox = keep.filter((q, i, a) => a.indexOf(q) === i); await kv('outbox', S.outbox); paint(); if (S.tab === 'history') render();
}

export { api, isNet, logout, loadBoot, saveDraft, syncOutbox };
