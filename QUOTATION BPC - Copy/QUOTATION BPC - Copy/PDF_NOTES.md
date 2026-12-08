# Bradsmart PDF export

Download PDF and Print are available on the Save success state. History quotation
details have a separate Download PDF button beside the existing Print action.

## Saved values and permissions

The export takes stored server quote data: number, client, project, date, author,
item input/specification, quantity, unit_price, discount_pct and total. It never
calls the pricing engine for a saved export. Line amounts and subtotal use stored
quantity × stored unit price; the grand total is the stored quote total, not a
new discount calculation. Amounts use `PHP` and the same two-decimal locale format
as the existing UI, because standard Helvetica does not contain the peso sign.

The existing api(), cache/draft/outbox, authentication, pricing and Save functions
are unchanged. A read-only fetch observer clones successful existing quote API
responses and returns the original Promise/Response unchanged. It does not alter
request bodies, responses or endpoints. On an online saved export, the existing
quote-detail endpoint rechecks access; offline export uses the authenticated user's
own cached snapshot. Standard users must own the quote; admins retain their existing
access. Cache keys are scoped to the signed-in user. No PDF is sent to a server.

## Provisional offline exports

For a new offline save, the PDF helper captures the existing calc()/totals() results
at Save time and associates that snapshot with the request UUID. When the original
outbox confirms it is queued, PDF export becomes available with this exact notice
on every page:

`PROVISIONAL - quote number assigned after sync`

The local receipt is retained in a separate user-scoped IndexedDB store, so it remains
available from the pending section in History after an offline reload. It is not
recalculated from later catalog/config changes. After sync, the authoritative server
snapshot replaces the provisional model and supplies the official number and price.

Older queued records created before this update have no attributable preview/owner
snapshot. They must sync before an official PDF can be exported; the helper does not
invent ownership or a historical preview from a potentially changed catalog. Sync
retries are not mistaken for new offline saves. The existing outbox is not modified.

## Writer and formatting

public/pdf.js contains a plain JavaScript PDF 1.4 writer: A4 595 × 842 pt, 40 pt
margins, Helvetica and Helvetica-Bold, measured wrapping/truncation, automatic page
breaks, repeated table headers, zebra rows, stored totals and Page X of Y footers.
It constructs objects, streams, byte offsets, xref and trailer directly and returns
a Blob. An ordinary temporary download link saves Bradsmart-<quote number>.pdf;
there are no popup windows, remote services, runtime libraries or embedded fonts.

The `TERMS` constant near the top of public/pdf.js is the single editable validity/
terms placeholder. After changing static assets, update the service-worker version
and reload the app. The PDF cache version in this release is bradsmart-v6.

Text escapes parentheses and backslashes and uses WinAnsi encoding. Supported Latin
characters and typographic punctuation retain their glyphs; unsupported characters
are converted to ASCII equivalents where possible, otherwise `?`. Helvetica widths
are the actual Adobe AFM advances; PDF text is drawn without kerning so measured and
rendered advances agree. These are numeric metrics, not embedded font programs.

Metric sources: [PDFKit's Adobe AFM data](https://github.com/foliojs/pdfkit/tree/master/lib/font/data),
[Adobe AFM specification](https://www.adobe.com/content/dam/acom/en/devnet/font/pdfs/5004.AFM_Spec.pdf).
The development-only generator is tools/build-pdf-metrics.js. The running app needs
only the inline metric arrays already present in pdf.js.

Customer descriptions whitelist equipment/specification fields. Internal result
objects, net/list prices, overhead, markup, commission and labor are never rendered
into the PDF. Panel descriptions include rating, NEMA, cubicles and breaker models
with quantities. H/W/D labels explicitly use H × W × D; special fabrication has no
depth. The Print stylesheet remains black on white and hides controls/sidebar.

## Validation

Run `node test_pdf.js` for writer/xref/metrics/escaping checks. The isolated browser
test is `node test_pdf_browser.js`; set PDF_TEST_BROWSER to the Chrome executable
to run the same checks there. Tests use separate temporary databases and browser
profiles. Existing dimension tests remain applicable; node test_refinement.js checks
all ten Node/UI comparisons and offline saves with the PDF module enabled.

Python/pypdf is QA-only, not an app dependency. The requested parser check used an
isolated Python 3.13.5 runtime and pypdf 7.0.1 under tools/pdf-qa-python. Use
`python tools/check-pdfs.py` and `python tools/check-browser-pdfs.py` in an environment
with pypdf, or the isolated runtime if retained. No package.json dependency changed.

Actual saved/history/offline browser downloads were parsed strictly with pypdf and
their metadata, quantity, unit price, line amount, discount and total compared with
the saved server response. A 45-line fixture spans four pages; all 45 rows, repeated
headers and Page X of Y footers extract correctly. The PDF opened in the native
Edge and Chrome readers. Adobe Reader was not installed and has not been tested.

Complete check data and preview PDFs/screenshots are in pdf-delivery. This release
does not change the previous optional database migration or automatically migrate
the live database.
