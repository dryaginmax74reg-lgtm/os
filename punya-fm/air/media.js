/* Stage 08. All sounds are generated locally, in the same context as the score. */
const RoomSound = (() => {
  const active = new Set(),
    cache = new Map(),
    recent = new Map();
  let bus,
    score,
    mix,
    lastUpdate = -1,
    ducked = false;
  // frequency, seconds, noise proportion, exponential pitch ratio
  const timbres = {
    bell: [1175, 1.3, 0.01, 1],
    bubble: [335, 0.22, 0.02, 3],
    camera: [860, 0.15, 0.78, 0.26],
    car: [90, 1.9, 0.35, 1.55],
    cat_purr: [54, 2.4, 0.24, 0.93],
    chime: [1568, 1.4, 0.01, 1],
    cloth: [185, 0.43, 0.98, 0.4],
    coffee: [117, 2.7, 0.78, 1.4],
    creak: [340, 0.54, 0.22, 0.6],
    cup: [1880, 0.48, 0.025, 1],
    dice: [550, 0.42, 0.65, 0.6],
    dog: [234, 0.22, 0.32, 0.6],
    door: [116, 0.31, 0.4, 0.55],
    dryer: [350, 1.5, 0.9, 1],
    fire: [91, 2, 0.97, 1],
    food: [330, 0.26, 0.88, 0.7],
    keys: [2350, 0.44, 0.28, 0.96],
    kibble: [920, 0.57, 0.84, 0.71],
    leaves: [190, 1, 0.96, 1],
    note: [523, 0.9, 0.01, 1],
    pad: [220, 1.5, 0.02, 1],
    paper: [880, 0.37, 0.98, 1],
    radio_noise: [155, 0.38, 0.99, 0.7],
    sizzle: [780, 1.7, 0.99, 1],
    snow: [105, 0.56, 0.94, 0.34],
    step: [99, 0.19, 0.57, 0.41],
    switch: [640, 0.07, 0.29, 0.26],
    tape: [161, 0.32, 0.56, 1.4],
    tram: [84, 2.1, 0.42, 0.77],
    vinyl: [510, 0.74, 0.98, 1],
    water: [450, 1.6, 0.86, 1.08],
    wheel: [226, 0.71, 0.83, 1.1],
    wipe: [361, 0.5, 0.66, 1.35],
    wood: [158, 0.22, 0.14, 0.67],
    zip: [520, 0.45, 0.82, 1.95],
  };
  function init() {
    if (bus) return;
    mix = ac.createGain();
    mix.connect(ac.destination);
    bus = ac.createGain();
    score = ac.createGain();
    bus.connect(mix);
    score.connect(mix);
    volume();
  }
  function volume() {
    if (!mix) return;
    mix.gain.setTargetAtTime(playing && !document.hidden ? (ducked ? 0.178 : 1) : 0, ac.currentTime, 0.065);
    score.gain.setTargetAtTime(
      ambience === 'quiet' ? 0.09 : ambience === 'energy' ? 1 : 0.38,
      ac.currentTime,
      0.16,
    );
  }
  function synth(id, variant) {
    const key = id + variant;
    if (cache.has(key)) return cache.get(key);
    const [base, duration, noise, ratio] = timbres[id],
      rate = 24000;
    const buffer = ac.createBuffer(1, Math.ceil(duration * rate), rate),
      data = buffer.getChannelData(0);
    let phase = 0,
      low = 0,
      seed = base + variant + 1;
    for (let i = 0; i < data.length; i++) {
      const t = i / rate,
        q = t / duration;
      seed = (seed * 16807) % 2147483647;
      low += (seed / 1073741824 - 1 - low) * (id === 'cat_purr' ? 0.022 : id === 'step' ? 0.16 : 0.65);
      phase += (TAU * base * (0.96 + 0.04 * variant) * ratio ** q) / rate;
      let wave = sin(phase) + 0.35 * sin(phase * 2.7) + 0.16 * sin(phase * 4.12);
      let env = Math.min(t * 220, 1) * Math.exp(-5 * q) * (1 - q);
      if (id === 'cat_purr') {
        wave = sin(phase) + 0.48 * sin(2 * phase);
        env = sin(Math.PI * q) * (0.64 + 0.36 * sin(phase * 0.49)) * (0.8 + 0.2 * sin(t * 5));
      } else if (noise > 0.7 || id === 'tram') env = sin(Math.PI * q) ** 0.6 * (0.68 + 0.32 * sin(37 * t));
      data[i] = 0.21 * env * ((1 - noise) * wave + noise * low);
    }
    if (cache.size >= 20) cache.delete(cache.keys().next().value);
    cache.set(key, buffer);
    return buffer;
  }
  function position(s, instant) {
    const dx = s.x - (innerWidth / 2 - ox) / z,
      dy = s.y - (innerHeight / 2 - oy) / z;
    const distance = hypot(dx, dy),
      wall = abs(dy) > 116 || abs(dx) > 300;
    const tau = instant ? 0.004 : 0.21,
      now = ac.currentTime;
    s.gain.gain.setTargetAtTime(((wall ? 0.158 : 1) * min(1, z)) / (1 + (distance / 280) ** 2), now, tau);
    s.filter.frequency.setTargetAtTime(wall ? 900 : 12000, now, tau);
    if (s.pan) s.pan.pan.setTargetAtTime(max(-1, min(1, (dx * z * 1.6) / innerWidth)), now, tau);
  }
  function play(id, x, y) {
    if (!playing || !ac || !bus || document.hidden || active.size >= 10 || !timbres[id]) return;
    const now = ac.currentTime;
    if (now - (recent.get(id) ?? -1) < 0.25) return;
    recent.set(id, now);
    const src = ac.createBufferSource(),
      gain = ac.createGain(),
      filter = ac.createBiquadFilter(),
      pan = ac.createStereoPanner?.();
    src.buffer = synth(id, (daySeed + floor(age * 3)) % 3);
    src.connect(filter);
    filter.connect(gain);
    if (pan) {
      gain.connect(pan);
      pan.connect(bus);
    } else gain.connect(bus);
    const s = { x, y, src, filter, gain, pan };
    active.add(s);
    position(s, true);
    src.onended = () => {
      active.delete(s);
      gain.disconnect();
      pan?.disconnect();
    };
    src.start();
  }
  function update() {
    if (!ac || ac.currentTime - lastUpdate < 0.07) return;
    lastUpdate = ac.currentTime;
    active.forEach((s) => position(s, false));
  }
  function stop() {
    for (const s of active) s.src.stop();
    active.clear();
  }
  return {
    init,
    volume,
    play,
    update,
    stop,
    duck(v) {
      ducked = v;
      volume();
    },
    get score() {
      return score;
    },
    timbres,
  };
})();
const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
const today = new Date();
const daySeed = Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000);
let ambience = 'warm';
const storeKey = 'punya.sensory.v1';
let roomPrefs = { curtains: true, station: daySeed % 4, ambient: 'warm' };
try {
  Object.assign(roomPrefs, JSON.parse(localStorage.getItem(storeKey) || '{}'));
} catch {}
ambience = roomPrefs.ambient;
function savePrefs() {
  try {
    localStorage.setItem(storeKey, JSON.stringify(roomPrefs));
  } catch {}
}
const MediaShelf = (() => {
  const panel = $('shelf'),
    body = $('pages'),
    files = new Map(),
    urls = [];
  const types = { voice: 'Голос', video: 'Кино', album: 'Альбом', playlist: 'Музыка' };
  let previous = false,
    opened = '',
    generation = 0;
  function clear() {
    for (const node of body.querySelectorAll('audio,video')) node.pause();
    urls.forEach((url) => URL.revokeObjectURL(url));
    urls.length = 0;
    body.replaceChildren();
    RoomSound.duck(false);
  }
  function storage(key, value) {
    return new Promise((resolve, reject) => {
      const open = indexedDB.open('punya.private.1', 1);
      open.onupgradeneeded = () => open.result.createObjectStore('media');
      open.onerror = () => reject(open.error);
      open.onsuccess = () => {
        const db = open.result,
          tx = db.transaction('media', value === undefined ? 'readonly' : 'readwrite'),
          os = tx.objectStore('media');
        const req = value === undefined ? os.get(key) : value === null ? os.delete(key) : os.put(value, key);
        tx.oncomplete = () => {
          db.close();
          resolve(req.result);
        };
        tx.onabort = () => {
          db.close();
          reject(tx.error);
        };
      };
    });
  }
  function element(tag, label) {
    const node = document.createElement(tag);
    node.textContent = label || '';
    body.append(node);
    return node;
  }
  async function show(type) {
    opened = type;
    const serial = ++generation;
    if (!panel.open) {
      previous = paused;
      paused = true;
      panel.showModal();
    }
    clear();
    $('shelfTitle').textContent = types[type];
    for (const tab of panel.querySelectorAll('[data-type]'))
      tab.setAttribute('aria-pressed', tab.dataset.type === type);
    if (!files.has(type)) {
      let stored;
      try {
        stored = await storage(type);
      } catch {}
      if (serial !== generation) return;
      files.set(type, stored || []);
    }
    const items = files.get(type);
    if (!items.length) element('p', 'Здесь пока пусто. Можно добавить свои материалы на этом устройстве.');
    for (const file of items) {
      if (type === 'playlist') {
        const link = element('a', 'Открыть плейлист ↗');
        link.href = file;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        continue;
      }
      const url = URL.createObjectURL(file);
      urls.push(url);
      if (type === 'album') {
        const img = element('img');
        img.loading = 'lazy';
        img.src = url;
        img.alt = file.name;
        continue;
      }
      const player = element(type === 'voice' ? 'audio' : 'video');
      player.controls = true;
      player.preload = 'none';
      player.playsInline = true;
      player.src = url;
      player.onplay = () => {
        for (const other of body.querySelectorAll('audio,video')) if (other !== player) other.pause();
        RoomSound.duck(true);
      };
      player.onpause = () => RoomSound.duck([...body.querySelectorAll('audio,video')].some((n) => !n.paused));
    }
    async function save(next) {
      files.set(type, next);
      let failed = false;
      try {
        await storage(type, next.length ? next : null);
      } catch {
        failed = true;
      }
      if (serial === generation) {
        await show(type);
        if (failed)
          element('p', 'Сохранение на устройстве недоступно. Изменения действуют до закрытия страницы.');
      }
    }
    if (type === 'playlist') {
      const input = element('input');
      input.type = 'url';
      input.placeholder = 'https://…';
      input.setAttribute('aria-label', 'Ссылка на плейлист');
      element('button', 'Сохранить ссылку').onclick = () => {
        try {
          const url = new URL(input.value);
          if (url.protocol === 'https:') return save([url.href]);
        } catch {}
        input.setCustomValidity('Нужна ссылка HTTPS');
        input.reportValidity();
        input.oninput = () => input.setCustomValidity('');
      };
    } else {
      const input = element('input');
      input.type = 'file';
      input.multiple = true;
      input.accept = { voice: 'audio', album: 'image', video: 'video' }[type] + '/*';
      input.onchange = () => {
        const next = [...items, ...input.files];
        if (type === 'album') next.sort((a, b) => a.lastModified - b.lastModified);
        save(next);
      };
    }
    if (items.length)
      element('button', 'Очистить раздел').onclick = () => {
        if (confirm('Убрать материалы этого раздела из браузера?')) save([]);
      };
  }
  panel.onclose = () => {
    generation++;
    clear();
    paused = previous;
    last = performance.now();
  };
  $('closeShelf').onclick = () => panel.close();
  for (const tab of panel.querySelectorAll('[data-type]')) tab.onclick = () => show(tab.dataset.type);
  $('mood').value = ambience;
  $('mood').onchange = (e) => {
    ambience = roomPrefs.ambient = e.target.value;
    savePrefs();
    RoomSound.volume();
    if (ambience === 'memories') show('album');
    if (ambience === 'surprise') {
      panel.close();
      help = age + 10;
    }
  };
  return { show, has: (k) => !!files.get(k)?.length, storage };
})();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    for (const p of $('pages').querySelectorAll('audio,video')) p.pause();
    RoomSound.stop();
    ac?.suspend();
  } else {
    last = performance.now();
    if (playing) ac?.resume();
  }
});
