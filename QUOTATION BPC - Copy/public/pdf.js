/* Dependency-free PDF 1.4 writer. Helvetica advance widths are facts derived from
   Adobe Core-14 AFMs (Adobe Systems, 1985-1997), distributed in PDFKit's AFM data:
   https://github.com/foliojs/pdfkit/tree/master/lib/font/data
   No font programs are embedded. No network access is used by the writer. */
(function(root,factory){if(typeof module==='object')module.exports=factory(require('./brand'),require('./document-defaults'),require('./describe-item'),require('./pdf-layout'));else root.QuotePDF=factory(root.BradSmartBrand,root.DocumentDefaults,root.ItemDescription,root.QuotePDFLayout);})(this,function(brand,DocumentDefaults,ItemDescription,Layout){
  'use strict';
  const WIDTHS = /* PDF_METRICS */ [[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,0,556,0,222,556,333,1000,556,556,333,1000,667,333,1000,0,611,0,0,222,222,333,333,350,556,1000,333,1000,500,333,944,0,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,0,556,0,278,556,500,1000,556,556,333,1000,667,333,1000,0,611,0,0,278,278,500,500,350,556,1000,333,1000,556,333,944,0,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556]];
  const TERMS = DocumentDefaults.DEFAULTS.terms.join('\n');
  const CP1252={8364:128,8218:130,402:131,8222:132,8230:133,8224:134,8225:135,710:136,8240:137,352:138,8249:139,338:140,381:142,8216:145,8217:146,8220:147,8221:148,8226:149,8211:150,8212:151,732:152,8482:153,353:154,8250:155,339:156,382:158,376:159};
  const currency=new Intl.NumberFormat('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
  const cash=value=>'PHP '+currency.format(value);
  function ansi(value){
    let result='';
    for(const ch of String(value??'').replace(/\s+/g,' ')) {
      const point=ch.codePointAt(0);let code=point>=32&&point<=255?point:CP1252[point];
      if(code&&WIDTHS[0][code]&&WIDTHS[1][code]){result+=String.fromCharCode(code);continue;}
      if(point===8369){result+='PHP';continue;}
      const fallback=ch.normalize('NFKD').replace(/[\u0300-\u036f]/g,'');
      result+=/^[\x20-\x7e]+$/.test(fallback)?fallback:'?';
    }
    return result;
  }
  const measure=(value,size=9,bold=false)=>[...ansi(value)].reduce((sum,ch)=>sum+(WIDTHS[bold?1:0][ch.charCodeAt(0)]||WIDTHS[bold?1:0][63]),0)*size/1000;
  function escaped(value){return [...ansi(value)].map(ch=>{const code=ch.charCodeAt(0);return ch==='('||ch===')'||ch==='\\'?'\\'+ch:code<32||code>126?'\\'+code.toString(8).padStart(3,'0'):ch;}).join('');}
  function wrap(value,width,size=9,bold=false,maxLines=8){
    const text=ansi(value).trim();if(!text)return ['-'];
    const lines=[];let current='';
    for(const word of text.split(' ')){
      if(measure(word,size,bold)>width){
        if(current){lines.push(current);current='';}
        for(const character of word){if(current&&measure(current+character,size,bold)>width){lines.push(current);current='';}current+=character;}
      }else if(current&&measure(current+' '+word,size,bold)>width){lines.push(current);current=word;}
      else current+=(current?' ':'')+word;
    }
    if(current)lines.push(current);
    if(lines.length>maxLines){lines.length=maxLines;let last=lines[maxLines-1];while(last&&measure(last+'...',size,bold)>width)last=last.slice(0,-1);lines[maxLines-1]=last+'...';}
    return lines;
  }
  const numeric=(value,name)=>{if(typeof value!=='number'||!Number.isFinite(value))throw Error('Saved '+name+' is not a finite number.');return value;};
  function description(item){
    const i=item.input||{},size=(keys)=>keys.map(k=>i[k]??'-').join(' x '),breaker=b=>b?.model?b.model+' x '+(b.qty??1):'none';
    switch(item.type){
      case 'enclosure':return (i.kind==='TTC'?'TTC':'Enclosure')+' '+(i.nema||'')+', '+size(['h','w','d'])+' mm (H x W x D), '+(i.plate||'');
      case 'pullbox':return 'Pull box / Wire gutter '+(i.nema||'')+', '+size(['h','w','d'])+' mm (H x W x D)'+(i.plate?', '+i.plate:'')+(i.finish?', '+i.finish:'');
      case 'specialFab':return 'Special fabrication, '+size(['h','w'])+' mm (H x W), '+(i.plate||'');
      case 'panelboard':{
        const names={MCP:'Motor control panel',LCP:'Lighting control panel',SYNCHRONIZING:'Synchronizing panel'};
        // Saved result dimensions are authoritative, including when rates or
        // catalogs have changed since the immutable quote was created.
        const dims=item.result?.dims,used=dims?.used||(dims?{h:dims.H,w:dims.W,d:dims.D}:null);
        const actual=used&&['h','w','d'].every(k=>typeof used[k]==='number'&&Number.isFinite(used[k]))?', '+[used.h,used.w,used.d].join(' x ')+' mm (H x W x D)'+(dims.customized?', custom size':''):'';
        return (i.panelType&&i.panelType!=='PANELBOARD'?i.panelType:names[i.profile]||'Panelboard')+', '+(i.rating||'')+', '+(i.nema||'')+actual+', '+(i.cubicles??1)+' cubicle(s). Main: '+breaker(i.main)+'. Branches: '+((i.branches||[]).map(breaker).join('; ')||'none');
      }
      case 'line':return 'Accessory / Breaker: '+(i.desc||item.label||'Equipment');
      case 'cabletray':{
        const dims=item.result?.dims,labels={w:'W',h:'H',length:'L',hangerWidth:'W',hangerHeight:'H'};
        const used=dims?.used,keys=['w','h','length','hangerWidth','hangerHeight'].filter(k=>dims?.active?.includes(k));
        const actual=used&&keys.length?keys.map(k=>used[k]).join(' x ')+' mm ('+keys.map(k=>labels[k]).join(' x ')+')':size(['w','h'])+' mm (W x H)';
        return 'Cable tray / Wireway, '+(i.component||'body')+', '+(i.product||'')+', '+(i.shape||'')+', '+actual+', '+(i.plate||'')+', '+(i.finish||'')+', '+(i.cover||'');
      }
      case 'breakerBusbar':return 'Breaker / Busbar gutter, '+(i.component||'combined')+', '+(i.nema||'')+', '+(i.rating||'')+', '+(i.ground||'')+'. Breakers: '+((i.branches||[]).map(breaker).join('; ')||'none');
      default:return item.label||'Equipment';
    }
  }
  function normalized(quote,options={}){
    if(!quote||!Array.isArray(quote.items)||!quote.items.length)throw Error('No saved quotation items to export.');
    const lines=quote.items.map((item,index)=>{
      const qty=numeric(item.qty,'quantity'),unit=numeric(item.unit_price,'unit price');if(qty<=0||unit<0)throw Error('Saved quantities/prices are invalid.');
      const amount=numeric(qty*unit,'line amount'),specification=ItemDescription.describeItem(item,item.result);
      return {pos:item.pos??index+1,description:description(item),specification,qty,unit,amount,itemUnit:item.input?.unit||item.unit||(item.type==='panelboard'?'assy':'')};
    });
    const total=numeric(quote.total,'total'),discount=numeric(quote.discount_pct??0,'discount');
    if(total<0||discount<0||discount>100)throw Error('Saved total/discount is invalid.');
    const header={...DocumentDefaults.DEFAULT_HEADER,...(quote.header||{})},settings=DocumentDefaults.settings(quote.document_settings||quote.header?.document_settings),subtotal=lines.reduce((sum,line)=>sum+line.amount,0);
    const provisional=options.provisional??Boolean(quote.provisional);
    return {number:quote.number||'Pending sync',reference:header.ref_no||quote.number||'Pending sync',revision:Number(header.rev_no)||0,header,settings,terms:DocumentDefaults.termsFor(header,settings,!provisional),clientDetails:quote.client_details||quote.header?.client_details||{},client:quote.client||'',project:quote.project||'',author:quote.author||'',date:header.quote_date||quote.created_at||quote.created_offline_at||'',provisional,total,discount,discountAmount:subtotal-total,subtotal,lines,uuid:quote.uuid||''};
  }
  function filename(quote,options={}){const provisional=options.provisional??Boolean(quote.provisional),revision=Number(quote.header?.rev_no)||0,name=provisional?'PROVISIONAL-'+String(quote.uuid||'local').slice(0,8):(quote.header?.ref_no||quote.number||'quotation')+(revision>0?'-R'+revision:'');return 'BradSmart-'+String(name).replace(/[^A-Za-z0-9._-]+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'')+'.pdf';}
  function build(quote,options={}){return {...Layout.build(normalized(quote,options),{brand,widths:WIDTHS,ansi,escaped}),filename:filename(quote,options)};}
  const printHTML=(quote,options={})=>Layout.html(normalized(quote,options),{brand,widths:WIDTHS,ansi,escaped});
  const createBlob=(quote,options={})=>new Blob([build(quote,options).bytes],{type:'application/pdf'});
  function download(quote,options={}){const blob=createBlob(quote,options),url=URL.createObjectURL(blob),anchor=document.createElement('a');anchor.href=url;anchor.download=filename(quote,options);anchor.hidden=true;document.body.append(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);return blob;}
  return {build,createBlob,download,filename,description,normalized,measure,wrap,ansi,cash,TERMS,printHTML};
});

/* Browser integration. A read-only observer clones already-returned API responses;
   it forwards every fetch argument, response and error without modification.
   Existing api(), save, auth, repricing and outbox handlers remain unchanged. */
if(typeof window!=='undefined'&&typeof document!=='undefined') (function(){
  'use strict';
  const $=s=>document.querySelector(s),models=new Map(),requests=new Map();
  const nativeFetch=window.fetch.bind(window),copy=value=>structuredClone(value);
  let actor=null,recent=null,activeUUID=null,lastMessage='',scheduled=false,loadingOwner=null;
  const iconDownload='<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>';
  const iconPrint='<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z"/></svg>';
  const spinner='<svg class="icon pdf-spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20 12a8 8 0 1 1-8-8"/></svg>';
  const state=()=>{try{return typeof S!=='undefined'?S:null;}catch{return null;}};
  const user=()=>state()?.user;
  const id=u=>u?String(u.id):null;
  const key=(owner,uuid)=>owner+':'+uuid;
  const canRead=(quote,u)=>Boolean(u&&(u.role==='admin'||Number(quote.user_id)===Number(u.id)));
  const db=new Promise(resolve=>{const r=indexedDB.open('bradsmart-pdf',1);r.onupgradeneeded=()=>r.result.createObjectStore('snapshots',{keyPath:'key'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>resolve(null);});
  async function persist(model){const database=await db;if(!database)return;try{const tx=database.transaction('snapshots','readwrite');tx.objectStore('snapshots').put({...model,key:key(model.owner,model.quote.uuid)});}catch{/* The in-memory export still works. */}}
  async function restore(owner){
    const database=await db;if(!database)return;
    try{const tx=database.transaction('snapshots','readonly'),r=tx.objectStore('snapshots').getAll();r.onsuccess=()=>{if(id(user())!==owner)return;for(const m of r.result)if(m.owner===owner&&canRead(m.quote,user()))models.set(key(owner,m.quote.uuid),m);schedule();};}catch{/* No cache is required for a currently open quote. */}
  }
  function retain(quote,owner,provisional=false){
    if(id(user())!==owner||!canRead(quote,user()))return;
    const model={owner,quote:copy(quote),provisional};models.set(key(owner,quote.uuid),model);recent=model;persist(model);schedule();
  }
  function preview(body,owner){
    const s=state();if(!s?.boot||id(s.user)!==owner)return null;
    try{
      if((s.outbox||[]).some(q=>q.uuid===body.uuid)||s.draft.items.length!==body.items.length||Number(s.draft.client_id)!==body.client_id)return null;
      if(body.items.some((item,index)=>item.type!==s.draft.items[index].type||JSON.stringify(item.input)!==JSON.stringify(s.draft.items[index].input)))return null;
      const items=body.items.map((item,index)=>{const price=calc(item);if(price.err||!Number.isFinite(price.unit))throw Error('Invalid local preview');return {pos:index+1,type:item.type,label:item.label,qty:item.qty,input:copy(item.input),result:copy(price.r),unit_price:price.unit};});
      // Capture the existing totals() result at the same save request. It is never
      // substituted for a successful server response or recomputed during export.
      const total=totals().total;
      const client=s.boot.clients.find(c=>c.id==body.client_id)||{};
      const header=copy(body.header||{});if(body.parent_id||body.parent_uuid)header.rev_no=Number(s.draft.parent_rev_no??header.rev_no??0)+1;
      return {uuid:body.uuid,number:null,header,client_details:copy(client),document_settings:copy(s.boot.document_settings||DocumentDefaults.settings()),client_id:body.client_id,client:client.name||'',user_id:s.user.id,author:s.user.username,project:body.project,created_at:body.created_offline_at,discount_pct:body.discount_pct,total,items,provisional:true};
    }catch{return null;}
  }
  window.fetch=function(input,options){
    const owner=id(user());let url,body=null,method;
    try{url=new URL(typeof input==='string'||input instanceof URL?input:input.url,location.href);method=String(options?.method||(input instanceof Request?input.method:'GET')).toUpperCase();if(owner&&url.origin===location.origin&&/^\/api\/(?:v2\/)?quotes$/.test(url.pathname)&&method==='POST'&&typeof options?.body==='string'){body=JSON.parse(options.body);const captured=preview(body,owner);if(captured)requests.set(key(owner,body.uuid),{owner,quote:captured});}}catch{/* Forward all requests unchanged. */}
    const result=nativeFetch(input,options);
    if(owner&&url?.origin===location.origin&&/^\/api\/(?:v2\/)?quotes(?:\/\d+)?$/.test(url.pathname)) {
      result.then(response=>{if(!response.ok)return;response.clone().json().then(quote=>{if(!Array.isArray(quote)&&quote?.uuid&&Array.isArray(quote.items))retain(quote,owner,false);}).catch(()=>{});},()=>{schedule();});
    }
    return result;
  };
  function button(action,context,uuid){const element=document.createElement('button');element.type='button';element.dataset.pdfAction=action;element.dataset.pdfContext=context;if(uuid)element.dataset.pdfUuid=uuid;element.className=action==='download'?'pri':'';element.innerHTML=(action==='download'?iconDownload:iconPrint)+(action==='download'?'Download PDF':'Print');return element;}
  function toolbar(target,model,context){
    const identity=key(model.owner,model.quote.uuid)+':'+(model.provisional?'provisional':model.quote.number);
    let bar=target.querySelector(':scope > .pdf-export-tools');if(bar?.dataset.pdfIdentity===identity)return;
    bar?.remove();bar=document.createElement('section');bar.className='pdf-export-tools noprint';bar.dataset.pdfIdentity=identity;
    const note=document.createElement('p');note.className=model.provisional?'pdf-provisional-note':'mut';note.textContent=model.provisional?'PROVISIONAL - quote number assigned after sync. This PDF uses the local engine preview until the server accepts the quote.':'Saved quotation '+model.quote.number+'. PDF amounts use the saved server values.';
    const actions=document.createElement('div');actions.className='row';actions.append(button('download',context,model.quote.uuid),button('print',context,model.quote.uuid));
    const status=document.createElement('p');status.className='pdf-export-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');bar.append(note,actions,status);target.append(bar);
  }
  function scan(){
    scheduled=false;const s=state(),owner=id(s?.user);if(owner!==actor){actor=owner;recent=null;activeUUID=null;lastMessage='';if(owner&&loadingOwner!==owner){loadingOwner=owner;restore(owner);}}
    if(!owner){for(const bar of document.querySelectorAll('.pdf-export-tools'))bar.remove();return;}
    for(const pending of s.outbox||[]){const capture=requests.get(key(owner,pending.uuid));if(capture&&!models.has(key(owner,pending.uuid)))retain(capture.quote,owner,true);}
    const success=$('#app .save-message.ok');
    if(success&&s.msg){
      const savedMessage=model=>[model.quote.header?.ref_no,model.quote.number].filter(Boolean).some(number=>s.msg.includes('Saved as '+number+' '));
      if(lastMessage!==s.msg){lastMessage=s.msg;activeUUID=null;}
      if(!activeUUID){const candidate=[...models.values()].filter(m=>m.owner===owner&&!m.provisional&&savedMessage(m)).at(-1)||(s.msg.includes('Saved on this device')?(s.outbox||[]).map(q=>models.get(key(owner,q.uuid))).filter(Boolean).at(-1):null);if(candidate)activeUUID=candidate.quote.uuid;}
      const fallback=recent&&((recent.provisional&&s.msg.includes('Saved on this device')&&(s.outbox||[]).some(q=>q.uuid===recent.quote.uuid))||(!recent.provisional&&savedMessage(recent)))?recent:null;
      const model=models.get(key(owner,activeUUID))||fallback;
      if(model&&canRead(model.quote,s.user)){
        const summary=success.closest('.quote-summary');let host=$('#app > .pdf-success-export');
        if(!host){host=document.createElement('section');host.className='card pdf-success-export noprint';const heading=document.createElement('h2');heading.textContent='Quotation ready';host.append(heading);summary.before(host);}
        toolbar(host,model,'success');
      }
    } else $('#app > .pdf-success-export')?.remove();
    if(s.tab==='history'){
      const target=$('#app .pending-notice');if(target){const queued=(s.outbox||[]).map(q=>models.get(key(owner,q.uuid))).filter(m=>m&&m.provisional&&canRead(m.quote,s.user));for(const model of queued){let item=target.querySelector(`[data-pdf-pending="${CSS.escape(model.quote.uuid)}"]`);if(!item){item=document.createElement('div');item.dataset.pdfPending=model.quote.uuid;target.append(item);}toolbar(item,model,'pending');}}
    }
  }
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(scan);}}
  new MutationObserver(schedule).observe($('#app'),{childList:true,subtree:true,characterData:true});
  new MutationObserver(schedule).observe($('#pend'),{childList:true,attributes:true,attributeFilter:['hidden']});
  async function authorized(model){
    const u=user(),owner=id(u);if(!model||model.owner!==owner||!canRead(model.quote,u))throw Error('You are not allowed to export this quotation.');
    const current=models.get(key(owner,model.quote.uuid))||model;
    if(current.provisional)return current;
    if(state().online){
      try{const fresh=await api('GET','/api/v2/quotes/'+current.quote.id);if(id(user())!==owner||!canRead(fresh,user()))throw Object.assign(Error('You are not allowed to export this quotation.'),{status:403});retain(fresh,owner,false);return {owner,quote:fresh,provisional:false};}
      catch(error){if(error.status||id(user())!==owner||!canRead(current.quote,user()))throw error;}
    }
    return current;
  }
  async function printQuote(model){
    const paper=document.createElement('article');paper.className='pdf-print-sheet';paper.innerHTML=QuotePDF.printHTML(model.quote,{provisional:model.provisional});
    document.querySelector('.pdf-print-sheet')?.remove();document.body.append(paper);document.body.classList.add('pdf-printing');
    const cleanup=()=>{document.body.classList.remove('pdf-printing');paper.remove();};
    try{const sources=[...new Set([...paper.querySelectorAll('image')].map(image=>image.getAttribute('href')))];await Promise.all(sources.map(source=>{const img=new Image();img.src=source;return img.decode();}));if(model.owner!==id(user())||!canRead(model.quote,user()))throw Error('You are not allowed to export this quotation.');window.addEventListener('afterprint',cleanup,{once:true});window.print();}catch(error){cleanup();throw error;}
  }
  document.addEventListener('click',async event=>{
    const target=event.target.closest('button[data-pdf-action]');if(!target||target.disabled)return;
    const container=target.closest('.pdf-export-tools')||$('#app'),status=container.querySelector('.pdf-export-status')||$('#pdf-status');
    const original=target.innerHTML;target.disabled=true;target.setAttribute('aria-busy','true');target.innerHTML=spinner+(target.dataset.pdfAction==='print'?'Preparing print…':'Preparing PDF…');if(status){status.textContent='';status.classList.remove('err');}
    try{
      const s=state(),owner=id(s?.user);let model;
      if(target.dataset.pdfContext==='view'){if(!s?.view||!canRead(s.view,s.user))throw Error('You are not allowed to export this quotation.');model={owner,quote:copy(s.view),provisional:false};}
      else model=models.get(key(owner,target.dataset.pdfUuid));
      model=await authorized(model);await new Promise(requestAnimationFrame);
      if(model.owner!==id(user())||!canRead(model.quote,user()))throw Error('You are not allowed to export this quotation.');
      if(target.dataset.pdfAction==='print')await printQuote(model);else QuotePDF.download(model.quote,{provisional:model.provisional});
      if(status)status.textContent=target.dataset.pdfAction==='print'?'Print document prepared.':'PDF downloaded'+(model.provisional?' — provisional until synced.':'.');
    }catch(error){if(status){status.classList.add('err');status.textContent=error.message||'Unable to export the quotation.';}}
    finally{target.innerHTML=original;target.disabled=false;target.removeAttribute('aria-busy');}
  });
  schedule();
})();
