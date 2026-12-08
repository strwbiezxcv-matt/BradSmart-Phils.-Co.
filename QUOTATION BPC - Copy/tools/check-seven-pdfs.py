"""Strict PDF checks for the approved customer template and immutable amounts."""
import datetime, json, pathlib, re
from pypdf import PdfReader

root=pathlib.Path(__file__).resolve().parent.parent/'pdf-seven-delivery'
fixtures=json.loads((root/'fixtures.json').read_text(encoding='utf-8'))
clean=lambda value: re.sub(r'\s+',' ',str(value)).strip()
cash=lambda value: '-' if value==0 else f'{value:,.2f}'
results=[]
for fixture in fixtures:
    reader=PdfReader(root/(fixture['name']+'.pdf'),strict=True)
    assert len(reader.pages)==fixture['pageCount']
    pages=[p.extract_text() for p in reader.pages]
    text=clean('\n'.join(pages));quote=fixture['quote'];header=quote['header']
    for value in ['BradSmart Phils. Co.',quote['client'].upper(),quote.get('project',''),'Delivery Address :','Tin Number :','Email Address :','Tel/No :','Attn :','Quotation of :','Project name :','NOTE :',"Sir/Ma'am:",'Total','Less Discount','Grand Total','VAT EXCLUSIVE :','Quotation - Terms & Conditions','Technical Standards & Compliance','Any further queries please do not hesitate to call us.','PREPARED & APPROVED : ESTIMATE DEPT.','APPROVED :','NOTED BY :','CONFORMED BY:','Authorized Name & Signature','BPC-SALES26 - F001']:
        assert clean(value) in text,(fixture['name'],value)
    for key in ['attn','delivery_address','quotation_of','note','closing_note','delivery_text']:
        assert clean(header.get(key,'')) in text,(fixture['name'],key)
    for key in ['tin','email','tel']: assert clean(quote['client_details'].get(key,'')) in text
    assert clean(header.get('delivery_address') or quote['client_details'].get('address','')) in text
    date=datetime.date.fromisoformat(header['quote_date']);assert f'{date:%B} {date.day}, {date.year}' in text
    reference=header.get('ref_no') or quote['number'] or 'Pending sync';assert reference in text
    if header.get('rev_no',0)>0: assert 'Rev. '+str(header['rev_no']) in text
    if quote.get('provisional'): assert 'PROVISIONAL - quote number assigned after sync' in text
    else: assert 'PROVISIONAL' not in text
    subtotal=0
    for item in quote['items']:
        subtotal+=item['qty']*item['unit_price']
        assert item['input']['name'] in text
        assert cash(item['unit_price']) in text
        assert cash(item['unit_price']*item['qty']) in text
        spec=item['result']['description']
        assert clean(spec['paragraph']) in text
        for row in spec['schedule']:
            sequence=' '.join(str(row[k]) for k in ['qty','atf','pole','voltage','kaic','type','model'])
            assert sequence in text,(fixture['name'],sequence)
    for value in [subtotal,subtotal-quote['total'],quote['total']]: assert cash(value) in text
    for index,page in enumerate(reader.pages):
        assert f'Page {index+1} of {len(reader.pages)}' in pages[index]
        assert abs(float(page.mediabox.width)-595.28)<.001 and abs(float(page.mediabox.height)-841.89)<.001
        if fixture['pageKinds'][index]=='items':
            for label in ['ITEM','QTY','UNIT','DESCRIPTION','UNIT PRICE','AMOUNT','MAIN/BRS','AT/AF','POLE','VOLTAGE','KAIC','TYPE','BREAKER']: assert label in pages[index]
        fonts=page['/Resources']['/Font']
        assert {str(f.get_object()['/BaseFont']) for f in fonts.values()}=={'/Helvetica','/Helvetica-Bold','/Times-Roman','/Times-Bold','/Times-Italic'}
        assert all('/FontFile' not in str(f.get_object()) for f in fonts.values())
    assert not re.search(r'\boverhead\b|\bmarkup\b|\bcommission\b|material cost|net price|catalog list price|\blabor\b|internal_secret_cost',text,re.I)
    if fixture['name']=='sample-six-panels':
        assert '9. Freight & Packing:' in pages[0]
        assert '10. Cancellation Policy:' not in pages[0]
        assert '10. Cancellation Policy:' in pages[1]
    if fixture['name']=='forty-items':
        for i in range(1,41):
            assert len([p for p in pages if re.search(r'Panel '+str(i)+r'\b',p)])==1
    contents=b'\n'.join(p.get_contents().get_data() for p in reader.pages)
    for fill in [b'1 0.86 0.89 rg',b'0.83 0.91 0.98 rg',b'1 1 0 rg',b'0.82 0.91 0.98 rg']: assert fill in contents
    resources=reader.pages[0]['/Resources']['/XObject']
    assert len(resources)==(3 if fixture['name']=='uploaded-jpeg-images' else 1)
    (root/(fixture['name']+'.txt')).write_text('\n'.join(pages),encoding='utf-8')
    results.append({'name':fixture['name'],'pages':len(pages),'strictParse':True,'headerAndScheduleMatch':True,'savedAmountsMatch':True,'noInternalCosting':True})
browser_print=None
if (root/'sample-browser-print.pdf').exists():
    native=PdfReader(root/'sample-six-panels.pdf',strict=True)
    printed=PdfReader(root/'sample-browser-print.pdf',strict=True)
    assert len(native.pages)==len(printed.pages)==2
    for n,p in zip(native.pages,printed.pages):
        # The native PDF adds invisible searchable logo text. The printed SVG
        # retains the raster wordmark; every customer body string is identical.
        assert clean(n.extract_text()).replace('BradSmart Phils. Co.','').strip()==clean(p.extract_text()).replace('BradSmart Phils. Co.','').strip()
    browser_print={'pages':2,'customerBodyTextIdentical':True,'strictParse':True}
(root/'pypdf-results.json').write_text(json.dumps({'pypdf':__import__('pypdf').__version__,'fixtures':results,'pages':sum(x['pages'] for x in results),'browserPrint':browser_print},indent=2)+'\n',encoding='utf-8')
print(f'PASS: {len(results)} template fixtures / {sum(x["pages"] for x in results)} pages; exact header/schedules, saved amounts, full terms/signatures, base-14 fonts, JPEG settings, page breaks and privacy.')
