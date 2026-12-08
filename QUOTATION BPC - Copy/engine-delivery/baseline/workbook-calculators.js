(function(root,factory) {
  if(typeof module==='object')module.exports=factory(require('./workbook-runtime.js'));
  else root.WorkbookCalculators=factory(root.WorkbookRuntime);
})(this,function(Runtime) {
  'use strict';
  const {Workbook,Data,Range,number}=Runtime;
  const PROFILES=['BRADSMART','MCP','LCP','SYNCHRONIZING'];
  const PANEL_TYPES=['PANELBOARD','ATS','MTS','ECB'];
  const typeRow={PANELBOARD:25,ATS:26,MTS:27,ECB:28};
  const value=(sheet,a)=>Data.sheets[sheet].cells[a]?.v??null;
  function list(book,formula){const v=book.formula(formula);return [...new Set((v instanceof Range?v.values():[v]).filter(x=>x!==null&&x!==''))];}
  function choices(profile='BRADSMART',panelType='PANELBOARD',cfg={}) {
    const b=new Workbook(profile,{},cfg.workbook||{});b.set('B5',b.value('AS'+typeRow[panelType]));
    const ratingFormula=Data.sheets[profile].validations.find(x=>x.range==='B8:E9').formula;
    return {ratings:list(b,ratingFormula),plates:list(b,'AJ92:AJ112').filter(x=>typeof x==='string'),voltage:list(b,'AW32:AW41')};
  }
  function defaults(profile='BRADSMART',panelType='PANELBOARD') {
    const s=Data.sheets[profile],b=new Workbook(profile),sync=profile==='SYNCHRONIZING',other=profile==='BRADSMART'?'E106':sync?'E106':'E105';
    const options=choices(profile,panelType);
    return {profile,panelType,size:{},name:value(profile,'B2'),rating:panelType==='PANELBOARD'?value(profile,'B8'):options.ratings[0],nema:value(profile,'E12'),voltage:value(profile,'G5'),cubicles:value(profile,'J8'),plate:'',build:'',metering:false,ct:value(profile,'E25'),pilot:false,extras:b.value(other)||0,main:null,branches:[]};
  }
  function positive(v,name,allowZero=false){const n=number(v);if(allowZero?n<0:n<=0)throw Error(name+' must be '+(allowZero?'zero or positive':'positive'));return n;}
  function breakerRows(book,main,branches,gutter=false) {
    const max=gutter?14:18;if(branches.length>max)throw Error('Maximum '+max+' breaker rows');
    function set(row,b) {
      b=b||{};
      if(b.model) { positive(b.qty??1,'Breaker quantity');if(!Number.isInteger(number(b.qty??1)))throw Error('Breaker quantity must be a whole number'); for(const k of ['price','net','busbar','lugs','h','w','d'])if(b[k]!=null)positive(b[k],k,true); }
      const values=gutter?{H:b.qty??0,I:b.pole,J:b.atf,K:b.h,L:b.w,M:b.d,N:b.model,O:b.kaic240,P:b.kaic480,Q:b.price,R:b.net,S:b.busbar,T:b.lugs}:{G:b.qty??0,H:b.pole,I:b.atf,J:b.h,K:b.w,L:b.d,M:b.model,N:b.kaic240,O:b.kaic480,P:b.price,Q:b.net,R:b.busbar,S:b.lugs};
      for(const [col,v]of Object.entries(values))book.set(col+row,v??null);
    }
    if(!gutter)set(19,main?{...main,qty:main.qty??1}:null);
    for(let j=0;j<max;j++)set((gutter?20:21)+j,branches[j]);
  }
  function result(book,fields) {
    const out={};for(const [k,a]of Object.entries(fields))out[k]=number(book.value(a));
    return {...out,workbookSource:Data.sha256,profile:book.sheet,cells:{...book.trace}};
  }
  function panelboard(i,db) {
    const profile=i.profile||'BRADSMART',panelType=i.panelType||'PANELBOARD';
    if(!PROFILES.includes(profile)||!PANEL_TYPES.includes(panelType))throw Error('Invalid panel profile or type');
    const sync=profile==='SYNCHRONIZING',b=new Workbook(profile,{},db.c.workbook||{});
    const opts=choices(profile,panelType,db.c);if(!opts.ratings.includes(i.rating))throw Error('Select a valid '+panelType+' rating');
    b.set('B5',b.value('AS'+typeRow[panelType]));b.set('B8',i.rating);b.set('E12',i.nema||value(profile,'E12'));
    if(i.name!==undefined)b.set('B2',i.name);
    b.set('J8',positive(i.cubicles??1,'Cubicles'));if(!Number.isInteger(number(i.cubicles??1)))throw Error('Cubicles must be a whole number');
    b.set('G5',typeof i.voltage==='number'?i.voltage+'V':i.voltage||value(profile,'G5'));
    b.set('G2',i.build||null);b.set('D25',i.metering?'METERING':null);
    if(i.ct)b.set('E25',i.ct);if(i.metering&&i.ctPrice!==undefined)b.set('D'+(sync?64:63),positive(i.ctPrice,'CT price',true));
    b.set('B'+(sync?71:70),i.pilot?'PILOT LIGHT':'WITH OUT PILOT LIGHT');
    if(i.viewingGlass!==undefined)b.set('B'+(sync?72:71),i.viewingGlass?'VIEWING GLASS':'NO VIEWING GLASS');
    b.set(profile==='BRADSMART'||sync?'E106':'E105',positive(i.extras??0,'Other accessories',true));
    breakerRows(b,i.main,i.branches||[]);
    // Each sheet's C12:C14 are the source of standard dimensions. MCP/LCP
    // include offsets; SYNCHRONIZING stores constants. Never substitute another
    // profile's size table. Overrides replace individual cells, just as in Calc.
    const sizeCells={h:'C12',w:'C13',d:'C14'},standard={},used={};
    if(i.size!=null&&(typeof i.size!=='object'||Array.isArray(i.size)))throw Error('Size must be an object');
    for(const [k,a]of Object.entries(sizeCells))standard[k]=number(b.value(a));
    let customized=false;
    for(const [k,a]of Object.entries(sizeCells)) {
      const v=i.size?.[k],custom=v!==undefined&&v!==null&&v!=='';
      if(custom&&(typeof v!=='number'||!Number.isFinite(v)||v<=0))throw Error('Size '+k+' must be a finite number greater than 0');
      used[k]=custom?v:standard[k];
      if(custom){b.set(a,v);b.trace[a]=v;customized=true;}
    }
    if(i.plate)b.set('D21',i.plate);
    const plate=b.value('D21');
    if(profile==='BRADSMART') {
      // This profile's plate inventory already lives in SQL; preserve first-match lookup.
      const p=db.plate('PANEL',plate),configured=db.c.workbook?.BRADSMART||{};
      const plateRow=Array.from({length:21},(_,j)=>j+92).find(row=>value(profile,'AJ'+row)===plate);
      if(plateRow && !Object.hasOwn(configured,'AM'+plateRow)) {
        const effectivePrice=Object.hasOwn(configured,'AL'+plateRow)?number(b.value('AL'+plateRow)):p.price;
        b.set('AM'+plateRow,effectivePrice/p.pdiv);
      }
      const k=db.c.pnl;
      for(const [a,v]of Object.entries({D29:k.rubber,D30:k.paint,D62:k.meter.pm,D64:k.meter.mcb,D65:k.meter.pt,D66:k.meter.wiring,D40:k.screws/4,D42:k.nameplate,D59:k.sellDiv,C35:k.extBus}))if(!Object.hasOwn(configured,a))b.set(a,v);
      if(!Object.hasOwn(configured,'D38') && k.cut!==20)b.set('D38',k.cut);
      if(!Object.hasOwn(configured,'D39') && k.bendU!==20)b.set('D39',k.bendU);
      if(!Object.hasOwn(configured,'D41'))b.set('D41',number(b.value('D41'))===400?k.handleBig:k.handle);
      if(!Object.hasOwn(configured,'D43'))b.set('D43',number(b.value('D43'))===200?k.hingeBig:k.hinge);
      // Formulas remain workbook data; changes to these existing config rates still apply.
      if(!Object.hasOwn(configured,'E58') && k.commDiv!==0.75)b.set('E58',number(b.value('E56'))/k.commDiv);
    }
    const fields=sync?{materials:'E26',fabrication:'E46',breakers:'E49',lugs:'E50',busbar:'E51',accessories:'E52',frame:'E47',labor:'E55',markup:'E56',subtotal:'E59',selling:'E60',price:'L12',area:'C23'}:{materials:'E26',fabrication:'E45',breakers:'E48',lugs:'E49',busbar:'E50',accessories:'E51',frame:'E46',labor:'E54',markup:'E55',subtotal:'E58',selling:'E59',price:'L12',area:'C23'};
    const sizeText=[used.h,used.w,used.d].join(' x ')+' mm (H x W x D)'+(customized?', custom size':'');
    const formalText=b.value('Z17')+(customized?'; '+sizeText:''),dims={H:used.h,W:used.w,D:used.d,standard,used,customized};
    return {...result(b,fields),dims,plate,panelType,formalText,sizeText};
  }
  const CABLE_FIELDS={product:'B2',shape:'B4',finish:'B6',cover:'I2',plate:'I4',separator:'I6',construction:'I8',w:'C10',h:'C11',length:'I11',hangerWidth:'M12',hangerHeight:'O12',stopper:'M14',batchQty:'K36'};
  const CABLE_OUTPUTS={body:'F51',cover:'O2',connector:'O4',hanger:'O6',endCap:'O8',stopper:'O14'};
  function cableDefaults(){const d={component:'body'};for(const [k,a]of Object.entries(CABLE_FIELDS))d[k]=value('CABLETRAY',a);return d;}
  function cableChoices(i={},cfg={}) {
    const b=new Workbook('CABLETRAY',{},cfg.workbook||{});for(const [k,a]of Object.entries(CABLE_FIELDS))if(i[k]!==undefined)b.set(a,i[k]);
    const plates=list(b,Data.sheets.CABLETRAY.validations.find(v=>v.range==='I4:K4').formula);
    const availablePlates=plates.filter(p=>{try{b.set('I4',p);return number(b.value('AC39'))>0;}catch{return false;}});
    return {product:list(b,'AC40:AC42'),shape:list(b,'AC50:AC57'),finish:list(b,'AN30:AN33'),cover:list(b,'AC46:AC47'),plate:plates,availablePlates,separator:['','SEPARATOR'],construction:['',...list(b,'AJ40:AJ41')],stopper:list(b,'BB68:BB70'),component:Object.keys(CABLE_OUTPUTS)};
  }
  function cabletray(i,db) {
    const b=new Workbook('CABLETRAY',{},db.c.workbook||{}),options=cableChoices(i,db.c);
    const sized=i.size!==undefined;
    if(sized&&(!i.size||typeof i.size!=='object'||Array.isArray(i.size)))throw Error('Cable dimensions must be an object');
    for(const k of ['product','shape','finish','cover','plate','separator','construction','stopper'])if(i[k]!==undefined&&!options[k].includes(i[k]))throw Error('Invalid cable tray '+k);
    for(const [k,a]of Object.entries(CABLE_FIELDS))if(i[k]!==undefined){if(['w','h','length','hangerWidth','hangerHeight','batchQty'].includes(k)&&!sized)positive(i[k],k);b.set(a,i[k]);}
    // CABLETRAY C12 is the shape's actual cut length. I11 is the legacy
    // stock length feeding AD50 (straight only); it is not a C12 override.
    let standardLength,standardLengthError;
    try{standardLength=number(b.value('C12'));}catch(error){standardLength=null;standardLengthError=error.message;}
    const standard={w:number(b.value('C10')),h:number(b.value('C11')),length:standardLength,hangerWidth:number(b.value('M12')),hangerHeight:number(b.value('O12'))};
    if(sized&&Object.hasOwn(i.size,'length')){b.set('C12',i.size.length);b.trace.C12=i.size.length;}
    try { b.value('AC39'); } catch { throw Error('The selected plate has an invalid price in the workbook. Ask an administrator to supply its price in Workbook rates.'); }
    const component=i.component||'body';if(!CABLE_OUTPUTS[component])throw Error('Invalid cable tray component');
    // Discover used dimensions by tracing the workbook's selected IF branches.
    // This is dependency metadata, not a second implementation of its formulas.
    const reads=new Set(),inputReads=new Set(),originalCell=b.cell.bind(b),dimensionCells={C10:'w',C11:'h',C12:'length',M12:'hangerWidth',O12:'hangerHeight'},inputCells=Object.fromEntries(Object.entries(CABLE_FIELDS).map(([k,a])=>[a,k]));
    b.cache.clear();b.cell=function(sheet,a){const address=a.replace(/\$/g,'');if(sheet==='CABLETRAY'){if(dimensionCells[address])reads.add(dimensionCells[address]);if(inputCells[address])inputReads.add(inputCells[address]);}return originalCell(sheet,a);};
    b.value(CABLE_OUTPUTS[component]);
    const active=['w','h','length','hangerWidth','hangerHeight'].filter(k=>reads.has(k));b.cell=originalCell;
    if(sized)for(const key of active)positive(key==='length'?number(b.value('C12')):i[key]??standard[key],key);
    if(sized&&inputReads.has('batchQty'))positive(i.batchQty??b.value('K36'),'Fabrication batch quantity');
    const componentErrors={};
    const optional=(key,evaluate)=>{try{return evaluate();}catch(error){if(!sized||key===component)throw error;componentErrors[key]=error.message;return null;}};
    const prices={};for(const [k,a]of Object.entries(CABLE_OUTPUTS))prices[k]=optional(k,()=>number(b.value(a)));
    const description=b.value('T15');
    let usedLength;try{usedLength=number(b.value('C12'));}catch(error){if(active.includes('length'))throw error;usedLength=null;}
    const used={...standard,length:usedLength},dimensions=active.map(k=>used[k]+' mm '+({w:'W',h:'H',length:'L',hangerWidth:'W',hangerHeight:'H'}[k])).join(' x ');
    const rounding=Runtime.parse(Data.sheets.CABLETRAY.cells[CABLE_OUTPUTS[component]].f);
    function unrounded(node){if(node.fn==='IF')return unrounded(node.args[b.evaluate(node.args[0],'CABLETRAY')?1:2]);return number(b.evaluate(node.fn==='ROUND'||node.fn==='CEILING.MATH'?node.args[0]:node,'CABLETRAY'));}
    const sellingBeforeRounding=unrounded(rounding);
    const unroundedPrices=Object.fromEntries(Object.entries(CABLE_OUTPUTS).map(([k,a])=>[k,optional(k,()=>unrounded(Runtime.parse(Data.sheets.CABLETRAY.cells[a].f)))]));
    const sourceBlocks=Object.fromEntries(['AL34','AU34','AZ34','BI34','BI56','BI77'].map(a=>{try{return[a,number(b.value(a))];}catch(error){componentErrors[a]=error.message;return[a,null];}}));
    const fields=sized&&component!=='body'?{}:{materials:'F29',fabrication:'F42',grand:'F44',overhead:'F45',markup:'F46',selling:'F50',area:'D26'};
    return {...result(b,fields),price:prices[component],prices,component,componentErrors,activeInputs:[...inputReads],plate:b.value('I4'),dims:{standard,used,active,customized:sized&&Object.hasOwn(i.size,'length'),...(standardLengthError?{standardErrors:{length:standardLengthError}}:{})},sellingBeforeRounding,unroundedPrices,sourceBlocks,formalText:sized?description+'; '+component+'; '+dimensions:description+'; '+component+'; '+(i.w??value('CABLETRAY','C10'))+' × '+(i.h??value('CABLETRAY','C11'))+' mm'};
  }
  function cableDimensions(i={},cfg={}) {
    const safe={...cableDefaults(),...i};if(safe.size){safe.size={...safe.size};if(typeof safe.size.length!=='number'||!Number.isFinite(safe.size.length)||safe.size.length<=0)delete safe.size.length;}
    for(const k of ['w','h','length','hangerWidth','hangerHeight'])if(typeof safe[k]!=='number'||!Number.isFinite(safe[k])||safe[k]<=0)safe[k]=cableDefaults()[k];
    if(typeof safe.batchQty!=='number'||!Number.isFinite(safe.batchQty)||safe.batchQty<=0)safe.batchQty=cableDefaults().batchQty;
    try{const r=cabletray(safe,{c:cfg});return {...r.dims,activeInputs:r.activeInputs};}catch{
      // A pricing error must not hide the controls needed to correct it. Use
      // source defaults only to discover field relevance, never to return a price.
      const fallback={...safe};delete fallback.size;
      for(const k of ['w','h','length','hangerWidth','hangerHeight'])fallback[k]=cableDefaults()[k];
      try{
        const r=cabletray(fallback,{c:cfg}),dims=r.dims,source=new Workbook('CABLETRAY',{},cfg.workbook||{});
        for(const [key,address]of Object.entries(CABLE_FIELDS))if(safe[key]!==undefined)source.set(address,safe[key]);
        let length;try{length=number(source.value('C12'));}catch{length=null;}
        dims.standard={...dims.standard,w:safe.w,h:safe.h,length};
        dims.used={...dims.used,w:safe.w,h:safe.h,length:Object.hasOwn(safe.size||{},'length')?safe.size.length:length};
        return {...dims,activeInputs:r.activeInputs};
      }catch{return null;}
    }
  }
  function gutterDefaults(){return {nema:'NEMA 12',rating:'100A, 125A',ground:'GROUNDING',build:'',component:'combined',includeBreaker:true,includeBusbar:true,plate:'',branches:[]};}
  function gutterChoices(cfg={}){const b=new Workbook('MC_BREAKER_BUSBAR',{},cfg.workbook||{});return {rating:list(b,'Z28:Z51'),nema:list(b,'AH43:AH46'),ground:list(b,'Z54:Z55'),build:['',...list(b,'AF30:AF32')],plate:['',...list(b,'Z60:Z71')],component:['combined','breaker','busbar']};}
  function breakerBusbar(i,db) {
    const b=new Workbook('MC_BREAKER_BUSBAR',{},db.c.workbook||{}),options=gutterChoices(db.c);
    for(const [k,a]of Object.entries({nema:'B2',rating:'B6',ground:'B10',build:'B14'}))if(i[k]!==undefined){if(!options[k].includes(i[k]))throw Error('Invalid gutter '+k);b.set(a,i[k]);}
    // The workbook's PANELBOARD link is missing. A separate panel item can be quoted.
    b.set('H2',null);b.set('H6',i.includeBreaker===false?null:'BREAKER GUTTER');b.set('H10',i.includeBusbar===false?null:'BUSBAR GUTTER');
    breakerRows(b,null,i.branches||[],true);if(i.plate){if(!options.plate.includes(i.plate))throw Error('Invalid gutter plate');b.set('E25',i.plate);}
    const component=i.component||'combined';if(!options.component.includes(component))throw Error('Invalid gutter component');
    const prices={breaker:number(b.value('O6')),busbar:number(b.value('O10')),combined:number(b.value('O14'))};
    return {...result(b,{materials:'F29',fabrication:'F41',breakerSelling:'F57',busbarSelling:'F66',area:'D27'}),price:prices[component],prices,component,dims:{W:number(b.value('D19')),H:number(b.value('D20')),D:number(b.value('D21'))},formalText:(i.nema||'NEMA 12')+' '+component+' gutter, '+(i.rating||'100A, 125A')+', '+(i.ground||'GROUNDING')};
  }
  function validateConfig(config) {
    for(const [sheet,values]of Object.entries(config.workbook||{})) {
      if(!Data.sheets[sheet]||!values||typeof values!=='object'||Array.isArray(values))throw Error('Invalid workbook pricing profile '+sheet);
      for(const [cell,v]of Object.entries(values)) {
        if(!Object.hasOwn(Data.sheets[sheet].cells,cell))throw Error('Unknown pricing cell '+sheet+'!'+cell);
        if(v && typeof v==='object') {if(typeof v.formula!=='string'||v.formula.length>5000)throw Error('Invalid pricing formula');Runtime.parse(v.formula);}
        else if(!['number','string','boolean'].includes(typeof v)||typeof v==='number'&&!Number.isFinite(v)||typeof v==='string'&&v.length>256)throw Error('Invalid pricing value '+cell);
      }
    }
  }
  return {PROFILES,PANEL_TYPES,choices,defaults,panelboard,cabletray,cableDefaults,cableChoices,cableDimensions,breakerBusbar,gutterDefaults,gutterChoices,validateConfig,sourceHash:Data.sha256,Workbook,Data};
});
