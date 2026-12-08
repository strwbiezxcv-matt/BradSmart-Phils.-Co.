const E=require('./public/engine.js'), seed=require('./seed.json');
const P=(type,input)=>E.priceItem({type,input},seed.plates,{});
let fail=0; const eq=(name,got,exp,tol=1e-9)=>{const ok=Math.abs(got-exp)<=tol*Math.max(1,Math.abs(exp)); if(!ok)fail++; console.log(ok?'PASS':'FAIL',name,'got',got,'excel',exp)};
// ENCLOSURE sample: NEMA 12, 1100x2000x600, G.I. 2.0mm ga14, ENCLOSURE
let r=P('enclosure',{nema:'NEMA 12',w:1100,h:2000,d:600,plate:'G.I. 2.0mm ( ga # 14 )',kind:'ENCLOSURE'});
eq('ENC area',r.area,8737000); eq('ENC F36 grand',r.grand,35471.75782768073); eq('ENC F41',r.F41,81585.04300366569); eq('ENC selling F42',r.selling,116550.06143380814); eq('ENC K9',r.price,116555);
// PULLBOX sample
r=P('pullbox',{nema:'NEMA 1 ( SCREW TYPE COVER)',h:2200,w:300,d:250});
eq('PB area',r.area,2806800); eq('PB F36',r.subOther,4660.54548542596); eq('PB F44',r.selling,16846.531115193666); eq('PB K12',r.price,16850);
// SPECIAL FABRICATE sample
r=P('specialFab',{plate:'G.I. 1.5MM (16)',h:900,w:60});
eq('SF total C16',r.total,461.34987229239454); eq('SF C17',r.price,600);
// ACCESSORIES / BREAKER rule
eq('LINE ceil(154.1058*1.3,5)',P('line',{price:154.1058,qty:1}).unit,205);
// PANELBOARD sample: 15A-100A, NEMA 12, plate default, 1 cubicle, no breakers
r=P('panelboard',{rating:'15A-100A',nema:'NEMA 12',cubicles:1,voltage:230});
eq('PNL H',r.dims.H,350); eq('PNL W',r.dims.W,240); eq('PNL D',r.dims.D,90); eq('PNL area',r.area,498200); eq('PNL E45',r.fabrication,2402.97088);
eq('PNL E54 labor',r.labor,1119.5117865606019); eq('PNL markup',r.markup,419.8169199602257); eq('PNL E59',r.selling,8853.281985555781); eq('PNL L12',r.price,8855);
console.log(fail?`\n${fail} FAILED`:'\nALL MATCH');
process.exitCode=fail?1:0;
