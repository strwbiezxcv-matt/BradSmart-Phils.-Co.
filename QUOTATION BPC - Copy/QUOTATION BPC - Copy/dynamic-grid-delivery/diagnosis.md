# Breaker-grid diagnosis before implementation

This audit read the current grid, validation, draft/outbox, revision and PDF
boundaries. It changed no runtime file. Exact pre-change sources were retained in
`baseline/`; the citations below refer to those stable snapshots because the
implementation changes the current line numbers. SHA256 baselines for 13 protected
files are in `protected-hashes-before.json`.

## Confirmed causes

1. **The presentation always creates 18 branch rows.**
   [Grid line 34](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__modules__breaker-grid.js:34>)
   uses `Array.from({length:18})` regardless of how many breakers are selected.
   The row-number expression at
   [line 26](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__modules__breaker-grid.js:26>)
   displays workbook row numbers 21–38. There are no Add controls. This makes a
   short schedule look like an unfinished 18-row form, although no code requires
   all 18 rows to be completed.

2. **Visible slots are used as engine-array positions, leaving interior gaps.**
   [Grid lines 48–49, starting at 48](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__modules__breaker-grid.js:48>)
   pad `input.branches` with `null` to reach the selected slot and remove only
   trailing nulls. Entering a breaker below an empty first slot therefore leaves
   `branches[0]` empty. Clearing a row sets it to null at
   [line 46](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__modules__breaker-grid.js:46>).
   The dedicated clear-click handler at
   [app line 161](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__app.js:161>)
   runs before the older splice-based `rmb` handler, so a Clear action does not
   shift lower branches up. This is a numerical issue because the workbook uses
   the first branch's J21 height for enclosure sizing.

   A read-only engine diagnostic confirmed the consequence with the same one
   A9F74120 breaker, qty 1, no MAIN, PANELBOARD/15A-100A/NEMA 12/230V/one cubicle:

   | Input order | Final engine price | Used H × W × D |
   | --- | ---: | --- |
   | `[breaker]` | 11,020 | 359 × 410 × 90 |
   | `[null, breaker]` | 9,170 | 359 × 240 × 90 |

   These are an engine diagnostic, not a new LibreOffice-oracle claim. The fix
   must compact the live input before calculation, rather than only hiding rows
   or filtering the final save payload.

3. **Clearing quantity on a selected breaker does not apply the requested qty-1 default.**
   [Grid line 45](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__modules__breaker-grid.js:45>)
   preserves the selected model but writes `qty:''`. The catalog adapter at
   [validation line 21](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__modules__validation.js:21>)
   uses `qty??1`, which preserves the empty string. The unchanged source adapter
   [workbook-calculators line 27](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/public/workbook-calculators.js:27>)
   then rejects the nonpositive quantity. Conversely, quantity-first entry creates
   `{model:'',qty:...}` and reaches the generic unknown-model calculation error.
   Clearing MODEL at
   [grid line 43](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__modules__breaker-grid.js:43>)
   discards its prior quantity altogether. The two inputs therefore do not have
   a consistent empty/partial/used-row model.

4. **Quantity errors are not reported at the quantity cell.**
   [Grid refresh line 59](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__modules__breaker-grid.js:59>)
   renders only Unknown model or No price, and line 60 sets `aria-invalid` only
   on MODEL. Quantity has no corresponding row error or described-by target.
   [App lines 57–72, starting at 57](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__app.js:57>)
   convert calculation failures into a disabled Save and a general item-error
   message. The final save check at
   [line 191](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__app.js:191>)
   also rejects noninteger/zero quantities. Rejecting those partial rows is
   correct; the missing row-level guidance is what makes correction awkward.

5. **The unpriced-breaker confirmation is reset even when no used row changes.**
   [Grid line 51](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__modules__breaker-grid.js:51>)
   unconditionally clears `unpriced_confirmed` for every edit/clear operation.
   Thus clearing an unused row can revoke an existing acknowledgement for a
   different, actually used unpriced breaker. The badge detection itself is
   correct: [lines 10–12](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__modules__breaker-grid.js:10>)
   filter nulls and resolve current catalog rows. The actual save guards are
   [app line 58](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__app.js:58>)
   and [line 193](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__app.js:193>),
   with an independent server check at
   [server-extensions line 109](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/server-extensions.js:109>).
   Keep those guards for used unpriced rows; presentation-only empty rows should
   neither add a warning nor reset acknowledgement.

6. **The row's inherited control height and permanent warning space make it tall.**
   [CSS line 112](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__style.css:112>)
   gives inputs a 44px minimum height. Grid cells add 6px top/bottom padding at
   [line 426](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__style.css:426>),
   and every MODEL cell reserves a 16px warning block at
   [line 437](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__style.css:437>),
   even without an error. This accounts for roughly 74px before rounding and
   border effects rather than a compact 40px row. Existing horizontal scrolling
   is already contained at line 424; preserve it and scope sizing overrides to
   this grid. The sticky number/qty/MODEL widths total 326px, so the new controls
   and compact layout must also be checked inside the narrower phone card.

## Things that are not the cause

- MAIN is already optional. The source defaults initialize `main:null`, and the
  calculator passes that through. The grid's visible readonly qty 1 does not
  mean a main breaker is selected.
- There is no minimum branch count and no rule requiring 18 filled rows. A clean
  zero-breaker panel already prices at the existing 8,265 sample value.
- Completely null/empty entries are skipped by the catalog and unpriced checks.
  A quantity-only object is a partial row and must be flagged, not mistaken for a
  completed breaker or silently sent to the server.
- Client/header/revision-reason and reference-counter requirements are independent
  existing quotation rules. They should not be loosened to mask a grid problem.

## Minimum safe architecture

1. Keep `input.main` and a compact ordered `input.branches` as the only engine and
   saved-breaker payload. Add a UI-only row state for blanks/partial edits, keyed
   to the item rather than global slot numbers. New lines show three empty
   branches; reopened/revised lines show filled rows plus one empty row, capped
   at 18. Blank presentation rows are never persisted as branch-array entries.
2. Apply one row-state classification before calculation and save: completely
   empty, partial/error, or used. A known model with blank quantity uses 1.
   Quantity-only and unknown-model rows receive precise inline errors and block
   that item's save eligibility. Quantity must remain a positive whole number.
3. Publish used branches contiguously, preserving entered order. Deletion shifts
   lower used rows up. Map the engine's computed row `branches[n]` to the nth
   used row, not the nth displayed placeholder. Keep blank placeholders below
   used rows, including when the user initially types in a lower empty slot.
4. Reuse the existing `calc()`/`totals()` and in-place `recalcUi()` flow. It already
   updates grid values and the shared description preview at
   [app lines 106–109](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__app.js:106>).
   Reconcile only row DOM for add/delete/reindex, preserving focus, selection and
   the inner scroll position. Adding a placeholder must not alter price or
   unpriced acknowledgement.
5. Store only canonical filled rows at draft/save boundaries. Draft persistence
   currently stores `S.draft` verbatim at
   [api line 13](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__modules__api.js:13>),
   and the save payload copies `i.input` directly at
   [app line 194](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__app.js:194>).
   Revision pre-fill clones the saved inputs at
   [quotation-header line 13](<C:/Users/jramv/OneDrive/Desktop/QUOTATION BPC - Copy/dynamic-grid-delivery/baseline/public__modules__quotation-header.js:13>).
   Canonicalization at these boundaries naturally keeps future drafts, new
   outbox entries and revisions aligned without changing their wire shape.
6. Keep PDF and shared description code untouched. They consume saved or captured
   source results; removing placeholder input rows before engine evaluation is
   sufficient. Do not reprice historical saved quotes or alter old PDF snapshots
   while cleaning editable UI state.
7. Preserve all current data attributes and the unchanged 18-row engine limit.
   Add accessible Add/Add-5/Clear controls, a default-count constant, the exact
   first-branch help text and row-specific error IDs. Row count is presentation
   state, not a replacement for quantities or the workbook limit.

## Guardrails for review

- Do not make the engine skip or compact branches internally. Its first entry
  must remain J21, and the oracle compares compact filled input in that order.
- The protected engine result still contains 18 calculated source rows in
  `result.breakerGrid.branches`. This is diagnostic output, not an editable
  payload. "Only filled rows" assertions should inspect `input.branches` and
  the actual description/PDF schedule, not rewrite these fixed source outputs.
- Do not drop an invalid partial edit merely because canonical engine input
  omits it. It must still show its hint and block the affected line until fixed
  or deleted.
- Do not lose the existing unpriced confirmation or mark priced rows as
  unpriced because another display-only row is blank.
- Do not append a 19th visual row when 18 filled rows are reopened. The
  filled-plus-one rule is capped by the explicit workbook limit.
- Do not modify server, pricing, schema, PDF, sidebar or unrelated layouts. Run
  `python tools/check-dynamic-grid-protected.py` after implementation to verify
  all 13 protected file hashes against the captured baseline.
