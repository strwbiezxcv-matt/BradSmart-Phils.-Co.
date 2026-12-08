
const idb = new Promise((res, rej) => { const r = indexedDB.open('qb', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const kv = async (k, v) => { const d = await idb; return new Promise((res, rej) => { const s = d.transaction('kv', v === undefined ? 'readonly' : 'readwrite').objectStore('kv'), q = v === undefined ? s.get(k) : s.put(v, k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); };
const S = { user: JSON.parse(localStorage.u || 'null'), token: localStorage.t || '', boot: null, draft: { client_id: '', project: '', discount_pct: 0, items: [], parent_id: null }, tab: 'new', online: navigator.onLine, outbox: [], msg: '', view: null };


export { S, kv };
