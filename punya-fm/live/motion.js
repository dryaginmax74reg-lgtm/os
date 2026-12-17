const floors = [302, 476, 650, 827],
  walks = [[], []],
  events = [],
  marks = [];
class Actor {
  constructor(i, x, f, d) {
    Object.assign(this, { i, x, f, y: floors[f], d, t: 0, carry: '', distance: 0 });
  }
  add(mode, t, x = this.x, y = this.y, d = this.d) {
    let length = hypot(x - this.x, y - this.y);
    if (t > 0)
      walks[this.i].push({
        x: this.x,
        y: this.y,
        X: x,
        Y: y,
        d,
        mode,
        start: this.t,
        end: this.t + t,
        carry: this.carry,
        dist: this.distance,
        length,
      });
    Object.assign(this, { x, y, t: this.t + t, d, distance: this.distance + length });
    return this;
  }
  to(x, y = this.y, speed = 72) {
    let l = hypot(x - this.x, y - this.y);
    return l < 0.01 ? this : this.add('walk', l / speed, x, y, sign(x - this.x) || this.d);
  }
  go(x, f = this.f) {
    if (f !== this.f) {
      this.to(this.f === 4 ? 842 : 817);
      while (this.f !== f) {
        let up = f < this.f,
          n = up ? this.f - 1 : this.f,
          y = floors[n];
        let nodes =
          n === 3
            ? [
                [817, 827],
                [842, 857],
              ]
            : [
                [817, y],
                [887, y + 62],
                [813, y + 132],
                [817, floors[n + 1]],
              ];
        if (up) nodes.reverse();
        for (let p of nodes) this.to(...p, 48);
        this.f += up ? -1 : 1;
      }
    }
    return this.to(x);
  }
  hold(mode, t, d = this.d) {
    return this.add(mode, t, this.x, this.y, d);
  }
  wait(t) {
    return this.hold('idle', max(0, t - this.t));
  }
}
let a, b, story;
function sync() {
  let t = max(a.t, b.t);
  a.wait(t);
  b.wait(t);
  return t;
}
function action(actor, key, mode, t = 4, d = actor.d) {
  events.push({ t: actor.t, key, story });
  actor.hold(mode, t, d);
}
function together(x, f, mode, t = 5, gap = 47) {
  let first = a.x <= b.x ? a : b,
    second = first === a ? b : a;
  first.go(x - gap / 2, f);
  second.hold('idle', 1.35).go(x + gap / 2, f);
  sync();
  first.hold(mode, t, 1);
  second.hold(mode, t, -1);
}
function chapter(k) {
  marks.push({ k, t: sync() });
}
function pass(g, r, item) {
  sync();
  g.hold('give', 1.2, sign(r.x - g.x));
  r.hold('take', 1.2, -g.d);
  g.carry = '';
  r.carry = item;
  g.hold('takeBack', 1.1);
  r.hold('given', 1.1);
}
function script(k) {
  chapter(k);
  story = k;
  switch (k) {
    case 'A':
      a.go(467, 1);
      action(a, 8, 'brew', 4, 1);
      a.carry = 'cup';
      a.go(593, 0);
      b.go(528, 0).hold('read', 8, -1).go(637, 0).hold('look', 3, -1);
      pass(a, b, 'cup');
      a.hold('look', 6);
      b.hold('sip', 6);
      b.go(676).hold('put', 1, 1);
      b.carry = '';
      break;
    case 'B':
      a.go(1267, 3);
      b.go(546, 1);
      action(b, 10, 'stir', 9);
      action(a, 56, 'reach', 2, 1);
      a.carry = 'bag';
      a.go(515, 1).hold('put', 1, -1);
      a.carry = '';
      action(a, 14, 'reach', 3);
      together(535, 1, 'stir', 7, 68);
      break;
    case 'C':
      b.go(1035, 1).hold('read', 7);
      a.go(1268, 3);
      action(a, 56, 'reach', 2, 1);
      a.carry = 'rose';
      a.go(1079, 1);
      pass(a, b, 'rose');
      b.go(988, 1).hold('put', 1, -1);
      b.carry = '';
      action(b, 23, 'look', 3, 1);
      break;
    case 'D':
      a.go(1171, 2);
      b.go(1091, 2);
      sync();
      action(a, 24, 'keys', 13, 1);
      action(b, 29, 'sing', 13, 1);
      break;
    case 'E':
      together(1058, 1, 'sit', 8, 59);
      action(a, 19, 'throw', 4, b.d * -1);
      b.hold('look', 4);
      break;
    case 'F':
      together(170, 4, 'throw', 9, 115);
      action(a, 65, 'throw', 3, 1);
      action(b, 66, 'reach', 3, -1);
      together(370, 1, 'sip', 6);
      break;
    case 'G':
      together(432, 4, 'look', 2, 46);
      tramCue = sync();
      a.hold('look', 5);
      b.hold('look', 5.9);
      a.to(345, 881).hold('aboard', 14).to(307, 859);
      b.to(361, 881).hold('aboard', 14).to(393, 859);
      break;
    case 'H':
      a.go(525, 2);
      action(a, 41, 'put', 2, 1);
      action(a, 42, 'reach', 2, 1);
      b.go(448, 2);
      together(475, 2, 'dance', 14, 54);
      break;
    case 'I':
      a.go(433, 3);
      b.go(539, 3);
      sync();
      action(a, 36, 'keys', 10, 1);
      action(b, 38, 'sing', 10, -1);
      break;
    case 'J':
      together(1485, 4, 'warm', 9, 106);
      action(a, 74, 'reach', 3, 1);
      action(b, 72, 'look', 4, 1);
      break;
    case 'K':
      a.go(1120, 3);
      action(a, 61, 'put', 4, 1);
      a.carry = 'bag';
      b.go(1194, 3);
      action(b, 58, 'reach', 3, 1);
      together(1080, 4, 'look', 3);
      carCue = sync();
      a.hold('look', 4);
      b.hold('look', 4);
      a.carry = '';
      a.hold('taxi', 11);
      b.hold('taxi', 11);
      break;
    case 'L':
      b.go(1084, 0);
      action(b, 49, 'reach', 6, 1);
      a.go(498, 0);
      action(a, 4, 'read', 8, -1);
      together(471, 0, 'sit', 7, 52);
      action(b, 1, 'look', 5, -1);
      break;
  }
}
let tramCue,
  carCue,
  period,
  order = 'AHDBCEIFJGKL';
function compile() {
  a = new Actor(0, 462, 1, 1);
  b = new Actor(1, 527, 0, -1);
  walks.forEach((v) => (v.length = 0));
  marks.length = events.length = 0;
  for (let k of order) script(k);
  a.go(462, 1);
  b.go(527, 0);
  period = sync();
}
compile();
function requestStory(k) {
  let idx = marks.findLastIndex((m) => m.t <= time);
  if (order[idx] === k) {
    message(spec.stories[k][0] + ' уже идёт');
    focus(0);
    return;
  }
  if (time > marks.at(-1).t && time > min(walks[0].at(-1).start, walks[1].at(-1).start)) {
    message('Герои возвращаются домой');
    return;
  }
  if (order.slice(0, idx).includes(k)) {
    message('Эта история уже была в этом круге');
    return;
  }
  let prefix = order.slice(0, idx + 1),
    tail = order.slice(idx + 1).replace(k, '');
  order = prefix + k + tail;
  compile();
  message('Дальше · ' + spec.stories[k][0]);
}
let time = 0,
  cycleStart = 0;
function pose(i, t = time) {
  const p = walks[i].find((p) => p.end > t) || walks[i].at(-1),
    u = cl((t - p.start) / (p.end - p.start)),
    e = t - p.start;
  return {
    ...p,
    x: mix(p.x, p.X, u),
    y: mix(p.y, p.Y, u),
    e,
    u,
    phase: (p.dist + p.length * u) / 48,
    weight: ease(e * 2.7) * ease((p.end - t) * 2.7),
  };
}
function part(s, x, y, w, h) {
  c.drawImage(art.puppet, ...s, x, y, w, h);
}
function bone(s, x, y, X, Y, w, pad = 1) {
  c.save();
  c.translate(x, y);
  c.rotate(-atan2(X - x, Y - y));
  let h = hypot(X - x, Y - y) + 2 * pad;
  c.beginPath();
  c.roundRect(-w / 2, -pad, w, h, w * 0.39);
  c.clip();
  part(s, -w / 2, -pad, w, h);
  c.restore();
}
function joint(x, y, X, Y, r, side) {
  let l = max(0.01, hypot(X - x, Y - y)),
    v = (sqrt(max(0, r * r - (l * l) / 4)) * side) / l;
  return [(x + X) / 2 + (Y - y) * v, (y + Y) / 2 - (X - x) * v];
}
function person(p, i) {
  if (['aboard', 'taxi'].includes(p.mode)) return;
  let { x, y, d, phase, mode: m, e, u, weight: w, carry } = p,
    walk = m === 'walk',
    s = sin(age * 3 + i),
    sit = m === 'sit' ? w : 0,
    beat = sin(e * 4),
    dance = m === 'dance' ? w : 0;
  let bob = (walk ? -1.2 * abs(sin(phase * TAU)) : s * 0.45) + sit * 14 + dance * beat * 2;
  c.save();
  c.translate(x, y);
  c.scale(d * (i ? 0.94 : 0.97), i ? 0.94 : 0.97);
  dot(0, 0, 16, '#3b151557', 2.4);
  let hip = -45 + (walk || sit ? bob : 0),
    sw = sin(phase * TAU);
  function leg(j) {
    let v = (phase + (j < 0 ? 0.5 : 0)) % 1,
      lift = v < 0.5 ? 0 : sin((v - 0.5) * TAU);
    let X = walk
        ? v < 0.5
          ? 12 - v * 48
          : -12 + 24 * ease(2 * v - 1)
        : j * 6 + sit * 15 + dance * 4 * max(0, beat * j),
      Y = -4 - (walk ? lift * 8 : dance * max(0, beat * j) * 4);
    if (walk && p.length) {
      let slope = (p.Y - p.y) / max(0.01, p.length * (1 - u));
      let slopeX = sqrt(max(0, 1 - slope * slope));
      Y += X * slope;
      X *= slopeX;
    }
    let x = j * 3,
      [kx, ky] = joint(x, hip, X, Y, walk ? 21.35 : 20.55, 1),
      sx = i ? 710 : 93;
    bone([sx + 8, 920, 91, 145], x, hip, kx, ky, 13, 2);
    dot(kx, ky, 5.5, i ? '#c89560' : '#473633');
    bone([sx, 1040, 91, 162], kx, ky, X, Y, 12, 2);
    part([sx, 1192, 144, 52], X - 5, Y - 3, 17, 7.4);
  }
  leg(-1);
  leg(1);
  c.translate(0, bob);
  c.rotate((walk ? 0.047 : 0) + dance * 0.12 * beat + (['put', 'stir', 'warm'].includes(m) ? 0.13 * w : 0));
  function arm(j) {
    let X = j * 5 + (walk ? -j * sw * 11 : 0),
      Y = -40 + (walk ? -abs(sw) * 3 : 0),
      sx = i ? 727 : 108,
      shoulder = j * 3;
    if (j === 1 || ['read', 'keys', 'warm', 'stir'].includes(m)) {
      let f = carry ? 1 : w,
        tx = 17,
        ty = -55;
      if (m === 'read') {
        tx = 14 + j * 4;
        ty = -59;
      }
      if (m === 'throw') {
        tx = 20 * beat;
        ty = -78 - 10 * cos(e * 4);
      }
      if (m === 'dance') {
        tx = 13;
        ty = -74 + beat * 11;
      }
      if (m === 'keys' || m === 'stir') {
        tx = 17 + j * 4 + beat * 3;
        ty = -49 + 2 * sin(12 * e + j);
      }
      if (m === 'sing') {
        tx = 13;
        ty = -73;
      }
      if (m === 'warm' || m === 'put') {
        tx = 21;
        ty = -45;
      }
      if (m === 'brew' || m === 'reach') {
        tx = 20 + 2 * beat;
        ty = -66 + 3 * cos(e * 4);
      }
      if (m === 'sip') {
        let v = sin(PI * u) ** 3;
        tx = 16 - 6 * v;
        ty = -55 - 22 * v;
      }
      if (m === 'give' || m === 'given') {
        tx = 17 + 3 * ease(m === 'give' ? u : 1 - u);
        ty = -55;
      }
      if (m === 'take' || m === 'takeBack') {
        f = ease(m === 'take' ? u : 1 - u);
        tx = 21;
        ty = -55;
      }
      if (carry === 'bag') {
        tx = 10;
        ty = -42;
      }
      if (carry || !['idle', 'look', 'walk', 'sit'].includes(m)) {
        X = mix(X, tx, f);
        Y = mix(Y, ty, f);
      }
    }
    if (['give', 'take', 'given', 'takeBack'].includes(m)) {
      Y -= i ? 1.8 : 0;
    }
    let [kx, ky] = joint(shoulder, -72, X, Y, walk ? 16.8 : 16.05, -1);
    bone([sx, 586, 99, 126], shoulder, -72, kx, ky, 12, 3);
    dot(kx, ky, 5, i ? '#ddbb86' : '#711f21');
    bone([sx, 696, 100, 112], kx, ky, X, Y, 12, 2);
    if (j === 1) {
      if (carry === 'cup' || (m === 'sip' && w > 0.2)) cup(X + 3, Y - 1);
      if (carry === 'rose') sprite('rose', X + 4, Y + 5, 35);
      if (carry === 'bag') {
        line(X, Y, X + 6, Y + 7, 1, '#dda570');
        box(X - 7, Y + 5, 17, 18, '#b87842');
      }
      if (m === 'read' && w > 0.1) {
        box(X - 10, Y - 9, 17, 13, '#254a47');
        line(X - 2, Y - 9, X - 2, Y + 4, 1, '#e1ba76');
      }
      if (m === 'sing') {
        line(X, Y + 3, X + 1, Y - 6, 3, '#30232a');
        dot(X + 1, Y - 6, 3, '#e5af60');
      }
    }
    part(i ? [1059, 802, 111, 78] : [442, 804, 107, 84], X - 4.9, Y - 4, 10.5, 8.4);
  }
  arm(-1);
  part(i ? [1024, 262, 151, 298] : [398, 261, 164, 300], -11, -80, 22, 39);
  c.save();
  c.translate(1, -78);
  c.rotate((m === 'read' ? 0.19 * w : 0) + 0.042 * s + dance * 0.095 * beat);
  if (i) part(walk ? [973, 11, 239, 250] : [666, 10, 223, 248], -13, -22, 24, 25);
  else part(walk ? [367, 12, 212, 222] : [80, 14, 180, 224], -10, -22, walk ? 21 : 19, 23);
  c.restore();
  arm(1);
  c.restore();
}
