(function(root,factory) {
  if(typeof module==='object')module.exports=factory(require('./workbook-runtime.js'),require('./breaker-source.js'),require('./panel-standard.js'));
  else root.WorkbookCalculators=factory(root.WorkbookRuntime,root.BreakerSource,root.PanelStandard);
})(this,function(Runtime,sourceTypes,PanelStandard) {
  'use strict';
  const {Workbook,Data,Range,number}=Runtime;
  const panelCommissionDivisor=number(new Workbook('BRADSMART').evaluate(Runtime.parse(Data.sheets.BRADSMART.cells.E58.f).b,'BRADSMART'));
  const PROFILES=['BRADSMART','MCP','LCP','SYNCHRONIZING'];
  const PANEL_TYPES=['PANELBOARD','ATS','MTS','ECB'];
  const typeRow={PANELBOARD:25,ATS:26,MTS:27,ECB:28};
  const value=(sheet,a)=>Data.sheets[sheet].cells[a]?.v??null;
  const PANEL_PLATE_ROWS=[];
  for(let row=92;row<=112;row++){
    const name=value('BRADSMART','AJ'+row);
    const occurrence=PANEL_PLATE_ROWS.filter(option=>option.name===name).length;
    PANEL_PLATE_ROWS.push({row,name,occurrence,selection:occurrence?'panel-plate-'+row:name});
  }
  const panelPlateSelection=selection=>PANEL_PLATE_ROWS.find(option=>option.selection===selection);
  function panelPlateRate(book,option,stock){
    const configured=book.config.BRADSMART||{},priceCell='AL'+option.row,rateCell='AM'+option.row;
    if(Object.hasOwn(configured,rateCell))return number(book.value(rateCell));
    const price=Object.hasOwn(configured,priceCell)?number(book.value(priceCell)):stock.price;
    return price/stock.pdiv;
  }
  function panelPlateOptions(plates,cfg={}){
    const book=new Workbook('BRADSMART',{},cfg.workbook||{});
    return PANEL_PLATE_ROWS.flatMap(option=>{
      const stock=plates.filter(p=>p.sheet==='PANEL'&&p.name===option.name)[option.occurrence];
      if(!stock)return [];
      let rate;
      try{rate=panelPlateRate(book,option,stock);}catch{rate=0;}
      const available=Number.isFinite(rate)&&rate>0;
      return [{...option,weight:stock.wt,sheetPrice:available?rate*stock.pdiv:null,available}];
    });
  }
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
      if(b.model) { const qty=b.qty??(gutter?1:0);positive(qty,'Breaker quantity',!gutter);if(!Number.isInteger(number(qty)))throw Error('Breaker quantity must be a whole number'); for(const k of ['price','net','busbar','lugs','h','w','d'])if(b[k]!=null)positive(b[k],k,true); }
      const values=gutter?{H:b.qty??0,I:b.pole,J:b.atf,K:b.h,L:b.w,M:b.d,N:b.model,O:b.kaic240,P:b.kaic480,Q:b.price,R:b.net,S:b.busbar,T:b.lugs}:{G:b.qty??0,H:b.pole,I:b.atf,J:b.h,K:b.w,L:b.d,M:b.model,N:b.kaic240,O:b.kaic480,P:b.price,Q:b.net,R:b.busbar,S:b.lugs};
      for(const [col,v]of Object.entries(values))book.set(col+row,v??null);
    }
    if(!gutter)set(19,main?{...main,qty:1}:null);
    for(let j=0;j<max;j++)set((gutter?20:21)+j,branches[j]);
    if(!gutter) {
      // The runtime intentionally omits the large catalog. These authoritative
      // catalog TYPE values are exactly the VLOOKUP result used by AF20:AF38.
      const type=breaker=>sourceTypes?.[String(breaker?.model||'').toLowerCase()]||breaker?.source_type||breaker?.type||'';
    const setSchedule=(row,breaker,fallback='')=>{
      book.set('AF'+row,breaker?.model?(breaker.origin_series?breaker.type:type(breaker))||fallback:'');
      if(breaker?.model&&breaker.origin_series)book.set('AE'+row,PanelStandard.kaicForVoltage(breaker,book.value('AD'+row)));
    };
    setSchedule(20,main);
    for(let j=0;j<max;j++)setSchedule(21+j,branches[j],type(main));
    }
  }
  function detailLine(book,row,amountCol='E',qtyCol='C',unitCol='D',section='fabrication',kind='cost') {
    const read=a=>{const v=book.value(a);return typeof v==='number'?number(v):typeof v==='string'&&v.trim()&&Number.isFinite(+v)?+v:0;},text=a=>{const v=book.value(a);return typeof v==='string'?v:'';};
    const label=text('B'+row)||text('C'+row)||amountCol+row;
    return {key:book.sheet+'!'+amountCol+row,label,cell:book.sheet+'!'+amountCol+row,qtyCell:book.sheet+'!'+qtyCol+row,unitCell:book.sheet+'!'+unitCol+row,qty:read(qtyCol+row),unit:read(unitCol+row),amount:read(amountCol+row),section,kind};
  }
  function divisionLine(book,address,label,overrideDivisor) {
    const configured=book.config[book.sheet]?.[address];if(typeof configured==='number')return null;
    const formula=configured&&typeof configured==='object'?configured.formula:Data.sheets[book.sheet].cells[address]?.f;
    if(!formula)return null;const ast=Runtime.parse(formula);if(ast.op!=='/')return null;
    return {key:book.sheet+'!'+address+':divisor',label,cell:book.sheet+'!'+address+':divisor',qty:number(book.evaluate(ast.a,book.sheet)),unit:overrideDivisor??number(book.evaluate(ast.b,book.sheet)),amount:number(book.value(address)),operandCell:ast.a.ref?.length===1?book.sheet+'!'+ast.a.ref[0].replace(/\$/g,''):undefined,resultCell:book.sheet+'!'+address,section:'cost computation',kind:'divisor'};
  }
  function panelLines(book,sync,cfg,options={}) {
    const lines=[];
    for(const [key,address]of Object.entries({height:'C12',width:'C13',depth:'C14'}))lines.push({key,label:key,cell:book.sheet+'!'+address,qty:1,unit:number(book.value(address)),amount:number(book.value(address)),section:'dimensions',kind:'dimension'});
    for(let row=17;row<=24;row++)lines.push({key:book.sheet+'!C'+row,label:String(book.value('B'+row)||'C'+row),cell:book.sheet+'!C'+row,qty:1,unit:number(book.value('C'+row)),amount:number(book.value('C'+row)),section:'material geometry',kind:'area'});
    lines.push(detailLine(book,23,'E','C','D','materials'));
    for(let row=26;row<=(sync?60:59);row++) {
      if(row===27||row===28||row===(sync?53:52))continue;
      // SYNCHRONIZING inserts one extra fabrication row before its subtotal.
      const subtotal=sync?[26,46,47,48,49,50,51,52,54,57,59,60]:[26,45,46,47,48,49,50,51,53,56,58,59];
      const section=row===26?'materials':row<(sync?46:45)?'fabrication':'cost computation';
      const qty=row>=(sync?46:45)?0:number(book.value('C'+row)),unitValue=book.value('D'+row);
      // Some headings contain selector text; only numeric quantity/unit values
      // belong in the computation table, with blank source cells represented0.
      const line=detailLine(book,row,'E','C','D',section,subtotal.includes(row)?'subtotal':'cost');line.qty=qty;line.unit=typeof unitValue==='number'?unitValue:0;
      lines.push(line);
    }
    for(let row=61;row<=(book.sheet==='MCP'||book.sheet==='LCP'?105:106);row++) {
      if(row===106&&options.accessoryCount&&options.extras){
        lines.push({key:'BRADSMART!E106:extras',cell:'BRADSMART!E106:extras',label:'Other accessories',qty:1,unit:options.extras,amount:options.extras,section:'accessories detail',kind:'cost'});
      }
      const source=Data.sheets[book.sheet].cells['E'+row],label=book.value('B'+row);
      if(typeof label!=='string'||!source||(!source.f&&typeof source.v!=='number'))continue;
      const line=detailLine(book,row,'E','C','D',row<70?'metering detail':'accessories detail');
      if(row>=76&&row<76+options.accessoryCount)line.customAccessory=true;
      lines.push(line);
    }
    const divisor=divisionLine(book,sync?'E59':'E58','Commission divisor',book.sheet==='BRADSMART'&&!Object.hasOwn(cfg.workbook?.BRADSMART||{},'E58')?cfg.pnl.commDiv:undefined);if(divisor)lines.push(divisor);
    lines.push({key:book.sheet+'!L12',label:'Final rounded price',cell:book.sheet+'!L12',qty:1,unit:number(book.value('L12')),amount:number(book.value('L12')),section:'cost computation',kind:'total'});
    return lines;
  }
  function workbookCostLines(book,start,end) {
    const lines=[];
    for(let row=start;row<=end;row++) {
      const label=book.value('C'+row)||book.value('B'+row),aggregate=typeof label==='string'&&/SUB TOTAL|GRAND TOTAL|OVERHEAD|MARK UP|MARK UP|COMMISSION|SELLING|COST COMPUTATION|ENCLOSURE|BREAKER GUTTER|BUSBAR GUTTER/i.test(label);
      const errors={},read=(col,key)=>{try{const v=book.value(col+row);return typeof v==='number'?number(v):typeof v==='string'&&v.trim()&&Number.isFinite(+v)?+v:0;}catch(error){errors[key]=error.message;return null;}};
      const line={key:book.sheet+'!F'+row,label:String(label||'F'+row),cell:book.sheet+'!F'+row,qtyCell:book.sheet+'!D'+row,unitCell:book.sheet+'!E'+row,qty:read('D','qty'),unit:read('E','unit'),amount:read('F','amount'),section:aggregate?'cost computation':row<30?'materials':'fabrication',kind:aggregate?'subtotal':'cost'};
      if(Object.keys(errors).length){line.sourceErrors=errors;line.error=Object.values(errors).join('; ');}lines.push(line);
    }
    return lines;
  }
  function breakerGrid(book,i) {
    function row(row,input,group) {
      const read=a=>number(book.value(a+row)),text=a=>String(book.value(a+row)??'');
      const price=input?.price==null?null:read('P'),noPrice=Boolean(input?.model&&(input.noPrice||input.list_price_missing||input.source_price===null||input.price===null));
      return {row,group,qty:read('G'),pole:read('H'),atf:text('I'),h:read('J'),w:read('K'),d:read('L'),model:text('M'),kaic240:text('N'),kaic480:text('O'),price,net:read('Q'),busbar:read('R'),lugs:read('S'),totalBreakers:read('T'),subtotalBusbar:read('U'),subtotalLugs:read('V'),widthTotal:read('W'),width:read('W'),total:read('X'),noPrice};
    }
    return {main:row(19,i.main,i.panelType==='ECB'?'RATING':'MAIN'),branches:Array.from({length:18},(_,j)=>row(21+j,i.branches?.[j],'BRANCHES')),totals:{breakers:number(book.value('T39')),busbar:number(book.value('U39')),lugs:number(book.value('V39')),width:number(book.value('W39')),total:number(book.value('X39'))}};
  }
  function schedule(book) {
    const rows=[];let branches=false;
    for(const row of [20,...Array.from({length:18},(_,j)=>21+j)]) {
      const qty=number(book.value('AA'+row)),model=String(book.value('AG'+row)||'');
      if(!qty||!model)continue;
      const group=row===20?String(book.value('Z20')):branches?'':'BRANCHES :';if(row!==20)branches=true;
      rows.push({group,qty,atf:String(book.value('AB'+row)||''),pole:String(book.value('AC'+row)||''),voltage:String(book.value('AD'+row)||''),kaic:String(book.value('AE'+row)||''),type:String(book.value('AF'+row)||''),model});
    }
    return rows;
  }
  function panelDescription(i={},plate) {
    const profile=i.profile||'BRADSMART',panelType=i.panelType||'PANELBOARD',book=new Workbook(profile);
    book.set('B5',book.value('AS'+typeRow[panelType]));book.set('B8',i.rating||defaults(profile,panelType).rating);book.set('E12',i.nema||value(profile,'E12'));book.set('G5',typeof i.voltage==='number'?i.voltage+'V':i.voltage||value(profile,'G5'));
    const selection=PanelStandard.appliesToPanel(i)?panelPlateSelection(plate||i.plate):null;
    if(plate||i.plate)book.set('D21',selection?.name||plate||i.plate);breakerRows(book,i.main,i.branches||[]);
    return {designation:String(i.name||''),paragraph:String(book.value('Z17')||''),schedule:schedule(book),unit:i.unit||'assy'};
  }
  function result(book,fields) {
    const out={};for(const [k,a]of Object.entries(fields))out[k]=number(book.value(a));
    return {...out,workbookSource:Data.sha256,profile:book.sheet,cells:{...book.trace}};
  }
  function panelAccessoryRows(book,accessories) {
    if(accessories==null)return {accessoryCount:0,accessoryAmount:0};
    if(!Array.isArray(accessories)||accessories.length>30)throw Error('Enter up to 30 custom accessories');
    let accessoryAmount=0;
    for(const [index,accessory] of accessories.entries()){
      const name=typeof accessory?.name==='string'?accessory.name.trim():'';
      if(!name)throw Error('Enter a name for custom accessory '+(index+1));
      const qty=accessory.qty??1,unitPrice=accessory.unitPrice;
      if(!Number.isSafeInteger(qty)||qty<1)throw Error('Custom accessory quantity must be a positive whole number');
      if(!Number.isFinite(unitPrice)||unitPrice<0)throw Error('Enter a nonnegative unit price for '+name);
      const row=76+index;
      book.set('B'+row,name);
      book.set('C'+row,qty);
      book.set('D'+row,unitPrice);
      accessoryAmount+=number(book.value('E'+row));
    }
    return {accessoryCount:accessories.length,accessoryAmount};
  }
  function panelHinges(book,type,cubicles) {
    if(type==null||type==='')return;
    if(type!=='swing'&&type!=='screw')throw Error('Select Swing type or Screw type');
    const qty=(type==='swing'?4:2)*cubicles;
    // The workbook's quantity already includes cubicles. Charge it once for
    // an explicit door type and retain the workbook's default for older drafts.
    book.set('C43',qty);
    book.set('E43',qty*number(book.value('D43')));
  }
  function panelBusbar(book,input,cfg) {
    const method=input.busbarMethod??'legacy';
    if(!['legacy','standard'].includes(method))throw Error('Invalid busbar method');
    if(!PanelStandard.appliesToPanel(input))return {busbarMethod:'legacy',busbarDetails:[]};
    const layout=PanelStandard.layoutBranches(input.branches||[]);
    const standardFamily=PanelStandard.familyForBreaker(input.main);
    if(method==='legacy')return {...layout,standardFamily,busbarMethod:method,busbarDetails:[]};
    const standard=cfg.panelStandard;
    if(!standard)throw Error('Panel standard rates are unavailable. Reconnect to refresh pricing.');
    const {busbarStandard,panelClearances}=standard;
    const mainWidth=panelClearances.find(row=>row.family===standardFamily);
    const slots=[[19,input.main,1],...(input.branches||[]).map((row,index)=>[21+index,row,Number(row?.qty)||0])];
    const busbarDetails=[];
    for(const [slot,breaker,qty] of slots){
      if(!breaker?.model||!qty)continue;
      const main=slot===19,address='U'+slot,rate=number(book.value('R'+slot)),pole=number(book.value('H'+slot));
      const source=PanelStandard.lengthRow(breaker,busbarStandard);
      const detail={row:slot,qty,rate,pole,model:breaker.model,origin_series:breaker.origin_series,busbarSize:breaker.busbar_size||null};
      if(!source||(main&&!mainWidth)){
        const amount=number(book.value(address));
        busbarDetails.push({...detail,method:'legacy',amount,length:rate?amount/rate/qty:null});
        continue;
      }
      const width=main?mainWidth.branch_breaker_to_breaker-2*mainWidth.offset:null;
      const length=main?(width*layout.layers+source.last_branch_extension+source.main_to_branches)*pole:source.total_length;
      const amount=length*rate*qty;
      book.set(address,amount);
      book.trace[address]=amount;
      busbarDetails.push({...detail,method:'standard',length,amount,width,source});
    }
    return {...layout,standardFamily,busbarMethod:method,busbarDetails};
  }
  function panelboard(i,db) {
    const profile=i.profile||'BRADSMART',panelType=i.panelType||'PANELBOARD';
    if(!PROFILES.includes(profile)||!PANEL_TYPES.includes(panelType))throw Error('Invalid panel profile or type');
    const sync=profile==='SYNCHRONIZING',b=new Workbook(profile,{},db.c.workbook||{});
    const customPanel=PanelStandard.appliesToPanel(i),configured=db.c.workbook?.BRADSMART||{};
    const opts=choices(profile,panelType,db.c);if(!opts.ratings.includes(i.rating))throw Error('Select a valid '+panelType+' rating');
    b.set('B5',b.value('AS'+typeRow[panelType]));b.set('B8',i.rating);b.set('E12',i.nema||value(profile,'E12'));
    if(i.name!==undefined)b.set('B2',i.name);
    b.set('J8',positive(i.cubicles??1,'Cubicles'));if(!Number.isInteger(number(i.cubicles??1)))throw Error('Cubicles must be a whole number');
    b.set('G5',typeof i.voltage==='number'?i.voltage+'V':i.voltage||value(profile,'G5'));
    b.set('G2',i.build||null);b.set('D25',i.metering?'METERING':null);
    if(i.ct)b.set('E25',i.ct);if(i.metering&&i.ctPrice!==undefined)b.set('D'+(sync?64:63),positive(i.ctPrice,'CT price',true));
    b.set('B'+(sync?71:70),i.pilot?'PILOT LIGHT':'WITH OUT PILOT LIGHT');
    if(i.viewingGlass!==undefined)b.set('B'+(sync?72:71),i.viewingGlass?'VIEWING GLASS':'NO VIEWING GLASS');
    const extras=positive(i.extras??0,'Other accessories',true);
    const {accessoryCount,accessoryAmount}=customPanel?panelAccessoryRows(b,i.customAccessories):{accessoryCount:0,accessoryAmount:0};
    b.set(profile==='BRADSMART'||sync?'E106':'E105',extras+accessoryAmount);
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
    const plateSelection=customPanel?panelPlateSelection(i.plate):null;
    if(i.plate)b.set('D21',plateSelection?.name||i.plate);
    const plate=b.value('D21');
    let plateSheetPrice;
    if(profile==='BRADSMART') {
      const first=PANEL_PLATE_ROWS.find(option=>option.name===plate);
      const option=plateSelection||first;
      const stock=db.plate('PANEL',plate,option?.occurrence);
      if(option){
        const rate=panelPlateRate(b,option,stock);
        // Keep the workbook's first match for name-only selection. An explicit
        // duplicate choice uses its own rate in that lookup for this quote only.
        if(option.occurrence||!Object.hasOwn(configured,'AM'+first.row))b.set('AM'+first.row,rate);
        if(customPanel){
          const effectiveRate=number(b.value('D23'));
          if(/^G\.I\./i.test(plate)&&(!Number.isFinite(rate)||rate<=0||effectiveRate<=0)){
            throw Error('No sheet price is set for '+plate+'. Ask an administrator to enter its price in Plates.');
          }
          plateSheetPrice=effectiveRate*stock.pdiv;
        }
      }
      const k=db.c.pnl;
      for(const [a,v]of Object.entries({D29:k.rubber,D30:k.paint,D62:k.meter.pm,D64:k.meter.mcb,D65:k.meter.pt,D66:k.meter.wiring,D40:k.screws/4,D42:k.nameplate,D59:k.sellDiv,C35:k.extBus}))if(!Object.hasOwn(configured,a))b.set(a,v);
      if(!Object.hasOwn(configured,'D38') && k.cut!==20)b.set('D38',k.cut);
      if(!Object.hasOwn(configured,'D39') && k.bendU!==20)b.set('D39',k.bendU);
      if(!Object.hasOwn(configured,'D41'))b.set('D41',number(b.value('D41'))===400?k.handleBig:k.handle);
      if(!Object.hasOwn(configured,'D43'))b.set('D43',number(b.value('D43'))===200?k.hingeBig:k.hinge);
      if(customPanel)panelHinges(b,i.hingeType,number(b.value('J8')));
    }
    const fields=sync?{materials:'E26',fabrication:'E46',breakers:'E49',lugs:'E50',busbar:'E51',accessories:'E52',frame:'E47',labor:'E55',markup:'E56',subtotal:'E59',selling:'E60',price:'L12',area:'C23'}:{materials:'E26',fabrication:'E45',breakers:'E48',lugs:'E49',busbar:'E50',accessories:'E51',frame:'E46',labor:'E54',markup:'E55',subtotal:'E58',selling:'E59',price:'L12',area:'C23'};
    const sizeText=[used.h,used.w,used.d].join(' x ')+' mm (H x W x D)'+(customized?', custom size':'');
    const formalText=b.value('Z17')+(customized?'; '+sizeText:''),dims={H:used.h,W:used.w,D:used.d,standard,used,customized};
    const busbar=panelBusbar(b,i,db.c);
    // Apply the existing commission override to the total after busbar pricing.
    if(profile==='BRADSMART'&&!Object.hasOwn(configured,'E58')&&db.c.pnl.commDiv!==panelCommissionDivisor)b.set('E58',number(b.value('E56'))/db.c.pnl.commDiv);
    const description={designation:String(i.name||''),paragraph:String(b.value('Z17')||''),schedule:schedule(b),unit:i.unit||'assy'},grid=breakerGrid(b,i),lines=panelLines(b,sync,db.c,{accessoryCount,extras});
    return {...result(b,fields),dims,plate,...(plateSheetPrice!==undefined?{plateSheetPrice}:{}),panelType,formalText,sizeText,description,breakerGrid:grid,lines,...busbar};
  }
  const CABLE_FIELDS={product:'B2',shape:'B4',finish:'B6',cover:'I2',plate:'I4',separator:'I6',construction:'I8',w:'C10',h:'C11',length:'I11',hangerWidth:'M12',hangerHeight:'O12',stopper:'M14',batchQty:'K36'};
  const CABLE_SUBTOTALS={body:'F42',cover:'AL28',connector:'AU28',hanger:'AZ28',endCap:'BI28',stopper:'BI50'};
  const CABLE_COMPONENT_LABELS={body:'Body',cover:'Cover',connector:'Connector',hanger:'Hanger',endCap:'End cap',stopper:'Stopper'};
  const CABLE_DETAIL_BLOCKS={
    cover:['AJ','AK','AL',20,18,19,'AN','AO'],
    connector:['AS','AT','AU',20,27,28,'AN','AO'],
    hanger:['AX','AY','AZ',20,18,19,'BB','BC'],
    endCap:['BG','BH','BI',20,27,28,'BB','BC'],
    hinged:['BG','BH','BI',42,39,40,'BB','BC'],
    pivot:['BG','BH','BI',61,58,59,'BB','BC']
  };
  function cableBreakdown(book,component,subtotalCell,subtotal,active,used) {
    const read=address=>{try{return number(book.value(address));}catch{return null;}};
    const rows=[];
    const add=(section,label,address,{quantity=null,unit='',unitCost=null,amount=null,note='',kind='cost'}={})=>{
      rows.push({section,label,quantity,unit,unitCost,amount,note,source:'CABLETRAY!'+address,kind});
    };
    const geometry=(section,label,address,unit,quantity=read(address))=>
      add(section,label,address,{quantity,unit,kind:'geometry',note:quantity===null?'Unavailable workbook value':''});
    const cost=(section,label,address,qtyCell,rateCell,unit='',note='',kind='cost')=>{
      const amount=read(address);
      add(section,label,address,{quantity:qtyCell?read(qtyCell):null,unit,unitCost:rateCell?read(rateCell):null,amount,note:amount===null?'Unavailable workbook value':note|| (amount===0?'Not charged':''),kind});
    };
    const dimensions={w:['Width','C10'],h:['Height','C11'],length:['Cut length','C12'],hangerWidth:['Component width','M12'],hangerHeight:['Component height','O12']};
    for(const key of active)geometry('Size',...dimensions[key],'mm',used[key]);
    const plate=book.value('I4'),finish=book.value('B6');
    const noCover=component==='cover'&&book.value('I2')===book.value('AC47');
    if(component==='body'){
      const areaLabels=['Body','Connector','Side rail','Rung','Side rail connector','Separator','Wire mesh','Cover','Total plate area','Total finishing area','Total plate weight'];
      for(const [index,label] of areaLabels.entries())geometry('Material areas',label,'D'+(18+index),index===10?'kg':index===9?'in²':'mm²');
      cost('Materials',plate,'F26','D26','E26','mm²');
      cost('Materials','Wire mesh','F24','D24','E24','mm²');
      cost('Materials','Materials subtotal','F29',null,null,'','Reference only. The Body price uses the red fabrication subtotal.','subtotal');
      const fabricationLabels=['Galvanizing delivery','Self-tapping screws','Shank bolts and nuts','Labor','Perforation','Punching','Cutting','Bending','Clip type','Other charges','Material contingency'];
      const finishingRate=finish===book.value('AC65')?['I43','J43','in²']:finish===book.value('AC67')?['I44','J44','kg']:[];
      cost('Fabrication',finish||'Finish','F30',...finishingRate);
      for(const [index,label] of fabricationLabels.entries()){
        const row=31+index,showRate=row!==31;
        cost('Fabrication',label,'F'+row,showRate?'D'+row:null,showRate?'E'+row:null,row>=36&&row<=38?'pts':[32,33,39,40].includes(row)?'pcs':'');
      }
    } else if(!noCover){
      const block=component==='stopper'?(subtotalCell==='BI50'?'hinged':'pivot'):component;
      const [qty,rate,amount,first,powderRow,hdgRow,finishQty,finishRate]=CABLE_DETAIL_BLOCKS[block];
      geometry('Material areas','Plate area',qty+first,'mm²');
      geometry('Material areas','Finishing area',qty+(first+1),'in²');
      geometry('Material areas','Plate weight',qty+(first+2),'kg');
      cost('Materials',plate,amount+first,qty+first,rate+first,'mm²');
      const finishRow=finish===book.value('AC65')?powderRow:finish===book.value('AC67')?hdgRow:null;
      cost('Fabrication',finish||'Finish',amount+(first+3),finishRow?finishQty+finishRow:null,finishRow?finishRate+finishRow:null,finishRow===powderRow?'in²':finishRow===hdgRow?'kg':'');
      const labels=['Labor','Punching','Cutting','Bending',...(block==='pivot'?['Screw','Hinge']:[])];
      for(const [index,label] of labels.entries()){
        const row=first+4+index;
        cost('Fabrication',label,amount+row,qty+row,rate+row,index>=1&&index<=3?'pts':index>=4?'pcs':'');
      }
    }
    const billedAmounts=rows.filter(row=>row.kind==='cost'&&(component!=='body'||row.section==='Fabrication')).map(row=>row.amount);
    const sum=billedAmounts.reduce((total,amount)=>total+(amount??0),0);
    const note=noCover?'No cover selected.':billedAmounts.includes(null)||Math.abs(sum-subtotal)>1e-8
      ?'The quoted subtotal comes from the configured workbook value.'
      :component==='body'?'Sum of the fabrication charges above.':'Sum of the materials and fabrication charges above.';
    add('Price build-up',CABLE_COMPONENT_LABELS[component]+' subtotal',subtotalCell,{amount:subtotal,note,kind:'subtotal'});
    return rows;
  }
  function cableDefaults(){const d={component:'body'};for(const [k,a]of Object.entries(CABLE_FIELDS))d[k]=value('CABLETRAY',a);return {...d,separator:d.separator??'',construction:d.construction??''};}
  function cableChoices(i={},cfg={}) {
    const b=new Workbook('CABLETRAY',{},cfg.workbook||{});for(const [k,a]of Object.entries(CABLE_FIELDS))if(i[k]!==undefined)b.set(a,i[k]);
    const plates=list(b,Data.sheets.CABLETRAY.validations.find(v=>v.range==='I4:K4').formula);
    const availablePlates=plates.filter(p=>{try{b.set('I4',p);return number(b.value('AC39'))>0;}catch{return false;}});
    return {product:list(b,'AC40:AC42'),shape:list(b,'AC50:AC57'),finish:list(b,'AN30:AN33'),cover:list(b,'AC46:AC47'),plate:plates,availablePlates,separator:['','SEPARATOR'],construction:['',...list(b,'AJ40:AJ41')],stopper:list(b,'BB68:BB70'),component:Object.keys(CABLE_SUBTOTALS)};
  }
  function cabletray(i,db) {
    const workbook=db.c.workbook||{};
    // Charge the existing material contingency in the Body subtotal.
    const b=new Workbook('CABLETRAY',{},{
      ...workbook,
      CABLETRAY:{F41:{formula:'D41*E41'},...workbook.CABLETRAY}
    }),options=cableChoices(i,db.c);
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
    try {
      if(number(b.value('AC39'))<=0)throw Error('Missing plate rate');
    } catch {
      throw Error('The selected plate has an invalid price in the workbook. Ask an administrator to supply its price in Workbook rates.');
    }
    const component=i.component||'body';if(!Object.hasOwn(CABLE_SUBTOTALS,component))throw Error('Invalid cable tray component');
    const subtotalCell=key=>key==='stopper'&&b.value('M14')!==b.value('BB68')?'BI71':CABLE_SUBTOTALS[key];
    const componentSubtotal=key=>key==='cover'&&b.value('I2')===b.value('AC47')?0:number(b.value(subtotalCell(key)));
    // Discover used dimensions by tracing the workbook's selected IF branches.
    // This is dependency metadata, not a second implementation of its formulas.
    const reads=new Set(),inputReads=new Set(),originalCell=b.cell.bind(b),dimensionCells={C10:'w',C11:'h',C12:'length',M12:'hangerWidth',O12:'hangerHeight'},inputCells=Object.fromEntries(Object.entries(CABLE_FIELDS).map(([k,a])=>[a,k]));
    b.cache.clear();b.cell=function(sheet,a){const address=a.replace(/\$/g,'');if(sheet==='CABLETRAY'){if(dimensionCells[address])reads.add(dimensionCells[address]);if(inputCells[address])inputReads.add(inputCells[address]);}return originalCell(sheet,a);};
    const subtotal=componentSubtotal(component);
    const active=['w','h','length','hangerWidth','hangerHeight'].filter(k=>reads.has(k));b.cell=originalCell;
    if(sized)for(const key of active)positive(key==='length'?number(b.value('C12')):i[key]??standard[key],key);
    if(sized&&inputReads.has('batchQty'))positive(i.batchQty??b.value('K36'),'Fabrication batch quantity');
    const componentErrors={};
    const optional=(key,evaluate)=>{try{return evaluate();}catch(error){if(!sized||key===component)throw error;componentErrors[key]=error.message;return null;}};
    const prices={};for(const key of options.component)prices[key]=key===component?subtotal:optional(key,()=>componentSubtotal(key));
    const description=b.value('T15');
    let usedLength;try{usedLength=number(b.value('C12'));}catch(error){if(active.includes('length'))throw error;usedLength=null;}
    const used={...standard,length:usedLength},dimensions=active.map(k=>used[k]+' mm '+({w:'W',h:'H',length:'L',hangerWidth:'W',hangerHeight:'H'}[k])).join(' x ');
    const sourceBlocks=Object.fromEntries(['AL28','AU28','AZ28','BI28','BI50','BI71'].map(a=>{try{return[a,number(b.value(a))];}catch(error){componentErrors[a]=error.message;return[a,null];}}));
    const fields=sized&&component!=='body'?{}:{materials:'F29',fabrication:'F42',area:'D26'};
    const lines=workbookCostLines(b,18,42);
    const labels={cover:'Cover',connector:'Connector',hanger:'Hanger',endCap:'End cap',stopper:'Stopper'};
    for(const [key,label]of Object.entries(labels)){
      const cell='CABLETRAY!'+subtotalCell(key);
      lines.push({key:cell,label:label+' subtotal',cell,qty:1,unit:prices[key],amount:prices[key],section:'component prices',kind:'subtotal',...(componentErrors[key]?{error:componentErrors[key]}:{})});
    }
    const selectedSubtotalCell=subtotalCell(component);
    const breakdown=cableBreakdown(b,component,selectedSubtotalCell,subtotal,active,used);
    return {...result(b,fields),price:subtotal,prices,component,componentErrors,subtotal,subtotalCell:selectedSubtotalCell,activeInputs:[...inputReads],plate:b.value('I4'),dims:{standard,used,active,customized:sized&&Object.hasOwn(i.size,'length'),...(standardLengthError?{standardErrors:{length:standardLengthError}}:{})},sourceBlocks,formalText:sized?description+'; '+component+'; '+dimensions:description+'; '+component+'; '+(i.w??value('CABLETRAY','C10'))+' × '+(i.h??value('CABLETRAY','C11'))+' mm',lines,breakdown};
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
    const lines=workbookCostLines(b,24,66);for(const address of ['F56','F65']){const divisor=divisionLine(b,address,'Commission divisor');if(divisor)lines.push(divisor);}for(const [key,address]of Object.entries({breaker:'O6',busbar:'O10',combined:'O14'}))lines.push({key:'MC_BREAKER_BUSBAR!'+address,label:key+' final price',cell:'MC_BREAKER_BUSBAR!'+address,qty:1,unit:prices[key],amount:prices[key],section:'component prices',kind:'total'});
    return {...result(b,{materials:'F29',fabrication:'F41',breakerSelling:'F57',busbarSelling:'F66',area:'D27'}),price:prices[component],prices,component,dims:{W:number(b.value('D19')),H:number(b.value('D20')),D:number(b.value('D21'))},formalText:(i.nema||'NEMA 12')+' '+component+' gutter, '+(i.rating||'100A, 125A')+', '+(i.ground||'GROUNDING'),lines};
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
  return {PROFILES,PANEL_TYPES,choices,defaults,panelboard,panelCommissionDivisor,panelPlateOptions,cabletray,cableDefaults,cableChoices,cableDimensions,breakerBusbar,gutterDefaults,gutterChoices,validateConfig,panelDescription,panelStandardApplies:PanelStandard.appliesToPanel,sourceHash:Data.sha256,Workbook,Data};
});
