const $ = (id) => document.getElementById(id),
  cv = $('world'),
  c = cv.getContext('2d', { alpha: false }),
  { floor, ceil, abs, min, max, sin, cos, hypot, sqrt, PI, atan2, sign } = Math,
  TAU = PI * 2,
  cl = (v, a = 0, b = 1) => max(a, min(v, b)),
  ease = (t) => cl(t) ** 2 * (3 - 2 * cl(t)),
  mix = (a, b, t) => a + (b - a) * t;
let ac,
  playing = false,
  age = 0,
  last = 0,
  ox = 0,
  oy = 0,
  z = 1,
  paused = false,
  help = 0,
  dpr = 1,
  music,
  track,
  filter;
function setRecord(url) {
  music = new Audio(url);
  music.loop = true;
  music.preload = 'none';
}
function dot(x, y, r, color, h = r) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, r, h, 0, 0, TAU);
  c.fill();
}
function line(x, y, X, Y, w, color) {
  c.strokeStyle = color;
  c.lineWidth = w;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(X, Y);
  c.stroke();
}
function box(x, y, w, h, color, r = 1) {
  c.fillStyle = color;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}
function glow(x, y, r, color = '#ffb338', a = 0.4) {
  let g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, color + '00');
  c.save();
  c.globalAlpha *= a;
  c.globalCompositeOperation = 'lighter';
  dot(x, y, r, g);
  c.restore();
}
const art = {};
function sprite(k, x, y, h, dir = 1, angle = 0, w = (h * art[k].width) / art[k].height) {
  c.save();
  c.translate(x, y);
  c.scale(dir, 1);
  c.rotate(angle);
  c.drawImage(art[k], -w / 2, -h, w, h);
  c.restore();
}
function cup(x, y, s = 1) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  dot(5, 0, 3, '#9cc7d6');
  dot(5, 0, 1.7, '#3f2825');
  box(-5, -4, 10, 9, '#285681', 2);
  box(-3, -3, 2, 7, '#6291b5');
  dot(0, -4, 5, '#c7e4ea', 1.6);
  dot(0, -4, 4, '#653a22', 1);
  steam(0, -6, 12);
  c.restore();
}
function steam(x, y, h) {
  for (let j = 0; j < 3; j++) {
    let t = (age * 0.57 + j / 3) % 1;
    dot(x + sin(t * 6) * 2, y - t * h, 1 + t, 'rgba(255,244,227,' + 0.44 * (1 - t) + ')', 2 + t * 2);
  }
}
