/* Presentation only. No pricing, authentication, API, draft or outbox operations. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const escape = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paths = {
    new: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 15h8m-4-4v8"/>',
    history: '<path d="M3 11a9 9 0 1 1 3 8M3 4v7h7m2-4v5l3 2"/>',
    plates: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
    catalog: '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 1v3m6-3v3M9 20v3m6-3v3M9 8h6l-4 5h4l-6 5 2-6H9z"/>',
    pricing: '<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>',
    workbookRates: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16m6-10v10M3 15h18"/>',
    panelStandard: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 6v12M8 9h8M8 15h8"/>',
    clients: '<path d="M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 7h1m6 0h1M8 11h1m6 0h1"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 5"/>',
    audit: '<path d="M9 4H5v17h14V4h-4M9 2h6v5H9zM8 12l2 2 5-5M8 18h8"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
    save: '<path d="M5 3h12l4 4v14H3V3zM7 3v6h9V3M7 21v-8h10v8"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    bolt: '<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    print: '<path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 12h1"/>',
    empty: '<path d="m3 8 9-5 9 5v11l-9 3-9-3V8Zm0 0 9 5 9-5m-9 5v9M7 5l10 6"/>',
    warning: '<path d="m12 3 10 18H2L12 3Zm0 6v5m0 3v1"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>'
  };
  const icon = (name, className = '') => `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.new}</svg>`;
  const header = (title, subtitle, actions = '') => `<header class="page-head"><div><p class="eyebrow">QUOTATION WORKSPACE</p><h1>${title}</h1><p class="page-subtitle">${subtitle}</p></div>${actions ? `<div class="page-actions noprint">${actions}</div>` : ''}</header>`;
  const state = (title, detail, kind = 'empty') => `<div class="state-panel ${kind === 'warning' ? 'err' : ''}"><span class="state-icon">${icon(kind)}</span><h2>${title}</h2><p>${detail}</p></div>`;
  function navigation(tabs, labels, active) {
    const groups = [['Quotations',['new','history']],['Inventory',['plates','catalog']],['Management',['pricing','workbookRates','panelStandard','clients','users','audit','documentSettings']]];
    return groups.map(([name,keys]) => {
      const visible = keys.filter(k => tabs.includes(k));
      if (!visible.length) return '';
      return `<div class="nav-group"><p class="nav-heading">${name}</p>${visible.map(t => `<button type="button" data-go="${t}" class="nav-item ${t === active || t === 'history' && active === 'quote' ? 'on' : ''}" ${t === active || t === 'history' && active === 'quote' ? 'aria-current="page"' : ''} title="${escape(labels[t])}" aria-label="${escape(labels[t])}">${icon(t)}<span class="sidebar-label">${escape(t === 'audit' ? 'Audit log' : labels[t])}</span>${icon('chevron','nav-chevron')}</button>`).join('')}</div>`;
    }).join('');
  }
  function welcome() {
    return `<section class="welcome"><div class="welcome-copy"><span class="welcome-tag"><span></span> BRADSMART PHILS CO</span><h1>Built for the<br>work ahead<span>.</span></h1><p class="welcome-lead">Electrical quotations.<br>Precision from the first line.</p><p class="welcome-description">Your workspace for panelboards, enclosures, breakers and more. Sign in to prepare your next quotation, online or offline.</p><div class="welcome-notes"><span>${icon('bolt')} Electrical equipment</span><span>${icon('check')} Offline capable</span></div></div><div class="welcome-drawing" aria-hidden="true"><span class="drawing-label">ENGINEERED FOR THE DETAILS</span><svg viewBox="0 0 420 390" fill="none"><defs><pattern id="drawing-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" stroke="currentColor" opacity=".07"/></pattern></defs><rect width="420" height="390" fill="url(#drawing-grid)"/><path d="M64 322h298M45 340h330M83 72v250h258V72H83Z" stroke="currentColor" stroke-width="1.5"/><path d="M94 83h111v226H94zm123 0h111v226H217z" stroke="currentColor" opacity=".55"/><path d="M83 72 104 54h258v250l-21 18m0-250 21-18" stroke="currentColor" stroke-width="1.5"/><path d="M205 83v226m12-226v226M104 54v18" stroke="currentColor" opacity=".5"/><rect x="110" y="107" width="78" height="42" rx="2" fill="currentColor" opacity=".07"/><path d="M117 119h32m-32 9h20m25-9h16m-16 9h16" stroke="currentColor" opacity=".6"/><circle cx="122" cy="167" r="5" fill="#D71920"/><circle cx="147" cy="167" r="5" stroke="currentColor"/><circle cx="172" cy="167" r="5" stroke="currentColor"/><path d="M113 205h71v65h-71zM126 217v39m15-39v39m15-39v39m15-39v39m-58-21h71M232 107h80v42h-80zm0 65h80v42h-80zm0 65h80v42h-80z" stroke="currentColor" opacity=".6"/><path d="M245 120h15v16h-15zm24 0h15v16h-15zm24 0h7v16h-7M245 185h15v16h-15zm24 0h15v16h-15zm24 0h7v16h-7M245 250h15v16h-15zm24 0h15v16h-15zm24 0h7v16h-7M195 185v28m25-28v28" stroke="currentColor"/><path d="M60 72v250m-5-250h10m-10 250h10M83 352h258m-258-5v10m258-10v10" stroke="#D71920"/><path d="M60 196h23m258 0h38m-20-123v248" stroke="currentColor" stroke-dasharray="3 4" opacity=".35"/></svg><div class="drawing-caption"><span>01 / ELECTRICAL SYSTEMS</span><span class="drawing-red-line"></span></div></div></section><section class="welcome-bottom"><span class="welcome-bottom-number">B / P</span><p>From specification<br><strong>to a quotation you can stand behind.</strong></p><span class="welcome-bottom-arrow">${icon('arrow')}</span></section>`;
  }
  const mobile = matchMedia('(max-width: 899px)');
  let signedIn = null, collapsed = false, drawer = false;
  try { collapsed = localStorage.getItem('sb') === '1'; } catch { /* Visual preference is optional. */ }
  function setDrawer(open, focus = true) {
    drawer = mobile.matches && open;
    document.body.classList.toggle('drawer-open', drawer);
    $('#sidebar-overlay').hidden = !drawer;
    $('#sidebar-open').setAttribute('aria-expanded', String(drawer));
    $('#app').inert = drawer;
    if (mobile.matches) {
      $('#sidebar').inert = !drawer;
      if (drawer) { $('#sidebar').setAttribute('role','dialog'); $('#sidebar').setAttribute('aria-modal','true'); }
      else { $('#sidebar').removeAttribute('role'); $('#sidebar').removeAttribute('aria-modal'); }
    } else { $('#sidebar').inert = false; $('#sidebar').removeAttribute('role'); $('#sidebar').removeAttribute('aria-modal'); }
    if (focus && drawer) requestAnimationFrame(() => ($('#sidebar-login:not([hidden]) #lu') || $('#tabs button') || $('#sidebar-close')).focus());
    if (focus && !drawer && mobile.matches) $('#sidebar-open').focus();
  }
  function setCollapsed(value, persist = false) {
    collapsed = value;
    document.body.classList.toggle('sb-collapsed', collapsed);
    const button = $('#sidebar-collapse'), label = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
    button.setAttribute('aria-expanded',String(!collapsed));button.setAttribute('aria-label',label);button.title=label;
    button.querySelector('.sidebar-label').textContent=label;
    if (persist) try { localStorage.setItem('sb', collapsed ? '1' : '0'); } catch { /* No effect on app storage. */ }
  }
  function userBlock(user, online) {
    const next = Boolean(user), changed = next !== signedIn;
    signedIn = next;
    document.body.classList.toggle('is-guest', !next);
    $('#account-user').hidden = !next;
    $('#sidebar-login').hidden = next;
    $('#tabs').hidden = !next;
    $('#sidebar-collapse').hidden = !next;
    $('#user-avatar').textContent = user ? (user.full_name || user.username).slice(0,1).toUpperCase() : '';
    $('#user-role').textContent = user ? user.role === 'admin' ? 'Administrator' : 'Standard user' : '';
    $('#net').dataset.state = online ? 'online' : 'offline';
    $('#net').title = online ? 'Connected' : 'Offline — saved quotations will sync when connected';
    if (changed) setDrawer(!next, false);
  }
  $('#sidebar-open').addEventListener('click', () => setDrawer(!drawer));
  $('#sidebar-close').addEventListener('click', () => setDrawer(false));
  $('#sidebar-overlay').addEventListener('click', () => setDrawer(false));
  $('#sidebar-collapse').addEventListener('click', () => setCollapsed(!collapsed,true));
  mobile.addEventListener('change', () => setDrawer(!signedIn,false));
  document.addEventListener('click', e => { if (e.target.closest('#sidebar [data-go]')) setDrawer(false,false); });
  document.addEventListener('input', e => { if (e.target.id === 'ds' && $('#summary-discount')) $('#summary-discount').textContent = (e.target.value || '0') + '%'; });
  document.addEventListener('keydown', e => {
    if (!drawer) return;
    if (e.key === 'Escape') { e.preventDefault(); setDrawer(false); return; }
    if (e.key === 'Tab') {
      const items = [...$('#sidebar').querySelectorAll('button:not([disabled]),a[href],input,select,textarea,[tabindex="0"]')].filter(el => el.getClientRects().length && !el.closest('[hidden]'));
      const first=items[0],last=items.at(-1);
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    }
  });
  setCollapsed(collapsed);
  function loginReady() { if (drawer) requestAnimationFrame(() => $('#lu')?.focus()); }
  window.UI = {icon,header,state,navigation,welcome,userBlock,loginReady};
})();
