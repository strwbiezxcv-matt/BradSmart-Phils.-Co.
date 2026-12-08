/* Workbook pricing engine. UMD: browser + Node.
   All rates live in cfg (admin-editable). Plates are looked up by FIRST name match, like Excel VLOOKUP(...,FALSE). */
(function (root, f) { typeof module === 'object' ? module.exports = f(require('./workbook-calculators.js'),require('./panel-standard.js')) : root.Engine = f(root.WorkbookCalculators,root.PanelStandard); })(this, function (WorkbookCalculators,PanelStandard) {
  const DEFAULT_CFG = {
    workbook: {}, // Admin overrides: { MCP: { D30: 0.8 }, CABLETRAY: { AG18: 1000 } }
    ceilStep: 5, vat: 1.3,                         // CEILING.MATH(x*1.3,5) on accessories/breakers/special fab
    sqmm2sqin: 0.001548, mm2in: 0.03936,
    enc: { markup: 0.5, overhead: 0.05, overheadMk: 0.12, commDiv: 0.7, sellDiv: 0.7, paint: 0.8, labourEnc: 0.6, labourTtc: 0.45,
           pushLock: 450, hingeBig: 250, hingeSmall: 100, floor: 1500, bigH: 2000, deprec: 550, cut: 20, bend: 20 },
    pb: { overhead: 0.03, overheadMk: 0.12, markup: 0.15, commDiv: 0.7, sellDiv: 0.7, paint: 0.8, hdg: 37, labourNema1: 0.25, labourOther: 0.4, rubber: 0.2, others: 0.15, cont: 0.05 },
    sf: { powder: 0.15, hdg: 35, labor: 250, punch: 42, bend: 2 },
    pnl: { commDiv: WorkbookCalculators.panelCommissionDivisor, sellDiv: 0.7, labor: 0.4, laborBig: 0.28, markupK: 0.15, paint: 0.8, rubber: 0.2, accMk: 1.15, ground: 401, extBus: 1500, cut: 20, bendQ: 21, bendU: 20, screws: 60, nameplate: 150, handle: 200, handleBig: 400, hinge: 80, hingeBig: 200, meter: { pm: 15000, mcb: 820, pt: 2500, wiring: 1500 } }
  };
  // panelboard sizing table (BRADSMART AS15:AX21): [rating, H(base,div), W(a,useJ21), D(extra), mainBus(base,div), branchBusCoef]
  const PB = [
    ['15A-100A',    [150, 70, 130, 2], [120, 1], [50, 40],     [200, 2], 150],
    ['125A-250A',   [200, 50, 130, 2], [120, 1], [40, 55],     [220, 2], 200],
    ['300A-400A',   [250, 50, 150, 2], [200, 1], [30, 55, 20], [220, 2], 240],
    ['500A-600A',   [300, 50, 170, 2], [250, 1], [50, 55, 20], [220, 2], 240],
    ['700A-1600A',  [500, 100, 300, 2], [300, 1], [100, 600],  [220, 1], 300],
    ['2000A-3200A', [500, 200, 400, 1], [400, 0], [250, 700],  [2000, 1], 500],
    ['4000A-6000A', [600, 200, 400, 1], [500, 0], [250, 700],  [2000, 1], 500]];
  const n = v => (v === '' || v == null || isNaN(v)) ? 0 : +v;
  const r15 = x => +x.toPrecision(15);
  const ceil = (x, s = 5) => Math.ceil(r15(x / s)) * s;             // Excel CEILING.MATH (positive numbers)
  const merge = (a, b) => { const o = Array.isArray(a) ? [...a] : { ...a }; for (const k in (b || {})) o[k] = (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k])) ? merge(a[k] || {}, b[k]) : b[k]; return o; };

  // Additive calculation details. Labels and row addresses follow the source
  // sheets; blank source cells are explicit0 and are not invented charges.
  const DETAIL_LABELS={
    ENCLOSURE:{14:'5 SIDES',15:'COVER',16:'CANOPY',17:'DEADFRONT',18:'TOTAL AREA(mm2)',19:'TOTAL AREA(in2)',20:'TOTAL WT(KGS)',21:'SUB TOTAL',22:'PAINT(in2)',23:'HOT DIPPED GALVANIZED',24:'SELFTAPPING SCREW',25:'PUSH LOCK (optional)',26:'HINGES',27:'RUBBER',28:'LABOR COST',29:'DEPRECIATION (SHAFTING)',30:'CUTTING',31:'BENDING',32:'BASEPLATE',33:'OTHERS (floor Mounting)',34:'CONTIGENCIES',35:'SUB TOTAL',36:'GRAND TOTAL',37:'OVERHEAD (.05)',38:'MARK UP(15-30%) (.05)',39:'SUB TOTAL',40:'COMMISSION 5% + 1%',41:'GRAND TOTAL (.90)',42:'SELLING'},
    PULLBOX:{17:'5 SIDES',18:'CANOPY',19:'COVER',20:'TOTAL AREA(mm2)',21:'TOTAL AREA(in2)',22:'TOTAL WT(KGS)',23:'SUB TOTAL',24:'PAINT(in2)',25:'HOT DIPPED GALVANIZED',26:'SELF TAPPING SCREW',27:'PUSH LOCK',28:'HINGES',29:'RUBBER',30:'LABOR COST',31:'DEPRECIATION',32:'CUTTING',33:'BENDING',34:'OTHERS',35:'CONTIGENCIES',36:'SUB TOTAL',37:'COST COMPUTATION',38:'GRAND TOTAL',39:'OVERHEAD',40:'MARK UP(15-30%)',41:'SUB TOTAL',42:'COMMISSION 5% + 1%',43:'GRAND TOTAL',44:'SELLING'}
  };
  function detailRows(sheet,start,end,amounts,quantities={},units={}) {
    return Array.from({length:end-start+1},(_,j)=>{const row=start+j,label=DETAIL_LABELS[sheet][row],material=sheet==='ENCLOSURE'?row<=21:row<=23,subtotal=/SUB TOTAL|GRAND TOTAL|OVERHEAD|MARK UP|COMMISSION|SELLING|COST COMPUTATION/.test(label);
      return {key:sheet+'!F'+row,label,cell:sheet+'!F'+row,qtyCell:sheet+'!D'+row,unitCell:sheet+'!E'+row,qty:n(quantities[row]),unit:n(units[row]),amount:n(amounts[row]),section:material?'materials':subtotal?'cost computation':'fabrication',kind:subtotal?'subtotal':'cost'};
    });
  }
  const extraLine=(sheet,cell,label,qty,unit,amount,kind='total',section='cost computation')=>({key:sheet+'!'+cell,label,cell:sheet+'!'+cell,qty:n(qty),unit:n(unit),amount:n(amount),kind,section});

  function mkDb(plates, cfg) {
    const c = merge(DEFAULT_CFG, cfg);
    const plate = (sheet, name, occurrence=0) => { const p = plates.filter(x => x.sheet === sheet && x.name === name)[occurrence]; if (!p) throw new Error('Unknown plate: ' + name); return { ...p, pmm2: p.price / p.pdiv, wmm2: p.wt / p.area }; };
    return { c, plate };
  }

  function specialFab(i, db) { const { c } = db; return (() => {
    const p = db.plate('SPECIAL', i.plate), a = n(i.h) * n(i.w), unit = a * p.pmm2, inch = c.sqmm2sqin * a, kg = p.wmm2 * a;
    const finish = /^B\.I\./.test(i.plate) ? 'HOT DIPPED GALVANIZED' : /^SUS/.test(i.plate) ? 'STAINLESS' : 'POWDER COATED';
    const fin = finish === 'POWDER COATED' ? inch * c.sf.powder : finish === 'HOT DIPPED GALVANIZED' ? kg * c.sf.hdg : 0;
    const total = unit + fin + c.sf.labor + (i.punches ?? 3) * c.sf.punch + (i.bends ?? 15) * c.sf.bend;
    const lines=[extraLine('SPECIAL FABRICATE','C8','TOTAL AREA MM2',1,a,a,'area','material geometry'),extraLine('SPECIAL FABRICATE','C9','UNIT COST',a,p.pmm2,unit,'cost','materials'),extraLine('SPECIAL FABRICATE','C10','TOTAL AREA INCH2',1,inch,inch,'area','material geometry'),extraLine('SPECIAL FABRICATE','C11','TOTAL WT(KGS)',1,kg,kg,'area','material geometry'),extraLine('SPECIAL FABRICATE','C12',finish,finish==='HOT DIPPED GALVANIZED'?kg:finish==='POWDER COATED'?inch:0,finish==='HOT DIPPED GALVANIZED'?c.sf.hdg:finish==='POWDER COATED'?c.sf.powder:0,fin,'cost','fabrication'),extraLine('SPECIAL FABRICATE','C13','LABOR',1,c.sf.labor,c.sf.labor,'cost','fabrication'),extraLine('SPECIAL FABRICATE','E14','PUNCHING',i.punches??3,c.sf.punch,(i.punches??3)*c.sf.punch,'cost','fabrication'),extraLine('SPECIAL FABRICATE','E15','BENDING',i.bends??15,c.sf.bend,(i.bends??15)*c.sf.bend,'cost','fabrication'),extraLine('SPECIAL FABRICATE','C16','TOTAL',0,0,total,'subtotal'),extraLine('SPECIAL FABRICATE','C16*1.3','Selling before rounding',total,c.vat,total*c.vat),extraLine('SPECIAL FABRICATE','C17','GRAND TOTAL',0,0,ceil(total*c.vat,c.ceilStep))];
    return { unit, finish, fin, total, price: ceil(total * c.vat, c.ceilStep),plate:p.name,lines }; })(); }

  function line(i, db) {                                             // ACCESSORIES / BREAKER line: CEILING(price*1.3,5)*qty
    const unit = ceil(n(i.price) * db.c.vat, db.c.ceilStep); return { unit, total: unit * n(i.qty ?? 1),lines:[extraLine('ACCESSORIES','E8','PRICE W/ VAT',1,n(i.price),n(i.price),'cost','materials'),extraLine('ACCESSORIES','E8*1.3','Selling before rounding',n(i.price),db.c.vat,n(i.price)*db.c.vat),extraLine('ACCESSORIES','F8','UNIT COST',1,unit,unit),extraLine('ACCESSORIES','G8','TOTAL COST',n(i.qty??1),unit,unit*n(i.qty??1))] };
  }

  function enclosure(i, db) {                                        // ENCLOSURE sheet
    const { c } = db, e = c.enc, W = n(i.w), H = n(i.h), D = n(i.d), t = i.nema, pl = db.plate('ENCLOSURE', i.plate);
    const hair = /^SUS304 (1\.5|2\.0)mm/.test(i.plate);              // H5 (circular ref in Excel; F22<>"" so branch = powder coat)
    const five = t === 'NEMA 1' ? H * (40 + D + W + D + 40) + 2 * (40 + D + 20) * (40 + W)
      : t === 'NEMA 3R' || t === 'NEMA 4X' ? H * (55 + D + W + D + 55) + (55 + D + 20) * (40 + W) : H * (55 + D + W + D + 55) + 2 * (55 + D + 20) * (40 + W);
    const cover = t === 'NEMA 1' ? (50 + W) * (40 + H) : (60 + W) * (50 + H);
    const canopy = (t === 'NEMA 3R' || t === 'NEMA 4X') ? (100 + D + 100 + 50 + 100) * (100 + W + 100) : 0;
    const area = five + cover + canopy, F18 = pl.pmm2 * area, in2 = c.sqmm2sqin * area, F21 = F18;
    const F22 = hair ? 0 : e.paint * in2, tall = H >= e.bigH, hingeN = tall ? 4 : 2;
    const F25 = e.pushLock * 2, F26 = hingeN * (tall ? e.hingeBig : e.hingeSmall), F27 = t === 'NEMA 1' ? 0 : (2 * W + 2 * H) * 0.2;
    const F28 = i.kind === 'TTC' ? F21 * e.labourTtc : F21 * e.labourEnc, F29 = 2 * e.deprec, F30 = 10 * e.cut, F31 = 10 * e.bend;
    const bpmm2 = i.kind === 'TTC' ? db.plate('ENCLOSURE', 'BACKBOARD').price / (1200 * 2400) : pl.pmm2, F32 = bpmm2 * W * H;
    const F33 = tall ? e.floor : 0, F34 = F33;                       // F34 repeats F33's formula in the workbook (E34 contingency unused)
    const F35 = F22 + F25 + F26 + F27 + F28 + F29 + F30 + F31 + F32 + F33 + F34, F36 = F35 + F21;
    const F38 = e.markup * F36, F37 = e.overhead * F36 + e.overheadMk * F38, F39 = F36 + F37 + F38, F41 = F39 / e.commDiv, F42 = F41 / e.sellDiv;
    const amounts={18:F18,21:F21,22:F22,25:F25,26:F26,27:F27,28:F28,29:F29,30:F30,31:F31,32:F32,33:F33,34:F34,35:F35,36:F36,37:F37,38:F38,39:F39,40:F41-F39,41:F41,42:F42};
    const quantities={14:five,15:cover,16:canopy,18:area,19:in2,20:pl.wmm2*area,22:in2,23:pl.wmm2*area,24:4,25:2,26:hingeN,27:2*W+2*H,28:1,29:2,30:10,31:10,32:W*H,33:1,34:1};
    const units={18:pl.pmm2,22:e.paint,23:37,24:2,25:e.pushLock,26:tall?e.hingeBig:e.hingeSmall,27:.2,28:F28,29:e.deprec,30:e.cut,31:e.bend,32:bpmm2,33:e.floor,34:.05*F21,42:e.sellDiv};
    const lines=detailRows('ENCLOSURE',14,42,amounts,quantities,units);if(i.kind==='TTC')lines.find(x=>x.cell==='ENCLOSURE!F32').label='BACKBOARD';lines.push({...extraLine('ENCLOSURE','F41:divisor','Commission divisor',F39,e.commDiv,F41,'divisor'),operandCell:'ENCLOSURE!F39',resultCell:'ENCLOSURE!F41'});lines.push(extraLine('ENCLOSURE','K9','Final rounded price',1,ceil(F42,c.ceilStep),ceil(F42,c.ceilStep)));
    return { area, in2, subMaterials: F21, subOther: F35, grand: F36, overhead: F37, markup: F38, commission: F41 - F39, F41, selling: F42, price: ceil(F42, c.ceilStep),plate:pl.name,lines };
  }

  function pullbox(i, db) {                                          // PULLBOX sheet
    const { c } = db, p = c.pb, H = n(i.h), W = n(i.w), D = n(i.d), t = i.nema, hinged = /HINGED/.test(t), n4x = /4X/.test(t), n12 = /NEMA 12/.test(t), n3 = /3R/.test(t), n1 = /NEMA 1 /.test(t);
    const plateName = i.plate || (n4x ? 'SUS304 1.5mm ( ga # 16 )' : 'G.I. 1.5mm ( ga # 16 )'), pl = db.plate('PULLBOX', plateName);
    const powder = !n4x && i.finish !== 'HOT DIPPED GALVANIZED FINISHED' ? true : false, hdg = i.finish === 'HOT DIPPED GALVANIZED FINISHED';
    const five = n1 ? (H * (40 + D + W + D + 40)) + (2 * (40 + D + 20) * (40 + W)) : n12 ? H * (55 + D + W + D + 55) + 2 * (55 + D + 20) * (40 + W) : H * (55 + D + W + D + 55) + (55 + D + 20) * (40 + W);
    // workbook K29 (NEMA1 screw) = ((W+D+D+40)*H)+((W+40)*(D+40)*2); K30 hinged NEMA1 = H*(40+D+W+D+40)+2*(40+D+20)*(40+W)
    const fiveX = t === 'NEMA 1 ( SCREW TYPE COVER)' ? ((W + D + D + 40) * H) + ((W + 40) * (D + 40) * 2) : five;
    const cover = n1 ? (hinged ? (50 + H) * (40 + W) : (40 + H) * (40 + W)) : (60 + H) * (50 + W);
    const canopy = (n3 || n4x) ? (100 + D + 100 + 50 + 100) * (100 + W + 100) : 0;
    const area = fiveX + cover + canopy, F20 = pl.pmm2 * area, in2 = db.c.sqmm2sqin * area, kg = pl.wmm2 * area, F23 = F20;
    // Approved source-fidelity correction: PULLBOX F24 charges paint only for
    // the powder-coated selection(H39). Default NEMA4X uses hairline(H41).
    const tall = H >= 2000, F24 = (!hdg && (!n4x || i.finish === 'POWDER COATED FINISHED')) ? p.paint * in2 : 0, F25 = hdg ? p.hdg * kg : 0;
    const F26 = (n1 && !hinged) || n12 && !hinged || n3 && !hinged || (n4x && !hinged) ? 4 * 8 : 0, F27 = hinged ? 200 : 0;
    const F28 = hinged ? (tall ? 4 * 250 : 2 * 100) : 0, F29 = (n1 ? 0 : (2 * H + 2 * W)) * p.rubber;
    const E30 = (n1 && !hinged) ? F23 * p.labourNema1 : F23 * p.labourOther, F30 = E30;
    const bigDim = H >= 2000 || W >= 2000, F34 = bigDim ? E30 * p.others : 0, F35 = bigDim ? p.cont * F23 : 0;
    const F36 = F24 + F25 + F26 + F27 + F28 + F29 + F30 + 200 + 200 + F34 + F35, F38 = F36 + F23, F40 = p.markup * F38;
    const F39 = p.overhead * F38 + p.overheadMk * F40, F41 = F38 + F39 + F40, F43 = F41 / p.commDiv, F44 = F43 / p.sellDiv;
    const amounts={20:F20,23:F23,24:F24,25:F25,26:F26,27:F27,28:F28,29:F29,30:F30,31:0,32:200,33:200,34:F34,35:F35,36:F36,38:F38,39:F39,40:F40,41:F41,42:F43-F41,43:F43,44:F44};
    const quantities={17:fiveX,18:canopy,19:cover,20:area,21:in2,22:kg,24:in2,25:kg,26:4,27:1,28:tall?4:2,29:n1?0:2*H+2*W,30:1,32:10,33:10,34:1,35:1};
    const units={20:pl.pmm2,24:p.paint,25:p.hdg,26:8,27:200,28:tall?250:100,29:p.rubber,30:E30,32:20,33:20,34:E30*p.others,35:p.cont*F23,40:p.markup,44:p.sellDiv};
    const lines=detailRows('PULLBOX',17,44,amounts,quantities,units);lines.push({...extraLine('PULLBOX','F43:divisor','Commission divisor',F41,p.commDiv,F43,'divisor'),operandCell:'PULLBOX!F41',resultCell:'PULLBOX!F43'});lines.push(extraLine('PULLBOX','K12','Final rounded price',1,ceil(F44,c.ceilStep),ceil(F44,c.ceilStep)));
    return { area, in2, kg, subMaterials: F23, subOther: F36, grand: F38, overhead: F39, markup: F40, F41, selling: F44, price: ceil(F44, c.ceilStep),plate:pl.name,lines };
  }

  // Presentation metadata only. Source addresses remain data for verification,
  // never customer text. Existing amounts and rounding are not recalculated.
  function calculationBreakdown(type, input, result, db) {
    if(type==='cabletray')return result.breakdown;
    const clean = label => String(label || '').replace(/\bMM2\b/gi,'mm²').replace(/\bIN(?:CH)?2\b/gi,'in²').replace(/\s*\(A[123]\)/g, '').replace(/\b(?:[A-Z]{1,3}!\s*)?[A-Z]{1,2}\d{1,3}\b/g, '').trim() || 'Cost';
    const sectionNames = {'material geometry':'Material areas',materials:'Materials',fabrication:'Fabrication','cost computation':'Price build-up','metering detail':'Metering detail','accessories detail':'Accessories detail','component prices':'Component prices','selected component':'Selected component',dimensions:'Size'};
    function convert(line) {
      const geometry=['area','dimension'].includes(line.kind) || /material geometry/.test(line.section);
      let quantity=line.qty,unit='',label=clean(line.label),unitCost=geometry?null:line.unit,amount=geometry?null:line.amount;
      if(geometry){quantity=line.kind==='dimension'?line.amount:line.qty===1?line.amount:line.qty;unit=line.kind==='dimension'?'mm':/INCH|IN2|in2/.test(line.label)?'in²':/WT|KGS/.test(line.label)?'kg':'mm²';}
      if(/AREA.*MM2/i.test(label))unit='mm²';else if(/PAINT|AREA.*IN2/i.test(label))unit='in²';else if(/CUTTING|BENDING|PUNCHING/i.test(label))unit='pts';else if(/RUBBER|BUSBAR/i.test(label))unit='mm';
      const note=line.error?'Unavailable source value':line.kind==='divisor'?'Divide the quantity by the divisor':amount===0?'Not charged':'';
      return {section:sectionNames[line.section]||clean(line.section),label,quantity,unit,unitCost,amount,note,source:line.cell,kind:geometry?'geometry':line.kind||'cost'};
    }
    let rows;
    if(type==='panelboard') {
      const grid=result.breakerGrid,source=result.profile,all=result.lines||[],byCell=address=>all.find(row=>row.cell===source+'!'+address);
      const fabricationSubtotal=source+'!'+(source==='SYNCHRONIZING'?'E46':'E45');
      rows=all.filter(row=>['dimensions','material geometry','materials','fabrication'].includes(row.section)||row.cell===fabricationSubtotal).map(row=>({...convert(row),...(row.cell===fabricationSubtotal?{section:'Fabrication',label:'Fabrication subtotal'}:{})}));
      const material=rows.find(row=>row.source===source+'!E23');
      if(material){material.label=result.plate+' plate';material.unit='mm²';material.quantity*=n(input.cubicles??1);if(result.plateSheetPrice>0)material.note='PHP '+result.plateSheetPrice.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2})+' per sheet';}
      // Source row quantities are per cubicle except where Excel already multiplies
      // them. The authoritative workbook amount is always retained, including zeros.
      for(const row of rows)if(row.section==='Fabrication'&&row.amount&&row.unitCost&&row.quantity&&Math.abs(row.quantity*row.unitCost-row.amount)>1e-9)row.note='Workbook amount includes the selected cubicles';
      const breakers=[grid.main,...grid.branches].filter(row=>row.model);
      const busbarDetails=new Map(result.busbarDetails.map(detail=>[detail.row,detail]));
      const format=(value,digits=2)=>Number(value).toLocaleString('en-PH',{maximumFractionDigits:digits,minimumFractionDigits:digits});
      const compact=value=>format(value).replace(/0+$/,'').replace(/\.$/,'');
      for(const [section,field,unitField,total]of [['Breakers','totalBreakers','net',result.breakers],['Busbar per breaker','subtotalBusbar','busbar',result.busbar],['Lugs per breaker','subtotalLugs','lugs',result.lugs]]) {
        if(field==='subtotalBusbar'&&result.busbarMethod==='standard')rows.push({section,label:'Layers',quantity:null,unit:'',unitCost:null,amount:null,note:result.branchCount+' breakers = '+result.layers+' layers',source:'',kind:'geometry'});
        for(const row of breakers){
          const isBusbar=field==='subtotalBusbar',detail=isBusbar?busbarDetails.get(row.row):null,main=row.group!=='BRANCHES';
          let label=(main?'Main ':'Branch ')+row.model;
          let note=isBusbar?'Busbar length includes pole, width, rating and '+row.qty+' CB PCS':!row.qty?'Not included in the price':'';
          let quantity=isBusbar?(row.busbar?row.subtotalBusbar/row.busbar:0):row.qty;
          if(detail){
            label=main?'Main busbar – '+detail.model:detail.model+' × '+detail.qty;
            quantity=detail.length===null?null:detail.length*detail.qty;
            const size=detail.busbarSize?detail.busbarSize.replace(/\s*x\s*/gi,' × ')+' mm':'N/A';
            const sizeNote='Busbar size '+size+'. ';
            if(detail.method==='legacy')note=sizeNote+PanelStandard.fallbackNote;
            else {
              const rate='PHP '+format(detail.rate,Math.max(2,String(detail.rate).split('.')[1]?.length||0))+' per mm';
              const length=compact(detail.length)+' mm';
              const {breaker_to_breaker,lugs_termination,bending,contingency,last_branch_extension,main_to_branches}=detail.source;
              const formula=main
                ?'('+compact(detail.width)+' mm × '+result.layers+' layers + '+last_branch_extension+' mm end extension + '+main_to_branches+' mm main-to-branch) × '+detail.pole+' poles = '+format(detail.length)+' mm'
                :breaker_to_breaker+' mm breaker spacing + '+lugs_termination+' mm lug termination + '+bending+' mm bending + '+contingency+' mm contingency = '+length;
              note=sizeNote+formula+'. '+format(detail.length)+' mm × '+rate+(main?'':' × '+detail.qty)+' = PHP '+format(detail.amount);
            }
          }
          rows.push({section,label,quantity,unit:isBusbar?'mm':'CB PCS',unitCost:row[unitField],amount:row[field],note,source:source+'!'+({totalBreakers:'T',subtotalBusbar:'U',subtotalLugs:'V'}[field])+row.row,kind:'cost'});
        }
        rows.push({section,label:section==='Breakers'?'Total breakers':section==='Lugs per breaker'?'Lugs total':'Busbar total',quantity:null,unit:'',unitCost:null,amount:total,note:'',source:source+'!'+({totalBreakers:'E48',subtotalBusbar:'E50',subtotalLugs:'E49'}[field]),kind:'subtotal'});
      }
      rows.push(...all.filter(row=>['metering detail','accessories detail'].includes(row.section)).map(line=>{
        const row=convert(line);
        if(line.customAccessory){row.label=line.label;row.unit='pcs';}
        return row;
      }));
      rows.push(...all.filter(row=>row.section==='cost computation'&&row.cell!==fabricationSubtotal&&!/:divisor$|!L12$/.test(row.cell)).map(convert));
      const enclosureTotal=rows.find(row=>row.source===source+'!'+(source==='SYNCHRONIZING'?'E48':'E47'));if(enclosureTotal)enclosureTotal.label='Materials and fabrication';
      if(source==='BRADSMART'&&(input.panelType||'PANELBOARD')==='PANELBOARD') {
        const cubicles=n(input.cubicles??1);
        const hinge=rows.find(row=>row.source==='BRADSMART!E43');
        if(hinge&&['swing','screw'].includes(input.hingeType)){
          hinge.label=input.hingeType==='swing'?'Swing type hinges':'Screw type hinges';
          hinge.unit='pcs';
          hinge.note=(input.hingeType==='swing'?4:2)+' per cubicle';
        }
        for(const [address,label,perCubicle]of [['E32','Ground busbar',true],['E33','Neutral busbar',true],['E34','Common busbar',false]]){
          const row=rows.find(row=>row.source==='BRADSMART!'+address);
          if(!row)continue;
          row.label=label;
          row.unit='mm';
          if(perCubicle)row.quantity*=cubicles;
          if(Math.abs(row.quantity*row.unitCost-row.amount)<1e-9){
            if(address==='E34'&&cubicles===1)row.note='Common busbar applies to multiple cubicles';
            else if(!grid.main.model)row.note='Select a main breaker to calculate the unit rate';
            else if(row.amount){
              const rate=Number(row.unitCost.toPrecision(12)).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:12});
              const basis=address==='E32'?'half the main breaker rate':address==='E33'?'main breaker rate':'main breaker rate multiplied by '+grid.main.pole+' poles';
              row.note='PHP '+rate+' per mm ('+basis+')';
            }
          }
        }
        const accessoriesSubtotal=rows.find(row=>row.source==='BRADSMART!E106');
        if(accessoriesSubtotal){accessoriesSubtotal.label='Additional accessories subtotal';accessoriesSubtotal.kind='subtotal';}
        const labor=rows.find(row=>row.source==='BRADSMART!E54');
        // BRADSMART AY15:AY21: =0.4*(E47+E50), for every rating.
        if(labor){labor.label='Cost of labor (× 0.40)';labor.quantity=n(result.cells.E47)+result.busbar;labor.unitCost=0.4;}
        // BRADSMART AZ15:AZ21: 0.15*E47+0.15*(E48+E49+E50).
        const markup=rows.find(row=>row.source==='BRADSMART!E55');if(markup){markup.label='Mark-up (× 0.15)';markup.quantity=n(result.cells.E47)+result.breakers+result.lugs+result.busbar;markup.unitCost=0.15;}
      }
      const divisor=all.find(row=>row.kind==='divisor');
      if(divisor){const row=rows.find(row=>row.source===divisor.resultCell);if(row){row.label='Total divided by '+divisor.unit;row.quantity=divisor.qty;row.unitCost=divisor.unit;row.kind='divisor';row.note='Divide the quantity by the divisor';}}
      const selling=rows.find(row=>row.source===source+'!'+(source==='SYNCHRONIZING'?'E60':'E59'));
      if(selling){const original=byCell(source==='SYNCHRONIZING'?'E60':'E59');selling.label='Selling price before rounding';selling.quantity=n(result.cells[source==='SYNCHRONIZING'?'E59':'E58']);selling.kind='divisor';selling.note='Previous total divided by '+(original?.unit||db.c.pnl.sellDiv);}
    } else {
      rows=(result.lines||[]).map(convert);
      // Enclosure/pull-box geometry lives in the quantity column of source rows.
      if(type==='enclosure'||type==='pullbox'){
        const start=type==='enclosure'?14:17,end=type==='enclosure'?20:22,materialRow=type==='enclosure'?18:20;
        for(const row of rows){const index=Number(row.source.match(/F(\d+)$/)?.[1]);if(index>=start&&index<=end&&index!==materialRow){row.amount=null;row.unitCost=null;row.kind='geometry';row.unit=/IN2/i.test(row.label)?'in²':/WT|KGS/.test(row.label)?'kg':'mm²';}}
        const material=rows.find(row=>row.source.endsWith('!F'+materialRow));if(material){material.label=(result.plate||input.plate||'Selected plate')+' plate';material.unit='mm²';}
      }
      if(type==='specialFab'){const material=rows.find(row=>row.source==='SPECIAL FABRICATE!C9');if(material){material.label=input.plate+' plate';material.unit='mm²';}}
      if(type==='line')rows=rows.filter(row=>!row.source.endsWith('!G8'));
    }
    rows=rows.filter(row=>row.kind!=='total'||row.amount!==(result.price??result.unit));
    rows.push({section:'Price build-up',label:'Final selling price (rounded up to the next PHP '+db.c.ceilStep+')',quantity:1,unit:'',unitCost:null,amount:result.price??result.unit,note:'Unit price for one '+(type==='panelboard'?'panel':'item'),source:type==='panelboard'?result.profile+'!L12':(result.lines||[]).findLast(row=>row.kind==='total')?.cell||'',kind:'total'});
    return rows;
  }
  const calculators = { enclosure, pullbox, specialFab, panelboard: WorkbookCalculators.panelboard, cabletray: WorkbookCalculators.cabletray, breakerBusbar: WorkbookCalculators.breakerBusbar, line };
  const calc=Object.fromEntries(Object.entries(calculators).map(([type,calculator])=>[type,(input,db)=>{const result=calculator(input,db);return {...result,breakdown:calculationBreakdown(type,input,result,db)};} ]));
  function priceItem(item, plates, cfg) { const db = mkDb(plates, cfg); if (!calc[item.type]) throw new Error('Unknown item type ' + item.type); const r = calc[item.type](item.input, db); return r; }
  return { DEFAULT_CFG, PB, ceil, priceItem, calc, mkDb, workbook: WorkbookCalculators, VERSION: '2.5.0', PANEL_SIZE_VERSION: '1.0.0' };
});
