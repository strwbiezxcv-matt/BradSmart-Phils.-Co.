const fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.resolve(__dirname,'../test_browser.js'),'utf8');
const begin=source.slice(0,source.indexOf(" stage='login page'")).replace('const evaluate=async expression=>{','const evaluate=async expression=>{if(expression.includes("await render"))expression="(async()=>{"+expression+"})()";');
const end=source.slice(source.indexOf('})().catch'));
fs.writeFileSync(path.resolve(__dirname,'../test_dimensions.js'),begin+fs.readFileSync(path.join(__dirname,'dimension-browser-body.txt'),'utf8')+end);
