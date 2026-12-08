"""Copy numeric Core-14 advance-width facts from the installed PDF QA package.
No font program, pypdf runtime dependency or embedded font is added to the app.
"""
import json, pathlib, re
from pypdf._codecs.core_font_metrics import CORE_FONT_METRICS

root=pathlib.Path(__file__).resolve().parent.parent
names=['Times-Roman','Times-Bold','Times-Italic','Times-BoldItalic']
widths=[[CORE_FONT_METRICS[name].character_widths.get(bytes([i]).decode('cp1252',errors='replace'),0) for i in range(256)] for name in names]
target=root/'public/pdf-layout.js'
source=target.read_text(encoding='utf-8')
source=re.sub(r'const TIMES = /\* TIMES_METRICS \*/ [^;]*;', 'const TIMES = /* TIMES_METRICS */ '+json.dumps(widths,separators=(',',':'))+';',source)
target.write_text(source,encoding='utf-8')
print('Inlined Core-14 Times advance widths; no font programs embedded.')
