from playwright.sync_api import sync_playwright
from pathlib import Path
import os,sys
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox'])
 p=br.new_page(viewport=dict(width=1100,height=650),has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(Path(sys.argv[1] if len(sys.argv)>1 else 'live.html').resolve().as_uri())
 p.wait_for_function('window.eval("ready")',timeout=9000)
 p.evaluate('paused=true;window.requestAnimationFrame=()=>{}')
 p.wait_for_timeout(150)
 print(p.evaluate('''()=>{
 if(points.length!==192||names.length!==96||new Set(order).size!==12)throw Error('catalog')
 for(let w of walks)for(let [i,p] of w.entries()){
 let next=w[(i+1)%w.length]
 if(p.X!==next.x||p.Y!==next.y||p.end<=p.start)throw Error('gap '+p.start)
 }
 for(let t=0;t<period;t+=.05){
 let a=pose(0,t),b=pose(1,t)
 if(a.carry&&b.carry===a.carry)throw Error('duplicate '+t)
 }
 let count=0;prev=-1
 for(age=0;age<period;age+=.8){
 for(let e of events)if(e.t>prev&&e.t<=age)fireAt(e.key,false)
 prev=age;render();count++
 }
 age=6;render();let x=pose(0).x;requestStory("D")
 if(order[1]!=="D"||pose(0).x!==x)throw Error("queue")
 return [count,order,period]
 }'''))
 p.click('#sound')
 p.evaluate('''()=>{for(let i=0;i<96;i++){
 age+=.5;render();fireAt(i);render();if($('shelf').open)$('shelf').close()
 }}''')
 p.wait_for_timeout(300)
 for w,h in [(320,568),(390,844),(844,390),(1440,900)]:
    p.set_viewport_size(dict(width=w,height=h));p.wait_for_timeout(100)
    assert p.evaluate("()=>{let b=$('controls').getBoundingClientRect();return b.x>=0&&b.right<=innerWidth+1&&b.bottom<=innerHeight+1}")
    p.tap('#home');p.tap('#in');assert p.evaluate('zoom>1')
    p.tap('#spark');p.tap('#album');p.tap('#closeShelf')
 br.close()
 assert not errors,errors[:4]
 print('OK · Live')
