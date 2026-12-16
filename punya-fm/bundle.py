from pathlib import Path
import re,json,zipfile
base=Path(__file__).parent
src=(base/'air.html').read_text()
assets=base/'air'
fixed=set(re.findall(r'<script src="air/(.*?)\.js"></script>',src))
def inline(m):return '<script>\n'+(assets/(m[1]+'.js')).read_text().replace('</script>','<\\/script>')+'\n</script>'
src=re.sub(r'<script src="air/(.*?)\.js"></script>',inline,src)
groups={}
for f in assets.glob('*.js'):
 if f.stem not in fixed and f.stem not in ['duets','trip']:
  s=f.read_text()
  if f.stem=='single':
   groups['single']=s[len('setRecord('):-2]
   continue
  assert s.startswith('receive(')
  groups[f.stem]=s[s.index(',')+1:-2]
src=src.replace('<script>', '<script>const embedded={'+','.join(json.dumps(k)+':'+v for k,v in groups.items())+'};</script><script>',1)
assert '<script src' not in src and 'const embedded=' in src
(base/'PUNYA-FM.html').write_text(src)
print(len(src),len(groups))
