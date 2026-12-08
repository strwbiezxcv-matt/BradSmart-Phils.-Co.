"""Optional test-only Playwright Core; never installed into the application."""
import hashlib, io, json, pathlib, tarfile, tempfile, urllib.request
root = pathlib.Path(tempfile.gettempdir()) / 'bradsmart-panel-playwright'
root.mkdir(exist_ok=True)
metadata = json.load(urllib.request.urlopen('https://registry.npmjs.org/playwright-core/latest'))
archive = urllib.request.urlopen(metadata['dist']['tarball']).read()
assert hashlib.sha1(archive).hexdigest() == metadata['dist']['shasum']
with tarfile.open(fileobj=io.BytesIO(archive), mode='r:gz') as package:
    # Explicit writes also support the embedded Windows Python distribution.
    for member in package.getmembers():
        target = (root / member.name).resolve()
        assert target.is_relative_to(root.resolve())
        if member.isfile():
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(package.extractfile(member).read())
print('Playwright Core ' + metadata['version'], flush=True)
print(root / 'package', flush=True)
