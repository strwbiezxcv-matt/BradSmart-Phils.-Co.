const assert=require('node:assert/strict'),fs=require('node:fs'),E=require('./public/engine'),seed=require('./seed.json'),{describeItem}=require('./public/describe-item');
const cases=JSON.parse(fs.readFileSync('engine-delivery/details-inputs.json','utf8'));let groups=0,sourceRows=0;
const near=(a,b,label)=>{assert.ok(Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b)),label+': '+a+' vs '+b);groups++;};
for(const c of cases){
 const before=JSON.stringify(c.input),r=E.priceItem({type:c.type,input:c.input},seed.plates,{}),amount=address=>r.lines.find(l=>l.cell===address)?.amount;
 for(const line of r.lines){for(const key of ['qty','unit','amount'])assert.ok(typeof line[key]==='number'&&Number.isFinite(line[key])||line[key]===null&&Boolean(line.error),c.id+' '+line.cell+' '+key);assert.ok(line.cell&&line.label);sourceRows++;}
 const sum=(sheet,column,start,end)=>Array.from({length:end-start+1},(_,j)=>amount(sheet+'!'+column+(start+j))??0).reduce((a,b)=>a+b,0);
 if(c.type==='enclosure'){near(sum('ENCLOSURE','F',14,19),r.subMaterials,'Enclosure material subtotal');near(sum('ENCLOSURE','F',22,34),r.subOther,'Enclosure fabrication subtotal');}
 if(c.type==='pullbox'){near(sum('PULLBOX','F',17,21),r.subMaterials,'Pullbox material subtotal');near(sum('PULLBOX','F',24,35),r.subOther,'Pullbox fabrication subtotal');}
 if(c.type==='panelboard'){const p=c.input.profile||'BRADSMART',sync=p==='SYNCHRONIZING';near(amount(p+'!E23'),r.materials,'Panel material subtotal');near(sum(p,'E',29,sync?45:44),r.fabrication,'Panel fabrication subtotal');assert.equal(r.breakerGrid.branches.length,18);}
 if(c.type==='specialFab')near(['C9','C12','C13','E14','E15'].reduce((n,a)=>n+amount('SPECIAL FABRICATE!'+a),0),r.total,'Special fabrication subtotal');
 if(c.type==='cabletray'){
  near(amount('CABLETRAY!F24')+amount('CABLETRAY!F26'),amount('CABLETRAY!F29'),'Cable material subtotal');
  near(sum('CABLETRAY','F',30,41),amount('CABLETRAY!F42'),'Cable fabrication subtotal');
  const subtotal=r.breakdown.at(-1);
  assert.equal(subtotal.source,'CABLETRAY!'+r.subtotalCell);
  assert.equal(subtotal.amount,r.price);
  const charges=r.breakdown.filter(row=>row.kind==='cost'&&(r.component!=='body'||row.section==='Fabrication'));
  near(charges.reduce((total,row)=>total+row.amount,0),subtotal.amount,'Displayed Cable Tray charges');
 }
 if(c.type==='breakerBusbar'){near(sum('MC_BREAKER_BUSBAR','F',24,28),r.materials,'Gutter material subtotal');near(sum('MC_BREAKER_BUSBAR','F',31,39),r.fabrication,'Gutter fabrication subtotal (source excludes F40)');}
 const d=describeItem({type:c.type,input:c.input},r);assert.ok(typeof d.paragraph==='string');assert.equal(JSON.stringify(c.input),before,'Shared engine/description must not mutate caller input');
}
const base=E.workbook.defaults(),source=require('./catalog-additions.json').catalog;
const noPrice=source.find(row=>row.model==='A9F84332');assert.equal(noPrice.price,null);assert.equal(noPrice.net,0);
const input={...base,voltage:'400V',main:{...noPrice,qty:1},branches:[]},r=E.priceItem({type:'panelboard',input},seed.plates,{});assert.equal(r.breakerGrid.main.noPrice,true);assert.equal(r.description.schedule[0].kaic,'10KAIC');
assert.throws(()=>E.priceItem({type:'panelboard',input:{...base,branches:Array(19).fill({...noPrice,qty:1})}},seed.plates,{}),/Maximum 18/);
console.log(cases.length+' cases: '+sourceRows+' complete detail rows and '+groups+' source subtotal groups; purity, unpriced schedule and 18-row limit passed.');
