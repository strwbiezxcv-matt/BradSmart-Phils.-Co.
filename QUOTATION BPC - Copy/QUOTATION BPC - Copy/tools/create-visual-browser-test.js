// Reuse the proven, isolated CDP harness without modifying test_browser.js.
const fs=require('node:fs'),path=require('node:path');
const original=fs.readFileSync(path.resolve(__dirname,'../test_browser.js'),'utf8');
const begin=original.slice(0,original.indexOf(" stage='login page'")).replace('const evaluate=async expression=>{','const evaluate=async expression=>{if(expression.includes("await render"))expression="(async()=>{"+expression+"})()";');
const end=original.slice(original.indexOf('})().catch'));
const body=fs.readFileSync(path.resolve(__dirname,'visual-browser-body.txt'),'utf8');
fs.writeFileSync(path.resolve(__dirname,'../test_visual.js'),begin+body+end);
