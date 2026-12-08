const fs=require('node:fs'),E=require('../public/engine');
const base={...E.workbook.cableDefaults(),size:{}},choices=E.workbook.cableChoices(),cases=[];
for(const product of choices.product)for(const shape of choices.shape)for(const component of choices.component.filter(c=>c!=='body')){
 const input={...base,product,shape,component},result=E.priceItem({type:'cabletray',input},require('../seed.json').plates,{}),dims=result.dims;
 for(const key of ['w','h','hangerWidth','hangerHeight'])if(!dims.active.includes(key))input[key]='';
 if(!dims.active.includes('length'))input.size={length:''};
 if(!result.activeInputs.includes('batchQty'))input.batchQty=0;
 cases.push({kind:'cable',selectedOnly:true,id:['CABLE COMPONENT',product,shape,component].join('|'),input});
}
fs.writeFileSync('fixtures/cable-component-inputs.json',JSON.stringify(cases,null,2));console.log(cases.length+' selected-component cases with unused dimensions empty');
