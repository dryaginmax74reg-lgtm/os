const icons = {
  map: 'M3 11 12 3 21 11 M5 10V21H19V10 M10 21V15H14V21',
  mute: 'M3 9H7L12 5V19L7 15H3Z M16 9L22 15M22 9L16 15',
  sound: 'M3 9H7L12 5V19L7 15H3Z M16 8Q20 12 16 16M19 5Q26 12 19 19',
  letter: 'M2 5H22V19H2Z M2 6L12 14L22 6',
  spark: 'M11 3Q11 12 2 13Q11 13 11 22Q12 13 20 13Q12 12 11 3 M19 2V8M16 5H22',
  play: 'M6 4L20 12L6 20Z',
  pause: 'M8 5V19M16 5V19',
  next: 'M5 5L15 12L5 19Z M19 5V19',
  back: 'M19 5L9 12L19 19Z M5 5V19',
  list: 'M8 6H21M8 12H21M8 18H21M3 6H4M3 12H4M3 18H4',
  plus: 'M4 12H20M12 4V20',
  minus: 'M4 12H20',
  moon: 'M20 15A9 9 0 0 1 9 3A9 9 0 1 0 20 15Z',
  camera: 'M3 7H7L9 4H15L17 7H21V20H3Z M16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13',
};
const svg = (k) => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + icons[k] + '"/></svg>';
function btn(root, name, icon, title, fn) {
  let b = document.createElement('button');
  b.id = name;
  b.title = title;
  b.setAttribute('aria-label', title);
  b.innerHTML = svg(icon);
  b.onclick = fn;
  $(root).append(b);
}
const letters = Object.keys(book.stories),
  inRoom = (i) => Object.keys(book.scenes).filter((k) => book.scenes[k][0] === i);
const startIds = ['1.3', '2.1', '3.1', '4.5', '5.6', '6.3', '7.3', '8.3', '9.3', '10.5', '11.1', '12.2'];
const actionWords = {
  tap: 'Коснись',
  drag: 'Потяни',
  press: 'Нажми',
  hold: 'Удерживай',
  stroke: 'Погладь',
  rotate: 'Поверни',
  swipe: 'Проведи',
  flick: 'Смахни',
  sequence: 'Несколько касаний',
};
const moods = ['Вечер', 'Раннее утро', 'Синяя ночь', 'Закат'];
let cutStart = 0,
  soundtrack = {},
  seen = new Set(),
  pendingStep = null,
  auto = true;
btn('top', 'home', 'map', 'Весь дом', home);
btn('top', 'lamp', 'moon', 'Сменить свет', () => {
  state.light = (state.light + 1) % 4;
  persist();
  say(moods[state.light]);
});
btn('top', 'shelfOpen', 'letter', 'Личные послания', () => MediaShelf.show('voice'));
btn('top', 'music', 'mute', 'Музыка и звуки', () => audio(!playing));
btn('top', 'program', 'list', 'Программа эфира', () => menu(0));
btn('controls', 'back', 'back', 'Предыдущий эпизод', () => advance(-1));
btn('controls', 'pause', 'pause', 'Пауза', () => pause(!paused));
btn('controls', 'next', 'next', 'Следующий эпизод', () => advance(1));
btn('controls', 'tips', 'spark', 'Найти предметы', () => {
  help = age + 10;
  say(room < 0 ? 'Выбери любое окно' : 'Коснись огонька или выбери действие в программе');
});
btn('rack', 'plus', 'plus', 'Приблизить', () => zoom(1.3));
btn('rack', 'minus', 'minus', 'Отдалить', () => zoom(0.77));
btn('rack', 'camera', 'camera', 'Сохранить кадр', photo);
$('logo').onclick = home;
$('close').onclick = () => $('menu').close();
$('menu').onclick = (e) => {
  if (e.target === $('menu') && e.clientX < $('menu').getBoundingClientRect().left) $('menu').close();
};
function photo() {
  cv.toBlob((b) => {
    if (!b) return;
    let a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = 'PUNYA-' + (id || 'home') + '.png';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 8000);
  });
  flash = age + 0.24;
  sound('camera');
}
function pause(v) {
  paused = v;
  $('pause').innerHTML = svg(paused ? 'play' : 'pause');
  $('pause').setAttribute('aria-label', paused ? 'Продолжить' : 'Пауза');
  if (v) {
    RoomSound.stop();
    if (trackSource) {
      state.spinPaused = true;
      spin(false);
    }
  } else if (state.spinPaused) {
    state.spinPaused = false;
    if (playing && room === 5) spin(true);
  }
}
function title() {
  let at = letters.indexOf(story),
    map = room < 0;
  $('sub').textContent = map
    ? 'Санкт-Петербург   /   Зимний эфир'
    : roomNames[room] + '   /   ' + String(idx + 1).padStart(2, '0') + '  из  ' + seq.length;
  $('headline').textContent = map ? 'Дом, где мы' : at >= 0 ? titles[at] : roomNames[room];
  $('line2').textContent = map
    ? 'Загляни в любое окно или включи историю для двоих.'
    : captions[id] || bridges[id] || book.scenes[id]?.[1] || '';
  $('cta').innerHTML = svg(map ? 'play' : 'spark') + (map ? 'Слушать эфир' : 'Предметы');
  $('cta').onclick = () => {
    if (map) {
      audio(true);
      start('A');
    } else menu(3);
  };
  const resume = state.resume;
  $('resume').hidden = !map || !resume || !(resume.id in book.scenes || resume.id in bridges);
  if (map && resume) {
    $('resume').textContent =
      'Продолжить · ' +
      (titles[letters.indexOf(resume.story)] || roomNames[book.scenes[resume.id]?.[0]] || 'История');
    $('resume').onclick = () => {
      story = resume.story;
      seq = resume.seq || inRoom(book.scenes[resume.id]?.[0] ?? 0);
      idx = resume.idx;
      change(resume.id);
    };
  }
  $('home').hidden = map;
  $('back').hidden = map;
  $('rack').hidden = map && innerWidth > 700;
  $('next').title = map ? 'Случайная история' : 'Дальше';
  $('fill').style.opacity = map ? 0 : 1;
}
const captions = {
  1.1: 'Город ещё спит. И мы тоже.',
  1.2: 'У кого-то своя половина кровати.',
  1.3: 'Только бы не скрипнула эта ступенька.',
  1.4: 'Первой просыпается улыбка.',
  1.5: 'Осторожно, горячий.',
  1.7: 'Ну конечно, без тебя никак.',
  2.4: 'Лишняя свечка точно не помешает.',
  2.9: 'Всё по списку. И кое-что к чаю.',
  3.1: 'Десять минут фильма. Полчаса под пледом.',
  3.4: 'Главное — донести всё до дивана.',
  3.5: 'Лучшее место занято.',
  '3.10': 'Первый вечер у нового букета.',
  4.1: 'Сначала только четыре ноты.',
  4.4: 'Послушай. Тут как раз нужен твой голос.',
  4.5: 'Ещё дубль? Нет, оставим этот.',
  4.7: 'На записи остался тихий смех.',
  4.9: 'А теперь прибавь.',
  5.4: 'Это будет самый короткий эфир.',
  5.5: 'Для гостьи уже включён второй микрофон.',
  5.7: 'У этой частоты один слушатель.',
  6.1: 'Та самая обложка, между двух синих.',
  6.2: 'Пластинку берут за края.',
  6.3: 'Пара секунд шороха перед музыкой.',
  6.5: 'Ещё один круг, пока не кончится сторона.',
  7.3: 'Вечером у зеркала всегда очередь.',
  8.3: 'Ключи? Билеты? Руку давай.',
  8.7: 'От кого — можно и не спрашивать.',
  9.2: 'Морковка нашлась. А шарф придётся отдать.',
  9.3: 'Кажется, перемирие закончилось.',
  10.1: 'Ещё пару поленьев до темноты.',
  10.2: 'От одной спички становится теплее.',
  10.3: 'Всё самое важное уже сказано.',
  11.1: 'На мостовой звенит велосипед.',
  11.2: 'Кто-то у калитки.',
  11.4: 'Звонок стихает за поворотом.',
  11.5: 'У ворот кое-кто с букетом.',
  12.2: 'Вагон останавливается у фонаря.',
  12.3: 'Успеем, если пойдём чуть быстрее.',
  12.4: 'Проходи к окну. Я за тобой.',
  12.5: 'Два билета до самой конечной.',
  12.6: 'Узнаёшь наши окна?',
  1.8: 'До утра, Даша.',
};
function card(tag, head, desc, fn, zone = -1) {
  let b = document.createElement('button');
  b.className = 'card' + (zone < 0 ? ' wide' : '');
  let sub = document.createElement('span'),
    h = document.createElement('b'),
    d = document.createElement('small');
  sub.className = 'tag';
  sub.textContent = tag;
  h.textContent = head;
  d.textContent = desc;
  b.append(sub, h, d);
  b.onclick = () => {
    $('menu').close();
    fn();
  };
  $('list').append(b);
  if (zone >= 0) {
    let im = A.master,
      v = book.rooms[zone].rect,
      thumb = document.createElement('canvas');
    thumb.width = 350;
    thumb.height = 180;
    let k = thumb.getContext('2d');
    k.drawImage(im, ...v.slice(0, 2), v[2] - v[0], v[3] - v[1], 0, 0, 350, 180);
    b.style.setProperty('--bg', 'url(' + thumb.toDataURL('image/jpeg', 0.84) + ')');
  }
}
function menu(n, zone = room < 0 ? 0 : room) {
  $('tabs').replaceChildren();
  $('list').replaceChildren();
  ['Истории', 'Комнаты', 'Сцены', 'Предметы', 'Тайники'].forEach((t, i) => {
    let b = document.createElement('button');
    b.textContent = t;
    b.setAttribute('aria-pressed', n === i);
    b.onclick = () => menu(i, zone);
    $('tabs').append(b);
  });
  if (n === 0) {
    letters.forEach((k, i) =>
      card(
        'Эфир ' + String(i + 1).padStart(2, '0') + (state.finished.includes(k) ? '   ·   ↻' : ''),
        titles[i],
        blurbs[i],
        () => start(k),
        [0, 10, 7, 3, 2, 8, 11, 5, 4, 9, 7, 0][i],
      ),
    );
  }
  if (n === 1)
    roomNames.forEach((t, i) =>
      card(
        'Окно ' + String(i + 1).padStart(2, '0'),
        t,
        inRoom(i).length + ' сцен   ·   8 предметов',
        () => visit(i),
        i,
      ),
    );
  if (n === 4) memory();
  if (n === 2 || n === 3) {
    const selector = document.createElement('select');
    selector.className = 'wide';
    selector.style.minHeight = '44px';
    selector.setAttribute('aria-label', 'Комната');
    roomNames.forEach((name, i) => selector.add(new Option(name, i, false, i === zone)));
    selector.onchange = () => menu(n, +selector.value);
    $('list').append(selector);
    if (n === 2)
      inRoom(zone).forEach((k) => card(k, book.scenes[k][1], captions[k] || '', () => visit(zone, k)));
    else
      points[zone].forEach((pt, i) => {
        let num = zone * 8 + i + 1,
          d = book.actions[num - 1];
        card(actionWords[d[1]], names[num - 1], items[num] ? 'Уже пробовали' : '', async () => {
          if (zone !== room) await visit(zone);
          if (room === zone) act(num, 0.62, true);
        });
      });
  }
  if (!$('menu').open) $('menu').showModal();
  $('menu').scrollTop = 0;
}
function start(k) {
  const steps = book.stories[k][1];
  story = k;
  seq = steps.flatMap((x) =>
    typeof x === 'string' ? [x] : x.optional ? [x.optional] : x.parallel[0] === '4.5' ? ['4.5'] : x.parallel,
  );
  idx = 0;
  return change(seq[0]);
}
function visit(i, k = startIds[i]) {
  story = '';
  seq = inRoom(i);
  idx = seq.indexOf(k);
  return change(k);
}
function advance(n = 1, automatic = false) {
  if (loading) return;
  if (room < 0) return start(letters[(daySeed + floor(age)) % 12]);
  if (idx + n >= seq.length) {
    if (story && !state.finished.includes(story)) {
      state.finished.push(story);
      persist();
    }
    if (automatic && story) {
      let next = letters.find((k) => !state.finished.includes(k));
      if (next) return start(next);
      state.resume = null;
      persist();
      return home();
    }
    if (!story && automatic) return visit((room + 1) % 12, inRoom((room + 1) % 12)[0]);
    return story
      ? start(letters[(letters.indexOf(story) + 1) % 12])
      : visit((room + 1) % 12, inRoom((room + 1) % 12)[0]);
  }
  if (idx + n < 0) return home();
  idx += n;
  return change(seq[idx]);
}
function home() {
  story = '';
  idx = 0;
  seq = [];
  return change('');
}
const groups = ['snow-art', 'family', 'steps', 'portraits', 'morning-poses', 'studio', 'extras', 'trip'];
function need(i) {
  const sets = [
    ['morning-poses', 'studio', 'family', 'steps', 'snow-art'],
    ['morning-poses', 'studio', 'portraits', 'family', 'steps', 'snow-art'],
    ['portraits', 'extras', 'studio', 'snow-art', 'steps', 'family'],
    ['studio', 'extras', 'steps', 'family', 'snow-art'],
    ['studio', 'steps', 'family'],
    ['steps', 'studio', 'extras', 'portraits', 'snow-art'],
    ['studio', 'extras', 'steps', 'snow-art'],
    ['family', 'steps', 'extras', 'portraits', 'snow-art'],
    ['steps', 'extras', 'studio', 'portraits', 'snow-art', 'family'],
    ['family', 'steps', 'extras', 'portraits', 'snow-art'],
    ['snow-art', 'steps', 'portraits', 'family', 'studio'],
    ['family', 'steps'],
  ][i];
  if ([1, 3, 8, 9].includes(i)) sets.push('motion');
  if ([1, 2, 6, 8].includes(i)) sets.push('winter');
  return sets;
}
async function change(k) {
  let serial = ++run;
  loading = true;
  let i = k ? (book.scenes[k]?.[0] ?? book.bridges[k]) : -1;
  try {
    await Promise.all((i < 0 ? ['panorama'] : [book.rooms[i].zone, ...need(i)]).map(load));
    if (serial !== run) return;
    ctx.clearRect(0, 0, ghost.width, ghost.height);
    ctx.drawImage(cv, 0, 0);
    cut = reduced ? 0 : i === room ? 0.26 : 0.64;
    cutStart = cut;
    ghost.style.opacity = cut ? 1 : 0;
    if (i !== room || !manual) {
      cam = { x: places[i]?.[0] ?? 0.5, y: places[i]?.[1] ?? 0.5, k: 1 };
      manual = false;
    }
    if (i !== room) {
      fx = [];
      spin(false);
      state.keys = false;
      state.recording = false;
    }
    room = i;
    id = k;
    padPanel();
    elapsed = 0;
    progress = 0;
    duration =
      { 1.3: 9, 1.5: 10, 4.5: 13, 6.5: 15, 12.2: 7, 12.5: 6, away_wait: 4, make_coffee: 10 }[id] ||
      (id && !book.scenes[id] ? 5.8 : 8);
    seen.clear();
    focus = null;
    until = 0;
    pause(false);
    $('loading').hidden = true;
    title();
    loading = false;
    if (i >= 0) {
      if (innerHeight > innerWidth && !manual)
        cam.x = tracking(
          id,
          0,
          ['1.1', '1.2', '1.3', '1.4', '1.5', '1.7', '1.8'].includes(id) ? 0.26 : cam.x,
        );
      state.resume = { story, idx, id, seq };
      persist();
      help = age + 2.6;
    }
  } catch (e) {
    if (serial !== run) return;
    loading = false;
    console.error(e);
    $('loading').hidden = true;
    say('Не удалось открыть сцену. Проверь файлы сборки.', 6);
  }
}
function eventAt(t, key, fn) {
  if (progress >= t && !seen.has(key)) {
    seen.add(key);
    fn();
  }
}
function timeline() {
  eventAt(0.14, 'foley', () =>
    sound(
      {
        1.3: 'cloth',
        make_coffee: 'coffee',
        1.5: 'cup',
        2.1: 'sizzle',
        2.4: 'sizzle',
        2.7: 'kibble',
        2.8: 'creak',
        3.5: 'cat_purr',
        3.6: 'dice',
        4.5: 'tape',
        5.4: 'radio_noise',
        6.3: 'vinyl',
        7.4: 'dryer',
        7.5: 'water',
        8.3: 'keys',
        8.9: 'zip',
        9.2: 'snow',
        10.2: 'fire',
        11.1: 'wheel',
        11.5: 'bell',
        12.2: 'tram',
        12.5: 'tram',
      }[id] || 'cloth',
    ),
  );
  eventAt(0.56, 'contact', () => {
    if (id === '9.6' && state.snapshot) {
      state.snapshot = false;
      photo();
    }
    const s = {
      11.2: 'bell',
      12.2: 'door',
      12.4: 'step',
      1.5: 'cup',
      1.7: 'cat_purr',
      3.4: 'food',
      5.8: 'switch',
      9.6: 'camera',
      10.9: 'chime',
    }[id];
    if (s) sound(s);
    if (id === '10.8') state.gift = true;
    if (id === '10.9') state.gift = false;
    if (id === 'make_coffee') state.cup = 'maxim';
    if (id === '1.5') state.cup = 'dasha';
    if (id === '1.7') state.cup = 'table';
    if (id === '6.3' && story === 'H') {
      items[42] = true;
      items[47] = false;
      if (playing) spin(true);
    }
    persist();
  });
}
function markers() {
  const map = room < 0;
  if (!map && age > help && pointerPreview === 0) return;
  const draw = (x, y, j) => {
    let r = (map ? 4 : 5) / z,
      glow = 1 + 0.22 * sin(age * 3 + j);
    light(x, y, r * 5, 0.57);
    oval(x, y, r * 0.58, r * 0.58, '#fff5cd');
    c.strokeStyle = '#ffecb7ac';
    c.lineWidth = 1 / z;
    c.beginPath();
    c.arc(x, y, r * glow * 1.72, 0, TAU);
    c.stroke();
  };
  if (map) book.rooms.forEach(({ rect: [x, y, x2, y2] }, j) => draw((x + x2) / 2, (y + y2) / 2, j));
  else points[room].forEach(([x, y], j) => draw((x * W) / 100, (y * H) / 100, j));
}
function frame(now) {
  const dt = clamp((now - last) / 1000, 0, 0.052);
  last = now;
  if (now > until) $('hint').style.opacity = 0;
  if (!A.master) {
    requestAnimationFrame(frame);
    return;
  }
  const live = !document.hidden && !paused && !$('menu').open && !loading;
  if (live) {
    age += dt;
    if ($('pads').hidden || room !== 3) elapsed += dt;
    score();
    if (room >= 0) {
      progress = clamp(elapsed / duration);
      timeline();
      if (progress >= 1 && auto) advance(1, true);
    }
  }
  if (!manual && !reduced && !loading && room >= 0) {
    let target = focus?.x ?? places[room][0];
    if (innerHeight > innerWidth) {
      target = tracking(id, progress, target);
      if (id === '1.3') target = 0.255 + 0.5 * ease((progress - 0.45) * 2);
      else if (['1.1', '1.2', '1.4', '1.5', '1.7', '1.8'].includes(id)) target = 0.27;
      else if (id === '10.4' || id === '10.5') target = 0.765;
      else if (id === '3.7' || id === '3.8') target = 0.802;
    }
    if (room === 11 && items[89]) target = clamp(0.65 + carX, 0.16, 0.84);
    cam.x = mix(cam.x, target, 1 - Math.exp(-dt * 3));
    cam.k = 1 + 0.055 * ease(progress);
  }
  transform();
  if (room >= 0) {
    baseLayers(progress);
    perform(id, progress);
    front();
    fxDraw();
    extra();
    detailResponse();
  }
  atmosphere();
  markers();
  offer();
  c.restore();
  transit();
  RoomSound.update();
  if (cut > 0) {
    cut = max(0, cut - dt);
    ghost.style.opacity = ease(cut / cutStart);
  }
  $('fill').style.transform = 'scaleX(' + progress + ')';
  requestAnimationFrame(frame);
}
const secretNames = [
  'Кофе с первым светом',
  'Доверие',
  'Тихая волна',
  'Наша пластинка',
  'След на стекле',
  'Огни созвездия',
  'Вверх до неба',
  'Первый дубль',
  'Билет на память',
  'Под веткой',
  'Сердце на снегу',
  'Домашняя премьера',
  'Ночник',
  'Две чашки',
];
function secret(j) {
  if (state.secrets[j]) return;
  state.secrets[j] = true;
  persist();
  say('✧  ' + secretNames[j - 1], 4);
  [67, 71, 74, 81].forEach((n, j) => tone(n, 1.2, 0.19, j * 0.115));
}
async function checkSecret(n) {
  const m = { 40: [3, 'voice'], 48: [4, 'playlist'], 73: [7, 'album'], 93: [9, 'album'], 17: [12, 'video'] }[
    n
  ];
  if (m) {
    let ok = MediaShelf.has(m[1]);
    if (!ok)
      try {
        ok = (await MediaShelf.storage(m[1]))?.length;
      } catch {}
    if (ok) secret(m[0]);
  }
  if (n === 6 && !items[1] && !story) secret(1);
  if (n === 3 && !['1.3', '1.5'].includes(id)) secret(2);
  if (n === 49 && items[49]) secret(5);
  if (n === 70 && state.light === 2 && items[78] >= 5) secret(6);
  if (n === 30 && !story) secret(8);
  if (n === 72 && state.gift) secret(10);
  if (n === 65 && pathTrace.length > 14) {
    let xs = pathTrace.map((t) => t[0]),
      ys = pathTrace.map((t) => t[1]),
      a = pathTrace[0],
      b = pathTrace.at(-1),
      w = max(...xs) - min(...xs),
      h = max(...ys) - min(...ys);
    if (
      w > 0.07 &&
      h > 0.06 &&
      hypot(a[0] - b[0], a[1] - b[1]) < 0.055 &&
      pathTrace.some(([x, y]) => abs(x - (min(...xs) + w / 2)) < w * 0.15 && y > min(...ys) + 0.85 * h)
    )
      secret(11);
  }
  if (n === 2 && state.light === 2 && (!playing || ambience === 'quiet')) secret(13);
  if (n === 16 && items[16] === 2) secret(14);
}
function act(n, value = 0.55, alternative = false) {
  if (room !== floor((n - 1) / 8) || loading) return false;
  const [obj, gesture, text, sfx, target, wait] = book.actions[n - 1],
    pt = points[room][(n - 1) % 8],
    x = pt[0] / 100,
    y = pt[1] / 100;
  if (n === 95 && !stopped) {
    say('Звонок доступен на остановке');
    return false;
  }
  if (n === 91 && (!stopped || door < 0.93)) {
    say('Подожди, пока откроются двери');
    return false;
  }
  if (n === 83 && ['11.1', '11.4'].includes(id)) {
    say('Колесо ещё в движении');
    return false;
  }
  if (performance.now() - (lastAct['ms' + n] ?? -10000) < ([25, 26, 33, 40, 78].includes(n) ? 100 : wait))
    return false;
  if (n === 80 && !state.gift) {
    say('Сначала Максим должен спрятать подарок');
    if (!story) visit(9, '10.8');
    return false;
  }
  if (story && ((n === 57 && room === 7) || (n === 12 && story === 'A') || n === 91)) {
    say('Сейчас здесь занято');
    return false;
  }
  lastAct['ms' + n] = performance.now();
  lastAct[n] = age;
  fx.push({ n, x, y, start: age, d: n === 66 ? 1.06 : 2.1, dx: value > 0.5 ? 0.25 : -0.23 });
  let msg = names[n - 1],
    old = items[n];
  items[n] = !old;
  if (['rotate', 'drag'].includes(gesture) && [27, 28, 32, 33, 36, 44, 50].includes(n))
    items[n] = alternative ? ((Number(old) || 0) + 0.25) % 1.25 : clamp(value);
  switch (n) {
    case 1:
      msg = items[1] ? 'Ещё пять минут темноты' : 'С добрым утром';
      break;
    case 2:
      msg = items[2] ? 'Свет потише' : 'Теперь можно читать';
      break;
    case 3:
    case 56:
    case 64:
      msg = 'Мур-р-р…';
      break;
    case 5:
      items[5] = ((+old || 0) + 1) % 3;
      msg = [
        'Между страницами засох кленовый лист.',
        'На полях — маленькая кошка.',
        'Закладка осталась на любимой главе.',
      ][items[5]];
      break;
    case 16:
      items[16] = old === 1 ? 2 : 1;
      msg = items[16] === 1 ? 'Одна чашка. А вторая?' : 'Твой чай рядом с моим.';
      break;
    case 20:
      items[20] = 1 + floor(Math.random() * 6);
      msg = 'Выпало ' + items[20];
      break;
    case 22:
      state.light = (state.light + 1) % 4;
      msg = moods[state.light];
      break;
    case 25:
    case 26:
    case 27:
    case 28:
    case 31:
    case 32:
    case 33:
    case 34:
    case 36:
    case 40:
    case 43:
      if (!playing) audio(true);
      if (n === 25 || n === 26) {
        state.keys = true;
        state.recording = n === 26;
        padPanel();
      }
      if (n === 25) {
        let note = min(7, floor(value * 8));
        tone([60, 62, 64, 67, 69, 72, 74, 76][note], 1.3, 0.5);
        msg = ['До', 'Ре', 'Ми', 'Соль', 'Ля', 'До ↑', 'Ре ↑', 'Ми ↑'][note];
      }
      if (n === 26) {
        let pad = min(7, floor(value * 8));
        items[26] = (+old || 0) ^ (1 << pad);
        tone(48 + pad, 0.38, 0.26);
        msg = 'Ритм · ' + (pad + 1);
      }
      if (n === 27) state.tone = items[n];
      if (n === 28) state.blend = items[n];
      if (n === 32) state.volume = items[n];
      if (n === 31 || n === 34 || n === 33) {
        state.station = n === 33 ? min(3, floor(items[33] * 4)) : (state.station + 1) % 4;
        beat = 0;
        msg = ['88.7  ·  Снег', '93.1  ·  Мосты', '101.3  ·  Полночь', '107.9  ·  Два окна'][state.station];
      }
      if (n === 36) {
        beat = max(0, beat - 8);
        msg = 'На такт назад';
      }
      if (n === 40) {
        items[40] = ((+old || 0) + 1) % 3;
        if (items[40] !== 0) {
          say('Ещё ' + (3 - items[40]) + ' деления до тайной волны');
          return true;
        }
      }
      if (n === 43) {
        items[42] = true;
        items[47] = false;
        spin(true);
        msg = 'Сторона А · Дом, где мы';
      }
      break;
    case 41:
      items[41] = ((+old || 0) + 1) % 4;
      state.station = items[41];
      msg = ['Петербургский вальс', 'Тихий хаус', 'После дождя', 'Ночная сторона'][items[41]];
      break;
    case 42:
      spin(false);
      items[42] = true;
      items[47] = true;
      break;
    case 47:
      spin(false);
      items[47] = true;
      msg = 'Игла поднята';
      break;
    case 48:
      items[48] = ((+old || 0) + 1) % 2;
      if (items[48]) {
        say('Переверни пластинку ещё раз');
        return true;
      }
      break;
    case 65:
      items[65] = true;
      break;
    case 71:
      state.snapshot = true;
      break;
    case 73:
      items.kick = age;
      break;
    case 78:
      items[78] = ((+old || 0) % 5) + 1;
      tone(60 + items[78] * 3, 1, 0.22);
      msg = items[78] === 5 ? 'Все пять звёзд на месте' : items[78] + ' из 5';
      break;
    case 89:
      manual = false;
      focus = { x: 0.64 };
      break;
  }
  if (alt[n]) msg = alt[n][old ? 1 : 0] || alt[n][0];
  persist();
  sound(sfx, x, y);
  say(msg, 2.1);
  checkSecret(n);
  if (n === 46 && !story) {
    visit(5, '6.4');
    return true;
  }
  if (n === 54 && !story) {
    visit(6, '7.4');
    return true;
  }
  if (n === 11 && !story && id !== '2.1') {
    visit(1, '2.1');
    return true;
  }
  if (target?.startsWith('media:')) {
    MediaShelf.show(target.slice(6));
    return true;
  }
  if (!target || n === 42) return true;
  if (story) {
    if (n !== 9) say('Сначала досмотрим эту историю');
    return true;
  }
  if (target in book.stories) start(target);
  else if (target !== id) visit(book.scenes[target][0], target);
  return true;
}
function zoom(f, x = innerWidth / 2, y = innerHeight / 2) {
  manual = true;
  let k = cam.k;
  cam.k = clamp(cam.k * f, 0.78, 3.8);
  let r = cam.k / k;
  cam.x = clamp((x - ox - (x - innerWidth / 2) / r) / (W * z));
  cam.y = clamp((y - oy - (y - innerHeight / 2) / r) / (H * z));
}
function pointer(e) {
  return [(e.clientX - ox) / (W * z), (e.clientY - oy) / (H * z)];
}
function pick(e) {
  let [x, y] = pointer(e);
  if (x < 0 || y < 0 || x > 1 || y > 1) return -1;
  if (room < 0) {
    let i = book.rooms.findIndex(
      ({ rect: [l, t, r, b] }) => x * W >= l && x * W <= r && y * H >= t && y * H <= b,
    );
    if (x < 0.11 && y > 0.69) return 11;
    return i;
  }
  let near = points[room].map(([a, b]) => hypot((x - a / 100) * W * z, (y - b / 100) * H * z)),
    d = min(...near);
  return d < max(23, min(54, H * z * 0.083)) ? room * 8 + near.indexOf(d) + 1 : -1;
}
let fingers = new Map(),
  gesture = null,
  pinch = 0;
function span() {
  let [a, b] = [...fingers.values()];
  return hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}
cv.onpointerdown = (e) => {
  if (loading) return;
  cv.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId, e);
  if (fingers.size > 1) {
    pinch = span();
    gesture = null;
    pointerPreview = 0;
    return;
  }
  let n = pick(e);
  gesture = {
    x: e.clientX,
    y: e.clientY,
    n,
    cx: ox,
    cy: oy,
    t: performance.now(),
    room,
    trace: [pointer(e)],
  };
  if (room >= 0 && n > 0) {
    pointerPreview = n;
    let a = book.actions[n - 1];
    say(actionWords[a[1]] + ' · ' + names[n - 1], 1.5);
  }
};
cv.onpointermove = (e) => {
  if (!fingers.has(e.pointerId)) {
    cv.style.cursor = pick(e) >= 0 ? 'pointer' : 'grab';
    return;
  }
  fingers.set(e.pointerId, e);
  if (fingers.size > 1) {
    let l = span();
    zoom(l / max(1, pinch), e.clientX, e.clientY);
    pinch = l;
    return;
  }
  if (!gesture) return;
  let g = gesture,
    dx = e.clientX - g.x,
    dy = e.clientY - g.y;
  g.trace.push(pointer(e));
  if ((g.n < 0 || room < 0 || book.actions[g.n - 1][1] === 'tap') && hypot(dx, dy) > 8) {
    manual = true;
    g.pan = true;
    cam.x = clamp((innerWidth / 2 - g.cx - dx) / (W * z));
    cam.y = clamp((innerHeight / 2 - g.cy - dy) / (H * z));
  }
};
cv.onpointercancel = (e) => {
  fingers.delete(e.pointerId);
  gesture = null;
  pointerPreview = 0;
};
cv.onpointerup = (e) => {
  let g = gesture;
  cv.onpointercancel(e);
  if (!g || g.pan || g.room !== room) return;
  if (g.n < 0) {
    help = age + 6;
    say(room < 0 ? 'Выбери одно из светящихся окон' : 'Здесь спрятано восемь действий', 1.8);
    return;
  }
  if (room < 0) {
    visit(g.n);
    return;
  }
  let dx = e.clientX - g.x,
    dy = e.clientY - g.y,
    d = hypot(dx, dy),
    ms = performance.now() - g.t,
    mode = book.actions[g.n - 1][1];
  if (
    (mode === 'hold' && ms < 450) ||
    (mode === 'tap' && ms > 400) ||
    (['flick', 'swipe', 'drag', 'stroke', 'rotate'].includes(mode) && d < 10 && g.trace.length < 6)
  ) {
    help = age + 4;
    return;
  }
  if (g.n === 65) pathTrace = g.trace;
  let value = clamp(0.5 + (dx - dy) / 180);
  if (g.n === 25 || g.n === 26)
    value = clamp(0.5 + (pointer(e)[0] - points[room][(g.n - 1) % 8][0] / 100) * 12);
  act(g.n, value);
};
cv.onwheel = (e) => {
  e.preventDefault();
  zoom(Math.exp(-e.deltaY * 0.0017), e.clientX, e.clientY);
};
addEventListener('keydown', (e) => {
  if ($('menu').open || $('shelf').open || e.target.tagName === 'BUTTON') return;
  if (e.key === ' ') pause(!paused);
  if (e.key === 'ArrowRight') advance();
  if (e.key === 'ArrowLeft') advance(-1);
  if (e.key === 'Escape') home();
  if (e.key === 'm') audio(!playing);
  if (e.key === 'Enter') menu(0);
});
(async () => {
  await home();
  requestAnimationFrame(frame);
  if (A.master) {
    setTimeout(() => {
      if (room < 0) {
        load('steps').catch(() => {});
        load('studio').catch(() => {});
      }
    }, 1700);
  }
})();
function tracking(k, t, other) {
  const positions = {
    1.6: 0.783,
    2.1: 0.556,
    2.4: 0.684,
    2.7: 0.46,
    2.8: 0.379,
    2.9: 0.566,
    3.1: 0.392,
    3.2: 0.324,
    3.3: 0.4,
    3.4: 0.359,
    3.5: 0.417,
    3.6: 0.44,
    3.7: 0.41 + 0.41 * ease(t * 1.67),
    3.8: 0.41 + 0.41 * ease(t * 1.67),
    3.9: 0.81,
    '3.10': 0.416,
    4.1: 0.349,
    4.2: 0.449,
    '4.10': 0.39,
    6.4: 0.19,
    6.8: 0.18,
    7.5: 0.693,
    7.6: 0.76,
    7.7: 0.66,
    8.3: 0.63,
    8.5: 0.663,
    8.6: 0.68,
    8.7: 0.67,
    '8.10': 0.46 + 0.33 * t,
    9.5: 0.364,
    9.8: 0.64,
    10.1: 0.49,
    10.2: 0.38,
    10.3: 0.403,
    10.7: 0.32 + 0.46 * t,
    10.8: 0.836,
    10.9: 0.84,
    11.1: 0.61 + 0.28 * (1 - t) ** 2,
    11.2: 0.91 - 0.35 * ease(t),
    11.4: 0.58 + 0.49 * t * t,
    11.5: 0.87 - 0.31 * ease(t),
    11.6: 0.667,
    11.7: 0.21,
    11.8: 0.31,
    11.9: 0.19 + 0.65 * t,
    12.2: 0.465,
    12.3: 0.26,
    12.4: 0.49 + 0.132 * t,
    12.6: 0.611 - 0.21 * t,
    make_coffee: 0.565,
    extinguish: 0.386,
  };
  return positions[k] ?? other;
}
