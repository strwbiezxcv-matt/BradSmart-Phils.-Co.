"""Streaming independent Calc oracle. Each worker owns an isolated source copy.

Only changed inputs are sent through UNO. Original contiguous output ranges are
read in batches; no pricing formula is implemented here. Fixture rows are gzip
JSONL so millions of cases never accumulate in memory.
"""
import argparse, gzip, hashlib, itertools, json, math, pathlib, shutil, subprocess, sys, tempfile, time
import uno
from com.sun.star.beans import PropertyValue

def prop(name,value):
    p=PropertyValue();p.Name=name;p.Value=value;return p

def decode(plan,index):
    values={}
    for key,options in reversed(plan['axes']):
        values[key]=options[index%len(options)];index//=len(options)
    return {**plan['base'],**{k:v for k,v in values.items() if k not in ['material','cutLength']},**values['material'],'size':{'length':values['cutLength']}}

def main():
    parser=argparse.ArgumentParser();parser.add_argument('source');parser.add_argument('--worker',type=int,required=True);parser.add_argument('--workers',type=int,required=True);parser.add_argument('--limit',type=int,default=0);args=parser.parse_args()
    plan_path=pathlib.Path('improvement-delivery/cartesian/plan.json');plan_bytes=plan_path.read_bytes();plan=json.loads(plan_bytes)
    work=pathlib.Path(tempfile.mkdtemp(prefix='bradsmart-full-oracle-'));copy=work/'source.xlsx';shutil.copyfile(args.source,copy)
    if hashlib.sha256(copy.read_bytes()).hexdigest()!=plan['sourceHash']:raise RuntimeError('Wrong source workbook hash')
    pipe='bpc_full_'+str(args.worker)+'_'+str(time.time_ns());office=pathlib.Path(uno.__file__).parent/'soffice.exe'
    process=subprocess.Popen([str(office),'-env:UserInstallation='+(work/'profile').as_uri(),'--headless','--norestore','--nodefault','--nofirststartwizard','--accept=pipe,name='+pipe+';urp;StarOffice.ComponentContext'],creationflags=subprocess.CREATE_NO_WINDOW,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    doc=desktop=None
    fixture=pathlib.Path('improvement-delivery/cartesian')/('oracle-'+str(args.worker)+('.smoke' if args.limit else '')+'.jsonl.gz')
    try:
        local=uno.getComponentContext();resolver=local.ServiceManager.createInstanceWithContext('com.sun.star.bridge.UnoUrlResolver',local)
        for attempt in range(600):
            try:context=resolver.resolve('uno:pipe,name='+pipe+';urp;StarOffice.ComponentContext');break
            except Exception:
                if process.poll() is not None:raise RuntimeError('Office exited')
                time.sleep(.1)
        else:raise RuntimeError('UNO connection timed out')
        desktop=context.ServiceManager.createInstanceWithContext('com.sun.star.frame.Desktop',context)
        doc=desktop.loadComponentFromURL(copy.as_uri(),'_blank',0,(prop('Hidden',True),prop('ReadOnly',False),prop('UpdateDocMode',uno.getConstantByName('com.sun.star.document.UpdateDocMode.NO_UPDATE')),prop('MacroExecutionMode',uno.getConstantByName('com.sun.star.document.MacroExecMode.NEVER_EXECUTE'))))
        doc.enableAutomaticCalculation(False);sheet=doc.Sheets.getByName('CABLETRAY');cell=lambda a:sheet.getCellRangeByName(a)
        mapping={'product':'B2','shape':'B4','finish':'B6','cover':'I2','plate':'I4','separator':'I6','construction':'I8','stopper':'M14','w':'C10','h':'C11','length':'I11','hangerWidth':'M12','hangerHeight':'O12','batchQty':'K36'}
        inputs={k:cell(a) for k,a in mapping.items()};length_cell=cell('C12');original=length_cell.getFormula()
        ranges=[cell(a) for a in ['E48:F51','O2:O14','AL34:BI34','BI56:BI77']]
        no_cover=cell('AC47').getString();normal_stopper=cell('BB68').getString();previous={};standards={};current_length=None
        provider=context.ServiceManager.createInstanceWithContext('com.sun.star.configuration.ConfigurationProvider',context)
        version=provider.createInstanceWithArguments('com.sun.star.configuration.ConfigurationAccess',(prop('nodepath','/org.openoffice.Setup/Product'),)).getPropertyValue('ooSetupVersionAboutBox')
        header={'meta':{'sourceHash':plan['sourceHash'],'planHash':hashlib.sha256(plan_bytes).hexdigest(),'oracle':'LibreOffice '+version+' (UNO)','worker':args.worker,'workers':args.workers,'total':plan['total'],'limit':args.limit}}
        with gzip.open(fixture,'wt',encoding='utf-8',compresslevel=1) as saved:
            def emit(record):
                line=json.dumps(record,separators=(',',':'),allow_nan=False)+'\n';saved.write(line);sys.stdout.write(line)
            emit(header);count=0
            for index in range(args.worker,plan['total'],args.workers):
                if args.limit and count>=args.limit:break
                i=decode(plan,index)
                for key,target in inputs.items():
                    value=i[key]
                    if previous.get(key,object())!=value:
                        if isinstance(value,(int,float)):target.setValue(float(value))
                        else:target.setString(str(value))
                        previous[key]=value
                # C12's lookup reaches AD50:AD57, including width-dependent
                # LOOKUP expressions. Cache only after evaluating the source,
                # keyed by the product/shape and every physical dimension input.
                standard_key=(i['product'],i['shape'],i['w'],i['h'],i['length'])
                if standard_key not in standards:
                    length_cell.setFormula(original);doc.calculate();standards[standard_key]=None if length_cell.getError() else length_cell.getValue();current_length=None
                cut=i['size']['length']
                if current_length!=cut:length_cell.setValue(float(cut));current_length=cut
                doc.calculate()
                main,outputs,blocks,stops=[r.getDataArray() for r in ranges]
                prices={'body':main[3][1],'cover':outputs[0][0],'connector':outputs[2][0],'hanger':outputs[4][0],'endCap':outputs[6][0],'stopper':outputs[12][0]}
                bad=[key for key,value in prices.items() if not isinstance(value,(int,float)) or not math.isfinite(value)]
                if bad:
                    addresses={'body':'F51','cover':'O2','connector':'O4','hanger':'O6','endCap':'O8','stopper':'O14'}
                    oracle={'errors':{key:cell(addresses[key]).getError() for key in bad}}
                else:
                    before={'body':main[2][1]/main[3][0],'cover':0 if i['cover']==no_cover else blocks[0][0],'connector':blocks[0][9],'hanger':blocks[0][14],'endCap':blocks[0][23],'stopper':stops[0 if i['stopper']==normal_stopper else 21][0]}
                    source_blocks={'AL34':blocks[0][0],'AU34':blocks[0][9],'AZ34':blocks[0][14],'BI34':blocks[0][23],'BI56':stops[0][0],'BI77':stops[21][0]}
                    oracle={'prices':prices,'before':before,'blocks':source_blocks,'standardLength':standards[standard_key],'usedLength':cut}
                emit({'index':index,'oracle':oracle});count+=1
    finally:
        if doc:doc.close(True)
        if desktop:desktop.terminate()
        try:process.wait(timeout=15)
        except subprocess.TimeoutExpired:process.terminate()
        shutil.rmtree(work)

if __name__=='__main__':main()
