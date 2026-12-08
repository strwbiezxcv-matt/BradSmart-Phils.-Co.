"""Strictly validate legacy quote fixtures in the approved customer document layout."""
import json, pathlib, re
from pypdf import PdfReader
root=pathlib.Path(__file__).resolve().parent.parent/'pdf-delivery'
fixtures=json.loads((root/'pdf-fixtures.json').read_text(encoding='utf-8'))
results=[]
for case in fixtures:
    reader=PdfReader(root/(case['name']+'.pdf'),strict=True)
    assert len(reader.pages)==case['pageCount']
    pages=[page.extract_text() or '' for page in reader.pages]
    text=re.sub(r'\s+',' ','\n'.join(pages));quote=case['quote']
    assert 'BradSmart Phils. Co.' in text
    assert ('PROVISIONAL - quote number assigned after sync' if case['options'].get('provisional') else quote.get('header',{}).get('ref_no') or quote['number']) in text
    assert quote['client'].upper() in text and quote['project'] in text
    assert f'{quote["total"]:,.2f}' in text
    subtotal=sum(i['qty']*i['unit_price'] for i in quote['items'])
    for value in [subtotal,subtotal-quote['total']]: assert f'{value:,.2f}' in text
    for item in quote['items']:
        assert f'{item["unit_price"]:,.2f}' in text
        assert f'{item["unit_price"]*item["qty"]:,.2f}' in text
        if item['type']!='panelboard':
            dimensions=[item['input'][key] for key in ['h','w','d'] if key in item['input']]
            assert ' x '.join(str(value) for value in dimensions)+' mm' in text
    for index,page in enumerate(reader.pages):
        assert f'Page {index+1} of {len(reader.pages)}' in pages[index]
        assert abs(float(page.mediabox.width)-595.28)<.001 and abs(float(page.mediabox.height)-841.89)<.001
    for label in ['ITEM','QTY','UNIT','DESCRIPTION','UNIT PRICE','AMOUNT','MAIN/BRS','AT/AF','POLE','VOLTAGE','KAIC','TYPE','BREAKER','Less Discount','Grand Total','Quotation - Terms & Conditions','Technical Standards & Compliance','BPC-SALES26 - F001']: assert label in text
    assert not re.search(r'\boverhead\b|\bmarkup\b|\bcommission\b|internal_secret_cost|net price|catalog list|\blabor\b|DO NOT PRINT|987654321',text,re.I)
    results.append({'name':case['name'],'pages':len(reader.pages),'textExtractable':True,'strictParse':True,'savedValuesMatch':True,'approvedTemplate':True})
    (root/(case['name']+'.txt')).write_text('\n'.join(pages),encoding='utf-8')
(root/'pypdf-checks.json').write_text(json.dumps({'pypdf':__import__('pypdf').__version__,'fixtures':results},indent=2),encoding='utf-8')
print('PASS: strict pypdf parsing, saved legacy amounts/discount, dimensions, approved template, page numbering and internal-cost privacy.')
