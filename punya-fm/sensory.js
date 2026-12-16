/* Stage 08. All sounds are generated locally, in the same context as the score. */
const RoomSound=(()=>{
 const active=new Set(),cache=new Map(),recent=new Map();
 let bus,score,mix,lastUpdate=-1,ducked=false;
 // frequency, seconds, noise proportion, exponential pitch ratio
 const timbres={
  bell:[1175,1.3,.01,1],bubble:[335,.22,.02,3],camera:[860,.15,.78,.26],car:[90,1.9,.35,1.55],
  cat_purr:[54,2.4,.24,.93],chime:[1568,1.4,.01,1],cloth:[185,.43,.98,.4],coffee:[117,2.7,.78,1.4],
  creak:[340,.54,.22,.6],cup:[1880,.48,.025,1],dice:[550,.42,.65,.6],dog:[234,.22,.32,.6],
  door:[116,.31,.4,.55],dryer:[350,1.5,.9,1],fire:[91,2,.97,1],food:[330,.26,.88,.7],
  keys:[2350,.44,.28,.96],kibble:[920,.57,.84,.71],leaves:[190,1,.96,1],note:[523,.9,.01,1],
  pad:[220,1.5,.02,1],paper:[880,.37,.98,1],radio_noise:[155,.38,.99,.7],sizzle:[780,1.7,.99,1],
  snow:[105,.56,.94,.34],step:[99,.19,.57,.41],switch:[640,.07,.29,.26],tape:[161,.32,.56,1.4],
  tram:[84,2.1,.42,.77],vinyl:[510,.74,.98,1],water:[450,1.6,.86,1.08],wheel:[226,.71,.83,1.1],
  wipe:[361,.5,.66,1.35],wood:[158,.22,.14,.67],zip:[520,.45,.82,1.95]
 };
 function init(){
  if(bus)return;
  mix=ac.createGain();mix.connect(ac.destination);
  bus=ac.createGain();score=ac.createGain();bus.connect(mix);score.connect(mix);
  volume();
 }
 function volume(){
  if(!mix)return;
  mix.gain.setTargetAtTime(playing&&!document.hidden?(ducked?.178:1):0,ac.currentTime,.065);
  score.gain.setTargetAtTime(ambience==='quiet'?.09:ambience==='energy'?1:.38,ac.currentTime,.16)
 }
 function synth(id,variant){
  const key=id+variant;
  if(cache.has(key))return cache.get(key);
  const [base,duration,noise,ratio]=timbres[id],rate=24000;
  const buffer=ac.createBuffer(1,Math.ceil(duration*rate),rate),data=buffer.getChannelData(0);
  let phase=0,low=0,seed=base+variant+1;
  for(let i=0;i<data.length;i++){
   const t=i/rate,q=t/duration;
   seed=(seed*16807)%2147483647;
   low+=(seed/1073741824-1-low)*(id==='cat_purr'?.022:id==='step'?.16:.65);
   phase+=TAU*base*(.96+.04*variant)*ratio**q/rate;
   let wave=sin(phase)+.35*sin(phase*2.7)+.16*sin(phase*4.12);
   let env=Math.min(t*220,1)*Math.exp(-5*q)*(1-q);
   if(id==='cat_purr'){wave=sin(phase)+.48*sin(2*phase);env=sin(Math.PI*q)*(.64+.36*sin(phase*.49))*(.8+.2*sin(t*5))}
   else if(noise>.7||id==='tram')env=sin(Math.PI*q)**.6*(.68+.32*sin(37*t));
   data[i]=.21*env*((1-noise)*wave+noise*low)
  }
  if(cache.size>=20)cache.delete(cache.keys().next().value);
  cache.set(key,buffer);return buffer
 }
 function position(s,instant){
  const dx=s.x-(innerWidth/2-ox)/z,dy=s.y-(innerHeight/2-oy)/z;
  const distance=hypot(dx,dy),wall=abs(dy)>116||abs(dx)>300;
  const tau=instant?.004:.21,now=ac.currentTime;
  s.gain.gain.setTargetAtTime((wall?.158:1)*min(1,z)/(1+(distance/280)**2),now,tau);
  s.filter.frequency.setTargetAtTime(wall?900:12000,now,tau);
  if(s.pan)s.pan.pan.setTargetAtTime(max(-1,min(1,dx*z*1.6/innerWidth)),now,tau)
 }
 function play(id,x,y){
  if(!playing||!ac||!bus||document.hidden||active.size>=7||!timbres[id])return;
  const now=ac.currentTime;
  if(now-(recent.get(id)??-1)<.25)return;
  recent.set(id,now);
  const src=ac.createBufferSource(),gain=ac.createGain(),filter=ac.createBiquadFilter(),pan=ac.createStereoPanner?.();
  src.buffer=synth(id,(daySeed+floor(age*3))%3);
  src.connect(filter);filter.connect(gain);if(pan){gain.connect(pan);pan.connect(bus)}else gain.connect(bus);
  const s={x,y,src,filter,gain,pan};active.add(s);position(s,true);
  src.onended=()=>{active.delete(s);gain.disconnect();pan?.disconnect()};src.start()
 }
 function update(){
  if(!ac||ac.currentTime-lastUpdate<.07)return;
  lastUpdate=ac.currentTime;active.forEach(s=>position(s,false))
 }
 function stop(){for(const s of active)s.src.stop();active.clear()}
 return {init,volume,play,update,stop,duck(v){ducked=v;volume()},get score(){return score},timbres}
})();
const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false;
const today=new Date();
const daySeed=Math.floor(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())/86400000);
let ambience='warm';
const storeKey='punya.sensory.v1';
let roomPrefs={curtains:true,station:daySeed%4,ambient:'warm'};
try{Object.assign(roomPrefs,JSON.parse(localStorage.getItem(storeKey)||'{}'))}catch{}
ambience=roomPrefs.ambient;
function savePrefs(){try{localStorage.setItem(storeKey,JSON.stringify(roomPrefs))}catch{}}
const MediaShelf=(()=>{
 const panel=$('shelf'),body=$('pages'),files=new Map(),urls=[];
 const types={voice:'Голос',video:'Кино',album:'Альбом',playlist:'Музыка'};
 let previous=false,opened='',generation=0;
 function clear(){
  for(const node of body.querySelectorAll('audio,video'))node.pause();
  urls.forEach(url=>URL.revokeObjectURL(url));urls.length=0;body.replaceChildren();RoomSound.duck(false)
 }
 function storage(key,value){
  return new Promise((resolve,reject)=>{
   const open=indexedDB.open('punya.private.1',1);
   open.onupgradeneeded=()=>open.result.createObjectStore('media');
   open.onerror=()=>reject(open.error);
   open.onsuccess=()=>{
    const db=open.result,tx=db.transaction('media',value===undefined?'readonly':'readwrite'),os=tx.objectStore('media');
    const req=value===undefined?os.get(key):value===null?os.delete(key):os.put(value,key);
    tx.oncomplete=()=>{db.close();resolve(req.result)};
    tx.onabort=()=>{db.close();reject(tx.error)}
   }
  })
 }
 function element(tag,label){
  const node=document.createElement(tag);node.textContent=label||'';body.append(node);return node
 }
 async function show(type){
  opened=type;const serial=++generation;
  if(!panel.open){previous=paused;paused=true;panel.showModal()}
  clear();$('shelfTitle').textContent=types[type];
  for(const tab of panel.querySelectorAll('[data-type]'))tab.setAttribute('aria-pressed',tab.dataset.type===type);
  if(!files.has(type)){
   let stored;try{stored=await storage(type)}catch{}
   if(serial!==generation)return;
   files.set(type,stored||[])
  }
  const items=files.get(type);
  if(!items.length)element('p','Здесь пока пусто. Можно добавить свои материалы на этом устройстве.');
  for(const file of items){
   if(type==='playlist'){
    const link=element('a','Открыть плейлист ↗');link.href=file;link.target='_blank';link.rel='noopener noreferrer';continue
   }
   const url=URL.createObjectURL(file);urls.push(url);
   if(type==='album'){const img=element('img');img.loading='lazy';img.src=url;img.alt=file.name;continue}
   const player=element(type==='voice'?'audio':'video');player.controls=true;player.preload='none';player.playsInline=true;player.src=url;
   player.onplay=()=>{for(const other of body.querySelectorAll('audio,video'))if(other!==player)other.pause();RoomSound.duck(true)};
   player.onpause=()=>RoomSound.duck([...body.querySelectorAll('audio,video')].some(n=>!n.paused))
  }
  async function save(next){
   files.set(type,next);let failed=false;
   try{await storage(type,next.length?next:null)}catch{failed=true}
   if(serial===generation){await show(type);if(failed)element('p','Сохранение на устройстве недоступно. Изменения действуют до закрытия страницы.')}
  }
  if(type==='playlist'){
   const input=element('input');input.type='url';input.placeholder='https://…';input.setAttribute('aria-label','Ссылка на плейлист');
   element('button','Сохранить ссылку').onclick=()=>{
    try{const url=new URL(input.value);if(url.protocol==='https:')return save([url.href])}catch{}
    input.setCustomValidity('Нужна ссылка HTTPS');input.reportValidity();input.oninput=()=>input.setCustomValidity('')
   }
  }else{
   const input=element('input');input.type='file';input.multiple=true;input.accept=({voice:'audio',album:'image',video:'video'})[type]+'/*';
   input.onchange=()=>{
    const next=[...items,...input.files];
    if(type==='album')next.sort((a,b)=>a.lastModified-b.lastModified);
    save(next)
   }
  }
  if(items.length)element('button','Очистить раздел').onclick=()=>{if(confirm('Убрать материалы этого раздела из браузера?'))save([])}
 }
 panel.onclose=()=>{generation++;clear();paused=previous;last=performance.now()};
 $('closeShelf').onclick=()=>panel.close();
 for(const tab of panel.querySelectorAll('[data-type]'))tab.onclick=()=>show(tab.dataset.type);
 $('mood').value=ambience;
 $('mood').onchange=e=>{
  ambience=roomPrefs.ambient=e.target.value;savePrefs();RoomSound.volume();
  if(ambience==='memories')show('album');
  if(ambience==='surprise'){panel.close();help=age+10}
 };
 return {show}
})();
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  for(const p of $('pages').querySelectorAll('audio,video'))p.pause();
  RoomSound.stop();ac?.suspend()
 }else{last=performance.now();if(playing)ac?.resume()}
});
const TouchHouse=(()=>{
 let capture=null,curtain=Number(roomPrefs.curtains),hinge=0,flashAt=-8,tune=0;
 let lastStep=-1,lastTime=-1,previous=null,catRest=-12;
 const springs=[];
 let knob=0,dim=0,dimTarget=0,knock=-10,lastClock=-1;
 const melodyKeys=[261.63,293.66,329.63,392,440,523.25];
 const eveningContacts=[
  [17,'vinyl',641,253],[35,'door',488,417],[37,'sizzle',655,425],
  [97,'cup',627,681],[118,'wheel',330,832],[129,'keys',672,825],
  [139,'paper',722,819],[151,'car',1040,842],[155,'paper',1116,809],
  [166,'snow',1460,826],[182,'cup',1530,702],[219,'tram',132,836],
  [226,'bell',273,811],[227,'door',273,831],[237,'tram',273,840]
 ];
 function idleFrame(state){
  if(!state||am<end)return;
  const elapsed=age-(idleStart??age);
  const variants=[[8,9,8,10,11,10,8],[10,8,9,8,10,11,10],[8,10,11,10,8,9,8]];
  const poses=variants[(daySeed+floor(elapsed/36))%variants.length];
  const phase=elapsed%36;
  state.frame=poses[[6,9,14,20,23,30,36].findIndex(x=>phase<x)];
  if(age-cup<2.1)state.frame=9
 }
 function effect(x,y,kind){
  springs.push({x,y,kind,at:age});if(springs.length>10)springs.shift();
  RoomSound.play(kind,x,y)
 }
 function object(x,y,w,h,tip,sound,action,drag=false){
  spot(x,y,w,h,()=>{effect(x,y,sound);action()},tip);
  Object.assign(hit.at(-1),{drag,born:age})
 }
 function begin(obj,e){
  if(!obj)return;
  capture={obj,id:e.pointerId,x:e.clientX,y:e.clientY,at:e.timeStamp,amount:0}
 }
 function drag(e){
  if(!capture||e.pointerId!==capture.id||!capture.obj.drag)return false;
  const dx=e.clientX-capture.x,dy=e.clientY-capture.y;
  capture.amount=clampDrag((abs(dx)>abs(dy)?dx:-dy)/76);
  return true
 }
 function clampDrag(v){return max(-1,min(1,v))}
 function finish(e,moved){
  const held=capture;capture=null;
  if(!held||held.id!==e.pointerId)return false;
  const {obj,amount}=held;
  if(moved&&!obj.drag)return false;
  if(!moved&&e.timeStamp-held.at>250&&e.timeStamp-held.at<450)return true;
  if(moved&&abs(amount)<.12)return true;
  if(moved&&obj.drag==='cloth'&&roomPrefs.curtains===(amount>0))return true;
  if(moved&&obj.drag==='hinge'&&fridge===(amount<0))return true;
  if(obj.drag==='dial'&&moved)roomPrefs.station=(roomPrefs.station+(amount>0?0:2))%4;
  if(obj.drag==='cat'&&(age-catRest<1.6||age-held.obj.born>1.6))return true;
  obj.fn();return true
 }
 function handleCat(x,y,locked){
  object(x,y,38,25,'Погладить','cat_purr',()=>{
   if(locked)return;
   catRest=age;if(morning)kitten=age;else pet=age;
   if(daySeed%2)label('♥',x,y-24)
  },'cat')
 }
 function background(dt){
  const drag=capture?.obj.drag,offset=capture?.amount||0;
  const target=drag==='cloth'?unit(+roomPrefs.curtains+offset):+roomPrefs.curtains;
  const adjust=reduced?1:1-Math.exp(-max(.01,dt)*9);
  curtain=lerp(curtain,target,adjust);
  if(curtain>.04) {
   c.save();c.globalAlpha=.35*curtain;c.globalCompositeOperation='screen';
   glow(532,508,78,'#ffd191');c.restore()
  }
  for(const side of [-1,1]){
   const w=(1-curtain)*39;
   if(w>.1){
    const edge=side<0?493:571-w;
    c.save();c.beginPath();c.rect(edge,473,w,62);c.clip();
    for(let i=0;i<w;i+=14){
     c.drawImage(art.bg,479,475,14,61,edge+i,473,14,62);
    }
    const shade=c.createLinearGradient(0,473,0,535);
    shade.addColorStop(0,'#2c1315a0');shade.addColorStop(.58,'#aa403200');shade.addColorStop(1,'#29162270');
    box(edge,473,w,62,shade);c.restore();
   }
  }
  const kitchenBusy=!morning&&time>=35&&time<40;
  const goal=kitchenBusy?1:drag==='hinge'?unit(+fridge-offset):+fridge;
  hinge=lerp(hinge,goal,adjust);
  if(hinge>.02){
   c.save();c.beginPath();c.rect(473,383,30*hinge,70);c.clip();
   const lining=c.createLinearGradient(473,383,503,383);
   lining.addColorStop(0,'#806954');lining.addColorStop(.3,'#e3ce9f');lining.addColorStop(1,'#967956');
   box(473,383,30,70,lining);
   for(let i=0;i<3;i++){
    const shelf=403+i*17;
    box(474,shelf,29,2,'#67422e');box(475,shelf-1,27,1,'#edd5af');
    for(let j=0;j<3;j++){
     const x=479+8*j,h=6+((i*3+j+daySeed)%3)*2;
     const jar=['#844122','#936023','#63552c','#9c3120','#684137'][(i+j*2)%5];
     box(x-3,shelf-h,6,h-1,jar);oval(x,shelf-h,3,1,'#c9a868');
     box(x-2,shelf-h+2,1,h-4,'#ffeaba80');box(x-2,shelf-5,4,2,'#f1deb1')
    }
   }
   c.restore();glow(482,415,32*hinge,'#c9ffff');
   c.save();c.translate(473,382);c.transform(-hinge*.48,.18*hinge,0,1,0,0);
   c.drawImage(art.bg,475,385,28,66,0,0,30,71);c.restore()
  }
  if(ambience==='warm'){c.save();c.globalAlpha=.14;glow(610,546,128);c.restore()}
  if(age-flashAt<4)glow(536,513,50+9*sin(age*4),'#ffe9be');
 }
 function draw(state,dt){
  RoomSound.update();
  if(!morning&&lastClock>=0&&time-lastClock<.25){
   for(const [t,id,x,y] of eveningContacts)if(lastClock<t&&time>=t)RoomSound.play(id,x,y)
  }
  lastClock=morning?-1:time;
  if(morning){
   const lamp=hit.find(o=>o.tip==='Лампа'&&o.x===606);
   if(lamp)lamp.fn=()=>{
    dimTarget=dimTarget?0:1;shadows.delete(4);RoomSound.play('switch',606,540);
   };
   dim=lerp(dim,dimTarget,reduced?1:1-Math.exp(-dt*5));
   if(dim>.01)box(448,467,322,132,'rgba(23,18,53,'+dim*.44+')');
  }
  if(age-knock<1.6)glow(783,802,35);
  object(785,800,33,49,'Звонок','bell',()=>{knock=age});
  object(1193,253,47,38,'Связка ключей','keys',()=>{glow(1193,253,16)});
  if(morning){
   for(let j=0;j<6;j++){
    const x=1016+9*j;
    object(x,553,9,25,'Клавиша','note',()=>{if(!playing)music(true);note(melodyKeys[j],.85,.08)})
   }
  }
  if(!morning&&time>219&&time<253){
   const t=time-38;
   const train=273-750*smooth((188-t)/7)+1800*(smooth((t-199)/6)-smooth((t-205)/5))-750*smooth((t-214)/6);
   object(train+222,838,47,70,'Звонок трамвая','bell',()=>glow(train+222,840,24))
  }
  if(state&&lastTime>=0&&am>=lastTime&&am-lastTime<.2){
   if(state.actor){
    const foot=floor(state.actor.distance/26);
    if(foot!==lastStep){RoomSound.play(state.actor.stairs?'wood':'step',state.actor.x,state.actor.y);lastStep=foot}
    if(previous?.actor&&Math.sign(previous.actor.x-778)!==Math.sign(state.actor.x-778))RoomSound.play('door',778,state.actor.y)
   }
   if(lastTime<brew&&am>=brew)RoomSound.play('coffee',646,408);
   if(previous&&previous.holder!==state.holder)RoomSound.play('cup',am>=give?541:660,am>=give?545:410);
   if(lastTime<give+3.4&&am>=give+3.4)RoomSound.play('cloth',578,565)
  }
  previous=state;lastTime=morning?am:-1;
  object(530,495,87,46,'Шторы','cloth',()=>{
   roomPrefs.curtains=!roomPrefs.curtains;savePrefs();if(roomPrefs.curtains)flashAt=age
  },'cloth');
  object(488,417,34,70,'Холодильник','door',()=>{
   if(!morning&&time>=35&&time<40)return;
   fridge=!fridge;if(!morning)stamp('ice','Молоко для кошки')
  },'hinge');
  // Folded envelope on the bedside cabinet
  box(482,558,17,10,'#ffe5b6');line(482,558,490,564,'#bf895f',.8);line(490,564,499,558,'#bf895f',.8);oval(490,564,1.8,1.8,'#932e31');
  object(490,563,32,28,'Письмо','paper',()=>MediaShelf.show('voice'));
  object(703,245,39,39,'Приёмник','radio_noise',()=>{
   roomPrefs.station=(roomPrefs.station+1)%4;savePrefs();tune=age;
   if(!playing)music(true);
   note([392,466,523,659][roomPrefs.station],.65);
   say(['Тихий эфир','Ночной джаз','Утренний эфир','Ритм города'][roomPrefs.station])
  },'dial');
  line(694+roomPrefs.station*5,253,694+roomPrefs.station*5,257,'#ffdea2',1.5);
  if(tune&&age-tune<3)glow(701,251,16);
  object(765,268,37,48,'Семейный альбом','paper',()=>MediaShelf.show('album'));
  object(1127,419,41,44,'Домашнее кино','switch',()=>MediaShelf.show('video'));
  object(1104,560,39,55,'Плейлист Даши','note',()=>MediaShelf.show('playlist'));
  for(const s of springs){
   const q=(age-s.at)/1.3;
   if(q<0||q>1||reduced)continue;
   c.save();c.globalAlpha=1-q;
   const offset=14*Math.exp(-q*3)*sin(q*14);
   label(s.kind==='cat_purr'?'♥':s.kind==='note'?'♪':'✧',s.x,s.y-18-q*16-offset,15,'#ffe6b4');c.restore()
  }
  if(help>age)for(const obj of hit)if(obj.w<100)label('✧',obj.x,obj.y,16)
 }
 return {draw,idleFrame,background,handleCat,begin,drag,finish,cancel(){capture=null}}
})();
