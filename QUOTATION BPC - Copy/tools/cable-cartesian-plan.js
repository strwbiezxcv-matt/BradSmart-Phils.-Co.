const fs=require('node:fs'),E=require('../public/engine');
const base={...E.workbook.cableDefaults(),size:{}},c=E.workbook.cableChoices(),D=E.workbook.Data.sheets.CABLETRAY.cells;
const representatives=['G.I. 1.5mm ( ga # 16 )','B.I. 1.5mm ( ga # 16 )','SUS304 1.5mm ( ga # 16 )'];
const materials=[];for(const finish of c.finish)for(const plate of representatives)if(E.workbook.cableChoices({...base,finish}).plate.includes(plate))materials.push({finish,plate});
const widths=[...new Set(Array.from({length:25},(_,j)=>D['Q'+(107+j)].v).flatMap(w=>[w-1,w,w+1]))];
const axes=[['product',c.product],['shape',c.shape],['material',materials],['cover',c.cover],['separator',c.separator],['construction',c.construction],['stopper',c.stopper],['batchQty',[1,3]],['w',widths],['h',[50,175.5]],['cutLength',[1200,3000.5]]];
const plan={sourceHash:E.workbook.sourceHash,base,axes,total:axes.reduce((n,[,values])=>n*values.length,1),scope:'Full Cartesian product of all axes; only source-validation-compatible material/finish pairs'};
fs.mkdirSync('improvement-delivery/cartesian',{recursive:true});fs.writeFileSync('improvement-delivery/cartesian/plan.json',JSON.stringify(plan,null,2));console.log(plan.total+' full Cartesian cases');
