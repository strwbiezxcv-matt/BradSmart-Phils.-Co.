const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const PDF=require('./public/pdf'),before=require('./logo-pdf-delivery/baseline/pdf'),brand=require('./public/brand');
const output=path.join(__dirname,'logo-pdf-delivery'),jpeg=fs.readFileSync(path.join(__dirname,'public/brand.jpg'));
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
assert.equal(sha(jpeg),sha(fs.readFileSync(path.join(output,'reference/35.jpg'))),'Use the original supplied artwork without image transformations');
assert.deepEqual(Buffer.from(brand.jpeg,'base64'),jpeg,'Offline embedded image must equal the original JPEG');
assert.equal(brand.sha256,sha(jpeg));
const svg=fs.readFileSync(path.join(__dirname,'public/brand.svg'),'utf8');
assert.ok(svg.includes('viewBox="40 6 600 73"'),'Show only the supplied wordmark, excluding tagline and contact rows');
assert.deepEqual([brand.width,brand.height,brand.crop.x,brand.crop.y],[600,73,40,6]);
const fixtures=JSON.parse(fs.readFileSync(path.join(__dirname,'pdf-delivery/pdf-fixtures.json'),'utf8'));
for(const f of fixtures){
 const current=PDF.normalized(f.quote,f.options),previous=before.normalized(f.quote,f.options);
 const accounting=q=>({total:q.total,discount:q.discount,subtotal:q.subtotal,lines:q.lines.map(({pos,qty,unit,amount})=>({pos,qty,unit,amount}))});
 assert.deepEqual(accounting(current),accounting(previous),'The authorized template change must retain every saved accounting value');
 assert.equal(current.reference,f.quote.header?.ref_no||f.quote.number||'Pending sync');
 assert.equal(current.revision,Number(f.quote.header?.rev_no)||0);
 assert.equal(current.client,f.quote.client||'');
 for(const key of ['attn','delivery_address','quotation_of','note','delivery_text','validity_days','closing_note','quote_date'])if(Object.hasOwn(f.quote.header||{},key))assert.equal(current.header[key],f.quote.header[key],`Saved header ${key} retained`);
 const original=before.build(f.quote,f.options),updated=PDF.build(f.quote,f.options);
 assert.ok(Number.isInteger(updated.pageCount)&&updated.pageCount>0,'The new document declares a valid page count');
 assert.match(updated.filename,/^BradSmart-[A-Za-z0-9._-]+\.pdf$/);
 f.beforePageCount=original.pageCount;f.afterPageCount=updated.pageCount;f.accounting=accounting(current);f.document={reference:current.reference,revision:current.revision,header:current.header,client:current.client,date:current.date,filename:updated.filename};
 fs.writeFileSync(path.join(output,f.name+'-before.pdf'),original.bytes);
 fs.writeFileSync(path.join(output,f.name+'-after.pdf'),updated.bytes);
}
fs.writeFileSync(path.join(output,'logo-regression-fixtures.json'),JSON.stringify(fixtures,null,2));
console.log('PASS: original wordmark pixels and viewport, saved accounting values, quotation headers and declared new-template pagination for all three PDF fixtures.');
