"""Recalculate requested cost/grid/description cells in the original workbook.

Each expected value comes from Calc, never from the JavaScript pricing engine.
Only input cells are changed in a private copy. Source errors are recorded.
"""
import argparse, hashlib, json, pathlib, re, shutil, subprocess, tempfile, time
import uno
from com.sun.star.beans import PropertyValue

def prop(name,value):
    p=PropertyValue();p.Name=name;p.Value=value;return p

def run(source,cases,output):
    work=pathlib.Path(tempfile.mkdtemp(prefix='bradsmart-details-oracle-')); copy=work/'source.xlsx'; shutil.copyfile(source,copy)
    pipe='bradsmart_details_'+str(time.time_ns()); office=pathlib.Path(uno.__file__).parent/'soffice.exe'
    process=subprocess.Popen([str(office),'-env:UserInstallation='+(work/'profile').as_uri(),'--headless','--norestore','--nodefault','--nofirststartwizard','--accept=pipe,name='+pipe+';urp;StarOffice.ComponentContext'],creationflags=subprocess.CREATE_NO_WINDOW)
    doc=desktop=None
    try:
        local=uno.getComponentContext(); resolver=local.ServiceManager.createInstanceWithContext('com.sun.star.bridge.UnoUrlResolver',local)
        for attempt in range(150):
            try: context=resolver.resolve('uno:pipe,name='+pipe+';urp;StarOffice.ComponentContext'); break
            except Exception: time.sleep(.1)
        else: raise RuntimeError('UNO connection timed out')
        desktop=context.ServiceManager.createInstanceWithContext('com.sun.star.frame.Desktop',context)
        doc=desktop.loadComponentFromURL(copy.as_uri(),'_blank',0,(prop('Hidden',True),prop('ReadOnly',False),prop('UpdateDocMode',uno.getConstantByName('com.sun.star.document.UpdateDocMode.NO_UPDATE')),prop('MacroExecutionMode',uno.getConstantByName('com.sun.star.document.MacroExecMode.NEVER_EXECUTE'))))
        doc.enableAutomaticCalculation(False); originals={}; results=[]
        def cell(sheet,address):return doc.Sheets.getByName(sheet).getCellRangeByName(address)
        def put(sheet,address,value):
            c=cell(sheet,address)
            if value is None or value=='': c.setString('')
            elif isinstance(value,(int,float)): c.setValue(float(value))
            else:c.setString(str(value))
        def restore(sheet,addresses):
            for address in addresses:
                key=(sheet,address)
                if key not in originals:originals[key]=cell(sheet,address).getFormula()
                else:cell(sheet,address).setFormula(originals[key])
        def grid(sheet,main,branches,gutter=False):
            fields=['qty','pole','atf','h','w','d','model','kaic240','kaic480','price','net','busbar','lugs']
            def values(b):
                b=b or {}; out=[]
                for key in fields:
                    v=b.get(key,0 if key=='qty' else '')
                    out.append('' if v is None else float(v) if isinstance(v,(int,float)) else str(v))
                return tuple(out)
            if not gutter:cell(sheet,'G19:S19').setDataArray((values(main),))
            cell(sheet,'H20:T33' if gutter else 'G21:S38').setDataArray(tuple(values(branches[j] if j<len(branches) else None) for j in range(14 if gutter else 18)))
        for index,case in enumerate(cases):
            i=case['input']; typ=case['type']
            if typ=='panelboard':
                sheet=i.get('profile','BRADSMART'); restore(sheet,['C12','C13','C14','D21'])
                for a,v in {'B2':i.get('name'),'B5':cell(sheet,{'PANELBOARD':'AS25','ATS':'AS26','MTS':'AS27','ECB':'AS28'}[i.get('panelType','PANELBOARD')]).getString(),'B8':i['rating'],'G5':i['voltage'],'J8':i['cubicles'],'E12':i['nema'],'G2':i.get('build'),'D25':'METERING' if i.get('metering') else None,'B71' if sheet=='SYNCHRONIZING' else 'B70':'PILOT LIGHT' if i.get('pilot') else 'WITH OUT PILOT LIGHT','E106' if sheet in ['BRADSMART','SYNCHRONIZING'] else 'E105':i.get('extras',0)}.items():put(sheet,a,v)
                if i.get('plate'):put(sheet,'D21',i['plate'])
                grid(sheet,i.get('main'),i.get('branches',[]));doc.calculate()
                for key,address in {'h':'C12','w':'C13','d':'C14'}.items():
                    if i.get('size',{}).get(key) not in [None,'']:put(sheet,address,i['size'][key])
            elif typ=='enclosure':
                sheet='ENCLOSURE';restore(sheet,['H5'])
                for a,v in {'B2':i['kind'],'B5':i['nema'],'D9':i['w'],'D10':i['h'],'D11':i['d'],'H2':i['plate']}.items():put(sheet,a,v)
            elif typ=='pullbox':
                sheet='PULLBOX';restore(sheet,['B8','H5'])
                for a,v in {'B5':i['nema'],'D12':i['h'],'D13':i['w'],'D14':i['d']}.items():put(sheet,a,v)
                if i.get('plate'):put(sheet,'H5',i['plate'])
                if i.get('finish'):put(sheet,'B8',i['finish'])
            elif typ=='specialFab':
                sheet='SPECIAL FABRICATE'
                for a,v in {'B2':i['plate'],'C4':i['h'],'C5':i['w'],'D14':i.get('punches',3),'D15':i.get('bends',15)}.items():put(sheet,a,v)
            elif typ=='line':
                sheet='ACCESSORIES';put(sheet,'E8',i['price']);put(sheet,'B8',i.get('qty',1))
            elif typ=='cabletray':
                from cable_oracle_support import recalculate
                recalculate(doc,case);sheet='CABLETRAY'
            elif typ=='breakerBusbar':
                sheet='MC_BREAKER_BUSBAR';restore(sheet,['E25'])
                for a,v in {'B2':i['nema'],'B6':i['rating'],'B10':i['ground'],'B14':i.get('build'),'H2':None,'H6':None if i.get('includeBreaker') is False else 'BREAKER GUTTER','H10':None if i.get('includeBusbar') is False else 'BUSBAR GUTTER'}.items():put(sheet,a,v)
                if i.get('plate'):put(sheet,'E25',i['plate'])
                grid(sheet,None,i.get('branches',[]),True)
            else:raise RuntimeError('Unsupported case type '+typ)
            doc.calculate()
            values={};errors={}
            # Batch each requested sheet rectangle through UNO once, then select
            # values locally. Error codes are separately read only when needed.
            grouped={}
            for key in case['addresses']:
                sn,address=key.rsplit('!',1);grouped.setdefault(sn,[]).append((key,address))
            for sn,addresses in grouped.items():
                def xy(address):
                    m=re.fullmatch(r'([A-Z]+)(\d+)',address); col=0
                    for char in m[1]:col=col*26+ord(char)-64
                    return col-1,int(m[2])-1
                coords=[xy(a) for _,a in addresses];xmax=max(x for x,y in coords);ymax=max(y for x,y in coords)
                data=doc.Sheets.getByName(sn).getCellRangeByPosition(0,0,xmax,ymax).getDataArray()
                for (key,address),(x,y) in zip(addresses,coords):
                    value=data[y][x]
                    if isinstance(value,str) and (value.startswith('#') or value.startswith('Err:')):
                        code=cell(sn,address).getError()
                        if code:errors[key]=code;continue
                    values[key]=value
            results.append({**case,'oracle':{'values':values,'errors':errors}})
            if index%25==0:
                print(f'{index+1}/{len(cases)} {case["id"]}',flush=True)
                output.write_text(json.dumps({'sourceHash':hashlib.sha256(source.read_bytes()).hexdigest(),'cases':results}),encoding='utf-8')
        output.write_text(json.dumps({'sourceHash':hashlib.sha256(source.read_bytes()).hexdigest(),'oracle':'LibreOffice 26.8.2.2 UNO','cases':results}),encoding='utf-8')
        print(f'Wrote {len(results)} independent cost/grid/text oracle cases',flush=True)
    finally:
        if doc:doc.close(True)
        if desktop:desktop.terminate()
        try:process.wait(timeout=10)
        except subprocess.TimeoutExpired:process.terminate()
        shutil.rmtree(work)

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('source');parser.add_argument('inputs');parser.add_argument('output');args=parser.parse_args()
    run(pathlib.Path(args.source).resolve(),json.loads(pathlib.Path(args.inputs).read_text(encoding='utf-8')),pathlib.Path(args.output))
