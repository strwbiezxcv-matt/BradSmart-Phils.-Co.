import { S } from './state.js';
import { panelRowIssues,commitPanelRows } from './breaker-rows.js';
const cableCache=new WeakMap();
function cableInfo(input){
  if(!input)return Engine.workbook.cableDimensions({},S.boot?.cfg);
  const key=JSON.stringify(input),previous=cableCache.get(input);
  if(previous?.key===key&&previous.cfg===S.boot?.cfg)return previous.value;
  const value=Engine.workbook.cableDimensions(input,S.boot?.cfg);cableCache.set(input,{key,cfg:S.boot?.cfg,value});return value;
}
const dimensionKeys = (type,input) => type === 'enclosure' || type === 'pullbox' ? ['h', 'w', 'd'] : type === 'specialFab' ? ['h', 'w'] : type === 'cabletray' ? cableInfo(input)?.active || [] : [];
const dimensionNames = { h: 'Height', w: 'Width', d: 'Depth',length:'Length',hangerWidth:'Width',hangerHeight:'Height' };
const dimensionValue = (it,k) => it.type === 'cabletray' && k === 'length' ? Object.hasOwn(it.input.size || {},'length') ? it.input.size.length : cableInfo(it.input)?.standard.length : it.input[k];
const panelSizeKeys = ['h', 'w', 'd'];
const customSize = (it, k) => it.input.size?.[k] !== undefined && it.input.size?.[k] !== null;
const dimensionErrors = it => it.type === 'panelboard' ? panelSizeKeys.filter(k => customSize(it, k) && (typeof it.input.size[k] !== 'number' || !Number.isFinite(it.input.size[k]) || it.input.size[k] <= 0)) : dimensionKeys(it.type,it.input).filter(k => typeof dimensionValue(it,k) !== 'number' || !Number.isFinite(dimensionValue(it,k)) || dimensionValue(it,k) <= 0);
const dimensionInputId = (it, i, k) => it.type === 'panelboard' ? `size-${i}-${k.toUpperCase()}` : `dim-${i}-${k}`;
const invalidDimensionItems = () => S.draft.items.map((it, i) => ({ i, keys: dimensionErrors(it) })).filter(row => row.keys.length);
const dimensionSummary = invalid => invalid.length ? 'Complete required dimensions on ' + (invalid.length === 1 ? 'item ' : 'items ') + invalid.map(row => row.i + 1).join(' and ') : '';
const calc = it => { const invalidDimensions = dimensionErrors(it); if (invalidDimensions.length) return { invalidDimensions, err: 'Complete required dimensions.', unit: 0 }; try {
 let input=it.input;
 if(it.type==='panelboard'){const invalidBreakers=panelRowIssues(it,S.boot.catalog);commitPanelRows(it,S.boot.catalog);if(invalidBreakers.length)return {invalidBreakers,err:invalidBreakers[0].message,unit:0};input=it.input;}
 if(it.type==='panelboard'||it.type==='breakerBusbar'){
  const authoritative=b=>{if(!b)return null;const row=S.boot.catalog.find(c=>b.catalog_id!=null?c.id==b.catalog_id:c.model===b.model);if(!row)throw Error('Unknown breaker model: '+(b.model||''));return {...row,catalog_id:row.id,qty:b.qty??1};};
  input={...input,main:authoritative(input.main),branches:(input.branches||[]).map(authoritative)};
 }
 const r = Engine.priceItem({ type: it.type, input }, S.boot.plates, S.boot.cfg),unit=it.type === 'line' ? r.unit : r.price; if(!Number.isFinite(unit)||unit<0)throw Error('These inputs do not produce a finite, non-negative price.');return { r, unit }; } catch (e) { return { err: e.message, unit: 0 }; } };
const totals = () => { const sub = S.draft.items.reduce((s, it) => s + calc(it).unit * (+it.qty || 0), 0); return { sub, total: Math.round(sub * (1 - (+S.draft.discount_pct || 0) / 100) * 100) / 100 }; };


export { dimensionKeys, dimensionNames, dimensionValue, panelSizeKeys, customSize, dimensionErrors, dimensionInputId, invalidDimensionItems, dimensionSummary, calc, totals };
