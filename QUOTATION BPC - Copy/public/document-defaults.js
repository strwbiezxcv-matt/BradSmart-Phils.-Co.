/* Customer document text transcribed from BPC2026 - J439, supplied by the user.
   These are document defaults, never pricing inputs. No partner/signature art is bundled. */
(function(root,factory){if(typeof module==='object')module.exports=factory();else root.DocumentDefaults=factory();})(this,function(){
  'use strict';
  const DELIVERY_TEXT=deliveryClause(15);
  const DEFAULT_HEADER=Object.freeze({attn:'',delivery_address:'',quotation_of:'',note:'',delivery_date:'',delivery_text:DELIVERY_TEXT,validity_days:5,closing_note:'One Year Warranty / Supply Only'});
  const DEFAULTS=Object.freeze({
    tagline:'Panel Board Manufacturer, Electrical Supply, Contractor & Advertising',
    contacts:[
      'Plant & Office: #973 Maligaya St, Brgy. Santa Cruz, Sta. Maria, Bulacan 3022',
      'Cell: 0997-670-5053 * 0919-000-5012',
      'Email add: bradsmartphils@gmail.com VAT No: 010-275-926-000',
      'https://www.ibradsmartphilsco.com'
    ],
    greeting:"Sir/Ma'am:",
    introduction:'We will be happy to supply any further information you may need and trust that you call on us to fill your order.',
    terms:[
      '1. Price Validity: This quotation is valid for {validity_words} ({validity_days}) days from the date of issue.',
      '2. Payment Terms: 50% advance upon purchase order, 50% upon delivery, unless otherwise agreed in writing.',
      '3. Payment Details: All payments must be deposited to: Bradsmart Phils Co. BDO Account No.: 0040-7801-7397',
      '4. Delivery Timeline: {delivery_text}',
      '5. Taxes & Duties: GST and other applicable taxes shall be charged extra, in accordance with government regulations.',
      '6. Scope of Supply: Includes panel fabrication, internal wiring, and testing. Site installation is excluded, unless explicitly stated.',
      '7. Warranty: (12) month warranty from the date of delivery, covering manufacturing defects only.',
      '8. Inspection & Testing: Final inspection and standard routine tests shall be conducted at our premises prior to dispatch.',
      '9. Freight & Packing: a. Packaging is included. / b. Freight and transit insurance are the responsibility of the buyer.',
      '10. Cancellation Policy: a. Within 3 days of purchase order: 10% of the total order value. b. If materials have been procured or fabrication has started: 30% to 70%, depending on incurred costs. c. If production is complete or ready for delivery: up to 100% of the order value. These charges are based on Articles 1170 and 2201 of the Civil Code of the Philippines and represent actual incurred costs and damages.',
      '11. Ownership: All products remain the property of Bradsmart Phils Co. until full payment is received.',
      '12. Dispute Resolution: Any dispute arising shall be subject to the jurisdiction of Quezon City and Sta. Maria, Bulacan.'
    ],
    standards_heading:'Technical Standards & Compliance',
    standards:[
      'A. Compliance: All fabrication and wiring shall conform to the National Electrical Code (NEC) and Philippine Electrical Code (PEC), where applicable.',
      'B. Components: Only standard and approved components from reputable manufacturers will be used, in compliance with IEC/NEC/PEC standards.',
      'C. Safety: All panels are designed with proper spacing, earthing, and fault protection per NEC/PEC guidelines, ensuring operational and personnel safety.',
      'D. Drawings & Documentation: Electrical schematics and general arrangement (GA) drawings shall be provided upon request or with delivery, aligned with NEC/PEC standards.',
      'E. Testing: An electrical contractor is required to conduct a final testing and inspection protocol prior to commissioning the panel.'
    ],
    query_note:'Any further queries please do not hesitate to call us.',
    vat_label:'VAT EXCLUSIVE :',
    signatures:[
      {heading:'PREPARED & APPROVED : ESTIMATE DEPT.',name:'John Bert B. Bellosillo',title:'Sales Estimator',contact:'Contact Details: 0955-098-2427',image:null},
      {heading:'APPROVED :',name:'John Bert B. Bellosillo',title:'Sales Estimator',contact:'Contact Details: 0955-098-2427',image:null},
      {heading:'NOTED BY :',name:'Engr. Sophia P. Arpilleda',title:'Finance Officer',contact:'Cell No: 0977-899-0016',image:null},
      {heading:'CONFORMED BY:',name:'Authorized Name & Signature',title:'',contact:'',image:null}
    ],
    form_code:'BPC-SALES26 - F001',
    images:{leftBadge:null,rightBadge:null}
  });
  const clone=value=>JSON.parse(JSON.stringify(value));
  function settings(value){
    const out=clone(DEFAULTS);if(!value||typeof value!=='object'||Array.isArray(value))return out;
    for(const key of Object.keys(out))if(Object.hasOwn(value,key))out[key]=clone(value[key]);
    out.images={...clone(DEFAULTS.images),...(out.images||{})};
    if(!Array.isArray(out.signatures))out.signatures=clone(DEFAULTS.signatures);
    out.signatures=DEFAULTS.signatures.map((s,index)=>({...clone(s),...(out.signatures[index]||{})}));
    return out;
  }
  function words(n){
    const small=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
    n=Number(n);if(!Number.isInteger(n)||n<0||n>9999)return String(n);
    if(n<20)return small[n];if(n<100)return ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'][Math.floor(n/10)]+(n%10?'-'+small[n%10]:'');
    if(n<1000)return small[Math.floor(n/100)]+' hundred'+(n%100?' '+words(n%100):'');
    return small[Math.floor(n/1000)]+' thousand'+(n%1000?' '+words(n%1000):'');
  }
  const millisecondsPerDay=86400000;
  function calendarDay(value){
    if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return null;
    const date=new Date(value+'T00:00:00Z');
    return Number.isFinite(+date)&&date.toISOString().slice(0,10)===value?date:null;
  }
  function businessDaysBetween(start,end){
    const from=calendarDay(start),to=calendarDay(end);
    if(!from||!to||to<from)return null;
    const days=(to-from)/millisecondsPerDay;
    let weekdays=Math.floor(days/7)*5;
    for(let offset=1;offset<=days%7;offset++){
      const weekday=(from.getUTCDay()+offset)%7;
      if(weekday>=1&&weekday<=5)weekdays++;
    }
    return weekdays;
  }
  function deliveryClause(days){
    const label=words(days);
    const count=label.charAt(0).toUpperCase()+label.slice(1)+' ('+days+')';
    return 'Delivery shall be made within '+count+' working '+(days===1?'day':'days')+' from the date of purchase order and receipt of advance payment.';
  }
  function deliveryTimeline(header={},saved=false){
    if(saved&&header.delivery_clause)return header.delivery_clause;
    const days=businessDaysBetween(header.quote_date,header.delivery_date);
    if(days===null)return header.delivery_text??DEFAULT_HEADER.delivery_text;
    if(!saved)return deliveryClause(days);
    const date=new Intl.DateTimeFormat('en-US',{dateStyle:'long',timeZone:'UTC'}).format(calendarDay(header.delivery_date));
    return 'Expected delivery on '+date+' ('+days+' working '+(days===1?'day':'days')+' from the quotation date).';
  }
  const formatReference=(year,sequence)=>String(year).padStart(4,'0')+'-'+String(sequence).padStart(3,'0');
  function termsFor(header={},value,saved=false){
    const cfg=settings(value),days=header.validity_days??DEFAULT_HEADER.validity_days;
    const delivery=deliveryTimeline(header,saved);
    return cfg.terms.map(term=>String(term).replaceAll('{validity_days}',String(days)).replaceAll('{validity_words}',words(days)).replaceAll('{delivery_text}',delivery));
  }
  return {DEFAULTS,DEFAULT_HEADER,DELIVERY_TEXT,settings,termsFor,words,businessDaysBetween,deliveryClause,deliveryTimeline,formatReference};
});
