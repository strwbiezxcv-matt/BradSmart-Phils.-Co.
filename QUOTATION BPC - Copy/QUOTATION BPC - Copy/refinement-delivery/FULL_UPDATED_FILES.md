# Bradsmart Phils Co — complete refinement source

Every changed/new runtime or documentation file is included below in full. The pricing engine, backend and seed files are not replaced.

## public/index.html

````html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <title>Bradsmart Phils Co</title>
  <meta name="theme-color" content="#0B0B0D">
  <meta name="color-scheme" content="light dark">
  <link rel="manifest" href="manifest.webmanifest">
  <link rel="icon" href="icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip-link" href="#app">Skip to main content</a>
  <header id="top" class="mobile-bar noprint">
    <button id="sidebar-open" class="icon-button" type="button" aria-label="Open menu" aria-controls="sidebar" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
    <span class="mobile-brand">Bradsmart <span>Phils Co</span></span><span class="mobile-caption">QUOTATIONS</span>
  </header>
  <div id="sidebar-overlay" class="sidebar-overlay noprint" hidden></div>
  <aside id="sidebar" class="sidebar noprint" aria-label="Bradsmart workspace">
    <div class="brand-block">
      <svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="4" fill="#D71920"/><path d="M28 8 13 27h10l-3 13 15-20H25z" fill="#fff"/></svg>
      <div class="brand-name"><strong>Bradsmart</strong><span>Phils Co</span></div>
      <button id="sidebar-close" class="icon-button mobile-close" type="button" aria-label="Close menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
    <button id="sidebar-collapse" class="sidebar-collapse" type="button" aria-label="Collapse sidebar" aria-controls="sidebar" aria-expanded="true" title="Collapse sidebar"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16m7-11-3 3 3 3"/></svg><span class="sidebar-label">Collapse sidebar</span></button>
    <div id="sidebar-login" class="sidebar-login"></div>
    <nav id="tabs" class="sidebar-nav" aria-label="Main" hidden></nav>
    <div class="sidebar-footer">
      <div id="account-user" class="account-user" hidden><span id="user-avatar" class="user-avatar" aria-hidden="true"></span><div class="account-copy"><span id="who"></span><span id="user-role" class="role-badge"></span></div></div>
      <div class="connection-block"><span id="net" class="pill" role="status" aria-live="polite"></span><span id="pend" class="pill warn" role="status" aria-live="polite" hidden></span></div>
      <button id="out" class="logout-button" type="button" title="Logout" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4m5-13 5 5-5 5m-6-5h11"/></svg><span class="sidebar-label">Logout</span></button>
      <div class="sidebar-footnote">ELECTRICAL QUOTATION WORKSPACE</div>
    </div>
  </aside>
  <div class="workspace">
    <div class="workspace-topline noprint"><span>BRADSMART PHILS CO</span><span>ELECTRICAL EQUIPMENT <b> / </b> QUOTATIONS</span></div>
    <div class="print-brand"><strong>Bradsmart Phils Co</strong><span>Electrical equipment quotation</span></div>
    <main id="app" tabindex="-1"></main>
    <footer class="workspace-footer noprint"><span>Bradsmart Phils Co</span><span>Precision in every quotation.</span></footer>
  </div>
  <script src="workbook-data.js"></script>
  <script src="workbook-runtime.js"></script>
  <script src="workbook-calculators.js"></script>
  <script src="engine.js"></script>
  <script src="ui.js"></script>
  <script src="motion.js"></script>
  <script src="app.js"></script>
</body>
</html>
````

## public/style.css

````css
/* Bradsmart Phils Co — local, dependency-free visual layer. */
:root {
  color-scheme: light dark;
  --red:#D71920; --red-dark:#A80F15; --black:#0B0B0D; --ink:#16161A;
  --white:#FFFFFF; --bg:#F5F5F6; --line:#E4E4E7; --muted:#6B6B73;
  --ok:#1B7F4B; --warn:#E08A00; --bad:#B3261E;
  --sidebar:#0B0B0D; --sidebar-text:#F5F5F6; --sidebar-muted:#A8A8B2;
  --soft:#FAFAFB; --red-soft:#FFF0F1; --red-text:#B31219; --warn-text:#805000;
  --warn-bg:#FFF3D9; --ok-bg:#EAF5EE; --focus:#1669C1; --on-dark-red:#FF9398;
  --shadow:none; --motion-ease:cubic-bezier(.2,.8,.2,1);
  --sidebar-width:264px; --card:var(--white); --mut:var(--muted); --pri:var(--red); --bd:var(--line); --acc:var(--warn);
  font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
}
@media(prefers-color-scheme:dark) {
  :root { --black:#F4F4F5; --ink:#EEEEF1; --white:#1B1B20; --bg:#111114; --line:#35353D; --muted:#B0B0BA; --soft:#23232A; --red-soft:#361B20; --red-text:#FF9298; --bad:#FF9298; --ok:#71D59D; --warn-text:#FFD28A; --warn-bg:#352B1A; --ok-bg:#1B3026; --focus:#88BCFF; --shadow:none; }
}
*,*::before,*::after { box-sizing:border-box; }
[hidden] { display:none!important; }
html { scroll-behavior:smooth; scroll-padding-top:88px; }
body { margin:0; background:var(--bg); color:var(--ink); font-size:14px; line-height:1.55; -webkit-font-smoothing:antialiased; }
body.sb-collapsed:not(.is-guest) { --sidebar-width:72px; }
button,input,select,textarea { font:inherit; }
button,a,input,select,textarea,summary { -webkit-tap-highlight-color:transparent; }
:focus-visible { outline:3px solid var(--focus); outline-offset:3px; }
.sidebar :focus-visible { outline-color:#FF9498; }
a { color:var(--red-text); text-underline-offset:3px; }
a:hover { text-decoration-thickness:2px; }
button,.button { min-height:44px; padding:10px 16px; border:1px solid var(--line); border-radius:4px; background:var(--white); color:var(--ink); font-weight:600; text-decoration:none; cursor:pointer; display:inline-flex; justify-content:center; align-items:center; gap:8px; transition:transform 120ms var(--motion-ease),opacity 120ms var(--motion-ease); }
button:hover,.button:hover { background:var(--soft); border-color:var(--muted); }
button.pri,.button.pri { color:#FFF; background:var(--red); border-color:var(--red); }
button.pri:hover,.button.pri:hover { color:#FFF; background:var(--red-dark); border-color:var(--red-dark); }
button.bad { border-color:var(--bad); color:var(--bad); background:transparent; }
button.bad:hover { background:var(--red-soft); }
button:disabled { opacity:.55; cursor:not-allowed; }
.icon,button svg { width:20px; height:20px; flex:0 0 20px; }
.icon-button { width:44px; min-width:44px; padding:10px; background:transparent; }
.icon-button svg,.sidebar svg:not(.brand-mark) { fill:none; stroke:currentColor; stroke-width:1.7; stroke-linecap:round; stroke-linejoin:round; }
.skip-link { position:fixed; z-index:100; left:16px; top:-80px; padding:12px 20px; background:var(--white); border:2px solid var(--red); border-radius:8px; }
.skip-link:focus { top:16px; }
.sidebar { position:fixed; inset:0 auto 0 0; width:var(--sidebar-width); height:100dvh; z-index:50; display:flex; flex-direction:column; overflow:hidden; color:var(--sidebar-text); background:var(--sidebar); border-right:1px solid #FFFFFF0D; transition:transform 200ms var(--motion-ease); scrollbar-width:thin; scrollbar-color:#404047 transparent; }
.brand-block { display:flex; align-items:center; gap:12px; padding:32px 24px 24px; min-height:108px; flex-shrink:0; }
.brand-mark { width:40px; height:40px; flex:0 0 40px; }
.brand-name { display:flex; flex-direction:column; line-height:1.2; white-space:nowrap; }
.brand-name strong { font-size:19px; font-weight:750; letter-spacing:-.6px; }
.brand-name span { margin-top:4px; font-size:11px; letter-spacing:2px; text-transform:uppercase; color:#C0C0C8; }
.sidebar-collapse { margin:0 16px 20px; padding:8px 12px; min-height:44px; justify-content:flex-start; gap:12px; border-color:#2D2D33; background:transparent; color:#B4B4BE; font-size:11px; font-weight:500; white-space:nowrap; }
.sidebar-collapse:hover { border-color:#585862; background:#1B1B21; }
.sidebar-nav { padding:0 12px 24px; flex:1; min-height:0; overflow-x:hidden; overflow-y:auto; scrollbar-width:thin; scrollbar-color:#404047 transparent; }
.nav-group + .nav-group { margin-top:24px; }
.nav-heading { margin:0 12px 10px; color:var(--sidebar-muted); font-size:10px; letter-spacing:1.8px; text-transform:uppercase; font-weight:650; }
.nav-item { position:relative; width:100%; min-height:46px; margin:2px 0; padding:11px 12px; justify-content:flex-start; gap:12px; background:transparent; color:#CACAD2; border-color:transparent; border-radius:7px; font-size:13px; white-space:nowrap; font-weight:500; }
.nav-item:hover { background:#1E1E24; border-color:transparent; color:#FFF; }
.nav-item.on { color:#FFF; background:var(--red); border-color:var(--red); }
.nav-item.on::before { content:""; position:absolute; left:-13px; width:3px; top:10px; bottom:10px; background:#FF777D; border-radius:0 3px 3px 0; }
.nav-item .nav-chevron { margin-left:auto; width:14px; height:14px; flex-basis:14px; opacity:.55; }
.nav-item:not(.on) .nav-chevron { display:none; }
.sidebar-footer { padding:20px 24px 24px; margin-top:auto; border-top:1px solid #28282E; }
.account-user { display:flex; align-items:center; gap:10px; margin-bottom:16px; }
.user-avatar { width:34px; height:34px; flex:0 0 34px; border:1px solid #484850; background:#27272E; display:grid; place-items:center; border-radius:10px; font-size:13px; font-weight:700; }
.account-copy { min-width:0; display:flex; flex-direction:column; gap:3px; }
#who { font-size:12px; font-weight:600; line-height:1.4; overflow-wrap:anywhere; }
.role-badge { color:#B4B4BE; font-size:10px; }
.connection-block { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px; }
.pill { display:inline-flex; align-items:center; gap:5px; border-radius:5px; padding:3px 7px; font-size:10px; font-weight:600; white-space:nowrap; }
#net { background:#142C20; color:#8BE3B0; text-transform:capitalize; }
#net[data-state="offline"] { background:#3A2D16; color:#FFD28A; }
.pill.warn { background:var(--warn-bg); color:var(--warn-text); }
.sidebar .pill.warn { color:#FFD28A; background:#3A2D16; }
.logout-button { width:100%; justify-content:flex-start; min-height:44px; padding:10px 0; gap:12px; border-color:transparent; background:transparent; color:#C6C6CF; font-size:12px; }
.logout-button:hover { background:transparent; color:#FFF; border-color:transparent; }
.sidebar-footnote { padding-top:12px; border-top:1px solid #28282E; font-size:8px; letter-spacing:1.1px; color:#A8A8B2; line-height:1.8; }
.sb-collapsed:not(.is-guest) .brand-block { padding:28px 16px 24px; }
.sb-collapsed:not(.is-guest) .brand-mark { width:40px; }
.sb-collapsed:not(.is-guest) .brand-name,.sb-collapsed:not(.is-guest) .sidebar-label,.sb-collapsed:not(.is-guest) .account-copy,.sb-collapsed:not(.is-guest) .sidebar-footnote,.sb-collapsed:not(.is-guest) .nav-chevron { display:none; }
.sb-collapsed:not(.is-guest) .sidebar-collapse { margin:0 14px 20px; width:44px; padding:10px; }
.sb-collapsed:not(.is-guest) .sidebar-collapse svg { transform:rotate(180deg); }
.sb-collapsed:not(.is-guest) .sidebar-nav { padding:0 12px 20px; scrollbar-width:none; }
.sb-collapsed:not(.is-guest) .nav-heading { height:1px; background:#34343B; font-size:0; margin:16px 5px 12px; }
.sb-collapsed:not(.is-guest) .nav-item { width:46px; padding:12px; justify-content:center; }
.sb-collapsed:not(.is-guest) .sidebar-footer { padding:16px 12px; }
.sb-collapsed:not(.is-guest) .account-user { justify-content:center; }
.sb-collapsed:not(.is-guest) .connection-block { justify-content:center; gap:6px; }
.sb-collapsed:not(.is-guest) .pill { font-size:8px; padding:3px; white-space:normal; text-align:center; justify-content:center; }
.sb-collapsed:not(.is-guest) .logout-button { justify-content:center; }
.workspace { margin-left:var(--sidebar-width); min-height:100dvh; display:flex; flex-direction:column; min-width:0; overflow-x:clip; }
.workspace-topline { height:64px; padding:0 40px; display:flex; align-items:center; justify-content:space-between; gap:16px; border-bottom:1px solid var(--line); font-size:9px; font-weight:600; letter-spacing:1.5px; color:var(--muted); }
.workspace-topline b { color:var(--red-text); padding:0 8px; }
main { width:100%; max-width:1320px; margin:0 auto; padding:32px 40px 40px; min-width:0; flex:1; }
.workspace-footer { padding:0 40px 24px; display:flex; justify-content:space-between; gap:16px; color:var(--muted); font-size:10px; }
.workspace-footer span:first-child { font-weight:650; }
.page-head { display:flex; justify-content:space-between; align-items:center; gap:24px; margin:0 0 28px; }
.eyebrow { font-size:9px; letter-spacing:1.7px; font-weight:650; color:var(--muted); margin:0 0 8px; }
h1,h2,h3,p { overflow-wrap:anywhere; }
h1 { margin:0; font-size:30px; line-height:1.2; letter-spacing:-1.1px; color:var(--black); font-weight:750; }
h2 { margin:0 0 16px; font-size:17px; line-height:1.4; font-weight:700; letter-spacing:-.35px; color:var(--black); }
h3 { margin:0 0 12px; font-size:14px; font-weight:650; color:var(--black); }
p { margin:0 0 16px; }
.page-subtitle { margin:8px 0 0; color:var(--muted); font-size:12px; }
.page-actions { display:flex; gap:8px; flex-wrap:wrap; flex-shrink:0; }
.page-actions .button,.page-actions button { font-size:12px; }
.card { min-width:0; padding:24px; margin-bottom:24px; background:var(--white); border:1px solid var(--line); border-radius:12px; box-shadow:var(--shadow); }
.card-heading { display:flex; align-items:center; gap:10px; margin-bottom:24px; padding-bottom:16px; border-bottom:1px solid var(--line); }
.card-heading h2 { margin:0; flex:1; }
.card-heading .icon { color:var(--red-text); }
.step-tag { display:inline-grid; place-items:center; width:24px; height:24px; border:1px solid var(--line); border-radius:6px; color:var(--muted); font-size:10px; font-weight:650; }
.grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,185px),1fr)); gap:20px 24px; }
.row { display:flex; gap:12px; flex-wrap:wrap; align-items:end; min-width:0; }
.row>label,.row>div { min-width:0; }
.form-row>label { flex:1 1 150px; }
label { display:flex; flex-direction:column; gap:8px; color:var(--muted); font-size:11px; font-weight:600; letter-spacing:.1px; min-width:0; }
input,select,textarea { display:block; width:100%; max-width:100%; min-width:0; min-height:44px; padding:11px 12px; color:var(--ink); background:var(--white); border:1px solid var(--line); border-radius:4px; font-size:13px; line-height:1.4; }
input:hover,select:hover,textarea:hover { border-color:var(--muted); }
input:focus,select:focus,textarea:focus { border-color:var(--red); box-shadow:0 0 0 3px var(--red-soft); }
input[type="number"],.r,.tot,#sub,#total,[id^="p"]:not(p),.costs dd { font-variant-numeric:tabular-nums; }
input[type="checkbox"] { min-height:22px; width:22px!important; height:22px; margin:0; accent-color:var(--red); flex-shrink:0; }
label:has(>input[type="checkbox"]) { min-height:44px; flex-direction:row; align-items:center; align-self:end; padding-bottom:10px; }
label:has(>input[type="checkbox"]) br { display:none; }
textarea { resize:vertical; tab-size:2; }
input::placeholder,textarea::placeholder { color:var(--muted); opacity:1; }
.search-field { position:relative; display:block; margin-bottom:20px; }
.search-field .icon { position:absolute; left:12px; top:37px; color:var(--muted); pointer-events:none; }
.search-field input { padding-left:40px; }
.item-card { padding:0; overflow:hidden; }
.item-head { display:flex; align-items:center; gap:16px; flex-wrap:wrap; padding:16px 24px; background:#0B0B0D; color:#FFF; }
.item-title { display:flex; align-items:center; gap:12px; flex:1 1 190px; min-width:0; }
.item-number { display:grid; place-items:center; width:28px; height:28px; flex:0 0 28px; font-size:11px; border:1px solid #45454D; border-radius:6px; color:#CACAD2; }
.item-title b { font-size:13px; font-weight:600; }
.item-qty { width:76px; }
.item-qty label { color:#C7C7D1; font-size:10px; gap:4px; }
.item-qty input { background:#222228; color:#FFF; border-color:#484850; min-height:44px; padding:9px; }
.item-price { min-width:130px; color:var(--on-dark-red); font-size:21px; }
.item-head button.bad { min-height:44px; font-size:11px; border-color:#714046; color:#FFADB2; }
.item-head button.bad:hover { background:#321E22; }
.item-head .err { color:#FFADB2; }
.item-body { padding:24px; }
.item-body>.grid { margin-bottom:4px; }
.item-body>table { display:block; max-width:100%; overflow-x:auto; }
.item-body .card { background:var(--soft); box-shadow:none; margin:24px 0 16px; padding:16px; }
.item-body .search-field { margin-bottom:0; }
.dimension-group { min-width:0; border:0; padding:0 0 24px; margin:0 0 24px; border-bottom:1px solid var(--line); }
.dimension-group legend { padding:0; margin-bottom:16px; font-size:13px; color:var(--ink); font-weight:650; }
.dimension-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:20px 24px; }
.dimension-field { min-width:0; }
.dimension-field label { display:flex; flex-direction:row; align-items:center; gap:5px; margin-bottom:8px; }
.dimension-unit { margin-left:auto; font-size:10px; font-weight:500; }
.required-mark { color:var(--bad); }
.dimension-field input[aria-invalid="true"] { border-color:var(--bad); box-shadow:0 0 0 1px var(--bad); }
.dimension-field input[aria-invalid="true"]:focus { outline:2px solid var(--focus); outline-offset:3px; }
.dimension-error { display:block; color:var(--bad); font-size:11px; line-height:1.6; margin-top:8px; }
.dimension-error:empty { display:none; }
.dimension-note { color:var(--muted); font-size:11px; margin:12px 0 0; }
.calculated-size>.dimension-note { margin:0 0 16px; }
.calculated-dimension { background:var(--soft); font-variant-numeric:tabular-nums; cursor:default; }
.calculation-details .costs { max-width:none; grid-template-columns:minmax(0,1fr) minmax(0,1fr); }
.calculation-details dd { overflow-wrap:anywhere; }
.additional-costs { padding-top:12px; border-top:1px solid var(--line); }
.calculation-error { font-size:12px; margin-top:16px; }
.dimension-summary:not(:has(button[hidden])) { margin-top:16px; padding-top:12px; border-top:1px solid var(--line); }
.validation-link { min-height:44px; color:var(--bad); border-color:var(--bad); background:var(--red-soft); font-size:12px; text-align:left; justify-content:flex-start; }
.validation-link:hover { color:var(--bad); background:var(--red-soft); border-color:var(--bad); text-decoration:underline; }
.summary-actions .pri:disabled { opacity:1; color:var(--muted); background:var(--soft); border-color:var(--line); }
@media(max-width:599px) { .dimension-grid { grid-template-columns:1fr; gap:16px; } .dimension-group { padding-bottom:20px; margin-bottom:20px; } .validation-link { width:100%; } }
.add-item-card { border-style:dashed; border-color:var(--muted); background:transparent; box-shadow:none; padding:20px 24px; }
.add-item-card label { flex:1; max-width:480px; }
.add-item-card button { flex-shrink:0; }
.tot { font-size:24px; line-height:1.2; letter-spacing:-.7px; font-weight:750; text-align:right; font-variant-numeric:tabular-nums; }
.quote-summary { position:sticky; bottom:16px; z-index:10; padding:20px 24px; background:var(--white); border:1px solid var(--line); box-shadow:0 4px 28px #00000016; margin-top:32px; }
.summary-main { display:flex; align-items:center; flex-wrap:wrap; gap:20px 24px; }
.summary-small { display:flex; flex-direction:column; gap:6px; font-size:11px; color:var(--muted); }
.summary-small strong { color:var(--ink); font-size:14px; font-weight:600; font-variant-numeric:tabular-nums; }
.summary-total { margin-left:auto; display:flex; flex-direction:column; gap:4px; text-align:right; }
.summary-total>span { font-size:9px; font-weight:650; letter-spacing:1.3px; color:var(--muted); }
.summary-total .tot { color:var(--red-text); font-size:30px; }
.summary-actions { display:flex; gap:8px; align-items:center; }
.summary-actions button { font-size:12px; }
.save-message:not(:empty) { padding-top:16px; margin-top:16px; border-top:1px solid var(--line); font-size:12px; }
.empty-items { padding:32px; text-align:center; color:var(--muted); border:1px dashed var(--line); border-radius:12px; margin-bottom:24px; }
.empty-items .icon { width:28px; height:28px; margin-bottom:8px; color:var(--red-text); }
.empty-items h3 { margin-bottom:4px; }
.empty-items p { margin:0; font-size:12px; }
table { width:100%; border-collapse:collapse; font-size:12px; }
th,td { padding:14px 16px; text-align:left; border-bottom:1px solid var(--line); vertical-align:middle; }
th { position:sticky; top:0; z-index:1; background:#0B0B0D; color:#F5F5F6; font-weight:550; font-size:10px; text-transform:uppercase; letter-spacing:.7px; white-space:nowrap; }
tr:nth-child(even) td { background:var(--soft); }
tr:hover td { background:var(--red-soft); }
td.r,th.r { text-align:right; font-variant-numeric:tabular-nums; }
td.r input { text-align:right; }
td .mut { font-size:10px; margin-top:4px; }
td p { font-size:11px; max-width:650px; margin:8px 0 0; }
td a { font-weight:650; text-decoration:none; }
td a:hover { text-decoration:underline; }
td button,td select { font-size:11px; }
.scroll { max-width:100%; min-width:0; overflow:auto; max-height:65vh; border:1px solid var(--line); border-radius:8px; overscroll-behavior-inline:contain; }
.scroll table { min-width:540px; }
.table-card { padding:0; overflow:hidden; }
.table-card .card-heading { margin:0; padding:20px 24px; border-bottom:none; }
.table-card .scroll { border:0; border-radius:0; }
.table-note { padding:16px 24px; font-size:11px; color:var(--muted); }
.status-chip { display:inline-flex; align-items:center; gap:5px; padding:4px 8px; border-radius:5px; font-size:10px; background:var(--ok-bg); color:var(--ok); font-weight:600; white-space:nowrap; }
.status-chip.pending { background:var(--warn-bg); color:var(--warn-text); }
.pending-notice { padding:14px 16px; margin-bottom:24px; border:1px solid var(--warn-text); border-radius:8px; background:var(--warn-bg); color:var(--warn-text); font-size:12px; }
.mut { color:var(--muted); font-size:12px; }
.err { color:var(--bad); }
.ok { color:var(--ok); }
.state-panel { padding:64px 24px; text-align:center; background:var(--white); border:1px solid var(--line); border-radius:12px; }
.state-icon { display:inline-grid; place-items:center; padding:14px; border-radius:12px; background:var(--soft); margin-bottom:16px; color:var(--muted); }
.state-icon .icon { width:28px; height:28px; }
.state-panel h2 { margin-bottom:8px; }
.state-panel p { margin:0 auto; max-width:440px; font-size:12px; color:var(--muted); }
.state-panel.err .state-icon { color:var(--bad); background:var(--red-soft); }
.costs { display:grid; grid-template-columns:minmax(100px,1fr) auto; gap:8px 16px; max-width:440px; }
.costs dt { text-transform:capitalize; color:var(--muted); font-size:12px; }
.costs dd { margin:0; text-align:right; font-size:12px; }
details { margin-top:20px; padding:14px 16px; border:1px solid var(--line); border-radius:8px; font-size:12px; }
summary { cursor:pointer; font-size:11px; font-weight:600; min-height:24px; padding:2px 0; }
details[open] summary { margin-bottom:16px; }
input[data-branch] { width:70px; }
.quote-paper h2 { font-size:24px; }
.quote-meta { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr)); gap:20px; margin:24px 0; padding:20px 0; border-block:1px solid var(--line); }
.quote-meta span { display:block; font-size:10px; color:var(--muted); margin-bottom:5px; }
.quote-meta strong { font-size:12px; font-weight:550; }
.quote-paper>.tot { color:var(--red-text); margin:24px 0 16px; }
.print-brand { display:none; }
.sidebar-login { padding:12px 24px 32px; flex:1; min-height:0; overflow-y:auto; scrollbar-width:thin; scrollbar-color:#404047 transparent; }
.login { margin:0; }
.login .eyebrow { color:#B2B2BC; font-size:9px; }
.login h2 { color:#FFF; font-size:23px; margin:0 0 8px; }
.login-intro { color:#B4B4BE; font-size:11px; line-height:1.8; margin-bottom:28px; }
.login label { color:#C7C7D1; margin-bottom:20px; font-size:10px; }
.login input { background:#1C1C22; color:#FFF; border-color:#3B3B45; border-radius:7px; }
.login input:hover { border-color:#777781; }
.login input:focus { box-shadow:0 0 0 3px #D7192033; }
.login button { width:100%; font-size:12px; }
.login .err { color:#FFA8AE; font-size:11px; margin-top:16px; }
.login .err:empty { display:none; }
.login-note { border-top:1px solid #34343C; margin-top:28px; padding-top:20px; display:flex; gap:8px; color:#B4B4BE; font-size:10px; line-height:1.8; }
.login-note .icon { width:16px; height:16px; flex-basis:16px; margin-top:3px; }
.welcome { display:grid; grid-template-columns:1.08fr 1fr; align-items:center; min-height:580px; gap:8px; }
.welcome-copy { padding:24px 0; }
.welcome-tag { display:flex; align-items:center; gap:9px; font-size:9px; letter-spacing:1.8px; font-weight:600; margin-bottom:28px; color:var(--muted); }
.welcome-tag>span { height:6px; width:6px; background:var(--red); }
.welcome h1 { font-size:clamp(40px,4.3vw,64px); letter-spacing:-3px; line-height:1.06; }
.welcome h1>span { color:var(--red-text); }
.welcome-lead { font-size:20px; line-height:1.5; margin:28px 0 16px; letter-spacing:-.5px; }
.welcome-description { font-size:12px; color:var(--muted); line-height:1.9; max-width:340px; }
.welcome-notes { display:flex; flex-wrap:wrap; gap:16px; margin-top:28px; font-size:10px; color:var(--muted); }
.welcome-notes>span { display:flex; align-items:center; gap:6px; }
.welcome-notes .icon { width:15px; height:15px; flex-basis:15px; color:var(--red-text); }
.welcome-drawing { padding:24px 0 0 8px; color:var(--muted); min-width:0; }
.welcome-drawing>svg { width:100%; height:auto; display:block; }
.drawing-label { display:block; text-align:right; font-size:7px; letter-spacing:1.4px; padding:0 32px; }
.drawing-caption { display:flex; align-items:center; gap:24px; padding:0 32px; font-size:7px; letter-spacing:1.2px; }
.drawing-red-line { display:block; height:2px; width:48px; background:var(--red); margin-left:auto; }
.welcome-bottom { padding:28px 0 8px; border-top:1px solid var(--line); display:flex; align-items:center; gap:24px; }
.welcome-bottom-number { color:var(--red-text); font-size:15px; letter-spacing:1px; font-weight:750; }
.welcome-bottom p { font-size:11px; color:var(--muted); margin:0; line-height:1.8; }
.welcome-bottom strong { font-weight:550; color:var(--ink); }
.welcome-bottom-arrow { margin-left:auto; color:var(--red-text); }
.mobile-bar,.mobile-close { display:none; }
.sidebar-overlay { position:fixed; z-index:40; inset:0; background:#0009; }
@media(min-width:1600px) { main { padding-top:40px; } .welcome { min-height:650px; } }
@media(min-width:900px) and (max-width:1150px) {
  main { padding:28px 24px; } .workspace-topline { padding:0 24px; } .workspace-footer { padding-inline:24px; }
  .welcome { grid-template-columns:1fr; min-height:auto; } .welcome-drawing { display:none; } .welcome-copy { padding:56px 0 64px; }
  .summary-main { gap:16px; } .summary-total .tot { font-size:25px; } .summary-actions { width:100%; justify-content:flex-end; }
}
@media(max-width:899px) {
  body { --sidebar-width:0px!important; }
  .workspace { margin-left:0; }
  .sidebar { width:min(304px,calc(100vw - 48px)); transform:translateX(-100%); }
  .drawer-open .sidebar { transform:translateX(0); }
  .drawer-open { overflow:hidden; }
  .mobile-bar { position:sticky; top:0; z-index:25; height:64px; padding:8px 16px; display:flex; gap:12px; align-items:center; background:var(--white); border-bottom:1px solid var(--line); }
  .mobile-bar>.icon-button { border-color:var(--line); }
  .mobile-brand { font-size:15px; font-weight:750; letter-spacing:-.5px; }
  .mobile-brand span { font-size:11px; font-weight:500; color:var(--muted); }
  .mobile-caption { font-size:8px; letter-spacing:1px; margin-left:auto; color:var(--muted); }
  .mobile-close { display:inline-flex; margin-left:auto; border-color:#34343C; color:#C8C8D1; }
  .brand-block { padding:24px; min-height:100px; }
  .sidebar-collapse { display:none!important; }
  .workspace-topline { display:none; }
  main { padding:28px 24px; }
  .workspace-footer { padding:8px 24px 24px; }
  .sb-collapsed:not(.is-guest) .brand-block { padding:24px; }
  .sb-collapsed:not(.is-guest) .brand-name,.sb-collapsed:not(.is-guest) .sidebar-label,.sb-collapsed:not(.is-guest) .account-copy { display:flex; }
  .sb-collapsed:not(.is-guest) .sidebar-footnote { display:block; }
  .sb-collapsed:not(.is-guest) .sidebar-nav { padding:0 12px 24px; }
  .sb-collapsed:not(.is-guest) .nav-heading { height:auto; background:transparent; font-size:10px; margin:0 12px 10px; }
  .sb-collapsed:not(.is-guest) .nav-item { width:100%; padding:11px 12px; justify-content:flex-start; }
  .sb-collapsed:not(.is-guest) .sidebar-footer { padding:20px 24px 24px; }
  .sb-collapsed:not(.is-guest) .account-user,.sb-collapsed:not(.is-guest) .connection-block,.sb-collapsed:not(.is-guest) .logout-button { justify-content:flex-start; }
  .sb-collapsed:not(.is-guest) .pill { font-size:10px; padding:3px 7px; white-space:nowrap; }
  .page-head { gap:16px; }
  .welcome { grid-template-columns:1fr 1fr; min-height:560px; }
  .welcome h1 { font-size:46px; letter-spacing:-2px; }
  .welcome-lead { font-size:17px; }
  .welcome-drawing { padding-left:0; }
  .summary-total .tot { font-size:27px; }
}
@media(max-width:599px) {
  .mobile-bar { padding-inline:12px; gap:10px; } .mobile-caption { display:none; }
  main { padding:24px 16px; } .workspace-footer { padding:0 16px 20px; font-size:9px; }
  .page-head { align-items:flex-start; flex-direction:column; gap:16px; margin-bottom:24px; }
  h1 { font-size:27px; } .page-subtitle { font-size:11px; }
  .page-actions { width:100%; } .page-actions>* { flex:1; }
  .card { padding:20px 16px; margin-bottom:20px; }
  .grid { gap:16px; }
  .quote-basics .grid { grid-template-columns:1fr; }
  .item-card { padding:0; } .item-head { padding:16px; gap:12px; }
  .item-title { flex-basis:100%; } .item-qty { width:72px; }
  .item-price { min-width:0; flex:1; font-size:20px; }
  .item-head button.bad { padding-inline:10px; min-height:44px; }
  .item-body { padding:20px 16px; }
  .item-body>.grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .item-body .row>div { flex:1 1 100%!important; width:auto!important; }
  .item-body .row>button { flex:1; font-size:11px; }
  .item-body .scroll { margin-top:16px; }
  .add-item-card { padding:16px; } .add-item-card .row { align-items:stretch; } .add-item-card label { max-width:none; flex-basis:100%; } .add-item-card button { width:100%; }
  .quote-summary { bottom:8px; padding:16px; margin-top:24px; }
  .summary-main { gap:12px 16px; } .summary-small { font-size:9px; } .summary-small strong { font-size:12px; }
  .summary-total .tot { font-size:24px; } .summary-total { gap:5px; }
  .summary-actions { width:100%; } .summary-actions button:last-child { flex:1; }
  .table-card { padding:0; } .table-card .card-heading { padding:20px 16px; }
  th,td { padding:12px; } .form-row>label { flex-basis:100%; } .form-row>button { width:100%; }
  .welcome { grid-template-columns:1fr; min-height:auto; }
  .welcome-copy { padding:24px 0 8px; }
  .welcome h1 { font-size:48px; } .welcome-tag { margin-bottom:24px; }
  .welcome-description { max-width:300px; } .welcome-lead { margin-top:24px; font-size:19px; }
  .welcome-drawing { max-width:320px; width:100%; margin:32px auto 28px; }
  .welcome-bottom { padding-top:24px; gap:16px; } .welcome-bottom p { font-size:10px; }
  .state-panel { padding:40px 20px; }
}
/* Engineered detailing: square controls, spec labels and a recurring red rule. */
h1,h2,.welcome h1 { font-family:"Arial Narrow","Aptos Narrow","Segoe UI",system-ui,sans-serif; font-stretch:condensed; letter-spacing:-.8px; }
.card,.item-card { border-radius:5px; box-shadow:none; }
.state-panel,.state-icon,.empty-items { border-radius:4px; box-shadow:none; }
.brand-mark,.user-avatar,.nav-item,.pill,.status-chip,.step-tag,.sidebar-collapse,.scroll,details,.login input { border-radius:3px; }
.sidebar svg:not(.brand-mark),.icon-button svg { stroke-width:1.5; }
.page-head { border-bottom:1px solid var(--line); padding-bottom:24px; position:relative; }
.page-head::after { content:""; position:absolute; width:40px; height:2px; background:var(--red); left:0; bottom:-1px; }
.eyebrow,.step-tag,.dimension-group legend,.dimension-field label,.calculated-dimension,.dimension-field input,.workspace-topline,.drawing-caption { font-family:ui-monospace,SFMono-Regular,Consolas,monospace; }
.eyebrow { letter-spacing:1.4px; }
.dimension-group { padding:20px; border:1px solid var(--line); border-left:2px solid var(--red); border-radius:2px; background:var(--soft); }
.dimension-group legend { padding:0 8px; margin-left:-8px; font-size:11px; letter-spacing:.25px; }
.dimension-field input { font-size:15px; background:var(--white); font-variant-numeric:tabular-nums; }
.dimension-field label { font-weight:500; }
.calculated-dimension { border-style:dashed; background:var(--soft)!important; }
.item-number { border-radius:2px; font-family:ui-monospace,Consolas,monospace; }
.item-head { border-top:2px solid var(--red); }
.quote-summary { border-radius:4px; border-top:2px solid var(--red); box-shadow:none; }
.summary-total .tot { font-size:34px; letter-spacing:-1px; }
.summary-small { font-size:10px; }
.summary-total>span { font-family:ui-monospace,Consolas,monospace; letter-spacing:1px; }
button:active:not(:disabled),.button:active { transform:translateY(1px); }
.motion-number { position:relative; isolation:isolate; }
.motion-number::after { content:""; position:absolute; inset:-3px; background:var(--red); opacity:0; pointer-events:none; border-radius:2px; }
.motion-layer { position:fixed; inset:0; pointer-events:none; z-index:6; overflow:hidden; }
.motion-ghost { position:absolute; pointer-events:none; margin:0; overflow:hidden; transform-origin:top center; }
.item-card { transform-origin:top center; }
.success-check { width:20px; height:20px; vertical-align:middle; margin-right:8px; fill:none; stroke:currentColor; stroke-width:1.5; stroke-linecap:round; stroke-linejoin:round; }
.success-check rect { transform-origin:left center; }
@media(max-width:599px) { .dimension-group { padding:16px; } .summary-total .tot { font-size:26px; } .page-head { padding-bottom:20px; } }
@media(prefers-reduced-motion:reduce) { *,*::before,*::after { scroll-behavior:auto!important; transition:none!important; animation:none!important; } }
@media print {
  :root { color-scheme:light; --black:#000; --ink:#000; --white:#FFF; --bg:#FFF; --line:#CCC; --muted:#333; --red-text:#000; }
  @page { margin:16mm; }
  .sidebar,.mobile-bar,.workspace-topline,.workspace-footer,.sidebar-overlay,.motion-layer,.noprint,.skip-link { display:none!important; }
  body,.workspace { background:#FFF!important; color:#000!important; margin:0!important; min-height:0; }
  .workspace { display:block; transition:none; }
  main { padding:0; max-width:none; }
  .print-brand { display:flex; justify-content:space-between; gap:16px; align-items:baseline; padding-bottom:16px; margin-bottom:24px; border-bottom:2px solid #000; }
  .print-brand strong { font-size:21px; } .print-brand span { font-size:10px; }
  .card { padding:0; box-shadow:none!important; border:0; margin:0 0 20px; border-radius:0; }
  .page-head { display:none; } .eyebrow,.page-subtitle { color:#333; }
  .scroll { overflow:visible; max-height:none; border:0; border-radius:0; }
  .scroll table { min-width:0; }
  th { position:static; color:#000; background:#FFF; border-bottom:2px solid #000; }
  td,tr:nth-child(even) td,tr:hover td { color:#000; background:#FFF; }
  th,td { padding:10px 8px; } tr { break-inside:avoid; }
  .tot,.quote-paper>.tot { color:#000!important; }
  .quote-summary { position:static; border:0; box-shadow:none; }
  .quote-meta { padding:16px 0; } .quote-paper .mut { color:#333; }
  a { color:#000; text-decoration:none; } .status-chip { color:#000; border:1px solid #AAA; background:#FFF; }
  .save-message:empty { display:none; }
}
````

## public/app.js

````javascript
'use strict';
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '₱' + Number(n || 0).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const idb = new Promise((res, rej) => { const r = indexedDB.open('qb', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const kv = async (k, v) => { const d = await idb; return new Promise((res, rej) => { const s = d.transaction('kv', v === undefined ? 'readonly' : 'readwrite').objectStore('kv'), q = v === undefined ? s.get(k) : s.put(v, k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); };
const S = { user: JSON.parse(localStorage.u || 'null'), token: localStorage.t || '', boot: null, draft: { client_id: '', project: '', discount_pct: 0, items: [], parent_id: null }, tab: 'new', online: navigator.onLine, outbox: [], msg: '', view: null };

async function api(m, p, b) {
  const r = await fetch(p, { method: m, headers: { 'Content-Type': 'application/json', ...(S.token ? { Authorization: 'Bearer ' + S.token } : {}) }, body: b ? JSON.stringify(b) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { if (r.status === 401 && p !== '/api/login') logout(); throw Object.assign(new Error(j.error || r.statusText), { status: r.status }); }
  return j;
}
const isNet = e => !e.status;                                      // fetch failure => offline
function logout() { S.user = null; S.token = ''; localStorage.removeItem('u'); localStorage.removeItem('t'); render(); }
async function loadBoot() { try { S.boot = await api('GET', '/api/bootstrap'); await kv('boot', S.boot); S.online = true; } catch (e) { if (!isNet(e)) throw e; S.online = false; S.boot = await kv('boot'); } }
async function saveDraft() { await kv('draft', S.draft); }
async function syncOutbox() {
  S.outbox = (await kv('outbox')) || []; if (!S.outbox.length || !S.token) return paint();
  const keep = [];
  for (const q of S.outbox) { try { await api('POST', '/api/quotes', q); } catch (e) { if (isNet(e)) { keep.push(q, ...S.outbox.slice(S.outbox.indexOf(q) + 1)); break; } keep.push({ ...q, error: e.message }); } }
  S.outbox = keep.filter((q, i, a) => a.indexOf(q) === i); await kv('outbox', S.outbox); paint(); if (S.tab === 'history') render();
}
const dimensionKeys = type => type === 'enclosure' || type === 'pullbox' ? ['h', 'w', 'd'] : type === 'specialFab' ? ['h', 'w'] : [];
const dimensionNames = { h: 'Height', w: 'Width', d: 'Depth' };
const dimensionErrors = it => dimensionKeys(it.type).filter(k => typeof it.input[k] !== 'number' || !Number.isFinite(it.input[k]) || it.input[k] <= 0);
const invalidDimensionItems = () => S.draft.items.map((it, i) => ({ i, keys: dimensionErrors(it) })).filter(row => row.keys.length);
const dimensionSummary = invalid => invalid.length ? 'Complete required dimensions on ' + (invalid.length === 1 ? 'item ' : 'items ') + invalid.map(row => row.i + 1).join(' and ') : '';
const calc = it => { const invalidDimensions = dimensionErrors(it); if (invalidDimensions.length) return { invalidDimensions, err: 'Complete required dimensions.', unit: 0 }; try { const r = Engine.priceItem({ type: it.type, input: it.input }, S.boot.plates, S.boot.cfg); return { r, unit: it.type === 'line' ? r.unit : r.price }; } catch (e) { return { err: e.message, unit: 0 }; } };
const totals = () => { const sub = S.draft.items.reduce((s, it) => s + calc(it).unit * (+it.qty || 0), 0); return { sub, total: Math.round(sub * (1 - (+S.draft.discount_pct || 0) / 100) * 100) / 100 }; };

// ---------- item schemas ----------
const NEMA = ['NEMA 1', 'NEMA 12', 'NEMA 3R', 'NEMA 4X'], PBN = ['NEMA 1 ( SCREW TYPE COVER)', 'NEMA 1 ( HINGED TYPE COVER)', 'NEMA 12 ( SCREW TYPE COVER )', 'NEMA 12 ( HINGED TYPE COVER )', 'NEMA 3R ( SCREW TYPE COVER )', 'NEMA 3R ( HINGED TYPE COVER )', 'NEMA 4X ( SCREW TYPE COVER )', 'NEMA 4X ( HINGED TYPE COVER )'];
const VOLTS = ['220V', '230V', '240V', '380V', '400V', '415V', '440V', '460V', '480V', '600V'];
const TYPES = {
  enclosure: { name: 'Enclosure / TTC', def: { kind: 'ENCLOSURE', nema: 'NEMA 12', w: 1100, h: 2000, d: 600, plate: 'G.I. 2.0mm ( ga # 14 )' }, f: [['kind', 'sel', ['ENCLOSURE', 'TTC']], ['nema', 'sel', NEMA], ['w', 'num', 'Width (mm)'], ['h', 'num', 'Height (mm)'], ['d', 'num', 'Depth (mm)'], ['plate', 'plate', 'ENCLOSURE']] },
  pullbox: { name: 'Pull box / Wire gutter', def: { nema: PBN[0], h: 2200, w: 300, d: 250, plate: '', finish: 'POWDER COATED FINISHED' }, f: [['nema', 'sel', PBN], ['h', 'num', 'H (mm)'], ['w', 'num', 'W (mm)'], ['d', 'num', 'D (mm)'], ['plate', 'plate', 'PULLBOX', 1], ['finish', 'sel', ['POWDER COATED FINISHED', 'HOT DIPPED GALVANIZED FINISHED']]] },
  specialFab: { name: 'Special fabrication (plate)', def: { plate: 'G.I. 1.5MM (16)', h: 900, w: 60, punches: 3, bends: 15 }, f: [['plate', 'plate', 'SPECIAL'], ['h', 'num', 'H (mm)'], ['w', 'num', 'W (mm)'], ['punches', 'num', 'Punching pts'], ['bends', 'num', 'Bending pts']] },
  line: { name: 'Accessory / Breaker line', def: { desc: '', price: 0 }, f: [['desc', 'txt', 'Description / model'], ['price', 'num', 'Net / price w/ VAT (PHP)']] },
  panelboard: { name: 'Panel / ATS / MTS / ECB', def: Engine.workbook.defaults(),
    f: [['profile', 'sel', Engine.workbook.PROFILES], ['panelType', 'sel', Engine.workbook.PANEL_TYPES], ['name', 'txt', 'Panel name'], ['rating', 'sel', Engine.PB.map(r => r[0])], ['nema', 'sel', NEMA], ['cubicles', 'num', 'Cubicles'], ['voltage', 'sel', VOLTS], ['build', 'sel', ['', 'ENCLOSURE AND BUSBAR', 'ENCLOSURE, BUSBAR AND LUGS', 'BREAKER, BUSBAR AND LUGS']], ['plate', 'plate', 'PANEL', 1], ['metering', 'chk', 'Metering'], ['ct', 'ct'], ['pilot', 'chk', 'Pilot light'], ['extras', 'num', 'Other accessories (PHP)']] },
  cabletray: { name: 'Cable tray / Wireway / Raceway', def: Engine.workbook.cableDefaults(), f: [['component','sel',[]],['product','sel',[]],['shape','sel',[]],['finish','sel',[]],['cover','sel',[]],['plate','sel',[]],['separator','sel',[]],['construction','sel',[]],['w','num','Width (mm)'],['h','num','Height (mm)'],['length','num','Stock length (mm)'],['hangerWidth','num','Hanger width (mm)'],['hangerHeight','num','Hanger height (mm)'],['stopper','sel',[]],['batchQty','num','Fabrication batch quantity']] },
  breakerBusbar: { name: 'Breaker / Busbar gutter', def: Engine.workbook.gutterDefaults(), f: [['component','sel',[]],['nema','sel',[]],['rating','sel',[]],['ground','sel',[]],['build','sel',[]],['plate','sel',[]],['includeBreaker','chk','Include breaker gutter'],['includeBusbar','chk','Include busbar gutter']] }
};
const fld = (i, [k, t, a, auto], v) => {
  const d = `data-i="${i}" data-k="${k}" data-t="${t}"`, lab = x => `<label>${esc(x)}`;
  if (t === 'sel') return `${lab(k)}<select ${d}>${a.map(o => `<option ${o === v ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`;
  if (t === 'plate') return `${lab('plate')}<select ${d}>${auto ? '<option value="">(auto)</option>' : ''}${S.boot.plates.filter(p => p.sheet === a).map(p => `<option ${p.name === v ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>`;
  if (t === 'ct') return `${lab('CT (if metering)')}<select ${d}><option value="">-</option>${S.boot.ct.map(c => `<option ${c.name === v ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>`;
  if (t === 'chk') return `<label><br><input type="checkbox" style="width:auto" ${d} ${v ? 'checked' : ''}> ${esc(a)}</label>`;
  return `${lab(a)}<input ${t === 'num' ? 'type="number" step="any" min="0"' : ''} ${d} value="${esc(v)}"></label>`;
};
const cat = r => ({ catalog_id: r.id, model: r.model, atf: r.atf, pole: r.pole, h: r.h, w: r.w, d: r.d, price: r.price, net: r.net, busbar: r.busbar, lugs: r.lugs, kaic240: r.kaic240, kaic480: r.kaic480 });
function dimensionField(it, i, k) {
  const name = dimensionNames[k], invalid = dimensionErrors(it).includes(k), id = `dim-${i}-${k}`;
  return `<div class="dimension-field"><label for="${id}">${name} <span class="required-mark" aria-hidden="true">*</span><span class="dimension-unit">mm</span></label><input id="${id}" type="number" inputmode="decimal" step="any" min="5e-324" required aria-required="true" aria-invalid="${invalid}" aria-describedby="${id}-error" data-i="${i}" data-k="${k}" data-t="num" value="${esc(it.input[k])}"><span id="${id}-error" class="dimension-error" aria-live="polite">${invalid ? name + ' is required. Enter a number greater than 0.' : ''}</span></div>`;
}
function calculatedSize(c, i) {
  return `<fieldset class="dimension-group calculated-size"><legend>Calculated enclosure size (mm)</legend><p class="dimension-note">Determined by the selected rating and breakers.</p><div class="dimension-grid">${['H','W','D'].map((k,j) => `<div class="dimension-field"><label for="size-${i}-${k}">${['Height','Width','Depth'][j]}<span class="dimension-unit">mm</span></label><input id="size-${i}-${k}" class="calculated-dimension" type="text" readonly data-calculated-dimension="${k}" value="${esc(c.r?.dims?.[k] ?? '--')}"></div>`).join('')}</div></fieldset>`;
}
function pickerHtml(i) {
  const q = (S.pick?.[i] || '').toLowerCase(), rows = q.length < 2 ? [] : S.boot.catalog.filter(c => (c.model + ' ' + c.atf + ' ' + c.section).toLowerCase().includes(q)).slice(0, 40);
  return `<div class="card"><h3>Breakers</h3><div class="row"><div style="flex:2"><label class="search-field">Search model / rating / series${UI.icon('search')}<input data-pick="${i}" value="${esc(S.pick?.[i] || '')}" placeholder="e.g. EZC100N, 63AT, NSX250"></label></div>
  <div style="flex:3"><label>Result<select id="pk${i}">${rows.map(c => `<option value="${c.id}">${esc(c.model)} · ${esc(c.atf)} · ${c.pole}P · net ${money(c.net)}</option>`).join('')}</select></label></div>
  <div style="width:70px"><label>Qty<input id="pq${i}" type="number" min="1" value="1"></label></div>${S.draft.items[i].type === 'panelboard' ? `<button data-act="main" data-i="${i}">Set main</button>` : ''}<button data-act="branch" data-i="${i}">Add breaker row</button></div></div>`;
}
function itemCard(it, i) {
  const T = TYPES[it.type], c = calc(it), inp = it.input;
  let fields = T.f.map(f => [...f]);
  if (it.type === 'panelboard') {
    const choices = Engine.workbook.choices(inp.profile || 'BRADSMART', inp.panelType || 'PANELBOARD', S.boot.cfg);
    fields = fields.map(f => f[0] === 'rating' ? [f[0], 'sel', choices.ratings] : f[0] === 'plate' && inp.profile && inp.profile !== 'BRADSMART' ? ['plate', 'sel', ['', ...choices.plates]] : f);
  } else if (it.type === 'cabletray' || it.type === 'breakerBusbar') {
    const choices = it.type === 'cabletray' ? Engine.workbook.cableChoices(inp, S.boot.cfg) : Engine.workbook.gutterChoices(S.boot.cfg);
    fields = fields.map(f => f[1] === 'sel' ? [f[0], 'sel', choices[f[0]]] : f);
  }
  const dimensions = dimensionKeys(it.type);
  let body = (dimensions.length ? `<fieldset class="dimension-group"><legend>Dimensions (mm)</legend><div class="dimension-grid">${dimensions.map(k => dimensionField(it, i, k)).join('')}</div>${it.type === 'specialFab' ? '<p class="dimension-note">Depth is not part of this profile\'s pricing.</p>' : ''}</fieldset>` : it.type === 'panelboard' ? calculatedSize(c, i) : '') + `<div class="grid">${fields.filter(f => !dimensions.includes(f[0])).map(f => fld(i, f, inp[f[0]])).join('')}</div>`;
  if (it.type === 'panelboard' || it.type === 'breakerBusbar') body += pickerHtml(i) + (it.type === 'panelboard' ? `<div class="mut">Main: ${inp.main ? `${esc(inp.main.model)} × ${esc(inp.main.qty || 1)} <button data-act="rmm" data-i="${i}">Remove main</button>` : '<i>none</i>'}</div>` : '') + ((inp.branches || []).length ? `<table><tr><th>Breaker row</th><th class="r">Qty</th><th class="r">Net</th><th></th></tr>${inp.branches.map((b, j) => `<tr><td>${esc(b.model)}</td><td class="r"><input type="number" min="1" step="1" data-branch="${j}" data-item="${i}" value="${b.qty}" aria-label="Breaker quantity"></td><td class="r">${money(b.net)}</td><td><button class="bad" data-act="rmb" data-i="${i}" data-j="${j}">Remove</button></td></tr>`).join('')}</table>` : '');
  if (it.type === 'line') body += `<div class="mut">Unit = CEILING(price × ${S.boot.cfg.vat}, ${S.boot.cfg.ceilStep})</div>`;
  return `<section class="card item-card" id="item-${i}" data-visual-key="${Motion.key(it)}"><header class="item-head"><div class="item-title"><span class="item-number">${i + 1}</span><b>${esc(T.name)}</b></div><div class="item-qty"><label>Quantity<input data-i="${i}" data-k="qty" data-t="num" type="number" min="1" value="${it.qty}" aria-label="Item ${i + 1} quantity"></label></div><div class="tot item-price" id="p${i}">${c.invalidDimensions ? '--' : c.err ? `<span class="err" title="${esc(c.err)}">error</span>` : money(c.unit * it.qty)}</div><button class="bad" data-act="rm" data-i="${i}" aria-label="Remove item ${i + 1}">Remove</button></header><div class="item-body">${body}<div id="breakdown${i}">${breakdown(c)}</div></div></section>`;
}
const detailValue = (c, key) => {
  const value = key === 'price' ? (c.r?.price ?? c.r?.unit) : c.r?.[key];
  return typeof value === 'number' && Number.isFinite(value) ? key === 'area' ? String(value) + ' mm²' : money(value) : c.err ? '--' : 'Not provided by this profile';
};
function breakdown(c) {
  const fields = ['materials','fabrication','frame','breakers','busbar','lugs','accessories','labor','markup'];
  return `<p class="calculation-error err" data-calculation-error role="status" ${c.err && !c.invalidDimensions ? '' : 'hidden'}>${c.err && !c.invalidDimensions ? esc(c.err) : ''}</p><details class="calculation-details"><summary>Calculation details</summary><dl class="costs"><dt>Area</dt><dd data-result="area">${esc(detailValue(c,'area'))}</dd><dt>Selling price before rounding</dt><dd data-result="selling">${esc(detailValue(c,'selling'))}</dd><dt>Final rounded unit price</dt><dd data-result="price">${esc(detailValue(c,'price'))}</dd></dl>${c.r?.formalText ? `<dl class="costs additional-costs">${fields.filter(k => c.r[k] !== undefined).map(k => `<dt>${esc(k)}</dt><dd data-cost="${k}">${money(c.r[k])}</dd>`).join('')}</dl>` : ''}${c.r?.prices ? `<dl class="costs">${Object.entries(c.r.prices).map(([k,v]) => `<dt>${esc(k)}</dt><dd data-component="${esc(k)}">${money(v)}</dd>`).join('')}</dl>` : ''}<p class="mut" data-result-description ${c.r?.formalText ? '' : 'hidden'}>${esc(c.r?.formalText || '')}</p></details>`;
}

// ---------- views ----------
const view = {
  login: () => `<section class="login" aria-labelledby="signin-title"><p class="eyebrow">YOUR WORKSPACE</p><h2 id="signin-title">Welcome back.</h2><p class="login-intro">Sign in to create and manage<br>your electrical quotations.</p><label>Username<input id="lu" autocomplete="username" placeholder="Enter your username"></label><label>Password<input id="lp" type="password" autocomplete="current-password" placeholder="Enter your password"></label><button class="pri" id="go">Sign in ${UI.icon('arrow')}</button><div class="err" id="le" role="alert"></div><div class="login-note">${UI.icon('lock')}<span>Sign in once online. Your saved session lets you keep working offline.</span></div></section>`,
  new: () => {
    const d = S.draft, t = totals(), invalid = invalidDimensionItems();
    return `${UI.header('New quotation' + (d.parent_id ? ' <span class="status-chip">Revision</span>' : ''), 'Choose a client and build your quotation.', `<a class="button pri" href="#addt">${UI.icon('plus')} Add line item</a>`)}
    <section class="card quote-basics"><div class="card-heading"><span class="step-tag">01</span><h2>Quotation details</h2><span class="mut">Start here</span></div><div class="grid"><label>Client<select id="cl"><option value="">Select a client</option>${S.boot.clients.map(c => `<option value="${c.id}" ${c.id == d.client_id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
    <label>Project<input id="pj" value="${esc(d.project)}" placeholder="Project or reference name"></label><label>Discount (%)<input id="ds" type="number" min="0" max="100" step="any" value="${d.discount_pct}"></label></div></section>
    ${d.items.length ? d.items.map(itemCard).join('') : `<div class="empty-items">${UI.icon('empty')}<h3>Your quotation starts here</h3><p>Choose equipment below to add your first line item.</p></div>`}
    <section class="card add-item-card noprint"><div class="row"><label>Equipment type<select id="addt">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('')}</select></label><button class="pri" id="add">${UI.icon('plus')} Add item</button></div></section>
    <section class="card quote-summary" aria-label="Quotation summary"><div class="summary-main"><div class="summary-small"><span>Subtotal</span><strong id="sub">${money(t.sub)}</strong></div><div class="summary-small"><span>Discount</span><strong id="summary-discount">${esc(d.discount_pct)}%</strong></div><div class="summary-total"><span>TOTAL AMOUNT</span><strong class="tot" id="total" aria-live="polite" aria-atomic="true">${money(t.total)}</strong></div><div class="summary-actions noprint"><button id="clr">Clear</button><button class="pri" id="save" ${invalid.length ? 'disabled aria-describedby="dimension-summary"' : ''}>${UI.icon('save')}${S.online ? 'Save quotation' : 'Save offline (sync later)'}</button></div></div><div class="dimension-summary" aria-live="polite"><button id="dimension-summary" class="validation-link" type="button" ${invalid.length ? '' : 'hidden'}>${esc(dimensionSummary(invalid))}</button></div><div role="status" aria-live="polite" class="save-message ${S.msg.startsWith('✓') ? 'ok' : 'err'}">${esc(S.msg)}</div></section>`;
  },
  history: async () => {
    let rows = []; try { rows = await api('GET', '/api/quotes'); await kv('qlist', rows); } catch (e) { if (!isNet(e)) throw e; rows = (await kv('qlist')) || []; }
    return `${UI.header('Quotation history', 'Your saved quotations, ready to review or revise.', `<button class="pri" data-go="new">${UI.icon('plus')} New quote</button>`)}${S.outbox.length ? `<div class="pending-notice"><span class="status-chip pending">Pending sync</span> ${S.outbox.map(q => esc(q.project || q.uuid.slice(0, 8)) + (q.error ? ' ⚠ ' + esc(q.error) : '')).join(', ')}</div>` : ''}<section class="card table-card"><div class="card-heading">${UI.icon('history')}<h2>Saved quotations</h2><span class="mut">${rows.length} records</span></div>${rows.length ? `<div class="scroll" role="region" aria-label="Quotation history" tabindex="0"><table><tr><th>Quotation</th><th>Client</th><th>Project</th><th>Prepared by</th><th>Date</th><th>Status</th><th class="r">Total</th></tr>${rows.map(q => `<tr><td><a href="#" data-q="${q.id}">${esc(q.number)}</a></td><td>${esc(q.client)}</td><td>${esc(q.project)}</td><td>${esc(q.author)}</td><td>${esc(q.created_at)}</td><td><span class="status-chip">Saved</span></td><td class="r">${money(q.total)}</td></tr>`).join('')}</table></div>` : UI.state('No quotations yet', 'Saved quotations will appear here. Start with a new quote.')}</section>`;
  },
  quote: () => {
    const q = S.view; return `${UI.header('Quotation ' + esc(q.number), 'Review, print or create a revision.', `<button data-go="history">← Back</button><button id="rev">Revise</button><button class="pri" onclick="print()">${UI.icon('print')} Print / PDF</button>`)}<article class="card quote-paper"><div class="card-heading"><h2>${esc(q.number)}</h2><span class="status-chip">Saved quotation</span></div><div class="quote-meta"><div><span>CLIENT</span><strong>${esc(q.client)}</strong></div><div><span>PROJECT</span><strong>${esc(q.project)}</strong></div><div><span>PREPARED BY</span><strong>${esc(q.author)}</strong></div><div><span>DATE</span><strong>${esc(q.created_at)}</strong></div></div>
    <div class="scroll" role="region" aria-label="Quotation items" tabindex="0"><table><tr><th>#</th><th>Item</th><th class="r">Qty</th><th class="r">Unit price</th><th class="r">Amount</th></tr>${q.items.map(i => `<tr><td>${i.pos}</td><td>${esc(TYPES[i.type]?.name)} ${esc(describe(i))}${i.result?.formalText ? `<p>${esc(i.result.formalText)}</p>` : ''}</td><td class="r">${i.qty}</td><td class="r">${money(i.unit_price)}</td><td class="r">${money(i.unit_price * i.qty)}</td></tr>`).join('')}</table></div>
    ${q.discount_pct ? `<div class="r" style="text-align:right">Discount ${q.discount_pct}%</div>` : ''}<div class="tot">Total ${money(q.total)}</div><div class="mut">Engine v${esc(q.engine_version)} · price-config ${esc(q.cfg_hash)}</div></article>`;
  },
  pricing: () => `${UI.header('Pricing configuration', 'Manage rates and markups for new quotations.', `<button class="pri" id="cfgsave">${UI.icon('save')} Save configuration</button>`)}<section class="card"><div class="card-heading">${UI.icon('pricing')}<h2>Rates &amp; markups</h2></div><p class="mut">Changes affect new quotations only; saved quotations remain unchanged.</p><label for="cfg">Pricing configuration (JSON)</label><textarea id="cfg" rows="22" spellcheck="false" style="font-family:ui-monospace,SFMono-Regular,Consolas,monospace">${esc(JSON.stringify(S.boot.cfg, null, 2))}</textarea><div id="cfgm" role="status" class="save-message"></div></section>`,
  workbookRates: () => {
    const profile = S.rateProfile || 'BRADSMART', cells = Engine.workbook.Data.sheets[profile].cells, overrides = S.boot.cfg.workbook?.[profile] || {}, query = (S.rateQuery || '').toLowerCase();
    const label = a => { const row = a.match(/\d+$/)[0]; return ['B','C','I','M','AC','AH'].map(col => cells[col + row]?.v).filter(v => typeof v === 'string').join(' · '); };
    const rows = Object.entries(cells).filter(([a,c]) => (typeof c.v === 'number' || c.f) && (!query || (a + ' ' + label(a) + ' ' + (c.f || '')).toLowerCase().includes(query))).slice(0, 60);
    return `${UI.header('Workbook rates', 'Manage the imported pricing tables and formulas.')}<section class="card"><div class="card-heading">${UI.icon('workbookRates')}<h2>Pricing tables</h2></div><p class="mut">Changes affect new quotes and are recorded in the audit log. Enter a number, or start with = to change a formula. Reset restores the imported workbook value.</p><div class="grid"><label>Profile<select id="rateProfile">${Object.keys(Engine.workbook.Data.sheets).map(s => `<option ${s === profile ? 'selected' : ''}>${s}</option>`).join('')}</select></label><label class="search-field">Find address, label or formula${UI.icon('search')}<input id="rateQuery" value="${esc(S.rateQuery || '')}" placeholder="e.g. paint, D30, markup"></label></div><p class="mut">Showing up to 60 matching cells. Configured overrides: ${Object.keys(overrides).length}.</p><div class="scroll" role="region" aria-label="Workbook rates" tabindex="0"><table><tr><th>Cell / label</th><th>Value or formula</th><th>Action</th></tr>${rows.map(([a,c]) => { const v = Object.hasOwn(overrides,a) ? overrides[a] : c.f ? {formula:c.f} : c.v; return `<tr><td>${esc(a)}<div class="mut">${esc(label(a))}</div></td><td><input style="min-width:280px" data-rate="${a}" value="${esc(v && typeof v === 'object' ? '=' + v.formula : v)}" aria-label="${esc(a)} pricing value"></td><td><button data-rate-reset="${a}">Reset</button></td></tr>`; }).join('')}</table></div></section>`;
  },
  plates: () => `${UI.header('Plate inventory', 'Maintain material prices across your quotation sheets.')}<section class="card table-card"><div class="card-heading">${UI.icon('plates')}<h2>Plate price list</h2><span class="mut">${S.boot.plates.length} plates</span></div><div class="scroll" role="region" aria-label="Plate inventory" tabindex="0"><table><tr><th>Sheet</th><th>Plate</th><th class="r">Price / sheet</th></tr>${S.boot.plates.map(p => `<tr><td>${p.sheet}</td><td>${esc(p.name)}</td><td class="r"><input style="width:110px" type="number" step="any" data-plate="${p.id}" value="${p.price}" aria-label="${esc(p.name)} price"></td></tr>`).join('')}</table></div><div class="table-note">Edit a price to update the inventory.</div></section>`,
  catalog: () => { const q = (S.cq || '').toLowerCase(), rows = (q.length < 2 ? S.boot.catalog.slice(0, 50) : S.boot.catalog.filter(c => (c.model + c.atf + c.section).toLowerCase().includes(q)).slice(0, 100));
    return `${UI.header('Breaker catalog', 'Find equipment and maintain list and net prices.')}<section class="card"><div class="card-heading">${UI.icon('catalog')}<h2>Circuit breakers</h2><span class="mut">${S.boot.catalog.length} models</span></div><label class="search-field">Search model, rating or series${UI.icon('search')}<input id="cq" value="${esc(S.cq || '')}" placeholder="Search the breaker catalog"></label><div class="scroll" role="region" aria-label="Breaker catalog" tabindex="0"><table><tr><th>Model</th><th>Rating</th><th>Pole</th><th class="r">List</th><th class="r">Net</th></tr>${rows.map(c => `<tr><td>${esc(c.model)}<div class="mut">${esc(c.section)}</div></td><td>${esc(c.atf)}</td><td>${c.pole}</td><td class="r"><input style="width:100px" type="number" step="any" data-cat="${c.id}" data-f="price" value="${c.price}" aria-label="${esc(c.model)} list price"></td><td class="r"><input style="width:100px" type="number" step="any" data-cat="${c.id}" data-f="net" value="${+c.net.toFixed(4)}" aria-label="${esc(c.model)} net price"></td></tr>`).join('')}</table></div>${rows.length ? '' : UI.state('No matching breakers', 'Try another model, rating or series.')}</section>`; },
  clients: () => `${UI.header('Clients', 'Keep your client directory ready for the next quotation.', `<button class="pri" id="cadd">${UI.icon('plus')} Add client</button>`)}<section class="card"><div class="card-heading">${UI.icon('clients')}<h2>New client</h2></div><div class="row form-row"><label>Name<input id="cn" placeholder="Company or client name"></label><label>Contact<input id="cc" placeholder="Contact details"></label></div></section><section class="card table-card"><div class="card-heading"><h2>Client directory</h2><span class="mut">${S.boot.clients.length} clients</span></div><div class="scroll" role="region" aria-label="Client directory" tabindex="0"><table><tr><th>Name</th><th>Contact</th></tr>${S.boot.clients.map(c => `<tr><td>${esc(c.name)}</td><td>${esc(c.contact)}</td></tr>`).join('')}</table></div></section>`,
  users: async () => { const u = await api('GET', '/api/users'); return `${UI.header('User accounts', 'Manage access to the quotation workspace.', `<button class="pri" id="uadd">${UI.icon('plus')} Create user</button>`)}<section class="card"><div class="card-heading">${UI.icon('users')}<h2>New user</h2></div><div class="grid"><label>Username<input id="nu"></label><label>Full name<input id="nf"></label><label>Password (8+)<input id="np" type="password"></label><label>Role<select id="nr"><option value="user">Standard user</option><option value="admin">Administrator</option></select></label></div><div id="um" class="err save-message" role="alert"></div></section><section class="card table-card"><div class="card-heading"><h2>Team members</h2><span class="mut">${u.length} accounts</span></div><div class="scroll" role="region" aria-label="User accounts" tabindex="0">
    <table><tr><th>User</th><th>Role</th><th>Status</th><th>Actions</th></tr>${u.map(x => `<tr><td>${esc(x.username)} <span class="mut">${esc(x.full_name)}</span></td><td><select data-ur="${x.id}" aria-label="${esc(x.username)} role"><option value="user" ${x.role === 'user' ? 'selected' : ''}>user</option><option value="admin" ${x.role === 'admin' ? 'selected' : ''}>admin</option></select></td><td><span class="status-chip ${x.active ? '' : 'pending'}">${x.active ? 'active' : 'disabled'}</span></td><td><button class="${x.active ? 'bad' : ''}" data-ut="${x.id}" data-a="${x.active ? 0 : 1}">${x.active ? 'Disable' : 'Enable'}</button> <button data-upw="${x.id}">Reset password</button></td></tr>`).join('')}</table></div></section>`; },
  audit: async () => { const a = await api('GET', '/api/audit'); return `${UI.header('Audit log', 'A record of activity and changes in your workspace.')}<section class="card table-card"><div class="card-heading">${UI.icon('audit')}<h2>Recent activity</h2></div><div class="scroll" role="region" aria-label="Audit log" tabindex="0"><table><tr><th>Time</th><th>User</th><th>Action</th><th>Details</th></tr>${a.map(x => `<tr><td>${esc(x.at)}</td><td>${x.user_id}</td><td>${esc(x.action)}</td><td class="mut">${esc((x.detail || '').slice(0, 120))}</td></tr>`).join('')}</table></div>${a.length ? '' : UI.state('No activity yet', 'Workspace activity will appear here.')}</section>`; }
};
const describe = i => i.type === 'enclosure' ? `${i.input.nema} ${i.input.w}×${i.input.h}×${i.input.d} mm, ${i.input.plate}` : i.type === 'pullbox' ? `${i.input.nema} ${i.input.h}×${i.input.w}×${i.input.d} mm` : i.type === 'panelboard' ? `${i.input.profile || 'BRADSMART'} ${i.input.panelType || 'PANELBOARD'}, ${i.input.rating} ${i.input.nema}, ${i.input.branches.length} branches` : i.type === 'specialFab' ? `${i.input.plate} ${i.input.h}×${i.input.w} mm` : i.type === 'cabletray' ? `${i.input.component}, ${i.input.shape}, ${i.input.w}×${i.input.h} mm` : i.type === 'breakerBusbar' ? `${i.input.component}, ${i.input.rating}, ${i.input.nema}` : i.input.desc || '';
const ADMIN = ['pricing', 'workbookRates', 'plates', 'catalog', 'clients', 'users', 'audit'], LBL = { new: 'New quote', history: 'History', pricing: 'Pricing', workbookRates: 'Workbook rates', plates: 'Plates', catalog: 'Breakers', clients: 'Clients', users: 'Users', audit: 'Audit' };

async function render() {
  const app = $('#app'); paint();
  if (!S.user) { $('#sidebar-login').innerHTML = view.login(); app.innerHTML = UI.welcome(); UI.loginReady(); return; }
  $('#sidebar-login').innerHTML = '';
  if (!S.boot) { app.innerHTML = UI.state('Loading your workspace', 'Preparing your quotation tools and catalog.'); await loadBoot(); if (!S.boot) { app.innerHTML = UI.state('Connect to get started', 'No cached data. Connect to the internet once to download the catalog.', 'warning'); return; } }
  const tabs = ['new', 'history', ...(S.user.role === 'admin' ? ADMIN : [])];
  $('#tabs').hidden = false; $('#tabs').innerHTML = UI.navigation(tabs, LBL, S.tab);
  try { if (S.tab !== 'new' && !S.online && ADMIN.includes(S.tab)) throw Object.assign(new Error('Administration requires a connection.'), {}); app.innerHTML = await view[S.tab](); } catch (e) { app.innerHTML = UI.state('Unable to open this page', esc(e.message), 'warning'); }
}
function paint() {
  $('#net').textContent = S.online ? '● online' : '○ offline'; $('#who').textContent = S.user ? `${S.user.username} (${S.user.role})` : ''; $('#out').hidden = !S.user;
  $('#pend').hidden = !S.outbox.length; $('#pend').textContent = S.outbox.length + ' pending sync';
  UI.userBlock(S.user, S.online);
}
function setDisplayText(element, value) { if (element && element.textContent !== String(value)) element.textContent = value; }
function refreshDimensionValidation() {
  const invalid = invalidDimensionItems();
  S.draft.items.forEach((it, i) => dimensionKeys(it.type).forEach(k => {
    const field = $(`#dim-${i}-${k}`), bad = dimensionErrors(it).includes(k), message = bad ? dimensionNames[k] + ' is required. Enter a number greater than 0.' : '';
    if (field) { field.setAttribute('aria-invalid', String(bad)); field.setCustomValidity(message); }
    setDisplayText($(`#dim-${i}-${k}-error`), message);
  }));
  const save = $('#save'), summary = $('#dimension-summary');
  if (save) { save.disabled = invalid.length > 0; if (invalid.length) save.setAttribute('aria-describedby', 'dimension-summary'); else save.removeAttribute('aria-describedby'); }
  if (summary) { summary.hidden = !invalid.length; setDisplayText(summary, dimensionSummary(invalid)); }
  return invalid;
}
function focusInvalidDimension() {
  const first = invalidDimensionItems()[0], field = first && $(`#dim-${first.i}-${first.keys[0]}`);
  if (field) { field.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); field.focus({ preventScroll: true }); }
}
function recalcUi() {
  const t = totals(); setDisplayText($('#sub'), money(t.sub)); setDisplayText($('#total'), money(t.total));
  S.draft.items.forEach((it, i) => {
    const c = calc(it), price = $('#p' + i), card = $('#item-' + i), details = $('#breakdown' + i);
    if (c.err && !c.invalidDimensions) { const error = '<span class="err">error</span>'; if (price && price.innerHTML !== error) price.innerHTML = error; }
    else setDisplayText(price, c.invalidDimensions ? '--' : money(c.unit * it.qty));
    if (card) card.querySelectorAll('[data-calculated-dimension]').forEach(el => { const value = String(c.r?.dims?.[el.dataset.calculatedDimension] ?? '--'); if (el.value !== value) el.value = value; });
    if (details) {
      details.querySelectorAll('[data-result]').forEach(el => setDisplayText(el, detailValue(c, el.dataset.result)));
      details.querySelectorAll('[data-cost]').forEach(el => setDisplayText(el, c.r ? money(c.r[el.dataset.cost]) : '--'));
      details.querySelectorAll('[data-component]').forEach(el => setDisplayText(el, c.r?.prices ? money(c.r.prices[el.dataset.component]) : '--'));
      const error = details.querySelector('[data-calculation-error]'), description = details.querySelector('[data-result-description]');
      if (error) { error.hidden = !c.err || Boolean(c.invalidDimensions); setDisplayText(error, c.err && !c.invalidDimensions ? c.err : ''); }
      if (description) { description.hidden = !c.r?.formalText; setDisplayText(description, c.r?.formalText || ''); }
    }
  });
  refreshDimensionValidation(); saveDraft();
}
async function reload() { await loadBoot(); render(); }
async function admin(m, p, b, okMsg) { try { S.boot = await api(m, p, b); await kv('boot', S.boot); return true; } catch (e) { alert(e.message); return false; } }

// ---------- events ----------
document.addEventListener('input', e => {
  const t = e.target, i = t.dataset.i;
  if (t.dataset.branch !== undefined) { S.draft.items[t.dataset.item].input.branches[t.dataset.branch].qty = +t.value; recalcUi(); return; }
  if (t.dataset.k && i != null) { const it = S.draft.items[i], v = t.dataset.t === 'chk' ? t.checked : t.dataset.t === 'num' ? (t.value === '' ? '' : +t.value) : t.value; if (t.dataset.k === 'qty') it.qty = v; else it.input[t.dataset.k] = v;
    if (t.dataset.k === 'profile') { const previous = it.input; it.input = { ...Engine.workbook.defaults(v, previous.panelType || 'PANELBOARD'), main: previous.main, branches: previous.branches || [] }; saveDraft(); render(); return; }
    if (t.dataset.k === 'panelType') { it.input.rating = Engine.workbook.choices(it.input.profile || 'BRADSMART', v, S.boot.cfg).ratings[0]; saveDraft(); render(); return; }
    if (it.type === 'cabletray' && t.dataset.k === 'finish') { const choices = Engine.workbook.cableChoices(it.input, S.boot.cfg); if (!choices.plate.includes(it.input.plate)) it.input.plate = choices.availablePlates[0] || choices.plate[0]; saveDraft(); render(); return; }
    if (t.dataset.k === 'ct') it.input.ctPrice = (S.boot.ct.find(c => c.name === v) || {}).price || 0; recalcUi(); }
  else if (t.id === 'pj') { S.draft.project = t.value; saveDraft(); } else if (t.id === 'ds') { S.draft.discount_pct = +t.value; recalcUi(); } else if (t.id === 'cl') { S.draft.client_id = t.value; saveDraft(); }
  else if (t.dataset.pick != null) { (S.pick ||= {})[t.dataset.pick] = t.value; const pos = t.selectionStart; render().then(() => { const n = document.querySelector(`[data-pick="${t.dataset.pick}"]`); n.focus(); n.setSelectionRange(pos, pos); }); }
  else if (t.id === 'cq') { S.cq = t.value; const pos = t.selectionStart; render().then(() => { const n = $('#cq'); n.focus(); n.setSelectionRange(pos, pos); }); }
  else if (t.id === 'rateQuery') { S.rateQuery = t.value; const pos = t.selectionStart; render().then(() => { const n = $('#rateQuery'); n?.focus(); n?.setSelectionRange(pos, pos); }); }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'rateProfile') { S.rateProfile = t.value; return render(); }
  if (t.dataset.rate) {
    try { const pricing = JSON.parse(JSON.stringify(S.boot.cfg)), profile = S.rateProfile || 'BRADSMART', text = t.value.trim(), v = text.startsWith('=') ? {formula:text.slice(1)} : Number(text); if (!text || typeof v === 'number' && !Number.isFinite(v)) throw Error('Enter a number or a formula beginning with =.'); ((pricing.workbook ||= {})[profile] ||= {})[t.dataset.rate] = v; Engine.workbook.validateConfig(pricing); await admin('PUT','/api/config',{pricing}); } catch (x) { alert(x.message); } return render();
  }
  if (t.dataset.plate) { await admin('PUT', '/api/plates/' + t.dataset.plate, { price: t.value }); }
  else if (t.dataset.cat) { await admin('PUT', '/api/catalog/' + t.dataset.cat, { [t.dataset.f]: t.value }); render(); }
  else if (t.dataset.ur) { try { await api('PUT', '/api/users/' + t.dataset.ur, { role: t.value }); } catch (x) { alert(x.message); } render(); }
  else if (t.dataset.k === 'nema' || t.dataset.k === 'rating' || t.dataset.k === 'kind') recalcUi();
});
document.addEventListener('click', async e => {
  const t = e.target.closest('button,a'); if (!t) return; const d = t.dataset;
  if (t.id === 'dimension-summary') { focusInvalidDimension(); return; }
  if (d.rateReset) { const pricing = JSON.parse(JSON.stringify(S.boot.cfg)); if (pricing.workbook?.[S.rateProfile || 'BRADSMART']) delete pricing.workbook[S.rateProfile || 'BRADSMART'][d.rateReset]; await admin('PUT','/api/config',{pricing}); return render(); }
  if (d.go) { S.tab = d.go; S.view = null; return render(); }
  if (d.q) { e.preventDefault(); S.view = await api('GET', '/api/quotes/' + d.q); S.tab = 'quote'; return render(); }
  if (d.act) { const it = S.draft.items[d.i]; if (d.act === 'rm') S.draft.items.splice(d.i, 1); else if (d.act === 'rmb') it.input.branches.splice(d.j, 1); else if (d.act === 'rmm') it.input.main = null;
    else { const c = S.boot.catalog.find(x => x.id == $('#pk' + d.i).value); if (!c) return; const qty = +$('#pq' + d.i).value; if (!(qty > 0) || !Number.isInteger(qty)) return alert('Enter a positive whole breaker quantity.'); if (d.act === 'main') it.input.main = { ...cat(c), qty }; else { const max = it.type === 'breakerBusbar' ? 14 : 18; if (it.input.branches.length >= max) return alert('Maximum ' + max + ' breaker rows.'); it.input.branches.push({ ...cat(c), qty }); } } await saveDraft(); return render(); }
  if (t.id === 'add') { const k = $('#addt').value; S.draft.items.push({ type: k, qty: 1, label: TYPES[k].name, input: JSON.parse(JSON.stringify(TYPES[k].def)) }); await saveDraft(); return render(); }
  if (t.id === 'clr') { S.draft = { client_id: '', project: '', discount_pct: 0, items: [], parent_id: null }; S.msg = ''; await saveDraft(); return render(); }
  if (t.id === 'rev') { const q = S.view; S.draft = { client_id: q.client_id, project: q.project, discount_pct: q.discount_pct, parent_id: q.id, items: q.items.map(i => ({ type: i.type, qty: i.qty, label: i.label, input: i.input })) }; S.tab = 'new'; await saveDraft(); return render(); }
  if (t.id === 'save') {
    if (refreshDimensionValidation().length) { focusInvalidDimension(); return; }
    const d = S.draft; if (!d.client_id) return (S.msg = 'Select a client.', render()); if (!d.items.length) return (S.msg = 'Add at least one item.', render());
    if (d.items.some(i => calc(i).err)) return (S.msg = 'Fix item errors first.', render());
    if (d.items.some(i => !Number.isFinite(+i.qty) || +i.qty <= 0 || (i.input.branches || []).some(b => !Number.isInteger(+b.qty) || +b.qty <= 0))) return (S.msg = 'Enter positive quantities for all items and breakers.', render());
    const q = { uuid: crypto.randomUUID(), client_id: +d.client_id, project: d.project, discount_pct: +d.discount_pct || 0, parent_id: d.parent_id, created_offline_at: new Date().toISOString(), items: d.items.map(i => ({ type: i.type, label: i.label, qty: +i.qty || 1, input: i.input })) };
    try { const r = await api('POST', '/api/quotes', q); S.msg = `✓ Saved as ${r.number} — total ${money(r.total)}`; }
    catch (x) { if (!isNet(x)) { S.msg = x.message; return render(); } S.online = false; S.outbox = [...((await kv('outbox')) || []), q]; await kv('outbox', S.outbox); S.msg = '✓ Saved on this device; it will sync automatically when online.'; }
    S.draft = { client_id: '', project: '', discount_pct: 0, items: [], parent_id: null }; await saveDraft(); return render();
  }
  if (t.id === 'go') { try { const r = await api('POST', '/api/login', { username: $('#lu').value, password: $('#lp').value }); S.user = r.user; S.token = r.token; localStorage.u = JSON.stringify(r.user); localStorage.t = r.token; S.boot = null; S.draft = (await kv('draft')) || S.draft; await syncOutbox(); render(); } catch (x) { $('#le').textContent = isNet(x) ? 'Offline: no stored session on this device.' : x.message; } return; }
  if (t.id === 'out') return logout();
  if (t.id === 'cfgsave') { try { const p = JSON.parse($('#cfg').value); Engine.workbook.validateConfig(p); if (await admin('PUT', '/api/config', { pricing: p })) $('#cfgm').textContent = '✓ saved'; } catch (x) { $('#cfgm').textContent = 'Invalid configuration: ' + x.message; } return; }
  if (t.id === 'cadd') { if (await admin('POST', '/api/clients', { name: $('#cn').value, contact: $('#cc').value })) render(); return; }
  if (t.id === 'uadd') { try { await api('POST', '/api/users', { username: $('#nu').value, full_name: $('#nf').value, password: $('#np').value, role: $('#nr').value }); render(); } catch (x) { $('#um').textContent = x.message; } return; }
  if (d.ut) { try { await api('PUT', '/api/users/' + d.ut, { active: +d.a }); } catch (x) { alert(x.message); } return render(); }
  if (d.upw) { const p = prompt('New password (min 8 chars)'); if (p) try { await api('PUT', '/api/users/' + d.upw, { password: p }); alert('Password updated'); } catch (x) { alert(x.message); } }
});
$('#out').onclick = logout;
addEventListener('online', async () => { S.online = true; await syncOutbox(); await loadBoot(); render(); }); addEventListener('offline', () => { S.online = false; paint(); });
(async () => { if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js'); S.draft = (await kv('draft')) || S.draft; S.outbox = (await kv('outbox')) || []; if (S.user) { await loadBoot(); await syncOutbox(); } render(); })();
````

## public/sw.js

````javascript
const V='bradsmart-v5',SHELL=['/','/index.html','/app.js','/ui.js','/motion.js','/workbook-data.js','/workbook-runtime.js','/workbook-calculators.js','/engine.js','/style.css','/manifest.webmanifest','/icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return; // API handled by app (IndexedDB)
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('/index.html'))))});
````

## public/manifest.webmanifest

````json
{
  "name": "Bradsmart Phils Co",
  "short_name": "Bradsmart",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#F5F5F6",
  "theme_color": "#0B0B0D",
  "icons": [{"src":"icon.svg","sizes":"any","type":"image/svg+xml","purpose":"any maskable"}]
}
````

## public/icon.svg

````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="48" fill="#0B0B0D"/><rect x="72" y="72" width="368" height="368" rx="20" fill="#D71920"/><path d="M290 112 160 278h88l-26 122 132-176h-88z" fill="#FFFFFF"/></svg>
````

## public/ui.js

````javascript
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
    const groups = [['Quotations',['new','history']],['Inventory',['plates','catalog']],['Management',['pricing','workbookRates','clients','users','audit']]];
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
````

## public/motion.js

````javascript
/* Presentation-only motion. Values and layout update first; no business handlers
   are intercepted or delayed. Animations use transform and opacity exclusively. */
(function () {
  'use strict';
  const ease = 'cubic-bezier(.2,.8,.2,1)', reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const keys = new WeakMap(), numbers = new WeakMap(), running = new WeakMap();
  let sequence = 0, frame = 0, cards = new Map(), page = '', success = '', mainLeft = 0;
  const app = document.querySelector('#app');
  const key = item => { if (!keys.has(item)) keys.set(item, 'line-' + (++sequence)); return keys.get(item); };
  const layer = document.createElement('div'); layer.className = 'motion-layer'; layer.setAttribute('aria-hidden','true'); layer.inert = true; document.body.append(layer);
  function animate(element, frames, duration, extra = {}) {
    if (reduced.matches || !element?.animate) return null;
    const animation = element.animate(frames, { duration, easing:ease, ...extra });
    animation.finished.catch(() => {});
    return animation;
  }
  function flash(element) {
    running.get(element)?.cancel();
    element.classList.add('motion-number');
    const animation = animate(element,[{opacity:.85,transform:'translateY(-2px)'},{opacity:1,transform:'translateY(0)'}],180);
    if (animation) running.set(element,animation);
    try { animate(element,[{opacity:.16},{opacity:0}],180,{pseudoElement:'::after'}); } catch { /* Text animation remains available. */ }
  }
  function exit(previous) {
    if (reduced.matches || !previous.rect.width || previous.rect.bottom < 0 || previous.rect.top > innerHeight) return;
    const ghost = previous.node.cloneNode(true);
    for (const node of [ghost,...ghost.querySelectorAll('*')]) {
      for (const attr of [...node.attributes]) if (attr.name === 'id' || attr.name.startsWith('data-')) node.removeAttribute(attr.name);
      if (node.matches('input,select,textarea,button,a')) { node.tabIndex=-1; if ('disabled' in node) node.disabled=true; }
    }
    ghost.classList.remove('item-card'); ghost.classList.add('motion-ghost'); ghost.inert=true;
    Object.assign(ghost.style,{left:previous.rect.left+'px',top:previous.rect.top+'px',width:previous.rect.width+'px',height:previous.rect.height+'px'});
    layer.append(ghost);
    const animation=animate(ghost,[{opacity:1,transform:'translateY(0) scaleY(1)'},{opacity:0,transform:'translateY(-6px) scaleY(.96)'}],160);
    if(animation)animation.finished.finally(()=>ghost.remove()).catch(()=>{});else ghost.remove();
  }
  function checkMark(element, draw) {
    if (element.querySelector('[data-motion-check]')) return;
    for (const child of element.childNodes) if (child.nodeType===Node.TEXT_NODE && /^\s*✓/.test(child.data)) { child.data=child.data.replace(/^\s*✓\s*/,''); break; }
    const id='save-check-'+(++sequence),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('class','success-check');svg.setAttribute('aria-hidden','true');svg.setAttribute('data-motion-check','');
    svg.innerHTML=`<defs><clipPath id="${id}"><rect width="24" height="24"/></clipPath></defs><path clip-path="url(#${id})" d="m5 12 4 4L19 6"/>`;
    element.prepend(svg);
    if(draw)animate(svg.querySelector('rect'),[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],200);
  }
  function scan() {
    frame=0;
    const currentPage=(document.querySelector('#tabs [aria-current="page"]')?.dataset.go||'guest')+'|'+(app.querySelector('h1')?.textContent||'');
    const pageChanged=currentPage!==page;
    if(pageChanged){animate(app,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],160);page=currentPage;}
    const next=new Map();
    for(const node of app.querySelectorAll('[data-visual-key]')) {
      const id=node.dataset.visualKey,rect=node.getBoundingClientRect(),old=cards.get(id);
      if(!pageChanged&&!old)animate(node,[{opacity:0,transform:'translateY(8px) scaleY(.97)'},{opacity:1,transform:'translateY(0) scaleY(1)'}],200);
      else if(!pageChanged&&old&&Math.abs(old.rect.top-rect.top)>1&&old.node!==node)animate(node,[{transform:`translateY(${old.rect.top-rect.top}px)`},{transform:'translateY(0)'}],200);
      next.set(id,{node,rect});
    }
    if(!pageChanged)for(const [id,previous]of cards)if(!next.has(id))exit(previous);
    cards=next;
    for(const number of app.querySelectorAll('.item-price,#total,#sub')) {
      const text=number.textContent,old=numbers.get(number);
      if(old!==undefined&&old!==text)flash(number);
      numbers.set(number,text);
    }
    for(const message of app.querySelectorAll('.save-message.ok:not(:empty)')) {
      const text=message.textContent.replace(/^\s*✓\s*/,'');
      checkMark(message,text!==success);success=text;
    }
    mainLeft=app.getBoundingClientRect().left;
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(scan);}
  const observer=new MutationObserver(records=>{
    for(const record of records)if(record.type==='attributes'&&record.attributeName==='aria-invalid'&&record.oldValue!=='true'&&record.target.getAttribute('aria-invalid')==='true')animate(record.target,[{transform:'translateX(0)'},{transform:'translateX(-3px)'},{transform:'translateX(3px)'},{transform:'translateX(0)'}],200);
    schedule();
  });
  observer.observe(app,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-invalid'],attributeOldValue:true});
  new MutationObserver(records=>{
    if(records.some(record=>record.oldValue?.includes('sb-collapsed')!==document.body.classList.contains('sb-collapsed'))) {
      const left=app.getBoundingClientRect().left,delta=mainLeft-left;
      if(Math.abs(delta)>1)animate(app,[{transform:`translateX(${delta}px)`},{transform:'translateX(0)'}],200);
      if(!document.body.classList.contains('sb-collapsed'))for(const label of document.querySelectorAll('.sidebar-label,.brand-name,.account-copy'))animate(label,[{opacity:0,transform:'translateX(-4px)'},{opacity:1,transform:'translateX(0)'}],160);
    }
    schedule();
  }).observe(document.body,{attributes:true,attributeFilter:['class'],attributeOldValue:true});
  new MutationObserver(()=>{
    const overlay=document.querySelector('#sidebar-overlay');if(!overlay.hidden)animate(overlay,[{opacity:0},{opacity:1}],160);
  }).observe(document.querySelector('#sidebar-overlay'),{attributes:true,attributeFilter:['hidden']});
  reduced.addEventListener('change',()=>{if(reduced.matches){for(const animation of document.getAnimations())animation.cancel();layer.replaceChildren();}});
  addEventListener('resize',schedule);addEventListener('scroll',schedule,{passive:true});
  addEventListener('beforeprint',()=>{for(const animation of document.getAnimations())animation.cancel();layer.replaceChildren();});
  window.Motion={key};schedule();
})();
````

## migrate.js

````javascript
'use strict';
// Optional, additive reporting migration. No server routes or pricing code change.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');
const VERSION = 1, NAME = 'queryable-quote-dimensions';
const identifier = value => '"' + value.replace(/"/g, '""') + '"';
const literal = value => "'" + value.replace(/'/g, "''") + "'";
const VIEW_SQL = `CREATE VIEW v_quote_lines AS
SELECT q.id AS quote_id, q.number AS quote_number, q.uuid AS quote_uuid,
       q.client_id, c.name AS client_name, q.user_id, u.username AS prepared_by,
       q.project, q.created_at, q.discount_pct, q.total AS quote_total,
       q.engine_version, q.cfg_hash, qi.id AS quote_item_id, qi.pos,
       qi.type, qi.label, qi.h_mm, qi.w_mm, qi.d_mm,
       qi.qty, qi.unit_price, qi.qty * qi.unit_price AS line_total
FROM quotes AS q
JOIN clients AS c ON c.id = q.client_id
JOIN users AS u ON u.id = q.user_id
JOIN quote_items AS qi ON qi.quote_id = q.id`;
const INDEXES = [
  ['ix_quotes_client_id', 'quotes', ['client_id']],
  ['ix_quotes_user_id', 'quotes', ['user_id']],
  ['ix_quotes_created_at', 'quotes', ['created_at']],
  ['ix_quote_items_quote_type', 'quote_items', ['quote_id', 'type']]
];
const normalize = sql => sql.replace(/\s+/g, ' ').replace(/;$/, '').trim().toLowerCase();
function tableCounts(db) {
  return Object.fromEntries(db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name").all().map(({name}) => [name, db.prepare('SELECT COUNT(*) AS n FROM ' + identifier(name)).get().n]));
}
function backupDatabase(dbFile, backupFile) {
  // A raw copy of quotes.db alone can omit committed WAL transactions.
  // VACUUM INTO takes a consistent SQLite snapshot, including committed WAL data.
  // The caller holds BEGIN IMMEDIATE, preventing writes while this reader copies.
  if (fs.existsSync(backupFile)) throw Error('Backup already exists: ' + backupFile);
  const reader = new DatabaseSync(dbFile, { readOnly: true });
  try { reader.exec('PRAGMA busy_timeout=5000'); reader.exec('VACUUM INTO ' + literal(backupFile)); }
  finally { reader.close(); }
  const handle = fs.openSync(backupFile, 'r+');
  try { fs.fsyncSync(handle); } finally { fs.closeSync(handle); }
  const snapshot = new DatabaseSync(backupFile, { readOnly: true });
  try {
    const rows = snapshot.prepare('PRAGMA integrity_check').all();
    if (rows.length !== 1 || rows[0].integrity_check !== 'ok') throw Error('Backup integrity check failed');
    return tableCounts(snapshot);
  } finally { snapshot.close(); }
}
function verifyTriggers(db) {
  db.exec('SAVEPOINT migration_trigger_check');
  try {
    // Existing rows can be tested with a harmless self-assignment. On an empty
    // database, create a fixture inside this savepoint, then roll it all back.
    let quote = db.prepare('SELECT id FROM quotes LIMIT 1').get();
    if (!quote) {
      const tag = crypto.randomUUID();
      let user = db.prepare('SELECT id FROM users LIMIT 1').get();
      if (!user) user = { id: Number(db.prepare("INSERT INTO users(username,full_name,role,pw_hash,active) VALUES(?,?,'user',?,0)").run('migration-' + tag, 'Migration verification', 'not-a-login-hash').lastInsertRowid) };
      let client = db.prepare('SELECT id FROM clients LIMIT 1').get();
      if (!client) client = { id: Number(db.prepare('INSERT INTO clients(name) VALUES(?)').run('Migration verification ' + tag).lastInsertRowid) };
      quote = { id: Number(db.prepare('INSERT INTO quotes(uuid,number,client_id,user_id,total,engine_version,cfg_hash) VALUES(?,?,?,?,0,?,?)').run(tag, 'MIGRATION-CHECK-' + tag, client.id, user.id, 'verification-only', 'verification-only').lastInsertRowid) };
    }
    let item = db.prepare('SELECT id FROM quote_items LIMIT 1').get();
    if (!item) item = { id: Number(db.prepare('INSERT INTO quote_items(quote_id,pos,type,qty,input,result,unit_price) VALUES(?,1,?,1,?,?,0)').run(quote.id, 'enclosure', '{"h":1,"w":2,"d":3}', '{}').lastInsertRowid) };
    for (const [table, column, id, expected] of [['quotes','total',quote.id,'quotes are immutable'],['quote_items','unit_price',item.id,'quote items are immutable']]) {
      let blocked = false;
      try { db.prepare(`UPDATE ${identifier(table)} SET ${identifier(column)}=${identifier(column)} WHERE id=?`).run(id); }
      catch (e) { if (!e.message.includes(expected)) throw e; blocked = true; }
      if (!blocked) throw Error(table + ' immutability trigger did not block UPDATE');
    }
  } finally { db.exec('ROLLBACK TO migration_trigger_check; RELEASE migration_trigger_check'); }
}
function verifySchema(db) {
  const columns = db.prepare("PRAGMA table_xinfo('quote_items')").all();
  const tableSQL = db.prepare("SELECT sql FROM sqlite_master WHERE type='table' AND name='quote_items'").get().sql.split(/('(?:[^']|'')*')/g).map((part,i)=>i%2?part:part.toLowerCase().replace(/["`\[\]\s]/g,'')).join('');
  for (const [name,key] of [['h_mm','h'],['w_mm','w'],['d_mm','d']]) {
    if (!columns.some(c => c.name === name && c.hidden === 2)) throw Error(name + ' must be a VIRTUAL generated column');
    if (!tableSQL.includes(name + "generatedalwaysas(json_extract(input,'$." + key + "'))virtual")) throw Error('Generated expression mismatch: ' + name);
  }
  const expected = db.prepare("SELECT sql FROM sqlite_master WHERE type='view' AND name='v_quote_lines'").get();
  if (!expected || normalize(expected.sql) !== normalize(VIEW_SQL)) throw Error('v_quote_lines definition differs from migration 1');
  for (const [name, table, fields] of INDEXES) {
    const index = db.prepare("SELECT tbl_name FROM sqlite_master WHERE type='index' AND name=?").get(name);
    const actual = db.prepare('PRAGMA index_info(' + literal(name) + ')').all().map(c => c.name);
    if (!index || index.tbl_name !== table || JSON.stringify(actual) !== JSON.stringify(fields)) throw Error('Index definition mismatch: ' + name);
  }
  const bad = db.prepare("SELECT COUNT(*) AS n FROM quote_items WHERE h_mm IS NOT json_extract(input,'$.h') OR w_mm IS NOT json_extract(input,'$.w') OR d_mm IS NOT json_extract(input,'$.d')").get().n;
  if (bad) throw Error('Generated dimensions do not match stored JSON');
  const count = db.prepare('SELECT COUNT(*) AS n FROM v_quote_lines').get().n;
  if (count !== db.prepare('SELECT COUNT(*) AS n FROM quote_items').get().n) throw Error('v_quote_lines is missing quotation lines');
  return count;
}
function migrate({ dbFile = process.env.DB_FILE || path.join(__dirname, 'quotes.db'), log = console.log } = {}) {
  dbFile = path.resolve(dbFile);
  if (!fs.existsSync(dbFile)) throw Error('Database not found: ' + dbFile + '. Start the existing app once to initialize it.');
  const db = new DatabaseSync(dbFile); let transaction = false, backupFile = null;
  try {
    db.exec('PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON; BEGIN IMMEDIATE'); transaction = true;
    const before = tableCounts(db);
    for (const table of ['users','clients','plates','catalog','config','quotes','quote_items','audit','meta']) if (!(table in before)) throw Error('Required existing table is missing: ' + table);
    const triggerNames = ['quotes_immutable','items_immutable'];
    const triggers = Object.fromEntries(triggerNames.map(name => {
      const row = db.prepare("SELECT sql FROM sqlite_master WHERE type='trigger' AND name=?").get(name);
      if (!row) throw Error('Required immutability trigger missing: ' + name);
      return [name, row.sql];
    }));
    const applied = 'schema_migrations' in before ? db.prepare('SELECT version,name FROM schema_migrations WHERE version=?').get(VERSION) : null;
    if (applied && applied.name !== NAME) throw Error('Migration version 1 has a different name');
    if (!applied) {
      const stamp = new Date().toISOString().replace(/[:.]/g, '-');
      backupFile = path.join(path.dirname(dbFile), path.basename(dbFile, path.extname(dbFile)) + '.backup-' + stamp + '-' + process.pid + '.db');
      const counts = backupDatabase(dbFile, backupFile);
      if (JSON.stringify(counts) !== JSON.stringify(before)) throw Error('Backup row counts differ from the locked source');
      log('PASS — consistent timestamped backup: ' + backupFile);
      db.exec('CREATE TABLE IF NOT EXISTS schema_migrations(version INTEGER PRIMARY KEY,name TEXT,applied_at TEXT DEFAULT CURRENT_TIMESTAMP)');
      const columns = db.prepare("PRAGMA table_xinfo('quote_items')").all();
      for (const [name, key] of [['h_mm','h'],['w_mm','w'],['d_mm','d']]) {
        const existing = columns.find(c => c.name === name);
        if (existing && existing.hidden !== 2) throw Error('Existing column conflicts with migration: ' + name);
        if (!existing) db.exec(`ALTER TABLE quote_items ADD COLUMN ${identifier(name)} GENERATED ALWAYS AS (json_extract(input,'$.${key}')) VIRTUAL`);
      }
      const view = db.prepare("SELECT sql FROM sqlite_master WHERE name='v_quote_lines'").get();
      if (view && normalize(view.sql) !== normalize(VIEW_SQL)) throw Error('Existing v_quote_lines conflicts with migration');
      if (!view) db.exec(VIEW_SQL);
      for (const [name, table, fields] of INDEXES) db.exec(`CREATE INDEX IF NOT EXISTS ${identifier(name)} ON ${identifier(table)} (${fields.map(identifier).join(',')})`);
      db.prepare('INSERT INTO schema_migrations(version,name) VALUES(?,?)').run(VERSION, NAME);
    } else log('Migration 1 already applied — verifying existing schema.');
    const viewRows = verifySchema(db); log('PASS — virtual dimensions, quote-line view and four indexes (' + viewRows + ' lines)');
    const integrity = db.prepare('PRAGMA integrity_check').all();
    if (integrity.length !== 1 || integrity[0].integrity_check !== 'ok') throw Error('PRAGMA integrity_check failed');
    log('PASS — PRAGMA integrity_check = ok');
    if (db.prepare('PRAGMA foreign_key_check').all().length) throw Error('PRAGMA foreign_key_check found violations');
    log('PASS — PRAGMA foreign_key_check is empty');
    for (const name of triggerNames) if (db.prepare("SELECT sql FROM sqlite_master WHERE type='trigger' AND name=?").get(name)?.sql !== triggers[name]) throw Error('Immutability trigger changed: ' + name);
    verifyTriggers(db); log('PASS — both original immutability triggers still block UPDATE');
    const after = tableCounts(db);
    for (const [table, count] of Object.entries(before)) if (after[table] !== count) throw Error('Row count changed in existing table: ' + table);
    log('PASS — row counts unchanged in all ' + Object.keys(before).length + ' pre-existing tables');
    db.exec('COMMIT'); transaction = false;
    log(applied ? 'PASS — migration 1 already applied; verification complete.' : 'PASS — migration 1 committed. App remains compatible with or without this reporting migration.');
    return { version: VERSION, status: applied ? 'already applied' : 'applied', dbFile, backupFile, counts: before, viewRows };
  } catch (error) {
    if (transaction) try { db.exec('ROLLBACK'); } catch { /* Preserve the original verification failure. */ }
    log('FAIL — migration rolled back: ' + error.message);
    if (backupFile) log('Backup retained: ' + backupFile);
    throw error;
  } finally { db.close(); }
}
if (require.main === module) {
  try { migrate(); } catch (error) { console.error('FAIL — ' + error.message); process.exitCode = 1; }
}
module.exports = { migrate, backupDatabase, VERSION, NAME };
````

## README.md

````markdown
# Bradsmart Phils Co
The missing workbook calculators are implemented. See [WORKBOOK_IMPLEMENTATION.md](WORKBOOK_IMPLEMENTATION.md) for supported options, preserved workbook quirks, admin pricing and verification.

On this Windows machine, double-click `start.cmd` to start the server. It uses Node when installed, with the local VS Code Node runtime as a fallback. Open http://localhost:3000. Keep the command window open while using the app.

Requires Node >= 22 (built-in SQLite, no npm install).

    node server.js                      # http://localhost:3000
    ADMIN_PASSWORD=... node server.js   # set first admin password (else printed once on first run)
    node test_engine.js                 # verifies engine vs Excel cached values

First run seeds the DB from seed.json (made by seed_extract.py). Admin creates Standard Users in the Users tab.
Works offline after first login. Serve over HTTPS in production.

## Optional reporting migration in VS Code

The app works **with or without** this migration. `migrate.js` adds queryable virtual
dimensions and a reporting view; it does not change pricing, stored quotation JSON,
API routes, login, roles or the immutability triggers. Use a Node release that supports
the app's built-in `node:sqlite` (Node 22.13 or newer; the local checks used Node 24).
No npm installation is required.

1. In VS Code, choose **File → Open Folder** and open the folder containing
   `server.js`, `migrate.js` and `quotes.db`.
2. Open **Terminal → New Terminal** with <kbd>Ctrl</kbd> + <kbd>&#96;</kbd>. Stop the running app with
   **Ctrl+C**, and close database viewer connections before manual copying/restoring.
3. Back up the current database. These PowerShell commands preserve the main file
   and any remaining WAL/SHM sidecars together in a timestamped folder:

   ```powershell
   $quoteDb = if ($env:DB_FILE) { [IO.Path]::GetFullPath($env:DB_FILE) } else { Join-Path (Get-Location) 'quotes.db' }
   $manualBackup = Join-Path (Split-Path $quoteDb) ('backups\manual-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
   New-Item -ItemType Directory -Path $manualBackup -Force | Out-Null
   foreach ($file in @($quoteDb, "$quoteDb-wal", "$quoteDb-shm")) {
     if (Test-Path -LiteralPath $file) { Copy-Item -LiteralPath $file -Destination $manualBackup }
   }
   ```

4. Run the migration:

   ```powershell
   node migrate.js
   ```

   For a custom database, first set `$env:DB_FILE` to its full path, just as for
   `server.js`. The default is `quotes.db` beside `migrate.js`.

   The script takes an additional consistent SQLite snapshot named
   `quotes.backup-<UTC timestamp>-<pid>.db` before creating migration objects.
   Unlike copying only the live `.db` file, this snapshot includes committed WAL
   data. Retain the printed path. Migration 1 is transactional; errors roll back
   its DDL and version record. Repeating the command reports **already applied**
   and reruns verification, without creating another backup or version record.

   Expected PASS lines cover backup creation, virtual dimensions/view/indexes,
   integrity, foreign keys, unchanged pre-existing table row counts and both
   original triggers still blocking UPDATE. The new `schema_migrations` table
   necessarily contains the version record; it is not a pre-existing business table.
5. Open VS Code's **Extensions** panel with **Ctrl+Shift+X**, search for
   **SQLite Viewer**, and install/enable your chosen SQLite Viewer extension.
   Open `quotes.db` in that viewer, refresh the schema if it was already open,
   and browse **v_quote_lines**. Check `h_mm`, `w_mm`, `d_mm`, `qty`, `unit_price`
   and `line_total`. A missing dimension stays NULL, including depth on special
   fabrication and all dimensions on accessory-only lines. `line_total` is the
   stored quantity × stored unit price before the quote-level discount.
6. Restart the app with `node server.js` or `start.cmd`. Existing quotes and
   revisions continue to use the same server and pricing engine. Reload the PWA
   to activate the updated offline assets.

If `node` is not on PATH on this machine, the existing VS Code Node runtime can
also run the script from PowerShell:

```powershell
$env:ELECTRON_RUN_AS_NODE = '1'
& "$env:LOCALAPPDATA\Programs\Microsoft VS Code\Code.exe" migrate.js
```

### Roll back by restoring the snapshot

Stop the app and close SQLite Viewer connections. Restoring a backup restores its
point-in-time data, so preserve the current files if quotes were added afterward.
Replace the example backup path below with the actual path printed by the migration:

```powershell
$quoteDb = if ($env:DB_FILE) { [IO.Path]::GetFullPath($env:DB_FILE) } else { Join-Path (Get-Location) 'quotes.db' }
$restoreFrom = 'C:\path\to\quotes.backup-<timestamp>-<pid>.db'
if (!(Test-Path -LiteralPath $restoreFrom)) { throw 'Choose an existing migration backup first.' }
$rollbackSafety = Join-Path (Split-Path $quoteDb) ('backups\before-restore-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
New-Item -ItemType Directory -Path $rollbackSafety -Force | Out-Null
foreach ($file in @($quoteDb, "$quoteDb-wal", "$quoteDb-shm")) {
  if (Test-Path -LiteralPath $file) { Move-Item -LiteralPath $file -Destination $rollbackSafety }
}
Copy-Item -LiteralPath $restoreFrom -Destination $quoteDb
```

This keeps old sidecars away from the restored snapshot and retains the previous
database files in the safety folder. Restart the app. No engine/server rollback is
needed; the migration is optional. For a manual backup instead of the SQLite snapshot,
restore its `.db` and matching saved sidecars together while all connections are closed.

## Design and motion

Controls use 2–4px corners, narrow system headings, monospace dimension labels,
hairline borders and red rules. Motion is presentation-only: page entry (160ms),
item entry/exit and layout movement (160–200ms), number feedback (180ms), invalid
field feedback (200ms), and a clipped SVG check reveal (200ms). All animated
properties are transform/opacity. Width/height changes update immediately; transform
effects provide the requested expansion/collapse impression without animating layout.
Values are never interpolated or delayed. Reduced-motion disables these effects.

## Verification commands

```powershell
node test_engine.js
node test_migrate.js
node test_refinement.js
```

The migration tests use temporary fixtures and an isolated snapshot of the existing
database. The browser test uses an isolated profile/database and checks the app after
migration. The live database is not migrated automatically by these test commands.
````
