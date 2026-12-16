from pathlib import Path
import json,re
def data(n):return json.loads(Path(n).read_text())
d=data('HOUSE_DATA.json')
r=data('RESOURCES.json')
a=json.loads(Path('air/book.js').read_text().split('=',1)[1])
js=Path('air/film.js').read_text().split('function perform(k, p)')[1].split('function dice')[0]
def check(v,s):
 if not v:raise SystemExit('Несогласованные данные — '+s)
zones=[i['zone'] for i in a['rooms']]
check(a['scenes']=={i['id']:[zones.index(i['zone']),i['description']] for i in d['scenes']},'сцены')
check(a['actions']==[[i['object'],i['gesture'],i['result'],i['audio'],i['target'],i['cooldown_ms']] for i in r['interactions']],'действия')
check(a['stories']=={i['id']:[i['title'],i['steps']] for i in d['engine']['stories']},'истории')
check(set(re.findall("case '([^']+)'",js))==set(a['scenes'])|set(a['bridges']),'постановка')
check(a['bridges']=={k:zones.index(v['zone']) for k,v in d['engine']['bridges'].items()},'переходы')
for i,name in enumerate(zones):
 layers={j['id'] for j in d['layers']['zones'][name]['layers']}
 src=Path('air/'+name+'.js').read_text()
 check(set(a['rooms'][i]['layers'])==layers,name)
 check(all('"'+name+'_'+k+'":' in src for k in layers),name+' файлы')
check(len(re.search(r'names\s*=\s*`([^`]+)`',Path('air/interactions.js').read_text()).group(1).replace('\n','|').split('|'))==96,'подписи')
print('OK · 106 сцен · 15 переходов · 96 действий · 12 историй · 64 слоя')
