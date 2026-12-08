"""Verify the dynamic-grid update does not change protected pricing/server/PDF files."""
import hashlib, json, pathlib

root=pathlib.Path(__file__).resolve().parent.parent
folder=root/'dynamic-grid-delivery'
before=json.loads((folder/'protected-hashes-before.json').read_text(encoding='utf-8'))
after=[]
for entry in before:
    value=(root/entry['path']).read_bytes()
    digest=hashlib.sha256(value).hexdigest()
    after.append({'path':entry['path'],'bytes':len(value),'sha256':digest,'unchanged':digest==entry['sha256']})
(folder/'protected-hashes-after.json').write_text(json.dumps(after,indent=2)+'\n',encoding='utf-8')
changed=[entry['path'] for entry in after if not entry['unchanged']]
assert not changed,'Files changed outside the dynamic-grid scope: '+', '.join(changed)
print(f'PASS: all {len(after)} protected pricing/server/seed/test/PDF files are byte-for-byte unchanged.')
