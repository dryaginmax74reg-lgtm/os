/* Simulation values are world pixels and seconds. Art and canvas state stay in date.html. */
const PunyaHouse = (() => {
  const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));
  const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const sets = Object.freeze({ sleep: 'sleep', home: 'inside', outside: 'run' });
  const height = Object.freeze({ maxim: 85, dasha: 85 * 170 / 175, cat: 22 });
  const route = [
    [601, 597], [746, 597], [778, 592], [824, 594],
    [851, 593], [904, 568], [920, 557], [920, 515], [906, 508], [850, 475], [823, 456],
    [779, 451], [743, 456], [679, 456]
  ];
  const lengths = [0];
  for (let i = 1; i < route.length; i++) {
    lengths.push(lengths[i-1] + Math.hypot(route[i][0]-route[i-1][0], route[i][1]-route[i-1][1]));
  }
  const span = lengths.at(-1);
  function walk(progress, back = false) {
    const u = clamp(progress);
    const ramp = .12;
    const traveled = u < ramp ? u*u/(2*ramp)
      : u > 1-ramp ? 1-ramp-(1-u)**2/(2*ramp) : u-ramp/2;
    const amount = u === 1 ? span : traveled * span / (1-ramp);
    const distance = back ? span-amount : amount;
    const segment = Math.max(1, lengths.findIndex(n => n >= distance));
    const [x,y] = route[segment-1], [xx,yy] = route[segment];
    const portion = (distance-lengths[segment-1]) / (lengths[segment]-lengths[segment-1]);
    const stairs = Math.abs(yy-y) > 10;
    const count = stairs ? Math.round(Math.abs(yy-y)/6) : 1;
    const step = portion * count;
    const tread = stairs ? (step + .35*(ease(step%1)-step%1))/count : portion;
    return {
      x:x+(xx-x)*portion, y:y+(yy-y)*tread, direction:(Math.sign(xx-x)||1)*(back?-1:1),
      behindPillar:ease((x+(xx-x)*portion-899)/13),
      phase:Math.floor(amount/(stairs?7:13))%4, stairs, distance:amount
    };
  }
  function door(x,y,actor) {
    if (!actor) return 0;
    return ease((59-Math.abs(x-actor.x))/34)*ease((29-Math.abs(y-actor.y))/17);
  }
  function wardrobe(actor, state) {
    if(actor==='cat')return {prefix:'runc',height:height.cat};
    return {prefix:sets[state],height:height[actor]};
  }
  function light(hour) {
    const knots = [[0,[31,29,70,.36]],[6,[53,49,102,.26]],[8,[204,147,114,.14]],
      [12,[255,209,151,.14]],[17,[220,127,99,.13]],[21,[39,34,89,.29]],[24,[31,29,70,.36]]];
    const local = (hour%24+24)%24;
    const i = knots.findIndex(k => k[0]>local);
    const [start,a]=knots[i-1], [end,b]=knots[i];
    const q=ease((local-start)/(end-start));
    return a.map((v,j)=>v+(b[j]-v)*q);
  }
  function morning(t, idle, cues) {
    const {wake,brew,lift,rise,back,give}=cues;
    const stage = t < 9 ? 'bed' : t < brew ? 'outbound'
      : t < back ? 'coffee' : t < give ? 'return' : 'together';
    const walking = stage==='outbound'||stage==='return';
    const returning=stage==='return';
    const actor = walking ? walk(returning?(t-back)/(give-back):(t-9)/(brew-9),returning) : null;
    const frame = t < wake ? 0 : t < wake+2 ? 1 : t < 9 ? 2 : t < rise ? 3 :
      t < rise+1 ? 4 : t < rise+2.6 ? 5 : t < give ? 6 : t < give+1.1 ? 7 :
      [8,9,8,10,11,10,8,9][[3,5,8,13,15,20,24,27].findIndex(x => x>idle%27)];
    return {actor,stage,frame,brewFrame:t<brew+2?4:t<lift-1?5:t<lift?6:7,
      holder:t<lift?'station':t<give?'maxim':'dasha'};
  }
  return {walk,door,wardrobe,light,morning,ease,route,span};
})();
if (typeof module !== 'undefined') module.exports = PunyaHouse;
