"""Check original wordmark pixels and saved accounting under the approved PDF template."""
import copy
import datetime
import hashlib
import json
import math
import pathlib
import re
import zipfile
from decimal import Decimal, ROUND_HALF_UP
from pypdf import PdfReader

root = pathlib.Path(__file__).resolve().parent.parent
folder = root / 'logo-pdf-delivery'
original_image = (root / 'public/brand.jpg').read_bytes()
checks = []
fixture_checks = []

def cash(value):
    return format(Decimal(str(value)).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP), ',.2f')

def amount(value):
    return '-' if value == 0 else cash(value)

def near(actual, expected):
    # PDF coordinates are emitted to three decimals; pricing tolerances do not change.
    assert math.isclose(float(actual), float(expected), abs_tol=0.003), (actual, expected)

def wordmark_clips(page):
    state = {'clip': None, 'matrix': None}
    stack = []
    rectangle = None
    count = 0
    for operands, operation in page.get_contents().operations:
        if operation == b'q':
            stack.append(copy.deepcopy(state))
        elif operation == b'Q':
            state = stack.pop()
        elif operation == b're':
            rectangle = [float(n) for n in operands]
        elif operation in (b'W', b'W*'):
            state['clip'] = rectangle
        elif operation == b'cm':
            state['matrix'] = [float(n) for n in operands]
        elif operation == b'Do' and str(operands[0]) == '/BrandLogo':
            assert state['clip'] is not None and state['matrix'] is not None
            x, y, width, height = state['clip']
            a, b, c, d, image_x, image_y = state['matrix']
            scale = width / 600
            near(height, 73 * scale)
            near(a, 673 * scale)
            near(d, 159 * scale)
            near(b, 0)
            near(c, 0)
            near(image_x, x - 40 * scale)
            near(image_y, y + height - (159 - 6) * scale)
            count += 1
    return count

for fixture in json.loads((folder / 'logo-regression-fixtures.json').read_text(encoding='utf-8')):
    name = fixture['name']
    before = PdfReader(folder / (name + '-before.pdf'), strict=True)
    after = PdfReader(folder / (name + '-after.pdf'), strict=True)
    assert len(before.pages) == fixture['beforePageCount']
    assert len(after.pages) == fixture['afterPageCount']
    old_text = '\n'.join(page.extract_text() for page in before.pages)
    text = '\n'.join(page.extract_text() for page in after.pages)
    account = fixture['accounting']

    # The approved template changes full text and pagination, while accounting
    # remains identical to both the saved quote and the pre-template baseline.
    for line, item in zip(account['lines'], fixture['quote']['items']):
        qty = format(line['qty'], '.15g')
        unit = item.get('input', {}).get('unit') or item.get('unit') or ('assy' if item['type'] == 'panelboard' else '')
        row_pattern = (
            r'^' + re.escape(str(line['pos']) + '.0') + r'\s+' + re.escape(qty)
            + (r'\s+' + re.escape(unit) if unit else '')
            + r'\s+PHP\s+' + re.escape(amount(line['unit']))
            + r'\s+PHP\s+' + re.escape(amount(line['amount'])) + r'\s*$'
        )
        assert re.search(row_pattern, text, re.MULTILINE), f'{name}: saved line {line["pos"]} values missing'
        assert cash(line['unit']) in old_text and cash(line['amount']) in old_text
    for label, value in [('Total', account['subtotal']), ('Less Discount', account['subtotal'] - account['total']), ('Grand Total', account['total'])]:
        assert re.search(r'^' + label + r'\s+PHP\s+' + re.escape(amount(value)) + r'\s*$', text, re.MULTILINE), name + ': ' + label
    assert cash(account['total']) in old_text
    document = fixture['document']
    assert ('REF. NO. : ' + document['reference']) in text
    if document['revision']:
        assert ('Rev. ' + str(document['revision'])) in text
    if document.get('date'):
        date = datetime.date.fromisoformat(document['date'][:10])
        assert (date.strftime('%B') + ' ' + str(date.day) + ', ' + str(date.year)) in text
    for key in ['attn', 'delivery_address', 'quotation_of', 'note', 'delivery_text', 'closing_note']:
        value = document['header'].get(key)
        if value:
            assert re.sub(r'\s+', ' ', value).strip() in re.sub(r'\s+', ' ', text)
    assert 'Quotation - Terms & Conditions' in text
    assert 'Technical Standards & Compliance' in text
    assert 'BPC-SALES26 - F001' in text
    assert not re.search(r'\b(?:labor|markup|commission)\b|Calculation details|internal_secret_cost|DO NOT PRINT', text, re.IGNORECASE)
    if fixture['options'].get('provisional'):
        assert 'PROVISIONAL' in text

    logo_count = 0
    for index, page in enumerate(after.pages):
        assert f'Page {index + 1} of {len(after.pages)}' in page.extract_text()
        images = page['/Resources'].get('/XObject', {})
        if '/BrandLogo' in images:
            image = images['/BrandLogo'].get_object()
            assert image['/Width'] == 673 and image['/Height'] == 159
            assert image['/Filter'] == '/DCTDecode'
            assert image._data == original_image, 'Original wordmark source pixels must remain unchanged'
        count = wordmark_clips(page)
        logo_count += count
        checks.append({'fixture': name, 'page': index + 1, 'wordmarkClips': count, 'originalJpegIdentical': True, 'footerMatchesPageTree': True})
    assert logo_count > 0
    fixture_checks.append({'fixture': name, 'savedLinesVerified': len(account['lines']), 'savedAccountingPreserved': True, 'headerVerified': True, 'beforePages': len(before.pages), 'currentPages': len(after.pages)})

# Server, engine and UI have authorized changes. Dedicated regressions cover
# route preservation, append-only behavior and the approved pricing exception.
protected = ['seed.json', 'migrate.js', 'public/workbook-runtime.js', 'public/workbook-data.js']
with zipfile.ZipFile(root / 'BradSmart-improvements.zip') as baseline:
    for filename in protected:
        assert baseline.read(filename) == (root / filename).read_bytes(), filename + ' changed unexpectedly'
result = {'fixtures': fixture_checks, 'pages': checks, 'protectedFilesIdentical': protected, 'logoSha256': hashlib.sha256(original_image).hexdigest()}
(folder / 'pdf-regression-results.json').write_text(json.dumps(result, indent=2) + '\n')
print(f'PASS: {len(checks)} current-template PDF pages; saved accounting, header fields, wordmark pixels/clips and footers verified; {len(protected)} source inputs unchanged.')
