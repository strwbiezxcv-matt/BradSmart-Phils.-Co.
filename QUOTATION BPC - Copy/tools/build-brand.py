"""Reuse the original wordmark pixels with an SVG/PDF viewport, offline."""
import base64, hashlib, json, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
image = (root / 'public/brand.jpg').read_bytes()
brand = {
    'name': 'BradSmart Phils. Co.',
    'width': 600,
    'height': 73,
    'imageWidth': 673,
    'imageHeight': 159,
    'crop': {'x': 40, 'y': 6},
    'sha256': hashlib.sha256(image).hexdigest(),
    'jpeg': base64.b64encode(image).decode('ascii'),
}
(root / 'public/brand.js').write_text(
    '/* Original JPEG from the supplied BPC2026 - J439 PDF, image 35.\n'
    '   Display only the BradSmart wordmark, excluding tagline/contact lines.\n'
    '   Original image bytes are preserved; SVG and PDF use the same viewport. */\n'
    "(function(root,factory){if(typeof module==='object')module.exports=factory();else root.BradSmartBrand=factory();})(this,function(){return Object.freeze("
    + json.dumps(brand, separators=(',', ':')) + ');});\n', encoding='utf-8')
wordmark = (
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="73" viewBox="40 6 600 73" role="img" aria-label="BradSmart Phils. Co.">'
    '<image width="673" height="159" href="data:image/jpeg;base64,'
    + brand['jpeg'] + '"/></svg>\n')
(root / 'public/brand.svg').write_text(wordmark, encoding='utf-8')
icon_height = 448 * brand['height'] / brand['width']
(root / 'public/icon.svg').write_text(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="BradSmart Phils. Co.">'
    '<rect width="512" height="512" fill="#fff"/>'
    f'<svg x="32" y="{(512-icon_height)/2:.3f}" width="448" height="{icon_height:.3f}" viewBox="40 6 600 73">'
    '<image width="673" height="159" href="data:image/jpeg;base64,'
    + brand['jpeg'] + '"/></svg></svg>\n', encoding='utf-8')
print('Wordmark-only logo built; original source SHA256 ' + brand['sha256'])
