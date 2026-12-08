import json, pathlib, re
from pypdf import PdfReader
root = pathlib.Path(__file__).resolve().parent.parent / 'pdf-delivery'
saved = json.loads((root / 'browser-saved-quote.json').read_text(encoding='utf-8'))
synced = json.loads((root / 'browser-synced-quote.json').read_text(encoding='utf-8'))
def cash(value): return f'PHP {value:,.2f}'
results = []
for name, quote in [('browser-saved-success',saved),('browser-history',saved),('browser-saved-offline',saved),('browser-saved-network-fallback',saved),('browser-synced',synced)]:
    reader = PdfReader(root / (name + '.pdf'), strict=True)
    text = '\n'.join(p.extract_text() for p in reader.pages)
    for value in [quote['number'],quote['client'],quote['project'],quote['author'],quote['created_at'],cash(quote['total']),str(quote['discount_pct'])+'%']:
        assert value in text, (name,value)
    subtotal=0
    for item in quote['items']:
        subtotal += item['unit_price']*item['qty']
        assert cash(item['unit_price']) in text
        assert cash(item['unit_price']*item['qty']) in text
        assert re.search(r'\b'+re.escape(str(item['qty']))+r'\b',text)
    assert cash(subtotal) in text
    assert not re.search(r'overhead|markup|commission|material cost|net price|catalog list price|labor',text,re.I)
    assert 'PROVISIONAL' not in text
    results.append({'name':name,'pages':len(reader.pages),'storedValuesMatch':True})
for name in ['browser-provisional','browser-provisional-after-reload']:
    reader=PdfReader(root/(name+'.pdf'),strict=True)
    for page in reader.pages:
        assert 'PROVISIONAL - quote number assigned after sync' in page.extract_text()
    text='\n'.join(p.extract_text() for p in reader.pages)
    assert cash(104025) in text and 'Offline provisional receipt' in text
    results.append({'name':name,'provisional':True,'previewPrice':104025})
(root/'browser-pypdf-checks.json').write_text(json.dumps(results,indent=2),encoding='utf-8')
print('PASS: pypdf extracted the real browser downloads; all saved line values, quantities, totals, discounts, metadata and provisional banners match.')
