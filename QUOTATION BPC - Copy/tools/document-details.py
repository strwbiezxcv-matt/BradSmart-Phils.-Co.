"""Write the cell appendix inspected for the seven-step engine additions."""
import json, pathlib, re

root=pathlib.Path(__file__).resolve().parent.parent
book=json.loads((root/'tools/expanded-workbook.json').read_text(encoding='utf-8'))
output=root/'engine-delivery/workbook-cell-appendix.md'
def letters(number):
    text=''
    while number:
        number,remainder=divmod(number-1,26);text=chr(65+remainder)+text
    return text
def column(text):
    n=0
    for char in text:n=n*26+ord(char)-64
    return n
def rect(first,last):
    a=re.fullmatch(r'([A-Z]+)(\d+)',first);b=re.fullmatch(r'([A-Z]+)(\d+)',last)
    return [letters(c)+str(r) for r in range(int(a[2]),int(b[2])+1) for c in range(column(a[1]),column(b[1])+1)]
def clean(value):
    return str(value).replace('|','&#124;').replace('\r\n','<br>').replace('\n','<br>')
lines=['# Workbook cells inspected before implementation','','Source SHA256: '+book['sha256']+'. Cached sample values below identify the source; independent expected values come from details-oracle.json. Shared OOXML formulas are expanded without altering their references. Blank source values are shown explicitly.','','The full catalog extraction, including absent prices and original row numbers, is in ../catalog-additions.json. It was read directly from the original XLSX, not inferred from the current database.']
for profile in ['BRADSMART','SYNCHRONIZING','MCP','LCP']:
    addresses=set(rect('G19','X38')+rect('Z17','AG38')+rect('Z81','Z116')+rect('B12','E14')+rect('B17','E59')+rect('B61','E106'))
    # Source rate/sizing/type tables, including AQ/AT/AU/AV/AW/AX/AY/AZ,
    # ATS BB:BO, MTS BH:BQ and ECB BE:BK.
    addresses.update(a for a in book['sheets'][profile]['cells'] if column(re.match('[A-Z]+',a)[0])>=column('AQ') and int(re.search(r'\d+',a)[0])<=116)
    lines+=['','## '+profile,'','| Cell | Original formula | Cached sample |','| --- | --- | --- |']
    for address in sorted(addresses,key=lambda a:(int(re.search(r'\d+',a)[0]),column(re.match('[A-Z]+',a)[0]))):
        cell=book['sheets'][profile]['cells'].get(address,{})
        lines.append('| '+address+' | '+clean(cell.get('f',''))+' | '+clean(cell.get('v') if cell.get('v') is not None else '(blank)')+' |')
for profile,first,last in [('ENCLOSURE','B14','F42'),('PULLBOX','B17','F44'),('SPECIAL FABRICATE','B8','E17'),('CABLETRAY','B18','F51'),('CABLETRAY','M2','O14'),('MC_BREAKER_BUSBAR','B18','F66')]:
    lines+=['','## '+profile+' '+first+':'+last,'','| Cell | Original formula | Cached sample |','| --- | --- | --- |']
    for address in rect(first,last):
        cell=book['sheets'][profile]['cells'].get(address,{})
        lines.append('| '+address+' | '+clean(cell.get('f',''))+' | '+clean(cell.get('v') if cell.get('v') is not None else '(blank)')+' |')
output.write_text('\n'.join(lines)+'\n',encoding='utf-8')
print('Wrote '+str(output.relative_to(root)))
