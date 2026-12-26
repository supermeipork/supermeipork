// Pelican Bicycle, a tiny CSS animation built entirely out of SVG shapes.
const { svg, write, group, rect, paint, star, twinkling, seed } = require('./scene.cjs');
const random = seed(734),
  pick = (lo, hi) => Math.floor(random() * (hi - lo + 1)) + lo;
const sin = Math.sin,
  cos = Math.cos,
  pi = Math.PI,
  round = Math.round;
const width = 600,
  height = 92;
const sky = [
  '#0c0836',
  '#17114c',
  '#1c165e',
  '#231d76',
  '#322582',
  '#453093',
  '#563398',
  '#6a3f9e',
  '#9051a4',
  '#ae589f',
  '#d66698',
  '#e77990',
  '#f58e85',
  '#ffac82',
  '#ffc385',
];
function pixmap() {
  const pixels = new Map();
  function point(x, y, shade) {
    x = round(x);
    y = round(y);
    if (!pixels.has(y)) pixels.set(y, new Map());
    pixels.get(y).set(x, shade);
  }
  function box(x, y, w, h, color) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) point(x + i, y + j, color);
  }
  function line(x, y, xx, yy, c, weight = 1) {
    const n = Math.ceil(Math.max(Math.abs(xx - x), Math.abs(yy - y))) || 1;
    for (let i = 0; i <= n; i++) box(x + ((xx - x) * i) / n, y + ((yy - y) * i) / n, weight, weight, c);
  }
  function ellipse(x, y, rx, ry, c) {
    for (let j = -ry; j <= ry; j++) {
      let r = round(rx * Math.sqrt(1 - (j * j) / (ry * ry)));
      box(x - r, y + j, r * 2 + 1, 1, c);
    }
  }
  function polygon(points, c) {
    let levels = points.map((a) => a[1]);
    for (let y = Math.min(...levels); y < Math.max(...levels); y++) {
      let xs = [];
      for (let j = 0; j < points.length; j++) {
        const [x1, y1] = points[j],
          [x2, y2] = points[(j + 1) % points.length];
        if ((y1 <= y && y2 > y) || (y1 > y && y2 <= y))
          xs.push(round(x1 + ((y - y1) * (x2 - x1)) / (y2 - y1)));
      }
      xs.sort((a, b) => a - b);
      for (let n = 0; n < xs.length; n += 2) box(xs[n], y, xs[n + 1] - xs[n] + 1, 1, c);
    }
  }
  function paths() {
    let runs = new Map();
    for (const [y, row] of [...pixels].sort((a, b) => a[0] - b[0])) {
      const xs = [...row.keys()].sort((a, b) => a - b);
      for (let n = 0; n < xs.length; ) {
        const x = xs[n],
          c = row.get(x);
        let k = 1;
        while (row.get(x + k) === c) k++;
        runs.set(c, (runs.get(c) || '') + 'M' + x + ' ' + y + 'h' + k + 'v1h-' + k + 'z');
        n += k;
      }
    }
    return [...runs].map(([c, d]) => paint(d, c)).join('\n');
  }
  return { point, box, line, ellipse, polygon, paths };
}
const world = pixmap();
const { box, line, ellipse, polygon, point } = world;
// Evening sky and the last sunlight on the sea.
for (let y = 0; y < 57; y++) box(0, y, width, 1, sky[Math.min(sky.length - 1, Math.floor(y / 4))]);
for (let n = 0; n < 128; n++)
  point(pick(0, 599), pick(0, 32), ['#8182d3', '#5c4ba2', '#ffdbad', '#9b89e7'][n % 4]);
for (let j = -22; j < 6; j++) {
  const r = round(Math.sqrt(22 * 22 - j * j));
  const c = j < -11 ? '#fff5a8' : j < -6 ? '#ffde81' : j < 0 ? '#ffbd6a' : '#ff925a';
  if (![-6, -2, 1, 4].includes(j)) box(402 - r, 49 + j, r * 2 + 1, 1, c);
}
function cloud(x, y, w, shade, shadow, edge) {
  for (let i = 0; i < w; i++) {
    let a = i / w,
      h = Math.max(
        1,
        round(sin(pi * a) ** 2 * (w / 9) * (1 + 0.28 * sin(a * 12) + 0.21 * sin(a * 32))) + pick(-1, 1),
      );
    box(x + i, y - h, 1, h, shade);
    if (h > 2) box(x + i, y - round(h * 0.64), 1, round(h * 0.64), shadow);
    if (i > 8 && i < w - 8) point(x + i, y, edge);
  }
  for (let j = 0; j < 6; j++) box(x + pick(-12, w), y + pick(1, 3), pick(2, 13), 1, edge);
}
for (const [x, y, w] of [
  [-25, 26, 128],
  [50, 30, 83],
  [185, 21, 45],
  [227, 37, 69],
  [311, 31, 45],
  [428, 19, 72],
  [476, 24, 75],
  [515, 20, 88],
  [381, 44, 53],
]) {
  cloud(x, y, w, '#6a3f9e', '#422f83', y > 25 ? '#ff937d' : '#a251a2');
}
// Layered coastal ridges, silhouetted evergreens and a little beacon.
function ridge(points, ink, lit, rough) {
  let walk = 0;
  for (let k = 1; k < points.length; k++) {
    let [a, b] = points[k - 1],
      [e, f] = points[k];
    for (let x = a; x < e; x++) {
      const base = b + ((x - a) / (e - a)) * (f - b);
      walk = 0.73 * walk + rough * (random() - 0.5);
      const h = round(base + walk);
      box(x, h, 1, 57 - h, ink);
      if ((f > b && x < 402 && x % 5 !== 1) || (f < b && x > 402 && x % 4 !== 0))
        box(x, h, 1, pick(1, 2), lit);
    }
  }
}
ridge(
  [
    [0, 29],
    [80, 47],
    [110, 33],
    [125, 41],
    [145, 35],
    [192, 48],
    [210, 43],
    [244, 28],
    [267, 41],
    [278, 37],
    [309, 48],
    [347, 42],
    [373, 55],
    [403, 59],
    [444, 48],
    [460, 50],
    [505, 29],
    [521, 36],
    [566, 15],
    [600, 22],
  ],
  '#653680',
  '#ba5692',
  1.8,
);
ridge(
  [
    [0, 41],
    [50, 30],
    [62, 39],
    [70, 37],
    [86, 48],
    [116, 40],
    [154, 49],
    [172, 43],
    [212, 52],
    [248, 44],
    [286, 50],
    [301, 48],
    [342, 57],
    [387, 63],
    [462, 57],
    [510, 41],
    [540, 46],
    [586, 26],
    [601, 37],
  ],
  '#39206f',
  '#88458f',
  1.4,
);
ridge(
  [
    [0, 20],
    [37, 35],
    [68, 40],
    [94, 53],
    [106, 46],
    [129, 44],
    [159, 52],
    [235, 57],
    [379, 64],
    [455, 60],
    [520, 51],
    [557, 32],
    [585, 39],
    [601, 26],
  ],
  '#201652',
  '#513186',
  1.4,
);
for (let n = 0; n < 66; n++) {
  const x = random() < 0.72 ? pick(18, 163) : pick(504, 591);
  box(x, pick(52, 56), pick(1, 2), 1, random() > 0.36 ? '#fb9171' : '#ffdeb0');
}
const water = [
  '#ef7d82',
  '#ca6096',
  '#a65296',
  '#954798',
  '#7d409b',
  '#613292',
  '#583291',
  '#412c81',
  '#30256e',
];
for (let y = 57; y < 73; y++) {
  const index = Math.min(water.length - 1, Math.floor((y - 57) / 1.76));
  box(0, y, width, 1, water[index]);
  for (let k = 0; k < 26; k++) box(pick(0, 586), y, pick(2, 23), 1, water[Math.min(index + pick(1, 3), 8)]);
  for (let k = 0; k < 4; k++) box(396 + pick(-30, 29), y, pick(3, 14), 1, y < 63 ? '#ffbd79' : '#ed7287');
  if (y % 2 === 1) box(398 + pick(-7, 7), y, pick(7, 19), 1, y < 65 ? '#ffeca1' : '#ffab7c');
}
function pine(x, y, h, c) {
  line(x, y, x, y - h, c);
  for (let j = 2; j < h - 2; j++) {
    const w = round(j * 0.22 * (0.67 + 0.31 * sin(j * 1.33)));
    line(x, y - h + j, x + w, y - h + j + round(w * 0.53), c);
    line(x, y - h + j, x - w, y - h + j + round(w * 0.53), c);
  }
}
for (let i = 0; i < 35; i++) {
  const x = pick(-6, 92);
  pine(x, 63, round((116 - x) * 0.32 + random() * 12), '#171344');
}
polygon(
  [
    [0, 52],
    [50, 55],
    [87, 61],
    [154, 65],
    [183, 73],
    [0, 73],
  ],
  '#161343',
);
polygon(
  [
    [445, 70],
    [487, 61],
    [522, 58],
    [550, 50],
    [600, 42],
    [600, 73],
    [437, 73],
  ],
  '#21174e',
);
for (let j = 0; j < 22; j++) {
  const x = pick(522, 608);
  pine(x, 64, round((x - 510) * 0.36 + random() * 19), '#15123f');
}
polygon(
  [
    [496, 58],
    [499, 37],
    [505, 37],
    [508, 58],
  ],
  '#ffe6ba',
);
polygon(
  [
    [504, 37],
    [506, 37],
    [509, 58],
    [505, 58],
  ],
  '#9674a6',
);
box(498, 42, 9, 4, '#e65a64');
box(497, 51, 11, 4, '#cf4766');
box(497, 37, 11, 2, '#140f3b');
box(498, 31, 9, 6, '#201748');
box(499, 32, 7, 4, '#fffab8');
polygon(
  [
    [496, 31],
    [502, 26],
    [508, 31],
  ],
  '#16113f',
);
box(502, 24, 1, 3, '#16113f');
box(501, 47, 2, 2, '#322356');
box(485, 52, 11, 7, '#ffce9b');
polygon(
  [
    [482, 52],
    [490, 47],
    [498, 52],
  ],
  '#cc4263',
);
box(488, 54, 3, 5, '#6f4769');
polygon(
  [
    [462, 66],
    [475, 61],
    [491, 59],
    [501, 56],
    [525, 57],
    [559, 49],
    [600, 48],
    [600, 73],
    [459, 73],
  ],
  '#121137',
);
for (let i = 0; i < 140; i++) box(pick(0, 599), pick(69, 74), pick(1, 4), pick(1, 4), '#171436');
box(0, 72, 600, 3, '#110f32');
box(0, 74, 600, 1, '#9c689c');
box(0, 75, 600, 7, '#34245e');
box(0, 82, 600, 1, '#685083');
box(0, 83, 600, 9, '#0b0a26');
for (let i = 0; i < 600; i += 27) box(i, 79, 13, 1, '#efaa99');
for (let i = 0; i < 116; i++)
  box(pick(0, 598), pick(85, 91), pick(1, 10), 1, i % 6 === 0 ? '#352353' : '#181537');
const base = '<g shape-rendering="crispEdges">' + world.paths() + '</g>';
const sparks = [
  [133, 18],
  [206, 11],
  [313, 22],
  [419, 9],
  [563, 16],
  [80, 9],
  [379, 14],
]
  .map(([x, y], j) => star(x, y, 0.45, j % 2 ? '#ffd196' : '#acecff', j * 0.45))
  .join('');
const defs =
  '<radialGradient id="beam"><stop stop-color="#fff3b0" stop-opacity=".93"/><stop offset="1" stop-color="#ff8e60" stop-opacity="0"/></radialGradient>';
const signal = '<circle cx="502" cy="34" r="12" fill="url(#beam)" class="beacon"/>';
let sea = '';
for (let i = 0; i < 21; i++)
  sea += rect(
    pick(347, 452),
    pick(57, 69),
    pick(2, 9),
    0.8,
    '#ffe4a4',
    'class="reflection" style="animation-delay:-' + (random() * 3).toFixed(2) + 's"',
  );
module.exports = { world, base, sparks, defs, sea, signal, pixmap, pi, sin, cos, round, width, height };
