"""Read customer schedule text directly from the supplied reference PDF."""
import argparse, hashlib, json, pathlib, re
from pypdf import PdfReader

root=pathlib.Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser();parser.add_argument('source',nargs='?',default=r'C:\Users\jramv\Downloads\BPC2026 - J439 - OCTOBER 26, 2026 - JECO DEVELOPMENT CORPORATION.pdf');args=parser.parse_args()
source=pathlib.Path(args.source);reader=PdfReader(source,strict=True)
names=['2PB (2F)','1PB (GF)','1BPB (LL1)','2BPB (LL2)','ACCU','ELEV'];groups=[]
pattern=re.compile(r'^(?:(MAIN\s*:|BRANCHES\s*:)\s*)?(\d+)\s+(\S+AT/\S+AF)\s+([1-4]P)\s+(\d+V)\s+(\d+KAIC)\s+(\S+)\s+(\S+)\s*$')
for page in reader.pages:
    for line in page.extract_text().splitlines():
        match=pattern.fullmatch(line.strip())
        if not match:continue
        group,qty,atf,pole,voltage,kaic,typ,model=match.groups();group=(group or '').replace('  ',' ')
        if group.startswith('MAIN'):groups.append({'designation':names[len(groups)],'schedule':[]})
        if not groups:raise ValueError('Branch schedule appeared before a main row')
        groups[-1]['schedule'].append({'group':group,'qty':int(qty),'atf':atf,'pole':pole,'voltage':voltage,'kaic':kaic,'type':typ,'model':model})
assert len(groups)==6 and sum(len(g['schedule']) for g in groups)==26
target=root/'engine-delivery/sample-pdf-schedules.json'
target.write_text(json.dumps({'source':source.name,'sourceHash':hashlib.sha256(source.read_bytes()).hexdigest(),'panels':groups},indent=2),encoding='utf-8')
print('Extracted six panels and26 schedule rows directly from the supplied PDF')
