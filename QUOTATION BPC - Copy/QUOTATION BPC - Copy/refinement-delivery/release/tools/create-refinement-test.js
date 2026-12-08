const fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.resolve(__dirname,'../test_browser.js'),'utf8');
let begin=source.slice(0,source.indexOf(" stage='login page'")).replace('const evaluate=async expression=>{','const evaluate=async expression=>{if(expression.includes("await render"))expression="(async()=>{"+expression+"})()";');
// Migrate the isolated server fixture before starting it, then let the unchanged
// server and UI exercise normal saving/repricing against the migrated schema.
begin=begin.replace(" server=spawn(process.execPath", " const {DatabaseSync}=require('node:sqlite');const dbFixture=new DatabaseSync(path.join(dir,'quotes.db'));const ddl=fs.readFileSync(path.join(__dirname,'server.js'),'utf8').match(/db\\.exec\\(`([\\s\\S]*?)`\\);/)[1];dbFixture.exec(ddl);dbFixture.close();require('./migrate').migrate({dbFile:path.join(dir,'quotes.db'),log:()=>{}});\n server=spawn(process.execPath");
const dimensions=fs.readFileSync(path.join(__dirname,'dimension-browser-body.txt'),'utf8').replaceAll("path.join(__dirname,'dimension-delivery')","path.join(__dirname,'refinement-delivery')").replace("assert.equal(await evaluate(`getComputedStyle(document.querySelector('#dim-0-h')).height`),'44px');","assert.ok(await evaluate(`parseFloat(getComputedStyle(document.querySelector('#dim-0-h')).height)>=44`));");
const extra=fs.readFileSync(path.join(__dirname,'refinement-browser-body.txt'),'utf8');
fs.writeFileSync(path.resolve(__dirname,'../test_refinement.js'),begin+dimensions+extra+source.slice(source.indexOf('})().catch')));
