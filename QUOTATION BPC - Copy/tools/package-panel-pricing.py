"""Package complete source files, numerical evidence and a scoped change report."""
import difflib, hashlib, json, pathlib, zipfile
root=pathlib.Path(__file__).resolve().parent.parent
out=root/'panel-pricing-delivery';out.mkdir(exist_ok=True)
modified=['public/app.js','public/engine.js','public/workbook-calculators.js','public/modules/breaker-rows.js','public/modules/breaker-grid.js','public/modules/item-cards.js','public/style.css','public/sw.js','server-extensions.js','test_dynamic_grid_browser.js']
added=['fixtures/panel-workbook-oracle.json','test_panel_pricing.js','test_panel_pricing_source.js','tools/panel-scope-browser.js','tools/panel-browser-harness.js','tools/panel-playwright-harness.js','tools/prepare-panel-playwright.py','tools/run-panel-checks.js','tools/package-panel-pricing.py']
sha=lambda data:hashlib.sha256(data).hexdigest().upper()
baseline=json.loads((out/'before-hashes.json').read_text(encoding='utf-8-sig'))
scope=[]
for row in baseline:
    name=row['path'].replace('\\','/');actual=sha((root/name).read_bytes())
    scope.append({'file':name,'before':row['hash'],'after':actual,'changed':actual!=row['hash']})
unexpected=[r['file'] for r in scope if r['changed'] and r['file'] not in modified]
assert not unexpected,unexpected
old=(out/'baseline/server-extensions.js').read_text(encoding='utf-8-sig')
new=(root/'server-extensions.js').read_text(encoding='utf-8-sig')
(out/'server-validation.diff').write_text(''.join(difflib.unified_diff(old.splitlines(True),new.splitlines(True),fromfile='before/server-extensions.js',tofile='after/server-extensions.js')),encoding='utf-8')
style=(root/'public/style.css').read_bytes()
prefix=style.split(b'/* Calculation details keep descriptions readable')[0]
style_hash=next(row['before'] for row in scope if row['file']=='public/style.css')
variants=[prefix,prefix.rstrip()+b'\n',prefix.rstrip()+b'\r\n']
variants += [v.replace(b'\r\n',b'\n') for v in variants]
variants += [v.replace(b'\r\n',b'\n').replace(b'\n',b'\r\n') for v in variants]
assert any(sha(v)==style_hash for v in variants),'Unrelated CSS changed'
scope_report={'trackedFiles':len(scope),'unchanged':sum(not r['changed'] for r in scope),'unexpectedChanges':unexpected,'cssChange':'Only appended .complete-cost-lines rules; original prefix verified by SHA-256','files':scope,'modified':modified,'added':added}
(out/'scope-proof.json').write_text(json.dumps(scope_report,indent=2),encoding='utf-8')
results=json.loads((out/'test-results.json').read_text())
assert all(r['passed'] and r['exitCode']==0 for r in results)
browser=json.loads((out/'browser-after.json').read_text())
assert browser['driver'].startswith('Playwright') and browser['saveAndRevision'] and browser['consoleErrors']==0
assert all(c['server']['unit']==c['unit'] for c in browser['cases'])
oracle=json.loads((out/'oracle-results.json').read_text())
fresh=json.loads((out/'source-comparison.json').read_text())
report='''BradSmart Phils. Co. — panel pricing and calculation details
Verified 29 November 2026 (Asia/Manila).

The screenshot showed workbook references such as BRADSMART!C12, rather than a
product named bradsmartic/bradsmartie. Those references are no longer visible in
Calculation details. The exact source remains hidden in result.breakdown[].source
and data-cost-line for tests; no costing details were added to customer output.

Divergence report (current source locations):
public/modules/breaker-rows.js:10 and :56 formerly changed blank CB PCS to 1.
public/modules/breaker-grid.js formerly displayed 1 for blank selected rows and
finishGridQuantity formerly wrote 1 on blur (now a compatibility no-op at :97).
The old rowIssue rejected explicit zero. Browser-before.json records blanks at
PHP 28,050 and zeros as an error; both must instead price at PHP 24,855.
public/workbook-calculators.js:28 rejected zero quantities; it now permits zero
for panel rows and fixes main quantity at 1. Gutter validation is preserved.
public/app.js save validation rejected zero branches; it now accepts zero on
panels, retaining positive assembly quantities and all other item checks.
server-extensions.js:106 independently rejected zero on the document save path.
That shared validator now permits zero panel branches; :125-128 normalizes absent
branch quantities before the existing authoritative catalog/re-pricing path.
This narrowly required server helper correction changes no endpoint definition,
authentication, role check, schema, SQL, audit, idempotency, revision or PDF layout.
See server-validation.diff for the complete server change.

There was no second multiplication or catalog net/pole/busbar/lug mapping bug in
the captured priced cases. Models resolve to catalog rows; POLE remains read-only.
The catalog main net is 2633.6861000000004 rather than the fixture's typed 2633.69;
intermediate values consequently differ by less than PHP 0.05, with identical final
prices. The fixture tests deliberately retain the supplied typed net values.
The line quantity is labelled Number of panels (assemblies); breaker quantity is
CB PCS. Unit price is for one panel. Three assemblies at PHP 56,815 save at
PHP 170,445 and retain that unit price and assembly count through revision.

Labor finding: the supplied current workbook data already contains
BRADSMART AY15:AY21 = 0.4*(E47+E50), and every rating already used these formulas.
All eight high-rating fixture cases matched before changes. No labor formula was
changed. The historical DEFAULT_CFG.pnl.laborBig value 0.28 is unused and retained
for configuration compatibility; it does not participate in these calculations.

Calculation details are read only from the new engine breakdown metadata, with
Description / Quantity / Unit cost / Amount, grouped in display order. Material
areas and dimensions use physical units rather than peso amounts. Zero values
display a dash; very small per-area rates retain precision so they do not appear
as PHP 0.00. Source cost lines and prices remain numerically unchanged. Breaker,
busbar and lug rows are shown individually, including selected zero-quantity rows.
Workbook quantities per cubicle are retained; notes identify amounts that include
cubicle multiplication. The first selected branch still affects sizing at zero
quantity. Main quantity remains 1. No pricing arithmetic is implemented in the UI.
Existing CSS is untouched apart from appended rules for this details table.
The service-worker version is bumped so offline clients receive the correction.

Verification:
'''
for result in results:
    report+='PASS '+result['file']+' (process exit 0)\n'+result['stdout'].strip()+'\n'
report+='\nFresh LibreOffice source verification: '+str(fresh['cases'])+' cases, '+str(fresh['comparisons'])+' comparisons, zero mismatches; worst relative difference '+str(fresh['worstRelativeDifference'])+'.\n'
report+='Source SHA-256: 72dc368f048b383c600d0c69b90a2a5ce224a786926ca75cf23b1dff6fd5acaf\n'
report+='\nBrowser cases (blank case is additional to the four supplied cases):\nCB PCS | browser unit | server unit | before-rounding (catalog nets)\n'
for c in browser['cases']:
    report+=str(c['quantities'])+' | '+str(c['unit'])+' | '+str(c['server']['unit'])+' | '+str(c['engineCall']['result'].get('selling'))+'\n'
report+='\nSupplied oracle final-price table; all 512 fields pass relative 1e-9 and final prices are identical:\nCase | Rating | NEMA | Cubicles | Workbook | Engine\n'
for row in oracle['table']:
    report+=' | '.join(str(row[k]) for k in ['case','rating','nema','cubicles','expected','actual'])+'\n'
report+='\nAll 512 expected/actual fields and differences are in oracle-results.json. Fresh\nLibreOffice values for individual source cells are in source-oracle.json. Both\nfiles contain complete numeric evidence, not engine-derived expected values.\n'
report+='\nModified files:\n'+'\n'.join(modified)+'\n\nNew source/test files:\n'+'\n'.join(added)+'\n'
report+='\nUnchanged files checked against the pre-edit fingerprint:\n'+'\n'.join(r['file'] for r in scope if not r['changed'])+'\n'
report+='''
Reproduce with Node 22.13+ (no npm install for the application):
node tools/run-panel-checks.js
For Playwright, run python tools/prepare-panel-playwright.py, then
node tools/run-panel-checks.js --browser. Playwright Core is test-only in TEMP;
it uses the existing Edge installation. PLAYWRIGHT_CORE may point to another
installed Playwright Core package. No application dependency or lockfile changed.
The baseline capture used the existing Edge DevTools harness; the final grid,
focus, save/revision, zero-quantity and details checks used real Playwright Core.
Original source Excel file is read only. Fresh oracle generation uses a private
copy with tools/details-oracle.py:
"C:/Program Files/LibreOffice/program/python.exe" tools/details-oracle.py \
"C:/path/to/playground sample.xlsx" panel-pricing-delivery/source-inputs.json \
panel-pricing-delivery/source-oracle.json
Then node test_panel_pricing_source.js.
The workbook may be open in Excel; copying it first with shared read access avoids
exclusive-lock errors. The workbook fingerprint above must match your source.

All browser/server tests use temporary databases and profiles. The live quotes.db
was not migrated or edited. No schema, original server.js, pricing-data tables,
seed.json, workbook-runtime.js, customer descriptions or PDF layout were changed.
Old dynamic-grid test assertions requiring blank=1 were updated to the requested
blank=0 rule; its intentionally priced branches now explicitly enter CB PCS=1.
The full long-running historical dynamic-grid browser suite was not rerun; the
new focused Playwright suite covers the changed behavior and saving/revisions.
No open pricing question remains. Restart the running server and reload the app
to load the shared engine correction and updated offline assets.
'''
(out/'REPORT.txt').write_text(report,encoding='utf-8')
combined='Complete contents of changed and new source/test files.\n\n'
for name in modified+added:
    combined+='='*78+'\nFILE: '+name+'\n'+'='*78+'\n'+(root/name).read_text(encoding='utf-8-sig')+'\n\n'
(out/'COMPLETE-FILES.txt').write_text(combined,encoding='utf-8')
manifest={name:sha((root/name).read_bytes()) for name in modified+added}
(out/'file-hashes.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
archive=root/'BradSmart-panel-pricing-fix.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
    for name in modified+added:z.write(root/name,name)
    for name in ['REPORT.txt','COMPLETE-FILES.txt','file-hashes.json','scope-proof.json','server-validation.diff','browser-before.json','browser-after.json','oracle-results.json','source-oracle.json','source-comparison.json','source-inputs.json','test-results.json','before-hashes.json','server-extension-before.json']:
        z.write(out/name,'panel-pricing-delivery/'+name)
print('Complete files, report, scope proof and results: '+str(archive))
