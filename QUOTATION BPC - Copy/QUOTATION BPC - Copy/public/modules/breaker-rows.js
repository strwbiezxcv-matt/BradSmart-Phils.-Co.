// Blank/partial editor rows are separate from compact pricing/saved input.
export const DEFAULT_VISIBLE_BRANCH_ROWS = 3;
export const MAX_BRANCH_ROWS = 18;
const editors=new WeakMap();let nextKey=0;
const blank=value=>value===''||value===null||value===undefined;
const text=value=>String(value??'').trim();
const signature=it=>JSON.stringify([it.input.main||null,it.input.branches||[]]);
export const hasEntry=row=>Boolean(text(row?.model)||!blank(row?.qty));
export const BLANK_QTY_COUNTS_AS = 0;
export const effectiveQty=row=>blank(row?.qty)?BLANK_QTY_COUNTS_AS:Number(row.qty);
export const emptyRow=()=>({key:String(++nextKey),model:'',qty:'',data:{}});
const entry=value=>({...emptyRow(),model:String(value?.model??''),qty:value?.qty??'',data:{...(value||{})}});
const choiceMaps=new WeakMap();
function choicesFor(catalog){
 let choices=choiceMaps.get(catalog);
 if(choices)return choices;
 const byModel=new Map();
 for(const breaker of catalog){
  const name=text(breaker.model).toUpperCase();
  if(!byModel.has(name))byModel.set(name,[]);
  byModel.get(name).push(breaker);
 }
 const byLabel=new Map(),labels=new Map();
 for(const group of byModel.values()){
  const distinct=group.length>1&&group.some(breaker=>breaker.standard_source_row!=null||breaker.origin_series);
  for(const breaker of group){
   const label=distinct?[breaker.model,breaker.origin_series||breaker.section,breaker.atf,`${breaker.pole}P`].filter(Boolean).join(' · '):breaker.model;
   const key=text(label).toUpperCase();
   if(!byLabel.has(key))byLabel.set(key,breaker);
   labels.set(breaker.id,label);
  }
 }
 choices={byModel,byLabel,labels};
 choiceMaps.set(catalog,choices);
 return choices;
}
export const catalogChoice=(breaker,catalog)=>choicesFor(catalog).labels.get(breaker.id)||breaker.model;
export const chooseBreaker=(model,catalog)=>catalog?choicesFor(catalog).byLabel.get(text(model).toUpperCase())||null:null;
const unavailable = breaker => breaker?.standard_source_row!=null&&(breaker.price===null||breaker.unpriced);
export function catalogEntry(row,catalog){
 if(!catalog||!text(row?.model))return null;
 const model=text(row.model).toUpperCase(),choices=choicesFor(catalog);
 const matches=choices.byModel.get(model)||[];
 return matches.find(value=>value.id==row.data?.catalog_id)
  ||choices.byLabel.get(model)
  ||(row.data?.qty!=null?matches.find(value=>!row.data.origin_series||value.origin_series===row.data.origin_series):null)
  ||null;
}
function initial(it,visible){
 const rows=(it.input.branches||[]).filter(hasEntry).map(entry),count=Math.min(MAX_BRANCH_ROWS,visible??rows.length+1);
 while(rows.length<count)rows.push(emptyRow());
 return {main:entry(it.input.main),rows,signature:signature(it)};
}
export function initializePanelRows(it){const state=initial(it,DEFAULT_VISIBLE_BRANCH_ROWS);editors.set(it,state);return state;}
export function getPanelEditor(it){
 let state=editors.get(it);
 if(!state){state=initial(it);editors.set(it,state);}
 else if(state.signature!==signature(it)){state=initial(it,Math.max(state.rows.length,(it.input.branches||[]).filter(hasEntry).length+1));editors.set(it,state);}
 return state;
}
export function rowIssue(row,catalog,main=false){
 if(main&&!text(row.model)||!main&&!hasEntry(row))return null;
 if(!text(row.model))return {field:'model',message:'Choose a MODEL'};
 const selected=catalogEntry(row,catalog);
 if(catalog&&!selected)return {field:'model',message:'Unknown model'};
 if(unavailable(selected))return {field:'model',message:'No price. Ask an administrator to set a price.'};
 if(!main&&(!Number.isInteger(effectiveQty(row))||effectiveQty(row)<0))return {field:'qty',message:'CB PCS must be a whole number of zero or more'};
 return null;
}
export function panelRowIssues(it,catalog){
 if(it.type!=='panelboard')return [];
 const state=getPanelEditor(it),issues=[],main=rowIssue(state.main,catalog,true);if(main)issues.push({...main,slot:'main',key:state.main.key});
 state.rows.forEach((row,slot)=>{const issue=rowIssue(row,catalog);if(issue)issues.push({...issue,slot,key:row.key});});
 if(state.rows.filter(hasEntry).length>MAX_BRANCH_ROWS)issues.push({slot:MAX_BRANCH_ROWS,field:'model',message:'Maximum is 18 branch rows (the Excel workbook limit).'});
 return issues;
}
function value(row,catalog,main=false){
 if(!text(row.model)||rowIssue(row,catalog,main))return null;
 const breaker=catalogEntry(row,catalog);
 return {...row.data,...(breaker?{catalog_id:breaker.id,model:breaker.model}:{model:text(row.model)}),qty:main?1:effectiveQty(row)};
}
export function commitPanelRows(it,catalog){
 if(it.type!=='panelboard')return false;
 const state=getPanelEditor(it),before=signature(it);
 state.rows=[...state.rows.filter(hasEntry),...state.rows.filter(row=>!hasEntry(row))];
 it.input.main=value(state.main,catalog,true);it.input.branches=state.rows.map(row=>value(row,catalog)).filter(Boolean);state.signature=signature(it);
 return before!==state.signature;
}
export function compactPanelInput(input){
 const normalize=(row,main=false)=>text(row?.model)?{...row,qty:main?1:effectiveQty(row)}:null;
 return {...input,main:normalize(input.main,true),branches:(input.branches||[]).map(row=>normalize(row)).filter(Boolean)};
}
export function compactDraft(draft,catalog){for(const item of draft.items||[])if(item.type==='panelboard')commitPanelRows(item,catalog);return structuredClone(draft);}

