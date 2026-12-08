const fs=require('node:fs'),E=require('../public/engine'),D=E.workbook.Data.sheets.CABLETRAY.cells;
const base={...E.workbook.cableDefaults(),size:{}},choices=E.workbook.cableChoices();
const reps=['G.I. 1.5mm ( ga # 16 )','B.I. 1.5mm ( ga # 16 )','SUS304 1.5mm ( ga # 16 )'];
const finishes=choices.finish,materials=[];
for(const finish of finishes)for(const plate of reps)if(E.workbook.cableChoices({...base,finish}).plate.includes(plate))materials.push({finish,plate});
const breaks=Array.from({length:25},(_,j)=>D['Q'+(107+j)].v),widths=[...new Set(breaks.flatMap(w=>[w-1,w,w+1]))];
const cases=[],seen=new Set();
function add(input,label){const key=JSON.stringify(input);if(!seen.has(key)){seen.add(key);cases.push({kind:'cable',id:'CABLE|'+label+'|'+cases.length,input});}}
const full=process.argv.includes('--cartesian');
if(full)throw Error('Use tools/cable-cartesian-plan.js then tools/run-cable-cartesian.js for the bounded-memory full Cartesian oracle.');
for(const product of choices.product)for(const shape of choices.shape)for(const material of materials)for(const cover of choices.cover)for(const separator of choices.separator)for(const construction of choices.construction)for(const stopper of choices.stopper)for(const batchQty of [1,3]){
 const input={...base,product,shape,...material,cover,separator,construction,stopper,batchQty};
 if(full){for(const w of widths)for(const h of [50,175.5])for(const length of [1200,3000.5])add({...input,w,h,size:{length}},'cartesian');}
 else add(input,'options');
}
if(!full)for(const product of choices.product)for(const shape of choices.shape)for(const w of widths)for(const [h,length,batchQty]of [[50,1200,1],[175.5,3000.5,3]])add({...base,product,shape,w,h,size:{length},batchQty},'threshold');
// Known workbook #N/A and scalar-zero price entries remain explicit error/zero fixtures.
for(const finish of finishes)for(const plate of E.workbook.cableChoices({...base,finish}).plate)add({...base,finish,plate},'plate');
fs.writeFileSync('fixtures/cable-inputs.json',JSON.stringify(cases));
fs.writeFileSync('improvement-delivery/cable-smoke.json',JSON.stringify(cases.filter((_,j)=>j<100)));
fs.writeFileSync('improvement-delivery/cable-matrix.json',JSON.stringify({scope:full?'cartesian':'options-and-targeted-boundaries',cases:cases.length,widths,materials,products:choices.product,shapes:choices.shape,fullCartesianNumericCandidates:choices.product.length*choices.shape.length*materials.length*2*2*3*3*2*widths.length*2*2},null,2));
console.log(cases.length+' cases ('+(full?'Cartesian':'option matrix + targeted boundaries')+'); full cross product: '+choices.product.length*choices.shape.length*materials.length*2*2*3*3*2*widths.length*2*2);
