"""Проверка и сборка справочника. Нужен только Python 3.9+."""
from pathlib import Path
import sys,json
P=Path(__file__).resolve().parent
def read(f):return json.loads((P/(f+'.json')).read_text())
def require(ok,msg):
    if not ok: raise SystemExit('Ошибка проверки — '+str(msg))
def index(rows,count):
    d={i['id']:i for i in rows}
    require(len(d)==len(rows)==count,('количество или повтор ID',count,len(d)))
    return d
d,r,q,p=map(read,['HOUSE_DATA','RESOURCES','PROJECT_STATE','PROGRESS'])
a=index(r['interactions'],96)
s=index(d['scenes'],106)
t=index(d['engine']['stories'],12)
b=d['engine']['bridges']
m=d['motion']
g=d['geometry']
l=d['layers']['zones']
audio=index(r['audio'],35)
sec=index(r['secrets'],14)
require(q['integration']['stage']==r['stage'] and q['snapshot']==p['baseline']['commit'],'версия')
require(set(a)=={f'INT-{i:03}' for i in range(1,97)} and set(t)==set('ABCDEFGHIJKL'),'ID')
require(set(s)|set(b)==set(m) and set(s)==set(d['bindings']),'сцены и переходы')
require(len(g)==12 and g.keys()==l.keys()=={x['zone'] for x in a.values()},'зоны')
for k,x in {**s,**b}.items():
    require(x['zone'] in g and x['zone']==m[k]['zone'],k)
    require(set(m[k]['recipe'])<=d['animation']['primitives'].keys(),k)
    if k in s:require(d['bindings'][k]['zone']==x['zone'] and set(x['resources'])<=d['objects'].keys(),k)
def step(x):
    if isinstance(x,str):
        require(x in m,x)
        return x
    if 'optional' in x:return '('+step(x['optional'])+' по возможности)'
    return ' + '.join(map(step,x['parallel']))
for x in sec.values():require(x['interaction_id'] in a,x)
for k,x in a.items():
    require(x['air']['action']==int(k[4:]) and x['air']['slot']==(int(k[4:])-1)%8,k)
    require(x['audio'] in audio and x['result'] and x['gesture'],k)
    require(x['target'] in [None,*s,*t,*b,*['media:'+i for i in r['personal']['allowed_types']]],k)
    require(bool(x.get('implementation'))==(x['stage']!='pending'),k)
for k,v in p['accepted'].items():
    require(k in {*a,*s,*t,*b,*sec} and all(v.get(i) for i in ['commit','test','visual','device']),k)
    if k in a:require(a[k]['implementation'],k)
if p['production_ready']:require({*a,*s,*t,*b,*sec}<=p['accepted'].keys() and p.get('release_review'),'приёмка релиза')
for k,i in a.items():
    if i['dispatch']=='story':require(i['target'] in t,k)
    if i['dispatch']=='scene':require(i['target'] in s,k)
    if i['dispatch']=='local':require(i['target'] is None,k)
counts=sum(len(v['layers']) for v in l.values())
out=['# Дом · карта разработки','',f"{len(g)} зон · {len(s)} сцен · {len(b)} переходов · {len(t)} историй · {counts} слоёв · {len(audio)} звуков · {len(sec)} секретов.",
f"В прежнем date.html есть адаптации для {sum(bool(i['implementation']) for i in a.values())} из {len(a)} действий. В air.html подключено {len(a)} обработчиков. Подтверждено по полному протоколу {len(set(a)&p['accepted'].keys())}.",
'','## Истории','', 'Знак + означает параллельное исполнение с общей точкой завершения.','']
for k,v in t.items():out.append(f"- **{k} · {v['title']}** — "+' → '.join(map(step,v['steps'])))
labels={'visually_placed_native_px':'размечено','visually_estimated':'оценка','staging_anchor_missing_art':'нет графики'}
for z,v in g.items():
    rows=[i for i in a.values() if i['zone']==z]
    require(len(rows)==8 and v['size_px']==l[z]['native_size_px'],z)
    out+=['','## '+z+' · '+' × '.join(map(str,v['size_px'])),'','Слои — '+', '.join(i['id'] for i in l[z]['layers']), '', 'Сцены и переходы','']
    for k,i in {**s,**b}.items():
        if i['zone']==z:out.append(f"- {k} · {i.get('description',i['action'])} · "+', '.join(m[k]['recipe']))
    out+=['','| ID | Объект и жест | Проверяемый результат | Цель | Звук | Опора | В date.html |','|---|---|---|---|---|---|---|']
    for i in rows:
        obj=i['object']
        anchor=labels.get(v['objects'].get(obj,{}).get('status'),'по позе' if obj in ['cat','dog'] else 'привязать')
        out.append('| '+' | '.join([i['id'],obj+' · '+i['gesture'],i['result'],i['target'] or i['dispatch'],i['audio'],anchor,i['implementation'] or '—'])+' |')
out+=['','## Секреты · условия для проверки','']+[f"- {k} · {i['interaction_id']} · {i['condition']}" for k,i in sec.items()]
out+=['','## Исторические расхождения в date.html','']+[k+' · '+v['review']+'\n' for k,v in a.items() if v.get('review')]
result='\n'.join(out)+'\n'
file=P/'HOUSE.md'
if '--check' in sys.argv:require(file.exists() and file.read_text()==result,'обновить HOUSE.md через python3 sync.py')
else:file.write_text(result)
print('OK',out[2],out[3])
