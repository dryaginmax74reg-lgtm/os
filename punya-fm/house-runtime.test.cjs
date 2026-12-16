const test = require('node:test');
const assert = require('node:assert/strict');
const house = require('./house-runtime.js');
const cues={wake:5,brew:21,lift:29,rise:30,back:34,give:50};
test('routes move continuously and stay inside their floor or staircase',()=>{
 for(const returning of [false,true]){
  let last=house.walk(0,returning);
  for(let i=1;i<=1000;i++){
   const point=house.walk(i/1000,returning);
   assert.ok(Number.isFinite(point.x)&&Number.isFinite(point.y));
   assert.ok(Math.hypot(point.x-last.x,point.y-last.y)<1);
   if(point.y>464&&point.y<581) assert.ok(point.x>=822&&point.x<=921);
   last=point;
  }
  assert.ok(Math.abs(last.x-house.route.at(returning?0:-1)[0])<.001);
 }
});
test('doors are open during crossings, close after exit',()=>{
 for(const point of [[778,592],[779,451]]) {
  const [x,y]=point;
  assert.ok(house.door(x,y,{x,y})>.99);
  assert.equal(house.door(x,y,{x:x+65,y}),0);
 }
});
test('one owner for coffee and no duplicate actor or abrupt wardrobe change',()=>{
 for(let i=0;i<800;i++){
  const t=i/10,s=house.morning(t,0,cues);
  assert.equal(s.holder,t<29?'station':t<50?'maxim':'dasha');
  assert.equal(Boolean(s.actor),s.stage==='outbound'||s.stage==='return');
  assert.ok(!(s.actor&&[0,1,2,7,8,9,10,11].includes(s.frame)));
 }
 assert.ok(Math.abs(house.wardrobe('dasha','sleep').height/house.wardrobe('maxim','sleep').height-170/175)<1e-10);
});
test('after the handoff the couple alternates poses without replaying the story',()=>{
 const frames=new Set();
 for(let i=0;i<90;i++)frames.add(house.morning(90,i*.53,cues).frame);
 assert.deepEqual([...frames].sort((a,b)=>a-b),[8,9,10,11]);
});
test('daylight wraps and remains interpolated',()=>{
 assert.deepEqual(house.light(0),house.light(24));
 assert.ok(Math.abs(house.light(23.999)[3]-house.light(.001)[3])<.0001);
 assert.ok(house.light(23)[3]>house.light(12)[3]);
});
