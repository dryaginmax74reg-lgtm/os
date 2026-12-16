"""Проверка обеих версий в Chromium. CHROMIUM указывает на исполняемый файл."""
from pathlib import Path
import os,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
    tab=browser.new_page(viewport={'width':1100,'height':650})
    errors=[]
    tab.on('pageerror',lambda e: errors.append(str(e)))
    tab.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' else None)
    tab.set_default_timeout(12000)
    tab.goto(Path(sys.argv[1] if len(sys.argv)>1 else 'air.html').resolve().as_uri())
    tab.wait_for_function('document.querySelector("#loading").hidden')
    tab.click('#cta')
    tab.wait_for_function("room===0&&!loading")
    tab.evaluate("auto=false")
    tab.evaluate("""async()=>{
      const check=(v,why)=>{if(!v)throw Error(why)};
      let keys=Object.keys({...book.scenes,...book.bridges});
      check(keys.length===121,'coverage');
      let realActor=actor;
      actor=(k,...args)=>{if(typeof k==='string')check(!!A[k],id+' asset '+k);return realActor(k,...args)};
      for(let k of keys){
        story='';seq=[k];idx=0;await change(k);pause(true);
        check(id===k,'failed to load '+k);
        for(let u of [0,.16,.28,.45,.53,.74,.925,1]){
          progress=u;elapsed=duration*u;age+=.21;
          transform();baseLayers(u);perform(k,u);front();fxDraw();extra();detailResponse();atmosphere();c.restore();
        }
      }
      actor=realActor;
      for(let s of letters){
        await start(s);let v=routes[s];idx=seq.indexOf(v[0]);await change(v[0]);progress=.53;offer();$('branch').click();
        check(seq.includes(v[2]),'branch '+s);
        for(let i=0;i<seq.length;i++){idx=i;await change(seq[i]);progress=.8;timeline();check(seen.has('contact'),id)}
      }
      await visit(11,'12.1');transform();baseLayers(.33);c.restore();
      check(!act(95)&&!act(91),'moving tram');
      for(let i=0;i<12;i++){
        for(let n=i*8+1;n<=i*8+8;n++){
          if(room!==i||story||n===89)await visit(i,i===10?'11.7':startIds[i]);
          state.gift=true;transform();baseLayers(.93);c.restore();
          check(act(n,.6,true),'action '+n);
          if($('shelf').open)$('shelf').close();
          while(loading)await new Promise(r=>setTimeout(r,10));
          transform();baseLayers(.6);perform(id,.6);front();fxDraw();extra();detailResponse();c.restore()
        }
      }
    }""")
    for w,h in [(320,568),(390,844),(844,390),(1440,900)]:
        tab.set_viewport_size(dict(width=w,height=h))
        tab.wait_for_timeout(125)
        assert tab.evaluate("""()=>['top','logo','bottom'].every(k=>{
        let r=$(k).getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1})""")
    browser.close()
    if errors:raise SystemExit(str(errors[:6]))
    print('OK · 121 sequences × 8 frames · 12 branches · 96 actions · 4 sizes')
