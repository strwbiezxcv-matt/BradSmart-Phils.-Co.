const fs=require('node:fs'),assert=require('node:assert/strict'),E=require('./public/engine'),seed=require('./seed.json'),{describeItem}=require('./public/describe-item');
const reference=require('./engine-delivery/sample-pdf-schedules.json'),inputs=require('./engine-delivery/details-inputs.json').filter(c=>c.id.startsWith('SAMPLE|'));
let rows=0,fields=0;const differences=[],table=['designation,row,field,sample,workbook'];
for(const panel of reference.panels){
 const c=inputs.find(c=>c.input.name===panel.designation),result=E.priceItem({type:'panelboard',input:c.input},seed.plates,{}),actual=describeItem({type:'panelboard',input:c.input},result).schedule;
 assert.equal(actual.length,panel.schedule.length,panel.designation+' rows');
 for(const [index,expected]of panel.schedule.entries()){rows++;for(const [field,value]of Object.entries(expected)){fields++;const current=actual[index][field];table.push([panel.designation,index+1,field,value,current].map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(','));if(current!==value)differences.push({designation:panel.designation,row:index+1,field,sample:value,workbook:current});}}
}
assert.deepEqual(differences,[{designation:'ELEV',row:2,field:'voltage',sample:'400V',workbook:'380V'}],'Report the source mismatch rather than forcing a sample value');
const summary={panels:6,scheduleRows:rows,fieldsCompared:fields,matchingFields:fields-differences.length,differences,sourceRule:'AD21: 1P =>230V; if main400/415=>400V; otherwise G5. ELEV G5/main380 therefore branch380.'};
fs.writeFileSync('engine-delivery/sample-pdf-comparison.json',JSON.stringify(summary,null,2));fs.writeFileSync('engine-delivery/sample-pdf-comparison.csv',table.join('\n')+'\n');console.log(JSON.stringify(summary,null,2));
