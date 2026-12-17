from pathlib import Path
import re
s=Path('live.html').read_text()
def inject(m):
    code=Path(m[1]).read_text()
    assert '</script' not in code.lower()
    return '<script>\n'+code+'\n</script>'
s=re.sub(r'<script src="([^"]+)"></script>',inject,s)
assert '<script src' not in s
Path('PUNYA-Live.html').write_text(s)
