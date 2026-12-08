import json, pathlib, re, sys
from decimal import Decimal
from pypdf import PdfReader

root = pathlib.Path(__file__).resolve().parent.parent / 'pdf-delivery'
fixtures = json.loads((root / 'pdf-fixtures.json').read_text(encoding='utf-8'))
results = []
for case in fixtures:
    filename = root / (case['name'] + '.pdf')
    reader = PdfReader(filename, strict=True)
    assert len(reader.pages) == case['pageCount']
    text = '\n'.join(page.extract_text() or '' for page in reader.pages)
    quote = case['quote']
    assert 'Bradsmart Phils Co' in text
    assert ('PROVISIONAL - quote number assigned after sync' if case['options'].get('provisional') else quote['number']) in text
    assert 'Núñez & Sons (Electrical)' in text and '\\ Branch' in text
    assert '7.125%' in text
    assert 'PHP 114,321.45' in text
    assert not re.search(r'overhead|markup|commission|internal_secret_cost|net price|catalog list|labor|DO NOT PRINT|987654321', text, re.I)
    for index, page in enumerate(reader.pages):
        page_text = page.extract_text()
        assert f'Page {index+1} of {len(reader.pages)}' in page_text
        assert 'Description' in page_text and 'Unit price' in page_text and 'Amount' in page_text
        assert float(page.mediabox.width) == 595 and float(page.mediabox.height) == 842
    if len(quote['items']) == 3:
        for expected in ['Enclosure NEMA 12', '2000 x 1100 x 600 mm', 'Special fabrication', '900 x 60 mm', 'Panelboard', 'EZC100N x 1', 'EZ9F56363 x 4', 'PHP 116,555.00', 'PHP 600.00', 'PHP 1,800.00', 'PHP 8,265.00', 'PHP 126,620.00']:
            assert expected in text, expected
    if len(quote['items']) >= 40:
        for number in range(1, len(quote['items'])+1):
            assert re.search(r'(?m)^'+str(number)+r'\s+(Enclosure|Special fabrication|Panelboard)',text), number
    results.append({'name': case['name'], 'pages': len(reader.pages), 'textExtractable': True, 'strictParse': True})
    (root / (case['name'] + '.txt')).write_text(text, encoding='utf-8')
print('PASS: pypdf strict parsing, page counts, extracted amounts/discount/total, encoding/escaping, repeated headers/footers and no internal costing.')
(root / 'pypdf-checks.json').write_text(json.dumps({'pypdf': __import__('pypdf').__version__, 'fixtures': results}, indent=2), encoding='utf-8')
