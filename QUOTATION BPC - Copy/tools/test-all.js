const {spawn}=require('node:child_process');
const path=require('node:path');
async function run(file,args=[],scriptArgs=[]) {
  return new Promise(resolve=>{
    const child=spawn(process.execPath,[...args,path.resolve(__dirname,'..',file),...scriptArgs],{cwd:path.resolve(__dirname,'..'),env:process.env,windowsHide:true});let out='';
    child.stdout.on('data',d=>out+=d);child.stderr.on('data',d=>out+=d);
    child.on('error',e=>{console.error(file,e.message);resolve(1);});
    child.on('exit',code=>{console.log((code===0?'PASS ':'FAIL ')+file);console.log(out.trim());resolve(code||0);});
  });
}
(async()=>{
  const fs=require('node:fs');
  const files=['server.js','server-extensions.js','public/app.js','public/engine.js','public/workbook-runtime.js','public/workbook-calculators.js','public/workbook-data.js','public/quote-status-config.js','public/brand.js','public/breaker-source.js','public/describe-item.js','public/document-defaults.js','public/pdf-layout.js','public/pdf.js',...fs.readdirSync(path.resolve(__dirname,'../public/modules')).filter(f=>f.endsWith('.js')).map(f=>'public/modules/'+f)];
  const syntax=await Promise.all(files.map(file=>run(file,['--check'])));
  if(syntax.some(x=>x)){process.exitCode=1;return;}
  const suites=['test_engine.js','test_workbook.js','test_api.js','test_status.js','test_panel_sizes.js','test_panel_standard.js','test_panel_plate_pricing.js','test_panel_custom_accessories.js','test_breaker_standard_catalog.js','test_cable_oracle.js','test_legacy_cable.js','test_pdf.js','test_documents.js','test_details.js','test_detail_contract.js','test_seven_pdf.js','test_existing_calculator_outputs.js','test_sample_schedules.js'];
  const results=await Promise.all([...suites.map(file=>run(file)),run('test_cable_oracle.js',[],['fixtures/cable-component-oracle.json'])]);
  process.exitCode=results.some(x=>x)?1:0;
})();
