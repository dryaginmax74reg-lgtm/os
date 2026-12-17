let target = null,
  dragItem = -1;
let zoom = 1,
  cx = 836,
  cy = 470.5,
  follow = -1,
  ready = false,
  timeout,
  prev = -1;
function message(t) {
  clearTimeout(timeout);
  $('note').textContent = t;
  $('note').style.opacity = 1;
  timeout = setTimeout(() => ($('note').style.opacity = 0), 3200);
}
function camera() {
  let W = innerWidth,
    H = innerHeight;
  z = min(W / 1672, H / 941) * zoom;
  function bound(p, w, l) {
    return w / z < l ? cl(p, w / z / 2, l - w / z / 2) : l / 2;
  }
  cx = bound(cx, W, 1672);
  cy = bound(cy, H, 941);
  ox = W / 2 - cx * z;
  oy = H / 2 - cy * z;
}
function resize() {
  dpr = min(devicePixelRatio, 2);
  cv.width = innerWidth * dpr;
  cv.height = innerHeight * dpr;
  cv.style.width = innerWidth + 'px';
  cv.style.height = innerHeight + 'px';
  camera();
}
function scale(f, x = innerWidth / 2, y = innerHeight / 2) {
  follow = -1;
  target = null;
  let X = (x - ox) / z,
    Y = (y - oy) / z;
  zoom = cl(zoom * f, 1, innerWidth < 600 ? 16 : 6);
  camera();
  cx = X - (x - innerWidth / 2) / z;
  cy = Y - (y - innerHeight / 2) / z;
  camera();
}
function focus(i) {
  target = null;
  follow = i;
}
function sound() {
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    RoomSound.init();
    track = ac.createMediaElementSource(music);
    filter = ac.createBiquadFilter();
    filter.frequency.value = 18000;
    track.connect(filter);
    filter.connect(RoomSound.score);
  }
  playing = !playing;
  ac.resume();
  RoomSound.volume();
  $('sound').setAttribute('aria-pressed', playing);
  if (playing) music.play().catch(() => message('Доступны звуки дома'));
  else music.pause();
}
function tone(n) {
  if (!playing) return;
  let o = ac.createOscillator(),
    g = ac.createGain();
  o.frequency.value = 220 * 2 ** (n / 12);
  o.connect(g);
  g.connect(RoomSound.score);
  g.gain.value = 0.32;
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 1.5);
  o.start();
  o.stop(ac.currentTime + 1.6);
}
function fireAt(i, manual = true, x = points[2 * i]) {
  if (manual && elapsed(i) < 0.2) return;
  if (manual && [90, 94].includes(i) && !tramStopped) {
    message('Дождись остановки трамвая');
    return;
  }
  let [X, Y] = loc(i);
  on[i] = !on[i];
  touched[i] = age;
  RoomSound.play(spec.actions[i][3], X, Y);
  if (!manual) return;
  let shelf = {
    4: 'album',
    6: 'voice',
    16: 'video',
    28: 'playlist',
    33: 'voice',
    34: 'voice',
    37: 'album',
    44: 'album',
    47: 'playlist',
    79: 'album',
    80: 'album',
    92: 'album',
  }[i];
  if (shelf) return MediaShelf.show(shelf);
  if ([24, 25, 26, 27, 30, 31, 42].includes(i) && !playing) sound();
  if (i === 24 || i === 25) tone([0, 2, 4, 7, 9, 12, 14, 16][cl(floor((x - X + 35) / 9), 0, 7)]);
  if (i === 26) filter.frequency.value = on[i] ? 550 : 18000;
  if (i === 27 || i === 31) music.volume = on[i] ? 0.4 : 1;
  if (i === 30 || i === 35) music.currentTime = i === 30 ? 15 : 0;
  if (i === 46 && playing) sound();
  if (i === 42) on[46] = false;
  if (i === 88) focus(3);
  if (i === 2) focus(2);
  if (i === 70) {
    let link = document.createElement('a');
    link.download = 'PUNYA.png';
    link.href = cv.toDataURL();
    link.click();
  }
  let k = {
    5: 'A',
    8: 'A',
    13: 'B',
    14: 'B',
    18: 'E',
    23: 'C',
    29: 'D',
    36: 'I',
    38: 'I',
    41: 'H',
    61: 'K',
    62: 'C',
    66: 'F',
    71: 'F',
    74: 'J',
    86: 'K',
    89: 'G',
    90: 'G',
    95: 'G',
    7: 'L',
  }[i];
  if (k) return requestStory(k);
  message(names[i]);
}
function touch(x, y) {
  let X = (x - ox) / z,
    Y = (y - oy) / z;
  let idx = -1,
    best = cl(25 / z, 15, 37);
  for (let i = 0; i < 96; i++) {
    let [a, b] = loc(i),
      dist = hypot(a - X, b - Y);
    if (dist < best) {
      best = dist;
      idx = i;
    }
  }
  for (let j = 0; j < 2; j++) {
    let p = pose(j);
    if (abs(X - p.x) < 17 && abs(Y - p.y + 48) < 49) return focus(j);
  }
  if (zoom < 1.6 && age >= help && X > 275 && X < 1370 && Y > 150 && Y < 842) {
    follow = -1;
    target = [X, Y, innerWidth < 600 ? 5 : 3.1];
    return;
  }
  if ((idx >= 0 && best < 18) || (idx >= 0 && help > age)) return fireAt(idx, true, X);
  if (zoom < 1.6) {
    follow = -1;
    target = [X, Y, innerWidth < 600 ? 5 : 3.1];
  } else if (idx >= 0) fireAt(idx, true, X);
  else {
    follow = -1;
    target = [X, Y, zoom];
  }
}
let ptr = new Map(),
  moving = false,
  start;
function dist() {
  let [a, b] = ptr.values();
  return hypot(a.x - b.x, a.y - b.y);
}
cv.onpointerdown = (e) => {
  cv.setPointerCapture(e.pointerId);
  ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
  start = e;
  target = null;
  dragItem = -1;
  if (ptr.size === 1 && zoom > 1.6) {
    let dx = (e.clientX - ox) / z,
      dy = (e.clientY - oy) / z;
    dragItem =
      [2, 24, 25, 0, 3, 48, 59, 64, 65, 72, 85, 91, 93].find(
        (i) => hypot(dx - points[i * 2], dy - points[i * 2 + 1]) < 13,
      ) ?? -1;
  }
  moving = ptr.size > 1;
};
cv.onpointermove = (e) => {
  let old = ptr.get(e.pointerId);
  if (!old) return;
  let x = e.clientX,
    y = e.clientY,
    sep = ptr.size > 1 ? dist() : 0;
  if (hypot(start.clientX - x, start.clientY - y) > 5) moving = true;
  if (!moving) return;
  ptr.set(e.pointerId, { x, y });
  follow = -1;
  target = null;
  if (dragItem >= 0 && ptr.size === 1) {
    if (dragItem === 24 || dragItem === 25) {
      if (abs(x - start.clientX) > 5) {
        fireAt(dragItem, true, (x - ox) / z);
        start = e;
      }
    }
    return;
  }
  if (sep) {
    let [a, b] = ptr.values();
    scale(dist() / sep, (a.x + b.x) / 2, (a.y + b.y) / 2);
  } else {
    cx -= (x - old.x) / z;
    cy -= (y - old.y) / z;
    camera();
  }
};
cv.onpointercancel = (e) => ptr.delete(e.pointerId);
cv.onpointerup = (e) => {
  ptr.delete(e.pointerId);
  if (moving && dragItem >= 0 && dragItem !== 24 && dragItem !== 25 && ready) fireAt(dragItem);
  dragItem = -1;
  if (!moving && ready) touch(e.clientX, e.clientY);
};
cv.onwheel = (e) => {
  e.preventDefault();
  scale(Math.exp(-e.deltaY * 0.002), e.clientX, e.clientY);
};
function button(id, title, path, fn) {
  let n = document.createElement('button');
  n.id = id;
  n.title = title;
  n.setAttribute('aria-label', title);
  n.innerHTML = '<svg viewBox="0 0 24 24"><path d="' + path + '"/></svg>';
  n.onclick = fn;
  $('controls').append(n);
}
button('home', 'Весь дом', 'M3 11 12 3 21 11 M5 10V21H19V10 M10 21V14H14V21', () => {
  follow = -1;
  target = null;
  zoom = 1;
  camera();
});
button('out', 'Отдалить', 'M5 12H19', () => scale(0.73));
button('in', 'Приблизить', 'M5 12H19M12 5V19', () => scale(1.38));
button(
  'watch',
  'Следить за героями',
  'M3 8V4H7M17 4H21V8M3 16V20H7M17 20H21V16M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12',
  () => {
    focus((follow + 1) % 3);
    message(['Максим', 'Даша', 'Кошка'][follow]);
  },
);
button(
  'sound',
  'Музыка и звуки',
  'M9 17V5L20 3V15M9 17A3 3 0 1 1 3 17A3 3 0 1 1 9 17M20 15A3 3 0 1 1 14 15A3 3 0 1 1 20 15',
  sound,
);
button(
  'spark',
  'Показать находки',
  'M11 3Q11 12 3 13Q11 13 11 22Q11 13 19 13Q11 12 11 3M19 3V8M16.5 5.5H21.5',
  () => {
    help = age < help ? 0 : age + 14;
    if (help) message('Коснись огонька на предмете');
  },
);
button('album', 'Личные записи', 'M12 20C-5 10 6 0 12 8C18 0 29 10 12 20Z', () => MediaShelf.show('album'));
button('pause', 'Пауза', 'M8 5V19M16 5V19', () => {
  paused = !paused;
  $('pause').setAttribute('aria-pressed', paused);
  $('pause')
    .querySelector('path')
    .setAttribute('d', paused ? 'M6 4L20 12L6 20Z' : 'M8 5V19M16 5V19');
  if (playing) paused ? music.pause() : music.play();
});
let soundStep = [0, 0],
  atStop = false,
  beatIndex = -1;
function frame(now) {
  let dt = cl((now - last) / 1000, 0, 0.1);
  last = now;
  if (!paused && !document.hidden) age += dt;
  time = age - cycleStart;
  if (time >= period) {
    cycleStart += period;
    time = age - cycleStart;
    prev = -1;
    order = 'AHDBCEIFJGKL';
    compile();
  }
  for (let e of events) if (e.t > prev && e.t <= time) fireAt(e.key, false);
  prev = time;
  if (target) {
    const a = cl(dt * 6);
    zoom = mix(zoom, target[2], a);
    cx = mix(cx, target[0], a);
    cy = mix(cy, target[1], a);
    if (abs(zoom - target[2]) < 0.001 && hypot(cx - target[0], cy - target[1]) < 0.5) target = null;
    camera();
  }
  if (follow >= 0) {
    zoom = mix(zoom, max(zoom, innerWidth < 600 ? 7 : 2.9), cl(dt * 4));
    let p =
      follow < 2 ? pose(follow) : { x: points[follow === 2 ? 4 : 176], y: points[follow === 2 ? 5 : 177] };
    if (p.x < 0 || p.x > 1672) follow = -1;
    else {
      cx = mix(cx, p.x, cl(dt * 6));
      cy = mix(cy, p.y - 48, cl(dt * 6));
      camera();
    }
  }
  if (playing && !paused) {
    for (let j = 0; j < 2; j++) {
      let p = pose(j);
      if (p.mode === 'walk' && floor(p.phase * 2) !== soundStep[j]) {
        soundStep[j] = floor(p.phase * 2);
        RoomSound.play('step', p.x, p.y);
      }
    }
    if (tramStopped && !atStop) RoomSound.play('bell', points[176], 899);
    if ((hot(24, 13) || hot(29, 13)) && beatIndex !== floor(age * 3)) {
      beatIndex = floor(age * 3);
      tone([0, 4, 7, 9, 12, 16, 14, 9, 7, 4, 2, 7][beatIndex % 12]);
    }
  }
  atStop = tramStopped;
  render();
  RoomSound.update();
  requestAnimationFrame(frame);
}
window.onresize = resize;
resize();
Promise.all(
  Object.entries(images).map(([k, url]) => {
    let i = (art[k] = new Image());
    i.src = url;
    return i.decode();
  }),
).then(() => {
  ready = true;
  if (innerHeight > innerWidth * 1.25) {
    zoom = 3.8;
    cx = 655;
    cy = 401;
    camera();
  }
  message('Коснись комнаты или следи за героями');
  requestAnimationFrame(frame);
});

window.addEventListener('keydown', (e) => {
  if ($('shelf').open) return;
  let id = {
    Escape: 'home',
    KeyM: 'sound',
    KeyF: 'watch',
    KeyH: 'spark',
    Space: 'pause',
    Equal: 'in',
    Minus: 'out',
  }[e.code];
  if (id) {
    e.preventDefault();
    $(id).click();
    return;
  }
  if (e.key.startsWith('Arrow')) {
    e.preventDefault();
    follow = -1;
    target = null;
    cx += ((Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft')) * 60) / z;
    cy += ((Number(e.key === 'ArrowDown') - Number(e.key === 'ArrowUp')) * 60) / z;
    camera();
  }
});
