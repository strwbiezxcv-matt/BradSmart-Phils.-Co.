"""Recalculate the unmodified source workbook through LibreOffice UNO.

Only a temporary working copy is opened. Pricing formulas are never reconstructed
from the application's engine. Run with LibreOffice's bundled python.exe.
"""
import argparse
import hashlib
import json
import pathlib
import shutil
import subprocess
import tempfile
import time
import uno
from com.sun.star.beans import PropertyValue


def prop(name, value):
    p = PropertyValue()
    p.Name, p.Value = name, value
    return p


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('source')
    parser.add_argument('cases')
    parser.add_argument('output')
    parser.add_argument('--resume', action='store_true')
    args = parser.parse_args()
    source = pathlib.Path(args.source).resolve()
    cases = json.loads(pathlib.Path(args.cases).read_text(encoding='utf-8'))
    work = pathlib.Path(tempfile.mkdtemp(prefix='bradsmart-oracle-'))
    copy = work / 'source.xlsx'
    shutil.copyfile(source, copy)
    fingerprint = hashlib.sha256(copy.read_bytes()).hexdigest()
    pipe = 'bradsmart_oracle_' + str(time.time_ns())
    office = pathlib.Path(uno.__file__).parent / 'soffice.exe'
    process = subprocess.Popen([
        str(office), '-env:UserInstallation=' + (work / 'profile').as_uri(),
        '--headless', '--norestore', '--nodefault', '--nofirststartwizard',
        '--accept=pipe,name=' + pipe + ';urp;StarOffice.ComponentContext',
    ], creationflags=subprocess.CREATE_NO_WINDOW)
    doc = desktop = None
    try:
        local = uno.getComponentContext()
        resolver = local.ServiceManager.createInstanceWithContext('com.sun.star.bridge.UnoUrlResolver', local)
        for attempt in range(100):
            try:
                context = resolver.resolve('uno:pipe,name=' + pipe + ';urp;StarOffice.ComponentContext')
                break
            except Exception:
                if process.poll() is not None:
                    raise RuntimeError('LibreOffice exited before UNO connected')
                time.sleep(0.1)
        else:
            raise RuntimeError('UNO connection timed out')
        desktop = context.ServiceManager.createInstanceWithContext('com.sun.star.frame.Desktop', context)
        print('Loading working copy', flush=True)
        doc = desktop.loadComponentFromURL(copy.as_uri(), '_blank', 0, (
            prop('Hidden', True), prop('ReadOnly', False),
            prop('UpdateDocMode', uno.getConstantByName('com.sun.star.document.UpdateDocMode.NO_UPDATE')),
            prop('MacroExecutionMode', uno.getConstantByName('com.sun.star.document.MacroExecMode.NEVER_EXECUTE')),
        ))
        doc.enableAutomaticCalculation(False)
        originals = {}
        results = []
        if args.resume and pathlib.Path(args.output).exists():
            previous = json.loads(pathlib.Path(args.output).read_text(encoding='utf-8'))
            if previous['sourceHash'] != fingerprint:
                raise RuntimeError('Cannot resume results from a different workbook')
            results = previous['cases']
            if [(c['id'], c['input']) for c in results] != [(c['id'], c['input']) for c in cases[:len(results)]]:
                raise RuntimeError('Resume cases do not match input matrix')
        for index, case in enumerate(cases):
            if index < len(results):
                continue
            if case.get('kind')=='cable':
                from cable_oracle_support import recalculate
                results.append(recalculate(doc,case))
                if index%100==0:
                    print(str(index+1)+'/'+str(len(cases))+' '+case['id'],flush=True)
                    pathlib.Path(args.output).write_text(json.dumps({'sourceHash':fingerprint,'cases':results}),encoding='utf-8')
                continue
            i = case['input']
            profile = i.get('profile', 'BRADSMART')
            sheet = doc.Sheets.getByName(profile)
            def cell(a):
                return sheet.getCellRangeByName(a)
            def put(a, value):
                c = cell(a)
                if value is None or value == '':
                    c.setString('')
                elif isinstance(value, (float, int)):
                    c.setValue(float(value))
                else:
                    c.setString(str(value))
            if profile not in originals:
                originals[profile] = {a: cell(a).getFormula() for a in ['C12', 'C13', 'C14']}
            for a, formula in originals[profile].items():
                cell(a).setFormula(formula)
            selector = {'PANELBOARD':'AS25', 'ATS':'AS26', 'MTS':'AS27', 'ECB':'AS28'}[i.get('panelType', 'PANELBOARD')]
            for a, v in {'B5': cell(selector).getString(), 'B8': i['rating'],
                         'G5': i['voltage'], 'J8': i['cubicles'], 'E12': i['nema'],
                         'G2': i.get('build'), 'D25': None,
                         'B71' if profile == 'SYNCHRONIZING' else 'B70': 'WITH OUT PILOT LIGHT',
                         'E106' if profile in ['BRADSMART', 'SYNCHRONIZING'] else 'E105': i.get('extras', 0)}.items():
                put(a, v)
            # Batch input rows through UNO; preserve all adjacent formulas and
            # the workbook's row-20 headings. No pricing cells are copied from JS.
            keys = ['qty','pole','atf','h','w','d','model','kaic240','kaic480','price','net','busbar','lugs']
            def breaker_values(breaker):
                breaker = breaker or {}
                values = []
                for key in keys:
                    v = breaker.get(key, 0 if key == 'qty' else '')
                    values.append('' if v is None else float(v) if isinstance(v,(int,float)) else str(v))
                return tuple(values)
            cell('G19:S19').setDataArray((breaker_values(i.get('main')),))
            branches = i.get('branches', [])
            cell('G21:S38').setDataArray(tuple(breaker_values(branches[j] if j < len(branches) else None) for j in range(18)))
            # calculate() recalculates the dependency graph dirtied by the inputs.
            # calculateAll() would also redo the huge unused catalog on every case.
            doc.calculate()
            standard = {k: cell(a).getValue() for k, a in {'h':'C12','w':'C13','d':'C14'}.items()}
            for k, a in {'h':'C12','w':'C13','d':'C14'}.items():
                v = i.get('size', {}).get(k)
                if v is not None and v != '':
                    put(a, v)
            doc.calculate()
            addresses = ['L12', 'E60' if profile == 'SYNCHRONIZING' else 'E59', 'C12', 'C13', 'C14']
            errors = {a: cell(a).getError() for a in addresses if cell(a).getError()}
            if errors:
                raise RuntimeError(str(case['id']) + ': workbook error ' + str(errors))
            results.append({**case, 'oracle': {'price':cell('L12').getValue(),
                'selling':cell(addresses[1]).getValue(), 'standard':standard,
                'used':{k:cell(a).getValue() for k,a in {'h':'C12','w':'C13','d':'C14'}.items()}}})
            if index % 50 == 0:
                print(str(index + 1) + '/' + str(len(cases)) + ' ' + case['id'], flush=True)
            if index % 100 == 0:
                pathlib.Path(args.output).write_text(json.dumps({'sourceHash':fingerprint, 'cases':results}), encoding='utf-8')
        provider = context.ServiceManager.createInstanceWithContext('com.sun.star.configuration.ConfigurationProvider', context)
        product = provider.createInstanceWithArguments('com.sun.star.configuration.ConfigurationAccess', (prop('nodepath', '/org.openoffice.Setup/Product'),))
        pathlib.Path(args.output).write_text(json.dumps({'sourceHash':fingerprint,
            'oracle':'LibreOffice ' + product.getPropertyValue('ooSetupVersionAboutBox') + ' (UNO)',
            'cases':results}, indent=2), encoding='utf-8')
        print('Wrote ' + str(len(results)) + ' independent oracle cases', flush=True)
    finally:
        if doc:
            doc.close(True)
        if desktop:
            desktop.terminate()
        try:
            process.wait(timeout=10)
        except subprocess.TimeoutExpired:
            process.terminate()
        shutil.rmtree(work)


if __name__ == '__main__':
    main()
