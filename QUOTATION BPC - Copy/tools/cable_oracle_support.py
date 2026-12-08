"""Original Calc cell inputs/outputs for independent cable-tray fixtures."""
_length_formula=None
def recalculate(doc, case):
    global _length_formula
    sheet=doc.Sheets.getByName('CABLETRAY')
    cell=lambda a:sheet.getCellRangeByName(a)
    i=case['input']
    # Original C12 formula is restored for every case; custom length replaces it.
    if _length_formula is None:_length_formula=cell('C12').getFormula()
    cell('C12').setFormula(_length_formula)
    mapping={'product':'B2','shape':'B4','finish':'B6','cover':'I2','plate':'I4','separator':'I6','construction':'I8','stopper':'M14','w':'C10','h':'C11','length':'I11','hangerWidth':'M12','hangerHeight':'O12','batchQty':'K36'}
    for key,address in mapping.items():
        value=i[key]
        if isinstance(value,(int,float)):cell(address).setValue(float(value))
        else:cell(address).setString(str(value))
    doc.calculate()
    standard=None if cell('C12').getError() else cell('C12').getValue()
    if 'length' in i.get('size',{}):
        v=i['size']['length']
        if isinstance(v,(int,float)):cell('C12').setValue(float(v))
        else:cell('C12').setString(str(v))
        doc.calculate()
    outputs={'body':'F42','cover':'AL28','connector':'AU28','hanger':'AZ28','endCap':'BI28',
             'stopper':'BI50' if i['stopper']==cell('BB68').getString() else 'BI71'}
    selected=i.get('component','body')
    keys=[selected] if case.get('selectedOnly') else outputs.keys()
    without_cover=i['cover']==cell('AC47').getString()
    def subtotal(address):
        result=cell(address)
        return None if result.getError() else result.getValue()
    prices={key:0 if key=='cover' and without_cover else subtotal(outputs[key]) for key in keys}
    errors={outputs[key]:cell(outputs[key]).getError() for key in keys
            if prices[key] is None and (key==selected or 'size' not in i)}
    if cell('AC39').getError():errors['AC39']=cell('AC39').getError()
    oracle={'priceBasis':'subtotal'}
    if errors:return {**case,'oracle':{**oracle,'errors':errors}}
    used=subtotal('C12')
    blocks={} if case.get('selectedOnly') else {address:subtotal(address) for address in ['AL28','AU28','AZ28','BI28','BI50','BI71']}
    return {**case,'oracle':{**oracle,'prices':prices,'standardLength':standard,'usedLength':used,'blocks':blocks}}
