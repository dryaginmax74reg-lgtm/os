'use strict';
const $ = (id) => document.getElementById(id),
  cv = $('view'),
  c = cv.getContext('2d'),
  ghost = $('ghost'),
  ctx = ghost.getContext('2d'),
  { min, max, floor, cos, sin, abs, hypot, PI } = Math,
  TAU = PI * 2,
  clamp = (n, a = 0, b = 1) => max(a, min(b, n)),
  ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x)),
  mix = (a, b, u) => a + (b - a) * u;
let W,
  H,
  dpr,
  z = 1,
  ox = 0,
  oy = 0,
  ac,
  age = 0,
  last = 0,
  paused = false,
  playing = false,
  help = 0;
const A = {},
  pending = {},
  ready = {};
async function receive(key, src) {
  try {
    await Promise.all(
      Object.entries(src).map(async ([k, url]) => {
        let im = new Image();
        im.src = url;
        await im.decode();
        if (k === 'winter') {
          const sheet = document.createElement('canvas');
          sheet.width = im.width;
          sheet.height = im.height;
          const g = sheet.getContext('2d'),
            w = im.width,
            h = im.height;
          g.drawImage(im, 0, 0);
          const frame = g.getImageData(0, 0, w, h);
          for (let j = 3; j < frame.data.length; j += 4)
            frame.data[j] = 255 * ease((frame.data[j] - 186) / 51);
          g.putImageData(frame, 0, 0);
          A[k] = sheet;
        } else A[k] = im;
      }),
    );
    pending[key][0]();
  } catch (e) {
    pending[key][1](e);
  }
}
function load(k) {
  if (ready[k]) return ready[k];
  return (ready[k] = new Promise((resolve, reject) => {
    pending[k] = [resolve, reject];
    if (typeof embedded !== 'undefined') return receive(k, embedded[k]);
    let s = document.createElement('script');
    s.src = 'air/' + k + '.js';
    s.onerror = () => reject(Error(k));
    document.head.append(s);
  }));
}
const roomNames = [
  'Спальня',
  'Кухня',
  'Гостиная',
  'Студия',
  'Радиорубка',
  'Виниловая',
  'Ванная',
  'Прихожая',
  'Зимний сад',
  'У очага',
  'Набережная',
  'Трамвай',
];
const bridges = {
  make_coffee: 'Первая чашка',
  dinner: 'Ужин при свечах',
  vase: 'В вазу, пока не заметила',
  popcorn: 'Ещё одно зёрнышко',
  choose_movie: 'Что смотрим?',
  tea: 'Чай с мороза',
  undress_pair: 'Снег на воротнике',
  pack: 'Собрать чемодан',
  board_car: 'В путь',
  extinguish: 'Последняя искра',
  away_wait: 'Два билета',
  return_tram: 'В обратную сторону',
  flower_depart: 'Калитка закрывается',
  finish_movie: 'Титры',
  radio_off: 'Конец эфира',
};
const titles = [
  'Пять минут до будильника',
  'Доставка к ужину',
  'Цветы без повода',
  'Песня на двоих',
  'Пока идут титры',
  'Первый снег',
  'Последний трамвай',
  'На второй стороне',
  'Голос в ночи',
  'Искры над двором',
  'Куда-нибудь вдвоём',
  'Тише, город спит',
];
const blurbs = [
  'Шаги на лестнице, кофе и одна очень любопытная кошка.',
  'От велосипедного звонка до ужина при свечах.',
  'Донести букет и не выдать себя раньше времени.',
  'Сначала четыре ноты. Потом Даша подходит к микрофону.',
  'Выбрать фильм проще, чем поделить плед.',
  'Слепить друга, устроить снежный бой и отогреть руки.',
  'Поймать вагон, в котором осталось два места.',
  'Игла поймает первую дорожку. Дальше можно без слов.',
  'Одно послание. Одна слушательница.',
  'Остаться во дворе, пока не догорит последнее полено.',
  'Вещи в чемодане. Осталось решить, куда ехать.',
  'Выключить свет, оставив кошке край одеяла.',
];
const places = [
  [0.44, 0.52],
  [0.51, 0.49],
  [0.46, 0.57],
  [0.5, 0.51],
  [0.48, 0.5],
  [0.5, 0.5],
  [0.58, 0.53],
  [0.55, 0.47],
  [0.5, 0.5],
  [0.55, 0.53],
  [0.51, 0.6],
  [0.6, 0.59],
];
let room = -1,
  id = '',
  seq = [],
  idx = 0,
  story = '',
  elapsed = 0,
  duration = 9,
  run = 0,
  manual = false,
  loading = false,
  cam = { x: 0.5, y: 0.5, k: 1 },
  ambient = 0,
  until = 0,
  cut = 0,
  focus = null,
  stepSound = -1;
let state = {
  v: 2,
  items: {},
  secrets: {},
  finished: [],
  volume: 0.6,
  tone: 0.5,
  blend: 0.45,
  station: 0,
  light: 0,
};
try {
  const old = JSON.parse(localStorage.getItem('punya.air.2'));
  if (old?.v === 2 && old.items && old.secrets && Array.isArray(old.finished)) Object.assign(state, old);
} catch {}
state.keys = false;
state.recording = false;
state.spinPaused = false;
const items = state.items;
delete items.kick;
function persist() {
  try {
    localStorage.setItem('punya.air.2', JSON.stringify(state));
  } catch {}
}
function say(t, n = 3) {
  $('hint').textContent = t;
  $('hint').style.opacity = 1;
  until = performance.now() + n * 1000;
}
function resize() {
  dpr = min(devicePixelRatio || 1, 2);
  for (let v of [cv, ghost]) {
    v.width = innerWidth * dpr;
    v.height = innerHeight * dpr;
  }
  cut = 0;
  ghost.style.opacity = 0;
}
resize();
addEventListener('resize', resize);
function transform() {
  const im = A[room < 0 ? 'master' : book.rooms[room].zone + 'Clean'];
  W = im.naturalWidth;
  H = im.naturalHeight;
  const w = innerWidth,
    h = innerHeight,
    port = h > w * 1.12;
  const fit = port
    ? max(w / W, min((h * 0.635) / H, (w / W) * (room < 0 ? 2.45 : 3.34)))
    : min(max(w / W, h / H), min(w / W, h / H) * (room < 0 ? 1.12 : 1.35));
  z = fit * cam.k;
  const pos = (n, len, k) => (len <= n ? (n - len) / 2 : clamp(n / 2 - len * k, n - len, 0));
  ox = pos(w, W * z, cam.x);
  oy = pos(h, H * z, cam.y) - (port && H * z < h * 0.85 ? h * 0.048 : 0);
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (W * z < w || H * z < h) {
    c.fillStyle = '#14111e';
    c.fillRect(0, 0, w, h);
    let grad = c.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#1c1c32');
    grad.addColorStop(0.6, '#51313a');
    grad.addColorStop(1, '#130f18');
    c.fillStyle = grad;
    c.fillRect(0, 0, w, h);
  }
  c.translate(ox, oy);
  c.scale(z, z);
  c.drawImage(im, 0, 0);
  c.save();
  c.beginPath();
  c.rect(0, 0, W, H);
  c.clip();
}
function oval(x, y, rx, ry, col) {
  c.fillStyle = col;
  c.beginPath();
  c.ellipse(x, y, abs(rx), abs(ry), 0, 0, TAU);
  c.fill();
}
function line(x, y, a, b, col, l = 2) {
  c.strokeStyle = col;
  c.lineWidth = l;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(a, b);
  c.stroke();
}
function light(x, y, r, alpha = 0.35, col = '255,173,67') {
  c.save();
  c.globalCompositeOperation = 'screen';
  let g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, 'rgba(' + col + ',' + alpha + ')');
  g.addColorStop(1, 'rgba(' + col + ',0)');
  c.fillStyle = g;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
  c.restore();
}
function star(x, y, r) {
  light(x, y, r * 3, 0.6);
  for (let i = 0; i < 4; i++) {
    let a = (i * PI) / 2;
    line(x, y, x + cos(a) * r, y + sin(a) * r, '#fff2c6', max(1, r * 0.14));
  }
}
function steam(x, y, h) {
  for (let j = 0; j < 8; j++) {
    let t = (age * 0.54 + j / 8) % 1;
    oval(
      x + h * 0.11 * sin(5 * t + j),
      y - t * h,
      h * (0.04 + t * 0.07),
      h * 0.12,
      'rgba(255,235,209,' + 0.21 * (1 - t) + ')',
    );
  }
}
function layer(key, dx = 0, dy = 0, rot = 0, sx = 1, sy = 1, ax = 0.5, ay = 0.5) {
  const v = book.rooms[room],
    a = v.layers[key];
  if (!a) return;
  const [x, y, w, h] = a.map((n, i) => (n * (i % 2 ? H : W)) / 1000);
  c.save();
  c.translate(x + w * ax + dx * W, y + h * ay + dy * H);
  c.rotate(rot);
  c.scale(sx, sy);
  c.drawImage(A[v.zone + '_' + key], -w * ax, -h * ay, w, h);
  c.restore();
}
const cells = [
  [10, 30, 236, 352],
  [270, 30, 233, 352],
  [568, 12, 142, 370],
  [803, 10, 199, 372],
  [0, 414, 253, 347],
  [260, 424, 251, 337],
  [566, 386, 162, 380],
  [805, 396, 173, 370],
  [31, 771, 211, 381],
  [319, 771, 128, 379],
  [512, 818, 244, 332],
  [772, 820, 251, 318],
  [27, 1153, 172, 379],
  [292, 1154, 171, 378],
  [493, 1174, 255, 359],
  [751, 1270, 273, 263],
];
cells.push(
  [12, 32, 214, 354],
  [238, 35, 269, 351],
  [553, 1, 177, 386],
  [755, 28, 269, 360],
  [43, 390, 173, 410],
  [292, 391, 193, 408],
  [544, 389, 191, 412],
  [762, 393, 254, 407],
  [44, 802, 182, 360],
  [250, 870, 259, 291],
  [532, 804, 185, 358],
  [779, 805, 219, 315],
  [36, 1164, 204, 372],
  [273, 1170, 190, 366],
  [540, 1165, 222, 371],
  [835, 1163, 127, 373],
);
for (let j = 0; j < 32; j++) {
  let col = j % 4,
    row = floor((j % 16) / 4),
    l = Math.round(313.5 * col),
    t = Math.round(313.5 * row);
  let inset = j < 8 ? 24 : 1;
  cells.push([l + inset, t + 1, Math.round((col + 1) * 313.5) - l - 2 * inset, 311]);
}
function actor(k, x, y, h, dir = 1, opacity = 1, shadow = true) {
  let special = typeof k === 'number',
    im = special ? (k >= 48 ? A.winter : k >= 32 ? A.motion : k >= 16 ? A.extra : A.special) : A[k];
  if (!im || opacity <= 0) return;
  const a = special ? cells[k] : [0, 0, im.width, im.height],
    hh = h * H,
    w = (hh * a[2]) / a[3];
  c.save();
  c.globalAlpha *= clamp(opacity);
  c.translate(x * W, y * H);
  c.scale(dir, 1);
  if (shadow) oval(0, 0, w * 0.45, hh * 0.031, '#26112a65');
  c.drawImage(im, ...a, -w / 2, -hh, w, hh);
  c.restore();
}
function walk(who, a, b, y, h, p, out = false) {
  let u = clamp(p),
    dist = (abs(b - a) * W) / (h * H),
    n = floor(dist * u * 9),
    cat = who === 'c',
    key = cat ? 'runc' : out ? 'run' + who : 'inside' + who;
  actor(key + (n % 6), mix(a, b, u), y - 0.005 * abs(sin(n * 0.88)), h, b >= a ? 1 : -1);
  if (!paused && age - stepSound > 0.36 && u < 1 && !cat) {
    sound('step', mix(a, b, u), y);
    stepSound = age;
  }
}
function sound(k, x = 0.5, y = 0.52) {
  RoomSound.play(k, x * W, y * H);
}
let beat = 0,
  tick = 0;
function tone(note, len = 0.5, vol = 0.09, delay = 0, kind = 'sine') {
  if (!ac || !playing || document.hidden) return;
  const t = ac.currentTime + delay,
    g = ac.createGain(),
    o = ac.createOscillator(),
    f = ac.createBiquadFilter();
  o.frequency.value = 440 * 2 ** ((note - 69) / 12);
  o.type = kind;
  f.frequency.value = 320 + state.tone * 4200;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(max(0.0002, vol * state.volume), t + 0.019);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(f).connect(g).connect(RoomSound.score);
  o.start(t);
  o.stop(t + len + 0.02);
}
function score() {
  if (trackSource || !playing || paused || !ac || age < tick || document.hidden || (items[47] && room === 5))
    return;
  const q = beat++ % 32,
    bar = floor(q / 8),
    b = q % 8,
    key = [50, 46, 53, 48][bar] + [0, 5, -2, 3][state.station % 4],
    ch = [
      [0, 7, 10, 15],
      [0, 7, 11, 14],
      [0, 7, 11, 16],
      [0, 7, 10, 14],
    ][bar];
  tick = age + (room === 3 || ambience === 'energy' ? 0.212 : 0.33) / (room === 5 && items[44] ? 1.2 : 1);
  if (!b) {
    tone(key - 12, 2.1, 0.18);
    ch.forEach((v, i) => tone(key + v, 2.4, 0.065, i * 0.044, 'triangle'));
  }
  if (room === 3 && items[26] & (1 << b))
    tone([48, 54, 60, 67, 62, 69, 65, 57][b], 0.27, 0.23, 0, 'triangle');
  if ([0, 3, 5, 7].includes(b))
    tone(
      key + 12 + ch[([2, 0, 3, 1, 1, 3, 0, 2][b] + state.station + bar) % 4],
      1.2,
      0.11 * (1 - state.blend),
    );
  if (room === 3 || ambience === 'energy') {
    if (b % 2 === 0) tone(36, 0.19, 0.3 * state.blend);
    if (b === 2 || b === 6) tone(75, 0.09, 0.04, 0, 'triangle');
  }
}
function audio(value) {
  if (!value) spin(false);
  playing = value;
  if (value) {
    ac ??= new AudioContext();
    ac.resume();
    RoomSound.init();
    tick = 0;
  }
  RoomSound.volume();
  $('music').classList.toggle('active', value);
  $('music').innerHTML = svg(value ? 'sound' : 'mute');
}
const routes = {
  A: ['1.4', 'Заглянуть на кухню', '2.3', 'Завтрак в пижамах'],
  B: ['2.9', 'Готовить вместе', '2.6', 'В четыре руки'],
  C: ['8.7', 'Найти открытку', '11.8', 'Письмо в ящике'],
  D: ['4.7', 'Сыграть ещё раз', '4.8', 'Сделать танцевальную версию'],
  E: ['3.4', 'Открыть настолку', '3.6', 'Один раунд до фильма'],
  F: ['9.2', 'Сделать фото', '9.6', 'Кадр на память'],
  G: ['8.3', 'Пройти через двор', '9.5', 'Горячий чай перед дорогой'],
  H: ['6.3', 'Послушать сидя', '6.4', 'Пауза перед танцем'],
  I: ['5.5', 'Выйти в эфир', '5.6', 'Один микрофон на двоих'],
  J: ['10.3', 'Посмотреть на звёзды', '10.6', 'Небо над Петербургом'],
  K: ['pack', 'Покормить кошку', '2.7', 'Проверить миски перед дорогой'],
  L: ['7.3', 'Ещё одну главу', '1.6', 'Читаем перед сном'],
};
function offer() {
  let r = routes[story],
    b = $('branch');
  b.hidden = !r || id !== r[0] || progress < 0.18 || progress > 0.93 || seq.includes(r[2]);
  if (!b.hidden && b.textContent !== r[1]) {
    b.textContent = r[1];
    b.onclick = () => {
      if (story && r === routes[story] && id === r[0] && !seq.includes(r[2])) {
        if (story === 'A') seq.push(r[2]);
        else seq.splice(idx + 1, 0, r[2]);
        state.resume = { story, idx, id, seq };
        persist();
        title();
        tone(69, 0.8, 0.21);
        say(r[3]);
        b.hidden = true;
      }
    };
  }
}
