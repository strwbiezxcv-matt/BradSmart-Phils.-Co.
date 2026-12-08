const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const out=path.resolve('panel-pricing-delivery');fs.mkdirSync(out,{recursive:true});
const suites=['test_engine.js','test_panel_pricing.js','test_panel_pricing_source.js','test_api.js','test_workbook.js','test_detail_contract.js','test_existing_calculator_outputs.js','test_pdf.js'];
if(process.argv.includes('--browser'))suites.push('tools/panel-scope-browser.js');
const results=[];
for(const file of suites){const r=spawnSync(process.execPath,[file],{cwd:path.resolve(__dirname,'..'),env:process.env,windowsHide:true,encoding:'utf8',timeout:180000});const passed=r.status===0&&!r.error;results.push({file,passed,exitCode:r.status,stdout:r.stdout,stderr:r.stderr,error:r.error?.message});console.log((passed?'PASS ':'FAIL ')+file+'\n'+(r.stdout||'').trim());}
fs.writeFileSync(path.join(out,'test-results.json'),JSON.stringify(results,null,2));process.exitCode=results.every(r=>r.passed)?0:1;
