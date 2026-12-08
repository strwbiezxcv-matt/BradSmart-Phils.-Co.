/* One pure customer description shared by cards, saved details and PDF output.
   Panel sentences/schedules are evaluated from the source workbook, not guessed. */
(function(root,factory){if(typeof module==='object')module.exports=factory(require('./workbook-calculators'));else root.ItemDescription=factory(root.WorkbookCalculators);})(this,function(workbook){
  'use strict';
  const names={enclosure:'Enclosure',pullbox:'Pull box / Wire gutter',specialFab:'Special fabrication',panelboard:'Panelboard',cabletray:'Cable tray / Wireway',line:'Accessory / Breaker',breakerBusbar:'Breaker / Busbar gutter'};
  function describeItem(item,engineResult){
    item=item||{};const input=item.input||{},result=engineResult||item.result||{},type=item.type;
    const designation=String(input.name||item.designation||item.label||names[type]||'Equipment'),unit=String(input.unit||item.unit||(type==='panelboard'?'assy':''));
    if(type==='panelboard') {
      const source=result.description||workbook.panelDescription(input,result.plate);
      return {designation:input.name?String(input.name):source.designation||designation,paragraph:String(source.paragraph||''),schedule:(source.schedule||[]).map(row=>({...row})),unit};
    }
    const dimension=(keys,labels=keys)=>{
      const used=result.dims?.used||result.dims||input,values=keys.map(key=>used[key]??used[key.toUpperCase()]??input[key]??'--');
      return values.join(' x ')+' mm ('+labels.map(key=>key.toUpperCase()).join(' x ')+')';
    };
    let paragraph='';
    switch(type){
      case 'enclosure':paragraph=(input.kind==='TTC'?'TTC':'Enclosure')+' '+(input.nema||'')+', '+dimension(['h','w','d'])+', '+(input.plate||'');break;
      case 'pullbox':paragraph='Pull box / Wire gutter '+(input.nema||'')+', '+dimension(['h','w','d'])+(input.plate?', '+input.plate:'')+(input.finish?', '+input.finish:'');break;
      case 'specialFab':paragraph='Special fabrication, '+dimension(['h','w'])+', '+(input.plate||'');break;
      case 'cabletray':{
        const active=result.dims?.active||['w','h'],labels={w:'W',h:'H',length:'L',hangerWidth:'W',hangerHeight:'H'};
        // Preserve the color in quotations saved with a paint result.
        const finish=(input.finish||'')+(result.paint?.color?' ('+result.paint.color+')':'');
        paragraph='Cable tray / Wireway, '+(input.component||'body')+', '+(input.product||'')+', '+(input.shape||'')+', '+dimension(active,active.map(k=>labels[k]))+', '+(input.plate||'')+', '+finish+', '+(input.cover||'');break;
      }
      case 'breakerBusbar':paragraph='Breaker / Busbar gutter, '+(input.component||'combined')+', '+(input.nema||'')+', '+(input.rating||'')+', '+dimension(['w','h','d'])+', '+(input.ground||'')+'. Breakers: '+((input.branches||[]).filter(Boolean).map(b=>b.model+' x '+(b.qty??1)).join('; ')||'none');break;
      case 'line':paragraph='Accessory / Breaker: '+(input.desc||item.label||'Equipment');break;
      default:paragraph=String(result.formalText||item.label||'Equipment');
    }
    return {designation,paragraph,schedule:[],unit};
  }
  return {describeItem};
});
