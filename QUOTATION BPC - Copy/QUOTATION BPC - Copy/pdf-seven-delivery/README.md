# Final quotation PDF and print template

The customer document now follows the supplied JECO sample: centered wordmark,
separate tagline/contact lines, date/client/address block, reference and NOTE box,
designation/specification/breaker schedules, accounting amounts, three colored
totals, closing note/VAT, complete terms, technical standards and the four-column
signature block. The logo artwork is the **wordmark only**. The sample's partner
badges and signatures are absent unless an administrator uploads JPEG images.

Downloads remain dependency-free PDF 1.4 with valid xref tables, A4 portrait and
five nonembedded base-14 fonts: Helvetica, Helvetica-Bold, Times-Roman, Times-Bold
and Times-Italic. Amounts use the explicitly permitted PHP fallback and a dash for
zero. Item blocks and the signature block stay together. Item continuation pages
repeat the table header, and every page contains Page X of Y. An item or header
that cannot fit on a page produces a clear export error rather than truncation.

Print uses SVG pages emitted by the same drawing operations as the native PDF.
It shares wrapping, pagination, coordinates, colors, text and saved amounts. The
browser-print PDF of the six-panel sample has exactly two pages, and strict
pypdf extraction confirms that every customer body string equals the native PDF
on both pages. The raster wordmark is searchable in the native PDF through
invisible accessible text; this extra text is the only extraction difference.

PDF/print reads immutable stored quantities, unit prices, results, header fields,
client metadata and document settings. Export never invokes the pricing engine.
The existing owner checks and scoped offline snapshots remain. Enhanced v2
quotes, legacy quotes, revisions and offline queued snapshots are supported.
Pending revisions show their anticipated next revision number and PROVISIONAL;
the server remains authoritative when synchronization accepts the revision.

## Verified results

- `node test_pdf.js`: **92** PDF writer assertions, including xref offsets,
  privacy, encoding, wrapping and three legacy fixtures. The 45-line legacy
  fixture occupies **four pages**.
- `node test_seven_pdf.js`: **300** template assertions. Six fixtures cover the
  sample's six source panels, full headers/Rev. 2, 40 items, provisional export,
  accounting zero and administrator-uploaded JPEGs. These occupy **16 pages**;
  the 40-item fixture occupies **six pages**. SVG print page/footer counts match.
  Oversized header/note rejection is tested.
- `tools/check-seven-pdfs.py`: strict pypdf 7.0.1 parsing across all six fixtures,
  every saved amount and schedule, full terms/signatures, A4 dimensions,
  base-14 fonts, image presence and privacy. The six-panel sample puts terms
  **1–9 on page 1 and term 10 onward on page 2**, as in the reference.
- Edge and Chrome each passed the real save/history/offline/provisional/download,
  print, reconnect synchronization, access control and **24** responsive/theme/
  reduced-motion combinations. A second provisional export after an offline
  revision shows the existing reference, Rev. 1 and its own captured note.
- `tools/check-browser-pdfs.py` checks the eight actual browser downloads against
  server snapshots and provisional captures, including the offline revision.
- Native Edge and Chrome readers opened both single-page and four-page PDFs.
  **Adobe Reader was not tested** because it is not installed; no Reader pass
  is claimed.
- Portable Poppler **26.09.0** `pdftoppm` rasterized the original reference, native
  sample PDF and browser-print PDF. The generated pages were visually reviewed
  for letterhead, metadata, table, totals, highlights, page break and signatures.
  Poppler is a QA tool only, not an application dependency.

## Source comparisons and deliberate differences

The reference's 26 schedule rows contain 182 compared non-group fields. **181
match**, with one source/sample difference retained: ELEV's A9F84332 branch is
**380V in the workbook** because the system/main is 380V; the sample prints 400V.
No source per-row voltage override exists. All requested KAIC values match the
workbook, including 10KAIC for that branch. See
`sample-schedule-comparison.json`; no value was forced to match the sample.

The source PDF's amounts are dashes, so it does not supply reference prices.
The six-panel numeric fixture uses actual workbook engine outputs; those values
are not inferred customer prices. The accounting-zero fixture is a separate
synthetic saved-value formatting test. The actual printed reference date is
**November 5, 2026**, despite the October date in its filename.

The source PDF embeds Times New Roman, Arial and Calibri subsets. The requested
base-14 substitutes therefore preserve the layout structure and content rather
than promising identical pixels. The required Page X of Y footer is an explicit
addition to the sample. No badge or signature art was copied into app defaults.

## Files and reproducibility

Runtime changes: `public/pdf.js`; new `public/pdf-layout.js` and
`public/document-defaults.js`. The shared `public/describe-item.js` supplies the
same source description used by the app and PDF. The parent integration loads
all three modules before pdf.js and caches them in the service worker.

Tests/tools: `test_pdf.js`, `test_pdf_browser.js`, `test_seven_pdf.js`,
`tools/check-pdfs.py`, `tools/check-browser-pdfs.py`,
`tools/check-seven-pdfs.py`, `tools/render-seven-print.js`,
`tools/build-times-metrics.py`, and `tools/CORE14-NOTICE.txt`.

Use the existing Python QA environment for the `check-*.py` tools. Regenerate
the native fixtures with `node test_seven_pdf.js`, then run
`node tools/render-seven-print.js` and `python tools/check-seven-pdfs.py` for
the independent browser-print comparison. `tools/build-times-metrics.py` reads
numeric AFM facts from the installed QA package; no PDF library or font program
is required by the application.

Poppler's portable release was obtained from the project's official release:
https://github.com/oschwartz10612/poppler-windows/releases/tag/v26.09.0-0
The downloaded ZIP SHA256 was verified as
`7a6f256a0ddf7536182246a5733331bf4677cbcc34f4663774947ad34556c8d0`.
The QA binary directory `tools/pdf-seven-qa` is excluded from source delivery.
