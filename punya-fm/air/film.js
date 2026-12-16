const points = [
  [
    [40, 42],
    [87, 48],
    [34, 81],
    [29, 72],
    [56, 67],
    [14, 65],
    [65, 54],
    [21, 55],
  ],
  [
    [43, 46],
    [35, 52],
    [64, 48],
    [20, 52],
    [44, 85],
    [79, 45],
    [57, 76],
    [15, 64],
  ],
  [
    [16, 49],
    [35, 61],
    [26, 68],
    [49, 73],
    [94, 47],
    [42, 24],
    [31, 49],
    [53, 48],
  ],
  [
    [51, 62],
    [33, 57],
    [29, 45],
    [39, 48],
    [23, 68],
    [65, 51],
    [34, 40],
    [19, 49],
  ],
  [
    [46, 60],
    [31, 50],
    [34, 67],
    [77, 54],
    [51, 23],
    [39, 53],
    [60, 51],
    [79, 38],
  ],
  [
    [46, 30],
    [57, 47],
    [51, 51],
    [48, 56],
    [39, 54],
    [17, 64],
    [56, 57],
    [67, 50],
  ],
  [
    [46, 43],
    [45, 61],
    [78, 57],
    [72, 66],
    [36, 54],
    [91, 53],
    [85, 54],
    [59, 80],
  ],
  [
    [84, 46],
    [34, 52],
    [70, 43],
    [49, 40],
    [92, 57],
    [93, 69],
    [27, 49],
    [59, 77],
  ],
  [
    [43, 69],
    [52, 64],
    [59, 53],
    [66, 51],
    [44, 42],
    [38, 56],
    [29, 53],
    [33, 62],
  ],
  [
    [77, 53],
    [29, 68],
    [35, 59],
    [38, 52],
    [58, 30],
    [50, 13],
    [57, 72],
    [87, 69],
  ],
  [
    [20, 61],
    [51, 52],
    [90, 77],
    [59, 50],
    [67, 79],
    [41, 82],
    [78, 75],
    [26, 54],
  ],
  [
    [73, 47],
    [17, 61],
    [63, 53],
    [48, 47],
    [27, 56],
    [84, 49],
    [90, 41],
    [54, 63],
  ],
];
const plane = [0.57, 0.61, 0.52, 0.49, 0.5, 0.5, 0.51, 0.51, 0.26, 0.27, 0.39, 0.39],
  feet = [0.86, 0.87, 0.79, 0.78, 0.8, 0.82, 0.83, 0.8, 0.66, 0.68, 0.78, 0.765];
let progress = 0,
  stopped = false,
  door = 0,
  carX = 0,
  swing = 0,
  flash = 0;
function baseLayers(p) {
  const a = age,
    quiet = reduced ? 0 : 1,
    held = (k) => !!items[k];
  const skip = {
    0: ['blanket', 'book', 'bed_foot_occluder', 'coffee_cup', 'slippers'],
    1: ['coffee_cup', 'cat_bowls', 'counter_front', 'cooking_pot'],
    2: ['cat', 'fire', 'tree', 'coffee_table', 'sofa_front'],
    3: ['piano_front'],
    4: ['on_air_lit', 'desk_front', 'chair_left', 'chair_right'],
    5: ['turntable', 'console_front', 'record_display'],
    6: ['bath'],
    7: ['front_door_leaf', 'hall_door_leaf', 'coats', 'luggage', 'boots', 'arch_pier_occluder'],
    8: ['snowman', 'bird', 'fence_front_left', 'partial_tram'],
    9: ['swing_seat', 'swing_rope_left', 'swing_rope_right', 'fire_bowl', 'fence_front_left'],
    10: ['partial_tram', 'cyclist', 'car', 'archive_pier_left'],
    11: Object.keys(book.rooms[room].layers),
  };
  for (let k in book.rooms[room].layers) if (!skip[room].includes(k)) layer(k);
  const pulse = 0.5 + 0.5 * sin(a * 2.7);
  stopped = false;
  door = 0;
  switch (room) {
    case 0:
      if (items[1]) {
        for (let j = 0; j < 18; j++) {
          c.fillStyle = j % 2 ? '#571f20' : '#672624';
          c.fillRect(W * (0.356 + 0.0082 * j), H * 0.228, W * 0.0084, H * 0.474);
        }
      }
      if (!['1.1', '1.2', '1.3', '1.4', '1.5', '1.7', '1.8'].includes(id))
        layer('blanket', held(4) ? 0.032 : 0, held(4) ? 0.04 : 0);
      layer('book', 0, 0, held(5) ? -0.15 : 0);
      if (!['1.5', '1.7'].includes(id)) layer('coffee_cup');
      if ((id === '1.3' && p < 0.48) || !story) layer('slippers');
      light(0.875 * W, 0.47 * H, H * 0.45, held(2) ? 0.08 : 0.46);
      break;
    case 1:
      layer('cat_bowls');
      layer('cooking_pot', 0, 0, held(11) ? 0.06 * sin(a * 4) : 0);
      if (id !== 'make_coffee') layer('coffee_cup');
      if (['2.1', '2.4', '2.6', 'popcorn'].includes(id)) steam(0.66 * W, 0.42 * H, H * 0.21);
      if (held(10) || (id === '2.8' && p > 0.2 && p < 0.85)) {
        light(0.35 * W, 0.54 * H, H * 0.38, 0.7, '211,231,255');
        c.fillStyle = '#f8edd6b8';
        c.fillRect(0.323 * W, 0.31 * H, 0.048 * W, 0.4 * H);
        for (let i = 0; i < 4; i++)
          line(0.323 * W, (0.4 + i * 0.08) * H, 0.371 * W, (0.4 + i * 0.08) * H, '#744837', 4);
      }
      break;
    case 2:
      layer('tree', 0, 0, 0.012 * sin(a) * quiet);
      layer('fire', 0, 0, 0, 1, 0.97 + pulse * 0.05, 0.5, 1);
      light(0.65 * W, 0.56 * H, 0.33 * H, 0.3 + 0.15 * pulse);
      if (id === '3.1' || id === '3.2' || id === 'finish_movie')
        light(0.16 * W, 0.5 * H, 0.45 * H, 0.28 + 0.16 * sin(a * 5), '152,195,255');
      break;
    case 3:
    case 4:
      if (room === 4) {
        if (id !== 'radio_off' && (items[37] !== false || story)) {
          layer('on_air_lit');
          light(W * 0.51, H * 0.23, H * 0.19, 0.45, '255,65,41');
        }
        if (!['5.6', '5.1', '5.4', '5.3'].includes(id)) layer('chair_left');
        if (!['5.5', '5.6', '5.7'].includes(id)) layer('chair_right');
      }
      for (let j = 0; j < 20; j++) {
        const h = H * (0.007 + 0.045 * abs(sin(a * 4 + j * 0.47) * cos(j * 2.1 + a)));
        c.fillStyle = j % 4 ? '#efb45e' : '#ffeeb9';
        c.fillRect(
          W * ((room === 4 ? 0.429 : 0.288) + j * 0.0041),
          H * (room === 4 ? 0.572 : 0.473) - h,
          W * 0.0029,
          h,
        );
      }
      break;
    case 5:
      layer('turntable');
      layer('record_display', 0, held(41) ? -0.04 : 0, held(41) ? 0.1 : 0);
      if (items[42] || ['6.3', '6.4', '6.5', '6.8'].includes(id)) {
        const x = 0.498 * W,
          y = 0.532 * H;
        oval(x, y, 0.031 * W, 0.012 * W, '#18121c');
        oval(x, y, W * 0.009, W * 0.0038, '#d58b45');
        let angle = held(47) ? 0 : age * (held(44) ? 6 : 3.49);
        oval(x + W * 0.017 * cos(angle), y + W * 0.006 * sin(angle), 2, 1.3, '#ffe9b7');
        line(
          0.536 * W,
          0.495 * H,
          (0.534 - (held(43) ? 0.027 : 0.026 * ease((p - 0.25) * 3))) * W,
          0.539 * H,
          '#dfba80',
          3,
        );
      }
      break;
    case 6:
      if (id !== '7.6') layer('bath');
      if (['7.5', '7.6', '7.7'].includes(id) || held(50)) {
        steam(W * 0.77, H * 0.6, H * 0.26);
        for (let j = 0; j < 21; j++)
          oval(
            W * (0.673 + 0.197 * (j / 21)),
            H * (0.613 - 0.024 * abs(sin(j * 6 + a))),
            H * 0.018,
            H * 0.014,
            '#ffece0c7',
          );
      }
      break;
    case 7:
      layer('hall_door_leaf');
      layer(
        'front_door_leaf',
        0,
        0,
        0,
        held(57) ? 0.18 : 1 - 0.88 * sin(PI * p) * Number(['8.4', '8.6', '8.7', '8.10'].includes(id)),
        1,
        1,
        0.5,
      );
      layer('coats', 0, 0, 0.03 * sin(a * 4) * Number(held(59)), 1, 1, 0.5, 0);
      layer('boots', held(61) ? -0.023 : 0);
      if (!['8.9', '8.10'].includes(id)) layer('luggage');
      break;
    case 8:
      if (id !== '9.2') layer('snowman', 0, 0, held(67) ? 0.05 : 0);
      if (id === '9.7' || held(68))
        layer('bird', -0.34 * (1 - ease(p * 1.7)), -0.24 * (1 - ease(p * 1.7)) + 0.003 * sin(a * 6));
      break;
    case 9:
      swing =
        (['10.4', '10.5'].includes(id) ? 0.064 : 0) * sin(a * 2.32) +
        0.085 *
          sin((age - (items.kick ?? -100)) * 2.32) *
          Math.exp(-max(0, age - (items.kick ?? -100)) * 0.29);
      if (!['10.4', '10.5'].includes(id)) {
        for (let k of ['swing_rope_left', 'swing_rope_right']) layer(k, 0, 0, -swing * 7.8, 1, 1, 0.5, 0);
        layer('swing_seat', swing, -swing * swing * 7);
      }
      layer('fire_bowl');
      if (id !== 'extinguish' || p < 0.6) light(W * 0.35, H * 0.56, H * 0.3, 0.26 + 0.21 * pulse);
      break;
    case 10:
      if (!['11.1', '11.4'].includes(id)) layer('cyclist');
      break;
    case 11:
      carX =
        id === '12.1'
          ? mix(-1.04, 0.68, p)
          : ['12.2', 'return_tram'].includes(id)
            ? -0.98 * (1 - ease(p * 1.9))
            : id === '12.5'
              ? 0.75 * ease((p - 0.35) * 1.54)
              : id === 'away_wait'
                ? 0.8
                : id === '12.3'
                  ? -0.94
                  : 0;
      stopped = abs(carX) < 0.00001 && id !== '12.1';
      door = stopped
        ? id === '12.5'
          ? 1 - ease(p * 4)
          : id === '12.2' || id === 'return_tram'
            ? ease((p - 0.58) * 4)
            : 1
        : 0;
      layer('tram_body', carX);
      layer('tram_pole', carX);
      for (let j of [-1, 1])
        layer(
          j < 0 ? 'tram_closed_leaf_left' : 'tram_closed_leaf_right',
          carX + j * 0.046 * door,
          0,
          0,
          1 - door * 0.85,
          1,
        );
      light((0.93 + carX) * W, H * 0.59, H * 0.19, 0.55);
      break;
  }
}
function front() {
  if (room === 2) layer('coffee_table');
  if (room === 7) layer('arch_pier_occluder');
  if (room === 8 || room === 9) layer('fence_front_left');
  if (room === 11) layer('platform_edge_occluder');
}
function perform(k, p) {
  const y = feet[room],
    h = plane[room],
    a = elapsed,
    cy = sin(a * 2.6),
    f = clamp(p),
    e = ease(p),
    time = (n) => floor(a * n),
    pose = (s, x = 0.5, yy = y, hh = h, dir = 1, opacity = 1) => actor(s, x, yy, hh, dir, opacity),
    cat = (x = 0.68, yy = y) => pose('w10', x, yy, 0.29 * h),
    pair = (s, x = 0.5, h1 = h) => pose('duo' + s, x, y, h1),
    jump = (x1, x2, y1, y2) => {
      let u = ease((p - 0.15) * 2.5);
      if (u >= 1) cat(x2, y2);
      else if (!u) pose('w8', x1, y1, h * 0.31);
      else pose('w9', mix(x1, x2, u), mix(y1, y2, u) - 0.22 * sin(PI * u), h * 0.37);
    },
    go = (who, x1, x2, t = p, out = room >= 8) => walk(who, x1, x2, y, h, t, out),
    both = (x = 0.5) => {
      pose('midle', x - 0.065);
      pose('didle', x + 0.065, y, h * 0.975);
    },
    duet = (x = 0.5) => pose('w' + [0, 1, 2, 3, 4, 5, 4, 2, 1][time(1.65) % 9], x, y, h),
    chair = (n, x) => pose(n, x, y, h * 0.86),
    bed = (n) => pose('bed' + n, 0.224, 0.893, 0.53, 1),
    phase = min(3, floor(p * 4));
  switch (k) {
    case '1.1':
      bed(0);
      break;
    case '1.2':
      bed(0);
      cat(0.327, 0.78);
      break;
    case '1.3':
      if (p < 0.52) bed([0, 1, 2][min(2, floor(p * 6))]);
      else {
        bed(3);
        let u = (p - 0.52) / 0.48;
        pose('sleep' + (floor(u * 16) % 4), mix(0.37, 0.88, u), 0.89, 0.59);
      }
      break;
    case '1.4':
      bed(p < 0.26 ? 3 : p < 0.48 ? 4 : p < 0.75 ? 5 : 6);
      break;
    case '1.5':
      if (p < 0.42) {
        bed(6);
        pose('sleep' + (8 + (time(5) % 4)), mix(0.87, 0.375, p / 0.42), 0.89, 0.59, -1);
      } else bed(p < 0.56 ? 7 : p < 0.7 ? 8 : p < 0.87 ? 9 : 10);
      break;
    case '1.6':
      chair(11, 0.79);
      break;
    case '1.7':
      bed(11);
      jump(0.56, 0.327, 0.87, 0.8);
      break;
    case '1.8':
      bed(p < 0.25 ? 11 : p < 0.46 ? 4 : p < 0.67 ? 3 : 0);
      break;
    case 'make_coffee':
      if (p < 0.23 || p > 0.75) {
        pose('sleepStation', 0.543, 0.87, 0.45);
        let out = p > 0.75;
        pose(
          'sleep' + ((out ? 8 : 0) + (time(5) % 4)),
          out ? mix(0.62, 0.87, (p - 0.75) * 4) : mix(0.87, 0.62, p / 0.23),
          0.87,
          0.64,
          out ? 1 : -1,
        );
      } else {
        pose('sleep' + (4 + floor((p - 0.23) * 7.65)), 0.58, 0.87, 0.64);
        steam(W * 0.55, H * 0.47, H * 0.15);
      }
      break;
    case '2.1':
    case '2.4':
      pose(32 + [0, 0, 0, 1, 1, 2, 3, 1][time(3.55) % 8], k === '2.1' ? 0.56 : 0.69);
      steam(W * (k === '2.1' ? 0.61 : 0.74), H * 0.49, H * 0.13);
      if (k === '2.4') light(0.47 * W, 0.58 * H, 0.34 * H);
      break;
    case '2.2':
      if (p < 0.4) go('d', 0.79, 0.49, p / 0.4);
      else pose(9, 0.49);
      break;
    case '2.3':
    case 'dinner':
    case 'tea':
      pose(
        k === 'dinner' ? 40 + phase : 52 + phase,
        0.51,
        k === 'dinner' ? 0.882 : 1.034,
        k === 'dinner' ? 0.57 : 0.708,
      );
      break;
    case '2.5':
      pose(54, 0.51, 1.034, 0.708);
      break;
    case '2.6':
      pair(p < 0.52 ? 12 : 13, 0.55);
      break;
    case '2.7':
      if (p < 0.4) walk('c', 0.76, 0.46, 0.88, 0.17, p / 0.4);
      else pose('w8', 0.455, 0.87, 0.155, -1);
      break;
    case '2.8':
      if (p < 0.55) go('d', 0.79, 0.4, p / 0.55);
      else pose('didle', 0.4);
      break;
    case '2.9':
      if (p < 0.41) pose('duo9', mix(0.89, 0.46, p / 0.41), y, h);
      else pair(12, 0.53);
      break;
    case '2.10':
    case '6.5':
      duet(0.49 + 0.021 * sin(a));
      break;
    case '3.1':
    case 'finish_movie':
      pose(k === 'finish_movie' ? 51 : 48 + phase, 0.393, 0.746, 0.5);
      break;
    case '3.2':
      chair(10, 0.33);
      break;
    case '3.3':
      chair(16, 0.424);
      light(0.452 * W, H * 0.46, H * 0.12, 0.3, '142,190,255');
      break;
    case '3.4':
      if (p < 0.36) go('m', 0.1, 0.38, p / 0.36);
      else if (p < 0.6) pose(20, 0.38);
      else pose(49, 0.393, 0.746, 0.5);
      break;
    case '3.5':
      pose(50, 0.393, 0.746, 0.5);
      jump(0.65, 0.404, 0.85, 0.673);
      break;
    case '3.6':
      pair(time(0.45) % 2, 0.415, 0.46);
      dice(0.47, 0.727, 1 + (time(0.95) % 6));
      break;
    case '3.7':
    case '3.8':
      if (p < 0.59) go(k === '3.7' ? 'd' : 'm', 0.37, 0.841, p / 0.59);
      else pose(k === '3.7' ? 22 : 21, 0.841);
      star(0.937 * W, (0.43 + 0.06 * cy) * H, 9);
      break;
    case '3.9':
      jump(0.69, 0.902, 0.86, 0.801);
      break;
    case '3.10':
    case 'vase':
      pose(51, 0.393, 0.746, 0.5);
      pose('rose', 0.554, 0.726, 0.15);
      break;
    case 'popcorn':
      pose(8, 0.558);
      for (let i = 0; i < 10; i++) {
        let u = (a * 1.4 + i * 0.19) % 1;
        oval(W * (0.619 + 0.018 * sin(i) * u), H * (0.54 - 0.168 * sin(PI * u)), 4, 4, '#ffecb6');
      }
      break;
    case 'choose_movie':
      chair(11, 0.41);
      light(0.153 * W, 0.49 * H, 0.32 * H, 0.42, '158,194,249');
      break;
    case '4.1':
    case '4.2':
    case '4.3':
    case '4.6':
    case '4.8':
      if (k === '4.8') {
        pose(23, 0.47);
        break;
      }
      chair(k === '4.3' || p > 0.76 ? 1 : 0, k === '4.1' ? 0.34 : 0.454);
      if (k === '4.6') pose(2 + (time(0.68) % 2), 0.604);
      break;
    case '4.4':
      chair(1, 0.44);
      go('d', 0.85, 0.61, min(1, p * 1.4));
      break;
    case '4.5':
      pose(36 + [0, 1, 1, 2, 1, 2, 3, 3][time(0.76) % 8], 0.616);
      chair(0, 0.453);
      break;
    case '4.7':
      chair(1, 0.436);
      pose('didle', 0.594);
      break;
    case '4.9':
      pose(18 + (time(1.2) % 2), 0.565 + 0.009 * cy);
      break;
    case '4.10':
      jump(0.65, 0.347, 0.85, 0.53);
      break;
    case '5.1':
    case '5.2':
    case '5.3':
    case '5.4':
    case '5.8':
    case 'radio_off':
      chair(4, 0.407);
      if (k === '5.3') paper(0.448, 0.598);
      if (k === '5.4') light(0.43 * W, 0.51 * H, 32, 0.5, '255,59,40');
      break;
    case '5.5':
    case '5.6':
    case '5.7':
      if (k !== '5.7') chair(4, 0.415);
      if (k === '5.5' && p < 0.52) go('d', 0.89, 0.59, p / 0.52);
      else chair(5, 0.582);
      break;
    case '6.1':
    case '6.7':
      pose(7, k === '6.1' ? 0.38 : 0.62);
      break;
    case '6.2':
      pose(6, 0.445);
      break;
    case '6.3':
      pose(p < 0.38 ? 6 : 30, 0.432);
      break;
    case '6.4':
      chair(11, 0.19);
      break;
    case '6.6':
      pair(p < 0.5 ? 4 : 6, 0.5);
      break;
    case '6.8':
      cat(0.171, 0.663);
      break;
    case '7.1':
      pose(31, 0.483);
      break;
    case '8.2':
      pose('mirror', 0.49);
      break;
    case '7.2':
      pose(12, 0.411);
      break;
    case '7.3':
      pose(12, 0.39);
      pose(13, 0.56);
      break;
    case '7.4':
      pose(13, 0.585);
      break;
    case '7.5':
      pose('midle', 0.597);
      line(0.673 * W, 0.556 * H, 0.673 * W, 0.637 * H, '#c7e4f2aa', 5);
      break;
    case '7.6':
      pose(56 + phase, 0.771, 0.837, 0.429);
      steam(W * 0.74, H * 0.6, H * 0.38);
      break;
    case '7.7':
      pose('w8', 0.634, 0.812, 0.166);
      break;
    case '8.1':
    case '8.4':
      pose(p > 0.52 === (k === '8.1') ? 'mout' : 'midle', 0.689);
      break;
    case '8.3':
    case 'undress_pair':
      if (p > 0.51 === (k === '8.3')) {
        pose('mout', 0.602);
        pose('dout', 0.72);
      } else both(0.57);
      break;
    case '8.5':
      pose('kiss', 0.65);
      break;
    case '8.6':
    case '11.3':
      pair(p < 0.53 ? 8 : 9, 0.683);
      break;
    case '8.7':
    case '11.6':
      pair(p < 0.33 ? 4 : p < 0.68 ? 5 : 7, 0.668);
      break;
    case '8.8':
      pose('z' + (p < 0.56 ? 12 : 14), 0.54, y, h * 0.82);
      break;
    case '8.9':
      pose(28, 0.597);
      pose(29, 0.72);
      break;
    case '8.10':
    case 'pack':
      if (k === '8.10') {
        go('m', 0.46, 0.864);
        go('d', 0.343, 0.767);
      } else both(0.621);
      layer('luggage', k === '8.10' ? -0.421 + 0.376 * p : -0.202, 0.059);
      break;
    case '9.1':
    case '11.10':
      pose(14, 0.46 + 0.044 * e);
      break;
    case '9.2':
      pose(15, 0.56, 0.655, 0.256);
      break;
    case '9.3':
      pose(60 + phase, 0.495, y, 0.327);
      if (phase > 1)
        projectile(
          phase === 2 ? 0.449 : 0.543,
          phase === 2 ? 0.55 : 0.45,
          0.48,
          clamp((p * 4 - phase) * 2.1),
        );
      break;
    case '9.4':
      pose('mout', 0.488);
      star(0.439 * W, 0.41 * H, 10);
      break;
    case '9.5':
    case '10.3':
      pose(44 + phase, k === '9.5' ? 0.364 : 0.463, y, 0.265);
      steam(W * 0.404, H * 0.537, H * 0.08);
      break;
    case '9.6':
    case '10.6':
      pose('kiss', 0.514);
      if (k === '9.6' && p > 0.58 && p < 0.64) light(W * 0.51, H * 0.47, H, 0.95, '255,255,255');
      break;
    case '9.7':
    case '9.8':
      if (k === '9.8') pose('dout', 0.709);
      for (let i = 0; i < 3; i++)
        pose(
          'o0',
          0.63 - (1 - e) * 0.37 - i * 0.029,
          0.509 - i * 0.035 - (1 - e) * 0.31 + 0.007 * sin(a * 6 + i),
          0.041,
        );
      break;
    case '10.1':
      if (p < 0.39) go('m', 0.69, 0.46, p / 0.39);
      else pose(p < 0.72 ? 24 : 25, 0.439, y, p < 0.72 ? h : h * 0.79);
      break;
    case '10.2':
    case 'extinguish':
      pose(25, 0.413, y, 0.21);
      light(0.35 * W, 0.54 * H, H * 0.23, k === '10.2' ? p : 1 - p);
      break;
    case '10.4':
    case '10.5':
      pose(swing > 0.03 ? 27 : 26, 0.77 + swing, 0.658 - swing * swing * 7, 0.349);
      if (k === '10.5') pose('mout', 0.894);
      break;
    case '10.7':
      go('d', 0.302, 0.78);
      break;
    case '10.8':
    case '10.9':
      pose(k === '10.8' ? 'mout' : 'dout', 0.836);
      gift(0.889, 0.651, k === '10.9' && p > 0.5);
      break;
    case '11.1':
    case '11.4':
      pose(
        'ride',
        mix(1.09, 0.582, k === '11.1' ? 1 - (1 - p) ** 2 : 1 - p * p),
        0.84,
        0.405,
        k === '11.1' ? -1 : 1,
      );
      break;
    case '11.2':
      pose('u' + (time(5) % 4), mix(0.91, 0.56, e), 0.749, 0.38, -1);
      break;
    case '11.5':
    case 'flower_depart':
      pose('z9', mix(0.87, 0.562, k === '11.5' ? e : 1 - e), 0.75, 0.39, k === '11.5' ? 1 : -1);
      break;
    case '11.7':
    case '11.8':
      go('m', k === '11.7' ? 0.01 : 0.5, 0.219, min(1, p * 1.7));
      if (p > 0.5) paper(0.201, 0.622);
      break;
    case '11.9':
      go('d', 0.165, 0.824, p);
      pose('j0', 0.241 + 0.661 * p, 0.805, 0.15);
      break;
    case '11.11':
    case 'board_car':
    case '11.12': {
      const v = k === '11.12' ? 1 - p : p;
      if (v < 0.49) {
        pose('mout', 0.455);
        pose('dout', 0.505);
      }
      pose('auto', v < 0.5 ? mix(-0.12, 0.522, ease(v * 2)) : mix(0.522, 1.15, ease(v * 2 - 1)), 0.914, 0.38);
      break;
    }
    case '12.3':
    case '12.4':
    case '12.6': {
      const v = k === '12.6' ? 1 - p : p;
      for (let i = 0; i < 2; i++) {
        let u = clamp(v * 1.24 - i * 0.22),
          b = k === '12.3';
        if (b || u < 0.95)
          walk(
            i ? 'd' : 'm',
            b ? -0.06 : 0.447 - i * 0.08,
            b ? 0.45 - i * 0.08 : 0.633,
            y - (b ? 0 : 0.094 * ease((u - 0.71) * 4)),
            0.34,
            u,
            true,
          );
      }
      break;
    }
    case '12.2':
      pose('mout', 0.45);
      pose('dout', 0.37);
      break;
    case 'away_wait':
      star(0.32 * W, H * 0.268, 9);
      break;
    case '12.1':
    case '12.5':
    case 'return_tram':
      break;
    default:
      throw Error('Missing ' + k);
  }
}
function dice(x, y, n) {
  c.save();
  c.translate(W * x, H * y);
  c.rotate(0.19);
  let r = H * 0.029;
  c.fillStyle = '#ffe2a6';
  c.beginPath();
  c.roundRect(-r, -r, r * 2, r * 2, r * 0.24);
  c.fill();
  for (let [i, j] of [
    [],
    [[0, 0]],
    [
      [-1, 1],
      [1, -1],
    ],
    [
      [-1, 1],
      [0, 0],
      [1, -1],
    ],
    [
      [-1, 1],
      [1, -1],
      [1, 1],
      [-1, -1],
    ],
    [
      [-1, 1],
      [1, -1],
      [1, 1],
      [-1, -1],
      [0, 0],
    ],
    [
      [-1, 1],
      [1, -1],
      [1, 1],
      [-1, -1],
      [-1, 0],
      [1, 0],
    ],
  ][n])
    oval(i * r * 0.53, j * r * 0.53, r * 0.15, r * 0.15, '#632f26');
  c.restore();
}
function gift(x, y, open) {
  let r = 0.034 * H;
  c.save();
  c.translate(x * W, y * H);
  c.fillStyle = '#a63426';
  c.fillRect(-r, -r * 1.6, r * 2, 1.6 * r);
  c.fillStyle = '#ffc869';
  c.fillRect(-r * 0.15, -r * 1.6, r * 0.3, r * 1.6);
  if (open) {
    star(0, -2.3 * r, r);
    c.rotate(-0.43);
  }
  c.fillRect(-1.09 * r, open ? -3 * r : -1.8 * r, 2.18 * r, 0.38 * r);
  c.restore();
}
function paper(x, y) {
  c.save();
  c.translate(W * x, H * y);
  c.rotate(-0.1);
  let l = H * 0.065;
  c.fillStyle = '#ffe3b6';
  c.fillRect(-l, -l * 0.61, l * 2, 1.22 * l);
  for (let i of [-1, 1]) line(l * i, -l * 0.61, 0, 0, '#b27b51', 2);
  oval(0, 0, l * 0.164, l * 0.164, '#982727');
  c.restore();
}
function projectile(x, to, y, u) {
  oval(W * mix(x, to, u), H * (y - 0.173 * 4 * u * (1 - u)), H * 0.014, H * 0.014, '#fffaf3');
}
const dust = Array.from({ length: 220 }, (_, j) => [
  Math.random(),
  Math.random(),
  Math.random() * 1.7 + 0.35,
  j,
]);
function atmosphere() {
  if (room < 0) {
    for (const [x, y] of [
      [0.421, 0.246],
      [0.608, 0.229],
      [0.715, 0.437],
      [0.437, 0.427],
      [0.33, 0.75],
      [0.509, 0.406],
      [0.115, 0.696],
      [0.904, 0.69],
    ])
      light(x * W, y * H, 63, 0.18 + sin(x * 42 + age * 1.7) * 0.06);
    for (let j = 0; j < 32; j++) {
      let v = j / 32;
      oval(W * (0.314 + v * 0.358), H * (0.15 - 0.104 * (1 - abs(v * 2 - 1))), 1.45, 1.45, '#ffe1a7');
    }
    if (A.insidem0) {
      let a = (age * 0.055) % 2;
      walk('m', a < 1 ? 0.306 : 0.403, a < 1 ? 0.403 : 0.306, 0.505, 0.101, a % 1);
      actor(11, 0.682, 0.488, 0.087);
      actor('w10', 0.393, 0.326, 0.032);
    }
  }
  const night = state.light === 2 || ['1.8', '1.1', '10.6'].includes(id),
    outside = room < 0 || room >= 8;
  if (night || (items[1] && room === 0)) {
    c.fillStyle = 'rgba(16,23,66,' + (night ? 0.31 : 0.19) + ')';
    c.fillRect(0, 0, W, H);
  }
  if (state.light === 1) {
    light(W * 0.28, H * 0.12, W * 0.73, 0.36, '255,226,182');
  }
  if (state.light === 3) {
    light(0.72 * W, H * 0.25, W * 0.65, 0.22, '237,112,96');
  }
  if (night || room === 9)
    for (let j = 0; j < 22; j++) {
      let x = 0.38 + sin(11 * j) * 0.22,
        y = 0.091 + 0.068 * sin(j * 77);
      if (room >= 0 && room !== 9) break;
      star(W * x, H * y, 1.9 + 1.6 * sin(j + age));
    }
  if (!reduced)
    for (let [x, y, r, j] of dust) {
      if (!outside && j > 38) break;
      let xx = (x + sin(age * 0.47 + r * 9) * 0.018 + 1) % 1,
        yy = (y + age * (outside ? 0.025 : 0.007) * r) % 1;
      if (outside && room < 0 && xx > 0.157 && xx < 0.823 && yy > 0.144 && yy < 0.88) continue;
      oval(xx * W, yy * H, r, r, outside ? '#fffbf0b5' : '#ffd9936b');
    }
  if (room === 2 || room === 9) {
    let x = room === 2 ? 0.65 : 0.35;
    for (let i = 0; i < 14; i++) {
      let t = (i * 0.123 + age * 0.49) % 1;
      oval(W * (x + sin(i + 5 * t) * 0.018), H * (0.59 - 0.144 * t), 1.9 * (1 - t), 3 * (1 - t), '#ffce68');
    }
  }
  if (room >= 0 && [2, 8, 7].includes(room))
    for (let j = 0; j < 17; j++) {
      const t = j / 16,
        yy = 0.22 + 0.038 * sin(PI * t * 3);
      light(W * (0.21 + 0.57 * t), H * yy, H * 0.043, 0.33 + 0.17 * sin(j * 0.8 - age * 4));
      oval(W * (0.21 + 0.57 * t), H * yy, H * 0.004, H * 0.004, '#ffdea2');
    }
  if (flash > age) {
    c.fillStyle = 'rgba(255,244,218,' + clamp((flash - age) * 3) + ')';
    c.fillRect(0, 0, W, H);
  }
}
let fx = [],
  lastAct = {},
  pathTrace = [],
  pointerPreview = 0;
function fxDraw() {
  if (room < 0) return;

  if (room === 0 && items[4] && ['1.1', '1.2', '1.3', '1.4', '1.5', '1.7', '1.8'].includes(id))
    layer('blanket', 0.052, 0.08, -0.06, 0.92, 0.72);
  if (room === 0 && items[7]) paper(0.67, 0.638);
  if (room === 1 && items[16])
    for (let i = 0; i < items[16]; i++) {
      let x = W * (0.196 + i * 0.035);
      oval(x, H * 0.574, 15, 12, '#fae2ad');
      oval(x, H * 0.563, 14, 6, '#7c3e22');
      steam(x, H * 0.55, H * 0.092);
    }
  if (room === 2 && items[18] && !['3.1', '3.4', '3.5', '3.10'].includes(id)) layer('sofa_front', 0, 0.017);
  if (room === 2 && items[20]) dice(0.51, 0.694, items[20]);
  if (room === 2 && items[21]) {
    let u = age - (lastAct[21] ?? -20),
      x = W * (0.935 + 0.035 * sin(5 * u) * Math.exp(-u * 0.54));
    line(0.934 * W, 0.356 * H, x, 0.511 * H, '#ffd56d');
    oval(x, 0.524 * H, 0.021 * H, 0.023 * H, '#c64326');
    light(x, 0.52 * H, 17);
  }
  if (room === 3 && items[26])
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i === beat % 8 ? '#fffbd8' : items[26] & (1 << i) ? '#ff9b35' : '#693536';
      c.fillRect(W * (0.25 + i * 0.016), H * 0.675, W * 0.014, H * 0.024);
    }
  if (room === 4 && items[33]) {
    let x = W * (0.401 + items[33] * 0.14);
    line(x, H * 0.61, x, H * 0.665, '#ff613d', 4);
    light(x, H * 0.64, 23);
  }
  if (room === 6) {
    if (!items[49]) {
      oval(0.45 * W, 0.406 * H, 0.051 * W, 0.094 * H, '#e6eced52');
    }
    if (items[50]) line(0.453 * W, 0.557 * H, 0.453 * W, 0.641 * H, '#c3edf99f', 2 + 6 * items[50]);
    if (items[55]) light(W * 0.845, H * 0.532, H * 0.23, 0.66);
  }
  if (room === 7 && items[58]) {
    for (let i = 0; i < 3; i++) {
      let x = W * 0.34 + sin(i + age * 4) * 6;
      line(W * 0.34, H * 0.511, x, H * 0.56, '#ffcc7b', 4);
      oval(x, H * 0.565, 4, 4, '#e3ab61');
    }
  }
  if (room === 8 && items[65])
    for (let i = 0; i < pathTrace.length; i += 3) {
      let [x, y] = pathTrace[i];
      oval(x * W, y * H, 6, 3, '#63587588');
    }
  if (room === 9 && items[78])
    for (let i = 0; i < items[78]; i++) {
      let x = W * (0.39 + i * 0.046),
        y = H * (0.125 + 0.04 * sin(i * 2));
      star(x, y, 9);
      if (i) line(x, y, x - 0.046 * W, H * (0.125 + 0.04 * sin((i - 1) * 2)), '#ffe39397');
    }
  if (room === 9 && items[80]) gift(0.87, 0.64, true);
  if (room === 10 && items[88]) paper(0.204, 0.604);
  fx = fx.filter((v) => age - v.start < v.d);
  for (let v of fx) {
    let u = (age - v.start) / v.d,
      x = v.x * W,
      y = v.y * H;
    c.save();
    c.globalAlpha = clamp(1 - u * u);
    if (v.n === 66) projectile(v.x, clamp(v.x + v.dx, 0.08, 0.92), v.y, u);
    else if ([52, 50, 51, 53].includes(v.n)) {
      for (let j = 0; j < 8; j++) {
        c.strokeStyle = '#e3f8ffae';
        c.lineWidth = 2;
        c.beginPath();
        c.ellipse(
          x + sin(j * 3) * u * 82,
          y - (v.n === 52 ? 0 : 74 * u),
          3 + u * (v.n === 52 ? 53 : 12),
          4 + u * 10,
          0,
          0,
          TAU,
        );
        c.stroke();
      }
    } else if ([9, 12, 16, 72].includes(v.n)) steam(x, y, H * 0.177);
    else if ([13, 68, 69, 86, 74].includes(v.n)) {
      for (let i = 0; i < 22; i++)
        oval(
          x + sin(i) * u * 98,
          y + u * u * 87 - u * 88 * abs(sin(i * 47)),
          4,
          3,
          v.n === 69 || v.n === 86 ? '#fff' : '#ebaf55',
        );
    } else if ([22, 70, 79].includes(v.n)) {
      for (let i = 0; i < 18; i++)
        light(W * (0.2 + i * 0.036), H * (v.n === 79 ? 0.57 : 0.27), 45, clamp(1 - abs(u * 22 - i) * 0.32));
    } else if ([5, 7, 24, 38, 45, 63, 81, 93].includes(v.n)) paper(v.x, v.y - 0.08 * sin(PI * u));
    else if ([3, 56, 64].includes(v.n)) actor('w' + (u < 0.55 ? 8 : 11), clamp(v.x, 0.1, 0.9), v.y, 0.14);
    else if ([8, 23, 46].includes(v.n)) {
      oval(x, y, H * 0.054, H * 0.018 * (1 - u), '#50263888');
    } else if ([25, 26, 30, 31, 34, 37, 39].includes(v.n)) {
      for (let i = 0; i < 11; i++) {
        let h = H * 0.045 * sin(i + u * 11);
        line(x + (i - 5) * 7, y - h, x + (i - 5) * 7, y + h, '#ffd878', 3);
      }
    } else if ([27, 32, 33, 36, 44, 83].includes(v.n)) {
      c.beginPath();
      c.arc(x, y, 32, -PI / 2, -PI / 2 + TAU * (items[v.n] || 0.6));
      c.strokeStyle = '#ffdc8c';
      c.lineWidth = 4;
      c.stroke();
      star(x + 32 * cos(u * TAU), y + 32 * sin(u * TAU), 7);
    } else if ([49, 54, 60, 92, 94].includes(v.n)) {
      for (let j = 0; j < 6; j++)
        line(x - 52 + u * 100, y + j * 6, x + u * 100, y + 6 * j - 15, '#fff8df90', 2);
    } else
      for (let j = 0; j < 7; j++)
        star(x + cos(j * 5.4) * u * 66, y + sin(j * 5.4) * u * 52 - u * 35, 5 * (1 - u));
    c.restore();
  }
}
