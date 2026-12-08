import { S } from './state.js';
import { esc } from './format.js';
import { api } from './api.js';

const clearances = [
  ['top_to_main_lugs','Top to main lugs'],
  ['side_to_branch_lugs','Side to branch lugs'],
  ['last_branch_extension','Last branch extension'],
  ['main_bus_to_grounding_bus','Main busbar to grounding busbar'],
  ['grounding_bus_to_bottom','Grounding busbar to bottom'],
  ['main_to_first_branch','Main to first branch'],
  ['offset','Breaker offset'],
  ['branch_breaker_to_breaker','Branch breaker to breaker']
];
const rates = [
  ['breaker_to_breaker','Breaker to breaker'],
  ['lugs_termination','Lug termination'],
  ['bending','Bending'],
  ['contingency','Contingency'],
  ['last_branch_extension','Last branch extension'],
  ['main_to_branches','Main to branches']
];
const depths=[['one_shot','One shot'],['bridge','Bridge']];
const formatted = value => value == null ? 'N/A' : Number(value).toLocaleString('en-PH');
const figures = new Map();
let loading;

export function loadStandardFigures() {
  return loading ||= fetch('/standard/manifest.json').then(response => {
    if (!response.ok) throw new Error('Figures unavailable');
    return response.json();
  }).then(manifest => {
    for (const entry of manifest.families) figures.set(entry.family,entry.figures);
  }).catch(() => { loading = null; });
}

export function figureButton(breaker) {
  const family=PanelStandard.familyForBreaker(breaker);
  return `<button type="button" data-standard-figures="${esc(family || '')}" aria-haspopup="dialog">Figures</button>`;
}

function figureContent(family) {
  if(!family)return '<p class="mut">No standard figure for this breaker</p>';
  const drawings=figures.get(family)||[];
  const data=S.boot.cfg?.panelStandard?.panelClearances||S.boot.panelClearances||[];
  const clearance=data.find(row=>row.family===family);
  return `<p class="mut">Reference · ${esc(family)}</p>${clearance ? `<div class="scroll">
    <table class="panel-clearances"><thead><tr><th>Clearance</th><th>mm</th></tr></thead><tbody>${clearances.map(([field,label])=>`<tr><th scope="row">${label}</th><td>${formatted(clearance[field])}</td></tr>`).join('')}</tbody></table>
    <table class="panel-clearances"><thead><tr><th>Minimum depth (mm)</th><th>One shot</th><th>Bridge</th></tr></thead><tbody>${clearance.minimum_depth.map(row=>`<tr><th scope="row">${esc(row.nema)}</th>${depths.map(([field])=>`<td>${formatted(row[field])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
    ${drawings.length ? `<div class="standard-figure-grid">${drawings.map(figure=>`<figure><img loading="lazy" src="${esc(figure.path)}" alt="${esc(figure.caption)}"><figcaption>Fig. ${esc(figure.number)} · ${esc(figure.caption)}</figcaption></figure>`).join('')}</div>` : '<p class="mut">Standard figures are unavailable.</p>'}`;
}

export async function openStandardFigures(family) {
  await loadStandardFigures();
  if(!S.user)return;
  document.querySelector('[data-standard-dialog]')?.close();
  const dialog=document.createElement('dialog');
  dialog.className='standard-dialog';
  dialog.setAttribute('data-standard-dialog','');
  dialog.setAttribute('aria-labelledby','standard-dialog-title');
  dialog.innerHTML=`<div class="standard-dialog-heading"><h2 id="standard-dialog-title">Panel standard (figures)</h2><form method="dialog"><button autofocus>Close</button></form></div>${figureContent(family)}`;
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  document.body.append(dialog);
  dialog.showModal();
}

export const layerLabel = result => `${result?.layers ?? 0} ${result?.layers===1?'layer':'layers'}`;
function layersContent(result) {
  const layout=result?.layout||[];
  const count=result?.branchCount??result?.breakerGrid?.branches?.reduce((sum,row)=>sum+(row.model?row.qty:0),0)??0;
  const entry=breaker=>breaker?`<strong>${esc(breaker.model)}</strong><div class="mut">${[breaker.atf,breaker.pole?breaker.pole+'P':'',breaker.origin_series].filter(Boolean).map(esc).join(' · ')}</div>`:'—';
  return `<p role="status">${count} ${count===1?'breaker':'breakers'} = ${layerLabel(result)}</p><p class="mut">Only breakers with the same pole count can face each other.</p>${result?.layoutComplete===false?`<p class="mut">Showing the first ${layout.length} layers.</p>`:''}
    ${layout.length?`<div class="scroll"><table><thead><tr><th>Layer</th><th>Left breaker</th><th>Right breaker</th></tr></thead><tbody>${layout.map(({layer,left,right})=>`<tr><th scope="row">${layer}</th><td>${entry(left)}</td><td>${entry(right)}</td></tr>`).join('')}</tbody></table></div>`:''}`;
}

const familyForPanel=(input,result)=>result?.standardFamily||PanelStandard.familyForBreaker(input.main)||'';
export function panelStandardDetails(input,result) {
  const family=familyForPanel(input,result);
  return `<div class="panel-standard-details noprint">
    <details><summary>Layers</summary><div data-panel-layers>${layersContent(result)}</div></details>
    <details><summary>Panel standard (figures)</summary><div data-panel-figures="${esc(family)}">${figureContent(family)}</div></details>
  </div>`;
}

export function refreshPanelStandardDetails(card,input,result) {
  const layers=card.querySelector('[data-panel-layers]');
  if(layers)layers.innerHTML=layersContent(result);
  const panelFigures=card.querySelector('[data-panel-figures]');
  const family=familyForPanel(input,result);
  if(panelFigures&&panelFigures.dataset.panelFigures!==family){
    panelFigures.dataset.panelFigures=family;
    panelFigures.innerHTML=figureContent(family);
  }
  const layerCount=card.querySelector('[data-panel-layer-count]');
  if(layerCount)layerCount.textContent=layerLabel(result);
}

const rateInput=(value,label,attrs)=>`<input type="number" min="0" step="any" value="${esc(value??'')}" aria-label="${esc(label)}" ${attrs}>`;
export async function panelStandardView() {
  const standard=await api('GET','/api/panel-standard');
  const busbarTable=`<div class="scroll"><table><thead><tr><th>Breaker type</th><th>Poles</th><th>Frame</th>${rates.map(([,label])=>`<th>${label} (mm)</th>`).join('')}</tr></thead><tbody>${standard.busbarStandard.map((row,index)=>`<tr>
    <th scope="row">${esc(row.type)}</th><td>${esc(row.pole)}</td><td>${esc(row.frame)} AF</td>
    ${rates.map(([field,label])=>`<td>${rateInput(row[field],label+' for '+row.type+' '+row.pole+'P '+row.frame+' AF',`data-standard-busbar="${index}" data-standard-field="${field}"`)}</td>`).join('')}
    </tr>`).join('')}</tbody></table></div>`;
  const tiers=standard.panelClearances.map((row,index)=>`<fieldset>
    <legend>${esc(row.family)}</legend><div class="grid">${clearances.map(([field,label])=>`<label>${label} (mm)${rateInput(row[field],label+' for '+row.family,`data-standard-clearance="${index}" data-standard-field="${field}"`)}</label>`).join('')}</div>
    <div class="scroll"><table><thead><tr><th>Minimum depth (mm)</th><th>One shot</th><th>Bridge</th></tr></thead><tbody>${row.minimum_depth.map((depth,depthIndex)=>`<tr><th scope="row">${esc(depth.nema)}</th>${depths.map(([field,label])=>`<td>${rateInput(depth[field],depth.nema+' '+label+' for '+row.family,`data-standard-clearance="${index}" data-standard-depth="${depthIndex}" data-standard-field="${field}"`)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    </fieldset>`).join('');
  S.panelStandardEdit=standard;
  return `${UI.header('Panel standard','Maintain standard busbar lengths and reference clearances.')}
    <form id="panel-standard-form"><section class="card"><h2>Busbar lengths</h2>${busbarTable}</section>
    <section class="card"><h2>Reference clearances</h2>${tiers}</section>
    <button type="submit" class="pri">Save panel standard</button><p data-standard-save-status role="status"></p></form>`;
}

export async function savePanelStandard(form) {
  const payload=structuredClone(S.panelStandardEdit);
  const status=form.querySelector('[data-standard-save-status]');
  for(const input of form.querySelectorAll('[data-standard-field]')){
    const {standardBusbar,standardClearance,standardDepth,standardField}=input.dataset;
    const row=standardBusbar!=null?payload.busbarStandard[standardBusbar]:payload.panelClearances[standardClearance];
    const target=standardDepth!=null?row.minimum_depth[standardDepth]:row;
    if(input.value===''&&standardDepth==null){
      status.textContent='Enter a length for '+input.getAttribute('aria-label')+'.';
      input.focus();
      return;
    }
    target[standardField]=input.value===''?null:Number(input.value);
  }
  for(const row of payload.busbarStandard)row.total_length=row.breaker_to_breaker+row.lugs_termination+row.bending+row.contingency;
  const button=form.querySelector('button[type="submit"]');
  button.disabled=true;
  try{
    S.panelStandardEdit=await api('PUT','/api/panel-standard',payload);
    status.textContent='Panel standard saved.';
    return true;
  }catch(error){
    status.textContent=error.message;
  }finally{
    button.disabled=false;
  }
}
