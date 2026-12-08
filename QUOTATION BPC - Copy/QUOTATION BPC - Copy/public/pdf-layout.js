/* Local PDF 1.4 customer document renderer. Core-14 advance-width facts originate
   in Adobe's Core14 AFMs; Times facts were read from the installed pypdf QA data.
   No font program, external image, PDF library or network dependency is used. */
(function(root,factory){if(typeof module==='object')module.exports=factory();else root.QuotePDFLayout=factory();})(this,function(){
  'use strict';
  const TIMES = /* TIMES_METRICS */ [[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,250,333,408,500,500,833,778,180,333,333,500,564,250,333,250,278,500,500,500,500,500,500,500,500,500,500,278,278,564,564,564,444,921,722,667,667,722,611,556,722,722,333,389,722,611,889,722,722,556,722,667,556,611,722,722,944,722,722,611,333,278,333,469,500,333,444,500,444,500,444,333,500,500,278,278,500,278,778,500,500,500,500,333,389,278,500,500,722,500,500,444,480,200,480,541,0,500,0,333,500,444,1000,500,500,333,1000,556,333,889,0,611,0,0,333,333,444,444,350,500,1000,333,980,389,333,722,0,444,722,0,333,500,500,500,500,200,500,333,760,276,500,564,0,760,333,400,564,300,300,333,500,453,250,333,300,310,500,750,750,750,444,722,722,722,722,722,722,889,667,611,611,611,611,333,333,333,333,722,722,722,722,722,722,722,564,722,722,722,722,722,722,556,500,444,444,444,444,444,444,667,444,444,444,444,444,278,278,278,278,500,500,500,500,500,500,500,564,500,500,500,500,500,500,500,500],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,250,333,555,500,500,1000,833,278,333,333,500,570,250,333,250,278,500,500,500,500,500,500,500,500,500,500,333,333,570,570,570,500,930,722,667,722,722,667,611,778,778,389,500,778,667,944,722,778,611,778,722,556,667,722,722,1000,722,722,667,333,278,333,581,500,333,500,556,444,556,444,333,500,556,278,333,556,278,833,556,500,556,556,444,389,333,556,500,722,500,500,444,394,220,394,520,0,500,0,333,500,500,1000,500,500,333,1000,556,333,1000,0,667,0,0,333,333,500,500,350,500,1000,333,1000,389,333,722,0,444,722,0,333,500,500,500,500,220,500,333,747,300,500,570,0,747,333,400,570,300,300,333,556,540,250,333,300,330,500,750,750,750,500,722,722,722,722,722,722,1000,722,667,667,667,667,389,389,389,389,722,722,778,778,778,778,778,570,778,722,722,722,722,722,611,556,500,500,500,500,500,500,722,444,444,444,444,444,278,278,278,278,500,556,500,500,500,500,500,570,500,556,556,556,556,500,556,500],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,250,333,420,500,500,833,778,214,333,333,500,675,250,333,250,278,500,500,500,500,500,500,500,500,500,500,333,333,675,675,675,500,920,611,611,667,722,611,611,722,722,333,444,667,556,833,667,722,611,722,611,500,556,722,611,833,611,556,556,389,278,389,422,500,333,500,500,444,500,444,278,500,500,278,278,444,278,722,500,500,500,500,389,389,278,500,444,667,444,444,389,400,275,400,541,0,500,0,333,500,556,889,500,500,333,1000,500,333,944,0,556,0,0,333,333,556,556,350,500,889,333,980,389,333,667,0,389,556,0,389,500,500,500,500,275,500,333,760,276,500,675,0,760,333,400,675,300,300,333,500,523,250,333,300,310,500,750,750,750,500,611,611,611,611,611,611,889,667,611,611,611,611,333,333,333,333,722,667,722,722,722,722,722,675,722,722,722,722,722,556,611,500,500,500,500,500,500,500,667,444,444,444,444,444,278,278,278,278,500,500,500,500,500,500,500,675,500,500,500,500,500,444,500,444],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,250,389,555,500,500,833,778,278,333,333,500,570,250,333,250,278,500,500,500,500,500,500,500,500,500,500,333,333,570,570,570,500,832,667,667,667,722,667,667,722,778,389,500,667,611,889,722,722,611,722,667,556,611,722,667,889,667,611,611,333,278,333,570,500,333,500,500,444,500,444,333,500,556,278,278,500,278,778,556,500,500,500,389,389,278,556,444,667,500,444,389,348,220,348,570,0,500,0,333,500,500,1000,500,500,333,1000,556,333,944,0,611,0,0,333,333,500,500,350,500,1000,333,1000,389,333,722,0,389,611,0,389,500,500,500,500,220,500,333,747,266,500,606,0,747,333,400,570,300,300,333,576,500,250,333,300,300,500,750,750,750,500,667,667,667,667,667,667,944,667,667,667,667,667,389,389,389,389,722,722,722,722,722,722,722,570,722,722,722,722,722,611,611,500,500,500,500,500,500,500,722,444,444,444,444,444,278,278,278,278,500,556,500,500,500,500,500,570,500,556,556,556,556,444,500,444]];
  const currency=new Intl.NumberFormat('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
  const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function quoteDate(value){
    const date=String(value||'').slice(0,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return String(value||'');
    return new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
  }
  function image(value){
    if(!value)return null;
    if(value.mime!=='image/jpeg'||typeof value.data!=='string'||!Number.isInteger(value.width)||!Number.isInteger(value.height)||value.width<=0||value.height<=0)throw Error('Saved document images must be JPEG with valid dimensions.');
    const bytes=atob(value.data.replace(/^data:image\/jpeg;base64,/,''));
    if(bytes.charCodeAt(0)!==255||bytes.charCodeAt(1)!==216||bytes.charCodeAt(bytes.length-2)!==255||bytes.charCodeAt(bytes.length-1)!==217)throw Error('Saved document image is not a valid JPEG.');
    return {...value,bytes};
  }
  function build(q,h){
    const W=595.28,H=841.89,L=13,R=582.28,BOTTOM=801,wide=R-L,columns=[27,27,26,357.28,66,66];
    const starts=[L];for(const width of columns)starts.push(starts.at(-1)+width);
    const descX=starts[3],descW=columns[3],scheduleWidths=[49,20,56,24,39,35,33,101.28];
    const fonts=['Helvetica','Helvetica-Bold','Times-Roman','Times-Bold','Times-Italic'];
    const widths=[h.widths[0],h.widths[1],TIMES[0],TIMES[1],TIMES[2]],pages=[],pageKinds=[],svgPages=[];
    const fmt=n=>Number(n.toFixed(3)),ansi=h.ansi,escaped=h.escaped;
    let commands=[],svg=[],y=0,currentKind='items';
    const svgColor=value=>'rgb('+value.split(' ').map(n=>Number(n)*100+'%').join(' ')+')';
    const unicode=value=>new TextDecoder('windows-1252').decode(Uint8Array.from(value,ch=>ch.charCodeAt(0)));
    const measure=(value,size=7,font=0)=>[...ansi(value)].reduce((sum,ch)=>sum+(widths[font][ch.charCodeAt(0)]||widths[font][63]||500),0)*size/1000;
    function wrap(value,width,size=7,font=0){
      const clean=ansi(value).trim();if(!clean)return [];
      const lines=[];let current='';
      for(const word of clean.split(' ')){
        if(measure(word,size,font)>width){if(current){lines.push(current);current='';}for(const ch of word){if(current&&measure(current+ch,size,font)>width){lines.push(current);current='';}current+=ch;}}
        else if(current&&measure(current+' '+word,size,font)>width){lines.push(current);current=word;}else current+=(current?' ':'')+word;
      }
      if(current)lines.push(current);return lines;
    }
    function text(value,x,top,size=7,font=0,align='left',fill='0 0 0',boldItalic=false){
      const clean=ansi(value);if(align==='right')x-=measure(clean,size,font);if(align==='center')x-=measure(clean,size,font)/2;
      commands.push(`q BT /F${font+1} ${size} Tf ${fill} rg ${boldItalic?'0.16 w 2 Tr ':''}1 0 0 1 ${fmt(x)} ${fmt(H-top)} Tm (${escaped(clean)}) Tj ET Q`);
      svg.push(`<text x="${fmt(x)}" y="${fmt(top)}" font-family="${font>=2?'Times New Roman,Times,serif':'Arial,Helvetica,sans-serif'}" font-size="${size}" font-weight="${font===1||font===3||boldItalic?'bold':'normal'}" font-style="${font===4?'italic':'normal'}" fill="${svgColor(fill)}">${escapeHTML(unicode(clean))}</text>`);
    }
    function rect(x,top,width,height,fill){commands.push(`${fill} rg ${fmt(x)} ${fmt(H-top-height)} ${fmt(width)} ${fmt(height)} re f`);svg.push(`<rect x="${fmt(x)}" y="${fmt(top)}" width="${fmt(width)}" height="${fmt(height)}" fill="${svgColor(fill)}"/>`);}
    function border(x,top,width,height,weight=.35){commands.push(`0 0 0 RG ${weight} w ${fmt(x)} ${fmt(H-top-height)} ${fmt(width)} ${fmt(height)} re S`);svg.push(`<rect x="${fmt(x)}" y="${fmt(top)}" width="${fmt(width)}" height="${fmt(height)}" fill="none" stroke="#000" stroke-width="${weight}"/>`);}
    function line(x1,top1,x2,top2,weight=.35){commands.push(`0 0 0 RG ${weight} w ${fmt(x1)} ${fmt(H-top1)} m ${fmt(x2)} ${fmt(H-top2)} l S`);svg.push(`<path d="M${fmt(x1)} ${fmt(top1)} L${fmt(x2)} ${fmt(top2)}" fill="none" stroke="#000" stroke-width="${weight}"/>`);}
    function fitted(value,x,top,width,size=7,font=0,align='left'){const length=measure(value,size,font);text(value,x,top,length>width?Math.max(4,size*width/length):size,font,align);}
    function amount(value,x,top,width,size=7,bold=false){text('PHP',x+3,top,size-1,bold?1:0);text(value===0?'-':currency.format(value),x+width-4,top,size,bold?1:0,'right');}
    const uploaded=[];
    function savedImage(value,x,top,width,height){
      const img=image(value);if(!img)return;
      const index=uploaded.push(img)-1,scale=Math.min(width/img.width,height/img.height),drawW=img.width*scale,drawH=img.height*scale;
      commands.push(`q ${fmt(drawW)} 0 0 ${fmt(drawH)} ${fmt(x+(width-drawW)/2)} ${fmt(H-top-height+(height-drawH)/2)} cm /SavedImage${index} Do Q`);
      svg.push(`<image x="${fmt(x+(width-drawW)/2)}" y="${fmt(top+(height-drawH)/2)}" width="${fmt(drawW)}" height="${fmt(drawH)}" href="data:image/jpeg;base64,${escapeHTML(img.data.replace(/^data:image\/jpeg;base64,/,''))}"/>`);
    }
    function logo(top=17,width=300){
      const b=h.brand,scale=width/b.width,height=b.height*scale,x=(W-width)/2;
      commands.push(`q ${fmt(x)} ${fmt(H-top-height)} ${fmt(width)} ${fmt(height)} re W n ${fmt(b.imageWidth*scale)} 0 0 ${fmt(b.imageHeight*scale)} ${fmt(x-b.crop.x*scale)} ${fmt(H-top+b.crop.y*scale-b.imageHeight*scale)} cm /BrandLogo Do Q`);
      // Searchable accessible text for the raster wordmark, with no visual duplicate.
      commands.push(`q BT /F2 12 Tf 3 Tr 1 0 0 1 ${fmt(x)} ${fmt(H-top-height)} Tm (BradSmart Phils. Co.) Tj ET Q`);
      svg.push(`<svg class="pdf-print-logo" style="width:${fmt(width)}px;height:${fmt(height)}px;max-width:none;margin:0;display:inline" x="${fmt(x)}" y="${fmt(top)}" width="${fmt(width)}" height="${fmt(height)}" viewBox="${b.crop.x} ${b.crop.y} ${b.width} ${b.height}"><title>BradSmart Phils. Co.</title><image width="${b.imageWidth}" height="${b.imageHeight}" href="data:image/jpeg;base64,${b.jpeg}"/></svg>`);
      return top+height;
    }
    function brandHeader(){
      let top=logo(17,220);text(q.settings.tagline,W/2,top+7,7,4,'center');top+=8;
      for(const contact of q.settings.contacts){top+=6;text(contact,W/2,top,5.6,1,'center');}
      savedImage(q.settings.images.leftBadge,L,22,74,58);savedImage(q.settings.images.rightBadge,R-74,22,74,58);
      y=top+12;
    }
    function firstHeader(){
      brandHeader();text(quoteDate(q.date),L,y,8,1);
      const ref='REF. NO. : '+q.reference+(q.revision>0?'  Rev. '+q.revision:'');fitted(ref,449,y,133,8,1);y+=11;
      const names=wrap(q.client.toUpperCase(),374,9,3);for(const part of names){text(part,L,y,9,3);y+=10;}
      const metadata=[['Delivery Address',q.header.delivery_address||q.clientDetails.address],['Tin Number',q.clientDetails.tin],['Email Address',q.clientDetails.email],['Tel/No',q.clientDetails.tel],['Attn',q.header.attn],['Quotation of',q.header.quotation_of],['Project name',q.project]];
      let noteTop=y-7;
      for(const [label,value]of metadata){const values=wrap(value,280,6.7,0);text(label+' :',L,y,6.7,0);if(values.length){for(const [index,part]of values.entries())text(part,L+90,y+index*7.5,6.7);y+=Math.max(7,values.length*7.5);}else y+=7;}
      const noteLines=wrap(q.header.note,123,7,0),noteHeight=Math.max(38,18+noteLines.length*8);
      border(449,noteTop,133.28,noteHeight);text('NOTE :',454,noteTop+10,7,1);noteLines.forEach((part,index)=>text(part,454,noteTop+21+index*8,7));
      y=Math.max(y,noteTop+noteHeight)+8;
      if(q.provisional){text('PROVISIONAL - quote number assigned after sync',L,y,8,1,'left','0.65 0.05 0.05');y+=11;}
      text(q.settings.greeting,L,y,8,1);y+=11;
      for(const part of wrap(q.settings.introduction,wide,7,0)){text(part,L,y,7);y+=8;}
      y+=6;
      if(y+25>BOTTOM)throw Error('The quotation header and note are too long to fit on one PDF page. Shorten the header fields or note before exporting.');
    }
    function tableHeader(){
      rect(L,y,wide,25,'0.93 0.93 0.93');border(L,y,wide,25);
      for(const x of starts.slice(1,-1))line(x,y,x,y+25);
      ['ITEM','QTY','UNIT'].forEach((label,index)=>text(label,starts[index]+columns[index]/2,y+14,6.3,1,'center'));
      text('DESCRIPTION',descX+descW/2,y+8,6.6,1,'center');text('UNIT PRICE',starts[4]+33,y+14,6.3,1,'center');text('AMOUNT',starts[5]+33,y+14,6.3,1,'center');
      let x=descX;['MAIN/BRS','QTY','AT/AF','POLE','VOLTAGE','KAIC','TYPE','BREAKER'].forEach((label,index)=>{text(label,x+scheduleWidths[index]/2,y+21,5.8,1,'center');x+=scheduleWidths[index];});
      y+=25;
    }
    function pushPage(){if(commands.length){pages.push(commands);svgPages.push(svg);pageKinds.push(currentKind);}commands=[];svg=[];}
    function nextPage(kind='items'){
      pushPage();currentKind=kind;
      if(kind==='items'){let top=logo(15,220);text(q.reference+(q.revision>0?'  Rev. '+q.revision:''),R,top+14,7.5,1,'right');text(q.client,L,top+14,7.5,1);y=top+24;tableHeader();}
      else{text('REF. NO. : '+q.reference+(q.revision>0?'  Rev. '+q.revision:''),R,30,8,1,'right');text('Quotation - Terms & Conditions (continued)',L,47,8,3);y=61;}
      if(q.provisional){text('PROVISIONAL',R,12,7,1,'right','0.65 0.05 0.05');}
    }
    firstHeader();tableHeader();
    const blocks=[];
    for(const item of q.lines){
      const paragraph=wrap(item.specification.paragraph,descW-8,6.4,2),schedule=item.specification.schedule||[],designation=wrap(item.specification.designation,descW-8,8,3);
      const headerHeight=Math.max(1,designation.length)*8.6,paragraphHeight=paragraph.length*7.1;
      const blockHeight=Math.max(34,2+headerHeight+paragraphHeight+(schedule.length?9+schedule.length*9.1:0)+5);
      if(blockHeight>BOTTOM-105)throw Error('An item is too long to fit intact on one PDF page. Shorten its designation or specification.');
      if(y+blockHeight>BOTTOM)nextPage('items');
      const blockTop=y;
      border(L,y,wide,blockHeight);for(const x of starts.slice(1,-1))line(x,y,x,y+blockHeight);
      const middle=y+blockHeight/2+2;
      text(String(item.pos)+'.0',starts[0]+columns[0]/2,middle,7,0,'center');text(String(item.qty),starts[1]+columns[1]/2,middle,7,0,'center');fitted(item.itemUnit,starts[2]+columns[2]/2,middle,columns[2]-3,7,0,'center');
      amount(item.unit,starts[4],middle,columns[4]);amount(item.amount,starts[5],middle,columns[5]);
      let rowY=y+8.6;for(const part of designation){text(part,descX+4,rowY,8,3);rowY+=8.6;}
      if(!designation.length)rowY+=8.6;
      for(const part of paragraph){text(part,descX+4,rowY,6.4,2);rowY+=7.1;}
      if(schedule.length)rowY+=9;
      for(const row of schedule){
        let x=descX;const values=[row.group,row.qty,row.atf,row.pole,row.voltage,row.kaic,row.type,row.model];
        values.forEach((value,index)=>{fitted(value??'',index===0?x+3:x+scheduleWidths[index]/2,rowY,scheduleWidths[index]-4,6,0,index===0?'left':'center');x+=scheduleWidths[index];});rowY+=9.1;
      }
      blocks.push({pos:item.pos,page:pages.length+1,top:blockTop,height:blockHeight});y+=blockHeight;
    }
    if(y+70>BOTTOM)nextPage('items');
    const sumX=starts[4]-78,sumLabel=144,sumAmount=66,totalsTop=y;
    for(const [index,[label,value,fill]]of [['Total',q.subtotal,'1 0.86 0.89'],['Less Discount',q.discountAmount,'0.83 0.91 0.98'],['Grand Total',q.total,'1 1 0']].entries()){
      rect(sumX,y,sumLabel+sumAmount,13,fill);border(sumX,y,sumLabel+sumAmount,13);line(sumX+sumLabel,y,sumX+sumLabel,y+13);text(label,sumX+5,y+9,7,1);amount(value,sumX+sumLabel,y+9,sumAmount,7,true);y+=13;
    }
    border(L,totalsTop,sumX-L,39);line(L,totalsTop+13,sumX,totalsTop+13);line(L,totalsTop+26,sumX,totalsTop+26);
    fitted('Note : '+q.header.closing_note,(L+sumX)/2,totalsTop+22,sumX-L-8,7.5,1,'center');text(q.settings.vat_label,sumX-6,totalsTop+35,7.5,4,'right','0 0 0',true);y+=8;
    function sectionHeading(value){if(y+12>BOTTOM)nextPage('terms');text(value,L,y,5.52,3);y+=8;}
    sectionHeading('Quotation - Terms & Conditions');
    function term(value,{font=2,highlight=null}={}){
      const parts=wrap(value,wide-4,4.92,font),height=parts.length*6+.7;
      if(y+height>BOTTOM)nextPage('terms');
      for(const part of parts){if(highlight)rect(L-1,y-5,Math.min(wide,measure(part,4.92,font)+3),6.2,highlight);text(part,L,y,4.92,font);y+=6;}y+=.7;
    }
    q.terms.forEach((value,index)=>term(value,{font:index===0||index===2?3:2,highlight:index===0?'1 1 0':index===3?'0.82 0.91 0.98':null}));
    sectionHeading(q.settings.standards_heading);q.settings.standards.forEach(value=>term(value));
    const signatureHeight=116;
    if(y+signatureHeight>BOTTOM)nextPage('terms');
    text(q.settings.query_note,L,y,8,3);y+=13;
    const signatureTop=y,col=wide/4,signatureTableHeight=88;
    border(L,signatureTop,wide,signatureTableHeight);
    q.settings.signatures.forEach((signature,index)=>{
      const x=L+col*index;if(index)line(x,signatureTop,x,signatureTop+signatureTableHeight);
      const headings=wrap(signature.heading,col-8,6.6,1);headings.forEach((part,j)=>text(part,x+4,signatureTop+10+j*8,6.6,1));
      savedImage(signature.image,x+8,signatureTop+24,col-16,26);
      fitted(signature.name,x+col/2,signatureTop+60,col-8,7.2,index===3?4:3,'center');
      fitted(signature.title,x+col/2,signatureTop+71,col-8,7,2,'center');fitted(signature.contact,x+col/2,signatureTop+82,col-8,6.4,2,'center');
    });
    y+=signatureTableHeight+12;text(q.settings.form_code,R,y,6.5,0,'right');pushPage();
    for(let index=0;index<pages.length;index++){
      commands=pages[index];svg=svgPages[index];text('Page '+(index+1)+' of '+pages.length,R,824,7,0,'right');
    }
    const objects=[],add=value=>{objects.push(value);return objects.length;};
    const catalog=add(''),tree=add(''),fontIds=fonts.map(name=>add(`<< /Type /Font /Subtype /Type1 /BaseFont /${name} /Encoding /WinAnsiEncoding >>`));
    function imageObject(img){return add(`<< /Type /XObject /Subtype /Image /Width ${img.width} /Height ${img.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.bytes.length} >>\nstream\n${img.bytes}\nendstream`);}
    const brandId=imageObject({width:h.brand.imageWidth,height:h.brand.imageHeight,bytes:atob(h.brand.jpeg)}),imageIds=uploaded.map(imageObject),kids=[];
    const resources=`/Font << ${fontIds.map((id,i)=>'/F'+(i+1)+' '+id+' 0 R').join(' ')} >> /XObject << /BrandLogo ${brandId} 0 R ${imageIds.map((id,i)=>'/SavedImage'+i+' '+id+' 0 R').join(' ')} >>`;
    for(const content of pages){const stream=content.join('\n')+'\n',contentId=add(`<< /Length ${stream.length} >>\nstream\n${stream}endstream`);kids.push(add(`<< /Type /Page /Parent ${tree} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << ${resources} >> /Contents ${contentId} 0 R >>`));}
    objects[catalog-1]=`<< /Type /Catalog /Pages ${tree} 0 R >>`;objects[tree-1]=`<< /Type /Pages /Count ${kids.length} /Kids [${kids.map(id=>id+' 0 R').join(' ')}] >>`;
    const info=add(`<< /Title (${escaped('BradSmart Quotation '+q.reference)}) /Author (BradSmart Phils. Co.) /Producer (BradSmart local PDF writer) >>`);
    let document='%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';const offsets=[0];
    objects.forEach((object,index)=>{offsets.push(document.length);document+=(index+1)+' 0 obj\n'+object+'\nendobj\n';});
    const xref=document.length;document+='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n'+offsets.slice(1).map(offset=>String(offset).padStart(10,'0')+' 00000 n \n').join('');document+=`trailer\n<< /Size ${objects.length+1} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
    return {bytes:Uint8Array.from(document,ch=>ch.charCodeAt(0)),pageCount:pages.length,blocks,pageKinds,svgPages:svgPages.map(page=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W}pt" height="${H}pt" viewBox="0 0 ${W} ${H}" role="img" aria-label="Customer quotation page">${page.join('')}</svg>`)};
  }
  function html(q,h){
    const document=build(q,h);
    return `<style>@page{size:A4;margin:0}.pdf-print-sheet{margin:0!important;padding:0!important;background:#fff;color:#000}.pdf-print-sheet .doc-page{width:595.28pt;height:841.89pt;margin:0;padding:0;break-after:page;page-break-after:always;overflow:hidden}.pdf-print-sheet .doc-page:last-child{break-after:auto;page-break-after:auto}.pdf-print-sheet .doc-page>svg{display:block;width:595.28pt;height:841.89pt;max-width:none}.pdf-print-sheet svg.pdf-print-logo{display:inline;max-width:none;margin:0}.pdf-print-sheet svg text{white-space:pre}@media print{.pdf-print-sheet{-webkit-print-color-adjust:exact;print-color-adjust:exact}}</style>`+document.svgPages.map(page=>'<section class="doc-page">'+page+'</section>').join('');
  }
  return {build,html,quoteDate};
});
