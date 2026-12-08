"""Extract every actual BRADSMART breaker row, retaining absent and zero prices.

Only OOXML data/formulas are read. No workbook code, links or instructions run.
Existing seed.json and existing database rows are never modified by this tool.
"""
import argparse, hashlib, json, pathlib, re, xml.etree.ElementTree as ET, zipfile

NS = {'s':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
REL = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id'

def extract(source):
    payload = source.read_bytes()
    with zipfile.ZipFile(source) as z:
        strings = [''.join(el.itertext()) for el in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('s:si',NS)]
        rels = {r.attrib['Id']:r.attrib['Target'] for r in ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))}
        sheets = ET.fromstring(z.read('xl/workbook.xml')).find('s:sheets',NS)
        target = rels[next(s.attrib[REL] for s in sheets if s.attrib['name']=='BRADSMART')]
        name = target.lstrip('/') if target.startswith('/') else 'xl/'+target
        raw = ET.fromstring(z.read(name))
        cells, shared = {}, {}
        for cell in raw.findall('.//s:sheetData/s:row/s:c',NS):
            address, typ = cell.attrib['r'], cell.attrib.get('t')
            val = cell.find('s:v',NS)
            v = None if val is None else val.text
            if typ=='s': v=strings[int(v)]
            elif typ=='inlineStr': v=''.join(cell.find('s:is',NS).itertext())
            elif v is not None and typ not in ['str','e']:
                v=float(v); v=int(v) if v.is_integer() else v
            formula = cell.find('s:f',NS)
            f = formula.text if formula is not None else None
            if formula is not None and 'si' in formula.attrib:
                si=formula.attrib['si']
                if f: shared[si]=(address,f)
                else: f=('shared',si)
            cells[address]={'v':v,'f':f}
        def formula(address):
            f=cells.get(address,{}).get('f')
            if isinstance(f,tuple):
                master, text=shared[f[1]]
                delta=int(re.search(r'\d+',address).group())-int(re.search(r'\d+',master).group())
                f=re.sub(r'(\$?[A-Z]+)(\$?)(\d+)',lambda m:m[1]+m[2]+str(int(m[3])+(0 if m[2] else delta)),text)
            return f or ''
        def value(address): return cells.get(address,{}).get('v')
        rows=[]; section=''
        candidate_rows = sorted(int(address[1:]) for address in cells if re.fullmatch(r'H\d+', address) and int(address[1:]) >= 43)
        for row in candidate_rows:
            pole=value('H'+str(row)); model=value('M'+str(row))
            if isinstance(pole,str): section=pole
            if not isinstance(pole,(int,float)) or not isinstance(model,str) or not model.strip(): continue
            price=value('P'+str(row)); net=value('Q'+str(row)); f=formula('Q'+str(row))
            mult=None
            if re.fullmatch(r'\$?P\$?'+str(row)+r'(?:\*[0-9.]+)*',f):
                mult=1.0
                for term in f.split('*')[1:]: mult*=float(term)
            entry={'seq':len(rows)+1,'source_row':row,'source_sheet':'BRADSMART','section':section,
                'pole':pole,'atf':value('I'+str(row)) or '', 'h':value('J'+str(row)),
                'w':value('K'+str(row)),'d':value('L'+str(row)),'model':model,
                'kaic240':value('N'+str(row)) or '', 'kaic480':value('O'+str(row)) or '',
                'price':price,'source_price':price,'mult':mult,'net':net if net is not None else 0,
                'busbar':value('R'+str(row)),'lugs':value('S'+str(row)),
                'type':value('T'+str(row)) or '', 'net_formula':f,
                'noPrice':price is None or (price == 0 and net == 0)}
            rows.append(entry)
    first_types={}
    for entry in rows:
        first_types.setdefault(entry['model'].casefold(),entry['type'])
        entry['source_type']=first_types[entry['model'].casefold()]
    if not rows:
        raise ValueError('No breaker catalog rows found in BRADSMART')
    source_range = f"BRADSMART!H{rows[0]['source_row']}:T{rows[-1]['source_row']}"
    return {'source':source.name,'sourceHash':hashlib.sha256(payload).hexdigest(),'range':source_range,'catalog':rows}

if __name__=='__main__':
    parser=argparse.ArgumentParser(); parser.add_argument('source',nargs='?',default=r'C:\Users\jramv\Downloads\playground sample.xlsx'); parser.add_argument('output',nargs='?',default=str(pathlib.Path(__file__).resolve().parent.parent/'catalog-additions.json')); args=parser.parse_args()
    data=extract(pathlib.Path(args.source)); pathlib.Path(args.output).write_text(json.dumps(data,indent=2),encoding='utf-8')
    first={}
    for row in data['catalog']: first.setdefault(row['model'].casefold(),row['source_type'])
    module=pathlib.Path(__file__).resolve().parent.parent/'public/breaker-source.js'
    module.write_text('/* First-match TYPE from '+data['range']+'; no pricing data. */\n(function(root,factory){if(typeof module===\'object\')module.exports=factory();else root.BreakerSource=factory();})(this,function(){return Object.freeze('+json.dumps(first,separators=(',',':'))+');});\n',encoding='utf-8')
    print(f"Extracted {len(data['catalog'])} source breaker rows, including {sum(x['noPrice'] for x in data['catalog'])} without a positive price; source {data['sourceHash']}")
