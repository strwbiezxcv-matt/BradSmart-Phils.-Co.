/* Pricing engine - replicates playground_sample.xlsx formulas. UMD: browser + Node.
   All rates live in cfg (admin-editable). Plates are looked up by FIRST name match, like Excel VLOOKUP(...,FALSE). */
(function (root, f) { typeof module === 'object' ? module.exports = f(require('./workbook-calculators.js')) : root.Engine = f(root.WorkbookCalculators); })(this, function (WorkbookCalculators) {
  const DEFAULT_CFG = {
    workbook: {}, // Admin overrides: { MCP: { D30: 0.8 }, CABLETRAY: { AG18: 1000 } }
    ceilStep: 5, vat: 1.3,                         // CEILING.MATH(x*1.3,5) on accessories/breakers/special fab
    sqmm2sqin: 0.001548, mm2in: 0.03936,
    enc: { markup: 0.5, overhead: 0.05, overheadMk: 0.12, commDiv: 0.7, sellDiv: 0.7, paint: 0.8, labourEnc: 0.6, labourTtc: 0.45,
           pushLock: 450, hingeBig: 250, hingeSmall: 100, floor: 1500, bigH: 2000, deprec: 550, cut: 20, bend: 20 },
    pb: { overhead: 0.03, overheadMk: 0.12, markup: 0.15, commDiv: 0.7, sellDiv: 0.7, paint: 0.8, hdg: 37, labourNema1: 0.25, labourOther: 0.4, rubber: 0.2, others: 0.15, cont: 0.05 },
    sf: { powder: 0.15, hdg: 35, labor: 250, punch: 42, bend: 2 },
    pnl: { commDiv: 0.75, sellDiv: 0.7, labor: 0.4, laborBig: 0.28, markupK: 0.15, paint: 0.8, rubber: 0.2, accMk: 1.15, ground: 401, extBus: 1500, cut: 20, bendQ: 21, bendU: 20, screws: 60, nameplate: 150, handle: 200, handleBig: 400, hinge: 80, hingeBig: 200, meter: { pm: 15000, mcb: 820, pt: 2500, wiring: 1500 } }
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

  function mkDb(plates, cfg) {
    const c = merge(DEFAULT_CFG, cfg);
    const plate = (sheet, name) => { const p = plates.find(x => x.sheet === sheet && x.name === name); if (!p) throw new Error('Unknown plate: ' + name); return { ...p, pmm2: p.price / p.pdiv, wmm2: p.wt / p.area }; };
    return { c, plate };
  }

  function specialFab(i, db) { const { c } = db; return (() => {
    const p = db.plate('SPECIAL', i.plate), a = n(i.h) * n(i.w), unit = a * p.pmm2, inch = c.sqmm2sqin * a, kg = p.wmm2 * a;
    const finish = /^B\.I\./.test(i.plate) ? 'HOT DIPPED GALVANIZED' : /^SUS/.test(i.plate) ? 'STAINLESS' : 'POWDER COATED';
    const fin = finish === 'POWDER COATED' ? inch * c.sf.powder : finish === 'HOT DIPPED GALVANIZED' ? kg * c.sf.hdg : 0;
    const total = unit + fin + c.sf.labor + (i.punches ?? 3) * c.sf.punch + (i.bends ?? 15) * c.sf.bend;
    return { unit, finish, fin, total, price: ceil(total * c.vat, c.ceilStep) }; })(); }

  function line(i, db) {                                             // ACCESSORIES / BREAKER line: CEILING(price*1.3,5)*qty
    const unit = ceil(n(i.price) * db.c.vat, db.c.ceilStep); return { unit, total: unit * n(i.qty ?? 1) };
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
    return { area, in2, subMaterials: F21, subOther: F35, grand: F36, overhead: F37, markup: F38, commission: F41 - F39, F41, selling: F42, price: ceil(F42, c.ceilStep) };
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
    const tall = H >= 2000, F24 = (!hdg) ? p.paint * in2 : 0, F25 = hdg ? p.hdg * kg : 0;
    const F26 = (n1 && !hinged) || n12 && !hinged || n3 && !hinged || (n4x && !hinged) ? 4 * 8 : 0, F27 = hinged ? 200 : 0;
    const F28 = hinged ? (tall ? 4 * 250 : 2 * 100) : 0, F29 = (n1 ? 0 : (2 * H + 2 * W)) * p.rubber;
    const E30 = (n1 && !hinged) ? F23 * p.labourNema1 : F23 * p.labourOther, F30 = E30;
    const bigDim = H >= 2000 || W >= 2000, F34 = bigDim ? E30 * p.others : 0, F35 = bigDim ? p.cont * F23 : 0;
    const F36 = F24 + F25 + F26 + F27 + F28 + F29 + F30 + 200 + 200 + F34 + F35, F38 = F36 + F23, F40 = p.markup * F38;
    const F39 = p.overhead * F38 + p.overheadMk * F40, F41 = F38 + F39 + F40, F43 = F41 / p.commDiv, F44 = F43 / p.sellDiv;
    return { area, in2, kg, subMaterials: F23, subOther: F36, grand: F38, overhead: F39, markup: F40, F41, selling: F44, price: ceil(F44, c.ceilStep) };
  }

  const calc = { enclosure, pullbox, specialFab, panelboard: WorkbookCalculators.panelboard, cabletray: WorkbookCalculators.cabletray, breakerBusbar: WorkbookCalculators.breakerBusbar, line };
  function priceItem(item, plates, cfg) { const db = mkDb(plates, cfg); if (!calc[item.type]) throw new Error('Unknown item type ' + item.type); const r = calc[item.type](item.input, db); return r; }
  return { DEFAULT_CFG, PB, ceil, priceItem, calc, mkDb, workbook: WorkbookCalculators, VERSION: '2.0.0', PANEL_SIZE_VERSION: '1.0.0' };
});
