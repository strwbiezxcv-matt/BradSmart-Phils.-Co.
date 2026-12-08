const {Workbook,number}=require('../public/workbook-runtime');

// Evaluate the requested cells directly from the workbook, independently of the
// quotation adapter. Archived Calc outputs recorded the old selling rows.
function cableSubtotalReference(input) {
 const book=new Workbook('CABLETRAY');
 const addresses={B2:'product',B4:'shape',B6:'finish',I2:'cover',I4:'plate',I6:'separator',I8:'construction',C10:'w',C11:'h',I11:'length',M12:'hangerWidth',O12:'hangerHeight',M14:'stopper',K36:'batchQty'};
 for(const [address,key] of Object.entries(addresses))if(input[key]!==undefined)book.set(address,input[key]);
 const measure=()=>{try{return number(book.value('C12'));}catch{return null;}};
 const standardLength=measure();
 if(Object.hasOwn(input.size||{},'length'))book.set('C12',input.size.length);
 const usedLength=measure();
 const blocks={},sourceErrors={};
 for(const cell of ['F42','AL28','AU28','AZ28','BI28','BI50','BI71']){
  try{blocks[cell]=number(book.value(cell));}catch(error){blocks[cell]=null;sourceErrors[cell]=error.message;}
 }
 const sourceCells={body:'F42',cover:'AL28',connector:'AU28',hanger:'AZ28',endCap:'BI28',stopper:book.value('M14')===book.value('BB68')?'BI50':'BI71'};
 let contingency=null;
 if(blocks.F42!==null){
  try{contingency=number(book.value('D41'))*number(book.value('E41'));blocks.F42+=contingency;}
  catch(error){blocks.F42=null;sourceErrors.F42=error.message;}
 }
 const prices=Object.fromEntries(Object.entries(sourceCells).map(([key,cell])=>[key,key==='cover'&&book.value('I2')===book.value('AC47')?0:blocks[cell]]));
 const plateError=(()=>{try{return number(book.value('AC39'))>0?null:'Missing plate rate';}catch(error){return error.message;}})();
 const selected=input.component||'body';
 const failedComponent=Object.keys(prices).find(key=>prices[key]===null&&(input.size===undefined||key===selected));
 const error=plateError||sourceErrors[sourceCells[failedComponent]];
 delete blocks.F42;
 return {prices,blocks,error,sourceCells,standardLength,usedLength,contingency};
}

module.exports={cableSubtotalReference};
