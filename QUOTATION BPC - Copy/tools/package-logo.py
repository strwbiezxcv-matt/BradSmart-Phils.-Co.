"""Package the complete, narrowly scoped original-logo update and its evidence."""
import hashlib, json, pathlib, zipfile

root = pathlib.Path(__file__).resolve().parent.parent
folder = root / 'logo-pdf-delivery'
report = '''# BradSmart wordmark-only logo correction

The user clarified that the logo is ONLY the BradSmart Phils. Co. wordmark, excluding tagline and contact details. All visible branding now shows only that wordmark. The SVG and PDF share a 600x73 viewport starting at x40/y6 in the original source JPEG. This retains the existing lettering and pixels without reillustration. The source JPEG (image 35 from the supplied JECO PDF, SHA256 78e92ed5ab2ca4ea90cfafe2e973941f6fe2406e07de751c7753f7131dbe4970) remains unmodified as build input. Its tagline and contact block are clipped out in the app, icon, PDF and print.

This correction changes only visible logo artwork. PDF body text, values, descriptions, positions, page count and filenames are preserved. The full sample layout and breaker-grid, header, calculation-detail and revision work have not been applied in this update.

Complete changed runtime files: public/index.html, public/style.css, public/pdf.js, public/sw.js, public/icon.svg. New runtime files: public/brand.jpg (source), public/brand.js and public/brand.svg (wordmark). New build/verification/package tools and complete regression baselines are included. Existing element IDs and data attributes remain. SW cache is bradsmart-v13-wordmark-logo and includes all local brand assets.

Unchanged: server.js, seed.json, migrate.js, public/engine.js, public/workbook-runtime.js, public/workbook-data.js, public/workbook-calculators.js and public/app.js were compared byte-for-byte with the prior completed delivery. There are no pricing, authentication, route, database, trigger, status or outbox changes. No new runtime dependency or network asset was added.

Verification: 21 original pricing checks finish ALL MATCH (116555, 16850, 600, 8265). 83 PDF writer assertions pass. Strict pypdf checks pass for six pages across ordinary, 45-line and provisional fixtures, with all customer body text exactly equal before and after the logo replacement. Each image stream equals the original JPEG byte-for-byte and uses the wordmark-only clip. Edge and Chrome native PDF readers render both single-page and four-page documents. Adobe Reader was not tested. Responsive Edge checks pass at 360/768/1440, with functional mobile drawer and collapse controls, no horizontal overflow, cached wordmark after offline reload, online/offline printing using saved 8265 unit/16530 total, no repricing and zero browser exceptions. Visual review confirms no tagline or contact details appear in the displayed logo.

Source reference observations: the PDF's printed date is November 5, 2026 despite the October filename. It has two A4 pages, six panels, 26 breaker schedule rows and dash prices/totals. No sample prices, client fields, partner badges or signature images were copied into quotation data. Detailed reference observations are in reference/findings.md.

This ZIP is a complete source overlay for the existing application, not a standalone installation. Keep the existing runtime/server/data files and replace the included public files, then restart start.cmd and reload. For development, regenerate brand.js/icon.svg with Python tools/build-brand.py. Run node test_pdf.js, node test_engine.js, node test_brand.js, Python tools/check-brand-pdfs.py and node test_brand_browser.js. Python PDF checks use the existing pypdf QA environment and prior BradSmart-improvements.zip as their unchanged-code baseline.
'''
(folder / 'REPORT.md').write_text(report,encoding='utf-8')
paths = [root / name for name in ['public/index.html','public/style.css','public/pdf.js','public/sw.js','public/icon.svg','public/brand.jpg','public/brand.js','public/brand.svg','tools/build-brand.py','tools/check-brand-pdfs.py','tools/package-logo.py','test_brand.js','test_brand_browser.js']]
paths += [p for p in folder.rglob('*') if p.is_file() and p.name != 'manifest.json']
manifest = [{'path':p.relative_to(root).as_posix(),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for p in sorted(paths)]
(folder / 'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
paths.append(folder / 'manifest.json')
target = root / 'BradSmart-original-logo.zip'
with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as archive:
    for p in sorted(paths): archive.write(p,p.relative_to(root).as_posix())
with zipfile.ZipFile(target) as archive:
    assert archive.testzip() is None
    for entry in manifest: assert hashlib.sha256(archive.read(entry['path'])).hexdigest() == entry['sha256']
print(f'PASS: {len(paths)} complete files; ZIP CRC and SHA256 verified; {target.stat().st_size:,} bytes')
