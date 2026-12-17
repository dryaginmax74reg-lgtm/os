const points = [
  455, 228, 314, 238, 1063, 444, 426, 275, 590, 232, 396, 238, 659, 206, 357, 245, 489, 404, 425, 404, 565,
  411, 348, 422, 660, 465, 614, 408, 458, 450, 525, 414, 1195, 369, 1086, 441, 1301, 442, 1005, 458, 1282,
  382, 1135, 399, 1043, 439, 972, 408, 1118, 589, 1194, 588, 1229, 554, 1163, 613, 979, 583, 1070, 554, 1122,
  558, 1341, 600, 473, 756, 389, 733, 419, 770, 666, 724, 525, 695, 583, 764, 517, 739, 609, 715, 493, 549,
  495, 600, 542, 582, 566, 605, 599, 552, 341, 606, 635, 578, 429, 583, 1115, 212, 1115, 246, 1228, 263, 1284,
  262, 1083, 241, 1186, 237, 1150, 201, 1018, 278, 1294, 749, 1159, 762, 1212, 734, 1060, 730, 1215, 805,
  1091, 809, 1003, 779, 963, 813, 177, 804, 231, 767, 211, 674, 105, 583, 49, 332, 200, 469, 120, 661, 143,
  724, 1544, 647, 1452, 741, 1486, 721, 1557, 744, 1586, 423, 1547, 65, 1615, 731, 1410, 700, 1390, 813, 1448,
  565, 320, 840, 929, 745, 1523, 823, 121, 860, 1102, 837, 992, 802, 360, 914, 141, 688, 320, 907, 425, 861,
  248, 901, 283, 858, 460, 890, 380, 865,
];
const on = [],
  touched = [],
  elapsed = (i) => age - (touched[i] ?? -100),
  hot = (i, t = 3) => elapsed(i) < t,
  loc = (i) => points.slice(i * 2, i * 2 + 2);
function swing(x, y, L, theta, color) {
  let X = x + L * sin(theta),
    Y = y + L * cos(theta);
  line(x, y, X, Y, 1.7, color);
  return [X, Y];
}
function fire(x, y, r) {
  glow(x, y, r * (1 + 0.1 * sin(age * 12)), '#ff760b', 0.65);
  for (let j = 0; j < 9; j++) {
    let v = (age * 0.55 + j * 0.427) % 1;
    dot(x + sin(j * 3 + v * 5) * r * 0.26, y - v * r * 0.89, 1.6 * (1 - v), '#ffe68a', 3 * (1 - v));
  }
}
function cat() {
  let path = [
    [0, 1073, 446, 'w10'],
    [2, 1073, 446, 'w8'],
    [3.4, 1073, 446, 'w8'],
    [4, 1005, 476, 'jump'],
    [7, 817, 476],
    [8.6, 813, 434],
    [10.1, 887, 364],
    [11.7, 817, 302],
    [14.5, 667, 302],
    [17, 667, 302, 'w8'],
    [21, 432, 302],
    [21.6, 389, 263, 'jump'],
    [33, 389, 263, 'w10'],
    [33.6, 451, 302, 'jump'],
    [39, 817, 302],
    [40.6, 887, 364],
    [42.2, 813, 434],
    [43, 817, 476],
    [47, 1020, 476],
    [47.6, 1073, 446, 'jump'],
    [55, 1073, 446, 'w10'],
  ];
  let t = (age + 2.55) % 55,
    n = path.findIndex((q) => q[0] > t),
    [start, X, Y] = path[n - 1],
    [end, x, y, k] = path[n],
    v = (t - start) / (end - start),
    d = sign(x - X) || -1,
    j = k === 'jump';
  x = mix(X, x, v);
  y = mix(Y, y, v);
  dot(x, y, 16, '#24142155', 3);
  y -= j ? sin(v * PI) * 24 : 0;
  points[4] = x;
  points[5] = y - 10;
  if (hot(2, 2) && !j && !k) glow(x, y - 14, 22);
  if (hot(2, 2) && !j && k) k = 'w11';
  sprite(
    j ? 'w9' : k || 'runc' + (floor(t * 10) % 6),
    x,
    y,
    j ? 32 : k === 'w10' ? 21 + sin(age * 3) * 0.65 : k ? 18 : 30,
    d,
    j ? 0.3 * sin(PI * (v - 0.5)) : 0,
    k ? 39 : 41,
  );
}
function room(i, x, y) {
  let a = elapsed(i);
  if (a >= 0 && a < 1.6) {
    glow(x, y, 18 + a * 18, '#ffbd50', 0.58 * (1 - a / 1.6));
    for (let j = 0; j < 6; j++)
      dot(x + sin(j * 6.8) * a * 18, y - 16 * a + cos(j * 32) * 7, 1.5 * (1 - a / 1.6), '#ffdf95');
  }
}
function interiors() {
  for (let [x, y] of [
    [315, 237],
    [701, 234],
    [975, 401],
    [1136, 401],
    [654, 550],
    [420, 728],
    [1105, 733],
    [981, 741],
    [834, 167],
    [834, 346],
    [834, 518],
    [834, 693],
    [252, 734],
    [139, 456],
    [1595, 717],
  ])
    glow(x, y, 39 + 5 * sin(age + x), '#ff9b27', 0.33 + 0.14 * sin(x + age * 1.5));
  if (on[0]) {
    box(455, 173, 81, 109, '#6b2823ef');
    for (let i = 458; i < 535; i += 7) line(i, 174, i, 280, 2, '#963c2699');
  }
  if (on[1]) box(288, 170, 431, 149, '#150c3673');
  if (on[3] || hot(17)) box(on[3] ? 407 : 1040, on[3] ? 260 : 432, 53, 24, '#842429', 5);
  if (hot(8, 4)) {
    cup(490, 411, 0.8);
    steam(490, 403, 25);
  }
  steam(562, 413, 19);
  if (on[9]) {
    box(405, 379, 40, 75, '#feefcb');
    for (let j = 0; j < 3; j++) {
      line(407, 404 + j * 18, 443, 404 + j * 18, 2, '#937757');
      box(415 + j * 5, 393 + j * 18, 8, 10, ['#9d4240', '#779c62', '#efa63a'][j]);
    }
    box(444, 378, 18, 77, '#deb78e');
    glow(434, 419, 69);
  }
  if (hot(10)) {
    let t = elapsed(10);
    line(549, 409, 578, 408 - 5 * sin(t * 5), 4, '#352025');
    dot(559, 401 - abs(sin(t * 4)) * 15, 6, '#ffcb71', 2);
  }
  if (hot(12, 15)) {
    dot(660, 466, 12, '#974434', 5);
    dot(660, 464, 11, '#ffd688', 3);
  }
  if (on[15]) {
    cup(525, 413);
    cup(540, 413);
  }
  if (on[23] || on[62]) sprite('rose', 974, 425, 37);
  if (hot(56, 3)) {
    box(1273, 698, 42, 102, '#2b1d32');
    box(1303, 698, 12, 102, '#723b21');
    glow(1283, 789, 26);
  }
  fire(1194, 438, hot(21) ? 65 : 40);
  for (let j = 0; j < 9; j++) {
    let x = 447 + j * 7;
    box(x, 761, 4, -(2 + abs(sin(age * 4 + j * 32)) * 12), '#f69d43');
  }
  glow(526, 695, 38, '#ff230e', 0.43 + 0.28 * sin(age * 4));
  for (let i of [652, 673, 543]) {
    let y = i === 543 ? 581 : 722,
      r = i === 543 ? 11 : 8;
    dot(i, y, r, '#37212a', i === 543 ? 5 : r);
    for (let j = 0; j < 3; j++) {
      let u = (TAU * j) / 3 + age * (on[43] ? 5 : 2);
      if (i === 543 && on[46]) u = j;
      dot(i + cos(u) * r * 0.67, y + sin(u) * (i === 543 ? 3 : 5), 2, '#e7b16b', 1.6);
    }
  }
  for (let j = 0; j < 6; j++) {
    let v = (age * 0.45 + j / 6) % 1;
    dot(1241 + sin(j * 4) * 36, 262 - v * 37, (1 - v) * 3, '#c9eeff99');
  }
  if (on[49]) line(1114, 239, 1114, 250, 2, '#afe0ff');
  if (hot(51)) {
    let t = elapsed(51) % 1;
    dot(1282, 259, t * 21, '#c5edfa99', t * 4);
  }
  if (hot(19, 5)) {
    let n = 1 + (floor(touched[19] * 25) % 6);
    box(999, 450 - abs(sin(min(elapsed(19), 1) * PI * 3)) * 12, 13, 13, '#fff0c8');
    if (elapsed(19) > 1)
      for (let j = 0; j < n; j++) dot(1003 + (j % 2) * 5, 453 + floor(j / 2) * 3, 1, '#75221d');
  }
  if (hot(24, 13) || hot(29, 13))
    for (let j = 0; j < 4; j++) {
      let v = (age * 0.6 + j / 4) % 1,
        x = 1100 + j * 14,
        y = 584 - 49 * v;
      dot(x, y, 3, '#ffe093', 2);
      line(x + 2, y, x + 2, y - 8, 1, '#ffe093');
    }
}
let tramStopped = false;
function street() {
  let angle = sin(age * 2.15) * (0.16 + 0.48 * Math.exp(-elapsed(72) * 0.32)),
    [x, y] = swing(1526, 563, 78, angle, '#553025');
  swing(1566, 563, 78, angle, '#553025');
  line(x - 4, y, x + 44, y, 6, '#9b522a');
  fire(1486, 728, on[74] ? 66 : 42);
  let st = (age + 6) % 28;
  sprite('z' + (st < 2 ? 1 : st < 4 ? 2 : st < 6 ? 3 : 0), 224, 736, st >= 4 && st < 6 ? 58 : 91);
  if (st < 6) dot(223 + 18 * sin(st), 663 + 63 * ease(st / 2), 5, '#ff7b32', 2);
  let t = (age + 2) % 47,
    r = t < 10 ? mix(1760, 318, 1 - (1 - t / 10) ** 1.5) : 318 - 440 * cl((t - 21) / 5) ** 1.5;
  if (t > 10 && t < 21) {
    sprite('bike', 318, 853, 62, -1);
    sprite('z' + (4 + (floor(t * 3) % 4)), 366, 854, 70, -1);
  } else sprite('ride', r, 853, 98, -1);
  points[164] = r;
  for (let event of events)
    if (event.key === 56) {
      let dt = time - event.t;
      if (dt < -6 || dt > 8) continue;
      let gift = event.story === 'C';
      let X = dt < 0 ? mix(1550, 1319, ease((dt + 6) / 6)) : mix(1319, 1550, ease((dt - 2) / 6));
      let Y = 827 + cl((X - 1319) / 230) * 31;
      sprite('u' + (dt >= 0 && dt < 2 ? 0 : floor(age * 7) % 4), X, Y, 89, dt < 2 ? -1 : 1);
      if (dt < 2) {
        if (gift) sprite('rose', X - 17, Y - 36, 34);
        else box(X - 26, Y - 46, 19, 21, '#c38b50');
      }
    }
  let car = age % 76,
    cx = car < 17 ? mix(-145, 1102, ease(car / 17)) : 1102 + 780 * ease((car - 26) / 10);
  let rideTime = time - carCue;
  if (rideTime >= -3 && rideTime < 22)
    cx =
      rideTime < 3
        ? mix(-145, 1080, ease((rideTime + 3) / 6))
        : rideTime < 5
          ? 1080
          : rideTime < 10
            ? 1080 + 780 * ease((rideTime - 5) / 5)
            : rideTime < 14
              ? mix(-145, 1080, ease((rideTime - 10) / 4))
              : rideTime < 17
                ? 1080
                : 1080 + 780 * ease((rideTime - 17) / 5);
  if (cx < 1830) sprite('auto', cx, 859, 97, -1);
  points[172] = cx;
  let dog = age % 34,
    dx = dog < 17 ? dog * 110 - 70 : 1810 - (dog - 17) * 110;
  sprite(
    'j0',
    dx,
    865 - abs(sin(age * 8)) * 5 - (hot(84) ? abs(sin(elapsed(84) * 4)) * 12 : 0),
    38,
    dog < 17 ? 1 : -1,
    0.06 * sin(age * 8),
  );
  points[168] = dx;
  points[169] = 849;
  let owl = age % 61;
  sprite('o0', owl * 80 - 55, 121 + 32 * sin(age * 1.3), 35, 1, sin(age * 4) * 0.11);
  let v = (age + 4) % 49,
    tx = v < 12 ? mix(1910, 363, 1 - (1 - v / 12) ** 1.65) : 363 - 570 * cl((v - 20) / 7) ** 1.6;
  let q = time - tramCue;
  if (q >= -7 && q < 30) {
    tx =
      q < 4
        ? mix(1850, 366, 1 - (1 - (q + 7) / 11) ** 1.7)
        : q < 8
          ? 366
          : q < 14
            ? 366 - 600 * ((q - 8) / 6) ** 1.6
            : q < 20
              ? mix(1850, 366, 1 - (1 - (q - 14) / 6) ** 1.7)
              : q < 24
                ? 366
                : 366 - 600 * ((q - 24) / 6) ** 1.6;
    v = q < 8 ? q + 8 : q < 20 ? 0 : q - 8;
  }
  tramStopped = v >= 12 && v <= 20;
  if (tx > -164) {
    let open = ease(v - 12) * ease(20 - v),
      s = 0.252,
      L = tx - (933 * s) / 2;
    c.save();
    c.translate(L, 927 - 444 * s);
    c.scale(s, s);
    c.drawImage(art.tram_pole, 180, -175);
    c.drawImage(art.tram_body, 0, 0);
    c.drawImage(art.tram_closed_leaf_left, 314 - 78 * open, 106);
    c.drawImage(art.tram_closed_leaf_right, 396 + 78 * open, 106);
    c.restore();
    glow(L, 891, 31);
  }
  for (let i = 88; i < 96; i++) if (i !== 89) points[i * 2] = tx + [0, 0, -18, 62, -89, -69, 96, 23][i - 88];
}
function exterior() {
  for (let j = 0; j < 75; j++) {
    let v = (age * 0.13 + j * 0.618) % 1,
      x = 22 + ((j * 53) % 212);
    line(x, 454 + (j % 87), x + sin(v * PI) * 14, 454 + (j % 87), 0.9, '#fedb9288');
  }
  for (let j = 0; j < 37; j++) {
    let t = (age * 0.058 + j / 37) % 1;
    dot(493 - 60 * t + sin(t * 12) * 8, 13 - t * 60, 3 + t * 14, '#ebeaff0a');
  }
  if (on[77])
    for (let i = 0; i < 6; i++)
      line(1417 + 32 * i, 55 + sin(i * 4) * 17, 1449 + i * 32, 55 + sin((i + 1) * 4) * 17, 1, '#ffde97');
  for (let j = 0; j < 28; j++) {
    let x = 1400 + j * 10,
      y = 461 + 78 * sin(j * 0.1);
    glow(x, y, hot(69) ? 23 : 9, '#ffa324', 0.48 + 0.38 * sin(age * 3 + j));
    dot(x, y, 1.6, '#ffe29e');
  }
  if (hot(65, 1)) {
    let t = elapsed(65);
    dot(112 + t * 113, 764 - 75 * t - 74 * sin(t * PI), 5, '#ebeeff');
  }
  if (on[64]) for (let j = 0; j < 7; j++) dot(137 + j * 12, 804 + 4 * sin(j * 3.3), 5, '#634368', 2);
}
function render() {
  time = (age - cycleStart) % period;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.fillStyle = '#130f1c';
  c.fillRect(0, 0, cv.width, cv.height);
  c.translate(ox, oy);
  c.scale(z, z);
  c.drawImage(art.house, 0, 0);
  exterior();
  interiors();
  steps();
  details();
  let pair = [pose(0), pose(1)];
  if (abs(pair[0].x - pair[1].x) < 45 && abs(pair[0].y - pair[1].y) < 12)
    pair[1].y += 7 * ease(1 - abs(pair[0].x - pair[1].x) / 45);
  pair.forEach(person);
  cat();
  for (let x of [719, 923]) c.drawImage(art.house, x, 165, 23, 676, x, 165, 23, 676);
  street();
  for (let j = 0; j < 460; j++) {
    let y = (j * 273.34 + age * (14 + (j % 29))) % 941,
      x = (j * 817.31 + sin(age * 0.65 + j) * 14 + age * 6) % 1672;
    if (y > 135 && y < 850 && x > 279 && x < 1370) continue;
    dot(x, y, 0.5 + (j % 8) * 0.16, '#fff7e2a8');
  }
  for (let i = 0; i < 96; i++) {
    let [x, y] = loc(i);
    if (x < 0 || x > 1672) continue;
    room(i, x, y);
    if (age < help) {
      glow(x, y, 13);
      dot(x, y, 4.6, '#461f1f');
      dot(x, y, 3, '#ffe197');
    }
  }
}
function steps() {
  for (let n = 0; n < 3; n++) {
    let y = floors[n];
    for (let [X, Y, A, B, N] of [
      [817, y, 887, y + 62, 9],
      [887, y + 62, 813, y + 132, 10],
      [813, y + 132, 817, floors[n + 1], 6],
    ]) {
      for (let j = 0; j < N; j++) {
        let x = mix(X, A, j / N),
          h = mix(Y, B, j / N),
          w = N === 6 ? 35 : 23;
        c.drawImage(art.house, 762 + (j % 3) * 3, 302, w, 8, x - w / 2, h, w, 8);
        line(x - w / 2, h, x + w / 2, h, 1, '#e3ac68');
      }
    }
  }
}
function details() {
  if (hot(82) && points[164] > 0) {
    let a = elapsed(82) * 12;
    let x = points[164] - 24;
    line(x - cos(a) * 16, 836 - sin(a) * 16, x + cos(a) * 16, 836 + sin(a) * 16, 1, '#ead2a2');
  }
  if (hot(93)) swing(points[186], 849, 21, 0.55 * sin(elapsed(93) * 9) * Math.exp(-elapsed(93)), '#fff4d7');
  if (hot(54, 10)) glow(1150, 201, 58, '#ffb540', 0.6);
  if (hot(55) || hot(63)) glow(points[4], points[5], 23);

  for (let [i, x, y, w, h] of [
    [7, 355, 248, 27, 19],
    [22, 1045, 433, 36, 19],
    [45, 345, 608, 38, 19],
    [58, 1213, 730, 45, 48],
    [76, 1590, 425, 57, 51],
    [68, 229, 367, 32, 55],
  ]) {
    if (!hot(i, 2)) continue;
    let v = sin(elapsed(i) * 12) * Math.exp(-elapsed(i) * 2);
    c.save();
    c.translate(x, y);
    if (i < 46) c.scale(1 + 0.05 * v, 1 - 0.23 * v);
    else c.rotate(0.17 * v);
    c.drawImage(art.house, x - w, y - h, w * 2, h * 2, -w, -h, 2 * w, 2 * h);
    c.restore();
  }
  for (let [i, x, y] of [
    [20, 1280, 369],
    [57, 1156, 748],
    [69, 1405, 459],
  ]) {
    let [X, Y] = swing(x, y, 17, 0.7 * sin(elapsed(i) * 7) * Math.exp(-elapsed(i)), '#dbae68');
    dot(X, Y, 4, i === 57 ? '#d5a261' : '#ba3030');
    dot(X - 1, Y - 1, 1, '#fff6bd');
  }
  if (hot(11)) {
    let t = elapsed(11) * 10;
    cup(348, 425);
    line(348 + cos(t), 422, 348 + sin(t) * 5, 410, 1.3, '#ebddbf');
  }
  if (hot(13, 15) || hot(14, 15))
    for (let j = 0; j < 5; j++)
      dot(595 + j * 8, 413 - abs(sin(j)) * 4, 4, ['#b44221', '#639445', '#ffad35'][j % 3]);
  if (hot(32) || hot(39)) {
    let i = hot(39) ? 39 : 32;
    box(447, 732, 53, 10, '#301d19');
    for (let j = 0; j < 14; j++) line(449 + j * 3.5, 734, 449 + j * 3.5, 738, 1, '#bc9558');
    let x = 470 + sin(elapsed(i) * 4) * 20;
    line(x, 732, x, 742, 2, '#ff5530');
  }
  if (hot(40, 6)) {
    for (let j = 0; j < 7; j++)
      box(
        453 + 9 * j,
        532 - 10 * ease(elapsed(40) * 5 - j * 0.35),
        7,
        36,
        ['#923a1c', '#596665', '#d6975b'][j % 3],
      );
  }
  if (hot(48) || hot(59) || hot(91)) {
    let i = hot(48) ? 48 : hot(59) ? 59 : 91,
      [x, y] = loc(i);
    dot(x, y, 16, 'rgba(210,240,255,' + 0.45 * (1 - ease(elapsed(i))) + ')', 19);
  }
  if (hot(50) || hot(52)) {
    for (let j = 0; j < 10; j++) {
      let t = (age + j * 0.27) % 1;
      dot(1228 + sin(j * 3.1) * 25, 259 - 38 * t, 4 * (1 - t), '#d0efffc4');
    }
  }
  if (hot(53) || hot(85)) {
    let i = hot(53) ? 53 : 85,
      [x, y] = loc(i);
    for (let j = 0; j < 10; j++) {
      let t = (age + j * 0.31) % 1;
      line(x + t * 40, y + sin(j) * 9, x + t * 40 + 7, y + sin(j) * 9 - 2, 1, '#f1e7d8aa');
    }
  }
  if (hot(60, 12))
    for (let j = 0; j < 2; j++) dot(1202 + j * 15, 799 + 10 * ease(0.9 - elapsed(60)) * j, 6, '#44262a', 3);
  if (hot(61, 10)) {
    box(1077, 791, 31, 20, '#773c27');
    box(1077, 791 - 14 * ease(elapsed(61)), 31, 14, '#975537');
    line(1084, 792, 1084, 809, 2, '#d2a75b');
  }
  if (hot(67, 9)) for (let j = 0; j < 11; j++) dot(102 + cos(j * 18) * 19, 586 + sin(j) * 6, 1.6, '#c78135');
  if (hot(73, 20))
    for (let j = 0; j < 3; j++) line(1438 + j * 4, 746 - j * 4, 1458 + j * 4, 748 - j * 4, 4, '#653822');
  if (hot(75, 10)) box(1541, 738, 32, 15, '#a13231', 3);
  if (hot(78))
    for (let j = 0; j < 9; j++)
      glow(1420 + j * 25, 772 - 12 * sin(j), 22, '#ffbc5a', 0.6 + 0.4 * sin(j - age * 6));
  if (hot(81)) box(1429, 572, 35, 63, '#321d31ac');
  if (hot(83)) glow(927, 744, 38, '#ffd847', 0.8 * abs(sin(age * 9)));
  if (hot(87)) {
    box(986, 802 + ease(elapsed(87)) * 10, 20, 12, '#ffedd4');
    line(986, 802 + ease(elapsed(87)) * 10, 996, 808 + ease(elapsed(87)) * 10, 1, '#b58661');
  }
}
