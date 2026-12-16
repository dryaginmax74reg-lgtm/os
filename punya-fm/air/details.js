/* Детали крупного плана. Кадр пролёта использует тот же рисунок, что и общий вид. */
function landing(up, t) {
  const w = innerWidth,
    h = innerHeight,
    scale = min(w / 247, h / 165) * 1.12;
  c.save();
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const fade = min(ease(t * 7), ease((1 - t) * 7));
  c.globalAlpha = fade;
  c.translate(w * 0.5, h * 0.48);
  c.scale(scale, scale);
  c.translate(-837, -245);
  c.drawImage(A.master, 0, 0);
  const u = up ? t : 1 - t,
    v = clamp((u - 0.1) / 0.68),
    steps = 11,
    step = v * steps,
    idx = floor(step),
    lift = sin((step - idx) * PI);
  const x = v === 1 ? 814 - ease((u - 0.78) / 0.21) * 52 : 887 - 73 * v,
    y = 224 + floor(step) * 5.35 + 5.35 * ease(step - idx) - 1.9 * lift;
  const key = 'sleep' + ((up ? 8 : 0) + (floor((up ? t : 1 - t) * 16) % 4)),
    im = A[key],
    hh = 92,
    ww = (hh * im.width) / im.height;
  c.save();
  c.translate(x, y);
  c.scale(up ? 1 : -1, 1);
  oval(0, 0, 19, 3, '#21131d70');
  c.drawImage(im, -ww / 2, -hh, ww, hh);
  c.restore();
  c.save();
  c.beginPath();
  c.moveTo(890, 205);
  c.lineTo(818, 249);
  c.quadraticCurveTo(793, 264, 836, 293);
  c.lineTo(848, 317);
  c.lineTo(818, 317);
  c.lineTo(807, 266);
  c.lineTo(811, 250);
  c.lineTo(890, 203);
  c.closePath();
  c.clip();
  c.drawImage(A.master, 0, 0);
  c.restore();
  for (let i = 0; i < 11; i++) {
    let xx = 817 + i * 6.7,
      yy = 254 - i * 4.05;
    line(xx, yy, xx, yy + 22, '#4e3229', 1.05);
    line(xx + 0.95, yy, xx + 0.95, yy + 21, '#be885c', 0.4);
  }
  line(816, 253, 889, 209, '#753b20', 3);
  line(816, 252, 889, 208, '#ffb95e', 1);
  c.restore();
  if (!paused && age - stepSound > 0.295) {
    sound('step');
    stepSound = age;
  }
}
const passages = { 1.3: false, make_coffee: true };
function transit() {
  if (story === 'A' && id in passages && progress > 0.7 && !manual && !reduced)
    landing(passages[id], (progress - 0.7) / 0.3);
}
function radial(x, y, r, amount, color) {
  c.beginPath();
  c.strokeStyle = color;
  c.lineWidth = 3 / z;
  c.arc(x, y, r, -PI / 2, -PI / 2 + TAU * clamp(amount));
  c.stroke();
}
function extra() {
  if (room < 0) return;
  const x = W,
    y = H;
  if (room === 0) {
    if (id === '1.8' && progress > 0.51) {
      c.fillStyle = 'rgba(12,13,35,' + 0.44 * ease((progress - 0.51) * 5) + ')';
      c.fillRect(0, 0, x, y);
    }
    if (items[5]) {
      c.save();
      c.translate(0.555 * x, 0.68 * y);
      c.rotate(-0.07);
      let size = H * 0.07;
      for (let i of [-1, 1]) {
        c.fillStyle = '#ffdeae';
        c.fillRect(i < 0 ? -size : 0, -size * 0.61, size * 0.97, size * 1.22);
        for (let n = 0; n < 5; n++)
          line(i * 0.1 * size, (n - 2) * size * 0.16, i * 0.83 * size, (n - 2) * size * 0.16, '#9b7952', 1.3);
      }
      c.restore();
    }
    if (items[2]) light(0.88 * x, 0.46 * y, H * 0.16, 0.25);
  }
  if (room === 1) {
    if (items[12]) {
      let t = age * 5;
      line(0.196 * x, 0.55 * y, (0.196 + 0.016 * cos(t)) * x, (0.501 + 0.01 * sin(t)) * y, '#efd8ae', 4);
    }
    if (items[13])
      for (let i = 0; i < 12; i++)
        oval((0.438 + 0.011 * cos(8 * i)) * x, (0.84 + 0.006 * sin(i)) * y, 3, 2, '#ac632d');
  }
  if (room === 3 && items[28] !== undefined) {
    c.fillStyle = '#46282a';
    c.fillRect(W * 0.289, H * 0.518, W * 0.11, 5);
    c.fillStyle = '#f9b851';
    c.fillRect(W * (0.289 + items[28] * 0.105), H * 0.509, 8, 17);
  }
  if (room === 4 && items[36]) {
    layer('reel_deck');
    for (let i = 0; i < 2; i++) {
      let a = age * (items[36] > 0.5 ? -2 : 2);
      let xx = W * (0.754 + i * 0.044);
      for (let j = 0; j < 3; j++) {
        line(
          xx,
          H * 0.39,
          xx + cos(a + (TAU * j) / 3) * 14,
          H * 0.39 + sin(a + (TAU * j) / 3) * 14,
          '#daa564',
          3,
        );
      }
    }
  }
  if (room === 5 && items[41]) light(W * (0.335 + 0.079 * items[41]), H * 0.347, 36, 0.48);
  if (room === 6 && items[53])
    for (let i = 0; i < 4; i++) {
      let a = (age * 0.45 + i * 0.25) % 1;
      oval(W * (0.365 + 0.012 * sin(i * 7)), H * (0.53 - 0.15 * a), a * 9, a * 9, '#f3d9ffc2');
    }
  if (room === 7 && items[60]) star(W * 0.502, H * 0.353, 5 + 3 * sin(age * 4));
  if (room === 8 && items[69])
    for (let i = 0; i < 12; i++) {
      let v = (age * 0.5 + i * 0.115) % 1;
      oval(W * (0.42 + 0.049 * sin(i)), H * (0.38 + 0.23 * v), 3, 3, '#fffeefbd');
    }
  if (room === 9 && items[77]) {
    for (let i = 0; i < 7; i++) {
      let v = (age * 0.4 + i / 7) % 1;
      oval(W * (0.55 + 0.05 * sin(i + v * 3)), H * (0.272 + 0.24 * v), 3, 2, '#ffd991cf');
    }
  }
  if (room === 10) {
    if (items[82]) {
      light(W * 0.515, H * 0.582, H * 0.27, 0.42);
      for (let i = 0; i < 5; i++)
        line(W * (0.48 + i * 0.007), H * 0.455, W * (0.48 + i * 0.007), H * 0.693, '#382625', 3);
    }
    if (items[84]) light(0.589 * W, 0.5 * H, 0.1 * H, 0.6);
    if (items[85]) actor('j0', 0.695, 0.81, 0.157, -1);
    if (items[81]) paper(0.202, 0.631);
  }
  if (room === 11 && items[92] && stopped) star(W * 0.494, H * 0.435, 9);
  if (pointerPreview && gesture) {
    const pt = points[room][(pointerPreview - 1) % 8];
    radial((pt[0] * x) / 100, (pt[1] * y) / 100, 17 / z, (performance.now() - gesture.t) / 450, '#ffe5ae');
  }
}
function padPanel() {
  let panel = $('pads');
  panel.hidden = room !== 3 || !state.keys;
  if (panel.hidden) return;
  panel.children[8].classList.toggle('on', !!state.recording);
  for (let i = 0; i < 8; i++) panel.children[i].classList.toggle('on', !!(items[26] & (1 << i)));
}
function keyboard() {
  let k = $('pads');
  ['До', 'Ре', 'Ми', 'Соль', 'Ля', 'До', 'Ре', 'Ми'].forEach((note, i) => {
    let b = document.createElement('button');
    b.textContent = note;
    b.setAttribute('aria-label', note + ' · ' + (i + 1));
    b.onpointerdown = (e) => {
      e.preventDefault();
      if (!playing) audio(true);
      tone([60, 62, 64, 67, 69, 72, 74, 76][i], 1.2, 0.43);
      b.classList.add('hit');
      if (state.recording) {
        items[26] = (+items[26] || 0) ^ (1 << i);
        persist();
        padPanel();
      }
    };
    b.onpointerup = b.onpointercancel = b.onpointerleave = () => b.classList.remove('hit');
    b.onkeydown = (e) => {
      if (e.key === ' ' || e.key === 'Enter') b.onpointerdown(e);
    };
    b.onkeyup = b.onpointerup;
    k.append(b);
  });
  let record = document.createElement('button');
  record.textContent = 'Ритм';
  record.onclick = () => {
    state.recording = !state.recording;
    record.classList.toggle('on', state.recording);
    say(state.recording ? 'Выбери доли — ритм пойдёт по кругу' : 'Играй поверх ритма');
  };
  k.append(record);
  let close = document.createElement('button');
  close.textContent = '×';
  close.onclick = () => {
    state.keys = false;
    state.recording = false;
    padPanel();
  };
  k.append(close);
}
function memory() {
  let tab = $('list'),
    shown = Object.keys(state.secrets).map(Number);
  if (!shown.length)
    card(
      'Тайники',
      'Пара подсказок',
      'Попробуй открыть шторы и коснуться чашки в спальне. Или поставь рядом две чашки на кухне.',
      () => visit(0, '1.6'),
      0,
    );
  for (let n of shown) {
    let zone = [0, 0, 4, 5, 6, 8, 9, 3, 11, 9, 8, 2, 0, 1][n - 1];
    card('Из дома', secretNames[n - 1], 'Вернуться в комнату', () => visit(zone), zone);
  }
}
keyboard();

let vinylTrack,
  waitingRecord = false;
async function setRecord(url) {
  try {
    const b = await fetch(url),
      decoded = await ac.decodeAudioData(await b.arrayBuffer());
    vinylTrack = decoded;
    if (waitingRecord && playing) spin(true);
  } catch {
    say('Не удалось запустить запись. Оставляем живой эфир.');
  }
  waitingRecord = false;
}
let trackSource = null,
  recordOffset = 0,
  recordStart = 0;
function spin(value) {
  if (!value) {
    waitingRecord = false;
    if (trackSource) {
      recordOffset = (recordOffset + ac.currentTime - recordStart) % vinylTrack.duration;
      trackSource.stop();
      trackSource = null;
    }
    return;
  }
  if (!playing) audio(true);
  if (!vinylTrack) {
    waitingRecord = true;
    loadSingle();
    return;
  }
  if (trackSource) return;
  let source = ac.createBufferSource(),
    gain = ac.createGain();
  gain.gain.value = 0.93;
  source.buffer = vinylTrack;
  source.loop = true;
  source.connect(gain);
  gain.connect(RoomSound.score);
  source.start(0, recordOffset);
  recordStart = ac.currentTime;
  trackSource = source;
}
function loadSingle() {
  if (typeof embedded !== 'undefined' && embedded.single) {
    setRecord(embedded.single);
    return;
  }
  let tag = document.createElement('script');
  tag.src = 'air/single.js';
  tag.onerror = () => {
    waitingRecord = false;
    say('Запись недоступна');
  };
  document.head.append(tag);
}
