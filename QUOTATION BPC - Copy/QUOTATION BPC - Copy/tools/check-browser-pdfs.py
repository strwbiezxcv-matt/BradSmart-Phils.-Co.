"""Check actual browser downloads against the immutable server quote snapshots."""
import datetime, json, pathlib, re
from pypdf import PdfReader
root=pathlib.Path(__file__).resolve().parent.parent/'pdf-delivery'
saved=json.loads((root/'browser-saved-quote.json').read_text(encoding='utf-8'))
synced=json.loads((root/'browser-synced-quote.json').read_text(encoding='utf-8'))
results=[]
for name,quote in [('browser-saved-success',saved),('browser-history',saved),('browser-saved-offline',saved),('browser-saved-network-fallback',saved),('browser-synced',synced)]:
    reader=PdfReader(root/(name+'.pdf'),strict=True)
    text=re.sub(r'\s+',' ','\n'.join(page.extract_text() for page in reader.pages))
    header=quote.get('header',{});reference=header.get('ref_no') or quote['number']
    date=datetime.date.fromisoformat((header.get('quote_date') or quote['created_at'])[:10])
    for value in [reference,quote['client'].upper(),quote['project'],f'{date:%B} {date.day}, {date.year}',f'{quote["total"]:,.2f}']: assert value in text,(name,value)
    subtotal=0
    for item in quote['items']:
        subtotal+=item['unit_price']*item['qty']
        assert f'{item["unit_price"]:,.2f}' in text
        assert f'{item["unit_price"]*item["qty"]:,.2f}' in text
        assert re.search(r'\b'+re.escape(str(item['qty']))+r'\b',text)
    for value in [subtotal,subtotal-quote['total']]: assert ('-' if value==0 else f'{value:,.2f}') in text
    assert not re.search(r'\boverhead\b|\bmarkup\b|\bcommission\b|material cost|net price|catalog list price|\blabor\b',text,re.I)
    assert 'PROVISIONAL' not in text
    for index,page in enumerate(reader.pages): assert f'Page {index+1} of {len(reader.pages)}' in page.extract_text()
    results.append({'name':name,'pages':len(reader.pages),'storedValuesMatch':True,'approvedTemplate':True})
for name in ['browser-provisional','browser-provisional-after-reload']:
    reader=PdfReader(root/(name+'.pdf'),strict=True)
    text='\n'.join(page.extract_text() for page in reader.pages)
    assert 'PROVISIONAL - quote number assigned after sync' in text
    assert '104,025.00' in text and 'Offline provisional receipt' in text
    results.append({'name':name,'provisional':True,'previewPrice':104025})
if (root/'browser-provisional-revision.pdf').exists():
    text='\n'.join(page.extract_text() for page in PdfReader(root/'browser-provisional-revision.pdf',strict=True).pages)
    for value in ['PROVISIONAL - quote number assigned after sync',synced['header']['ref_no'],'Rev. 1','Revision provisional marker','104,025.00']: assert value in text
    results.append({'name':'browser-provisional-revision','provisional':True,'anticipatedRevision':1,'previewPrice':104025})
(root/'browser-pypdf-checks.json').write_text(json.dumps(results,indent=2),encoding='utf-8')
print('PASS: real browser downloads match stored quantities/prices/amounts/discount/total, headers, provisional banners and approved template.')
