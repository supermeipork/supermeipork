const { svg, write, group, rect, paint, twinkling } = require('./scene.cjs');
const {
  base,
  sparks,
  defs,
  sea,
  signal,
  pixmap,
  pi,
  sin,
  cos,
  round,
  width,
  height,
} = require('./seaside.cjs');
const navy = '#100d32',
  white = '#fff8e5',
  ice = '#b6d6ee',
  blue = '#719ad2',
  orange = '#f67931',
  yellow = '#ffcb4f',
  red = '#ff4352';
const f = pixmap();
// Wheels are centered on the two frame endpoints. The crank sits 1px lower.
const frame = [
  [-16, -10, -4, -10],
  [-4, -10, 13, -23],
  [13, -23, -6, -23],
  [-6, -23, -16, -10],
  [-7, -25, -3, -10],
  [17, -10, 12, -26],
];
for (let part of frame) f.line(...part, navy, 3);
for (let part of frame) f.line(...part, '#fb435c', 2);
f.line(-4, -10, 12, -23, '#ffad54');
f.line(13, -23, -6, -23, '#ffd174');
f.line(12, -26, 11, -30, navy, 2);
f.line(11, -30, 15, -31, navy, 2);
f.line(15, -31, 17, -30, navy, 2);
f.box(12, -31, 5, 1, '#8be8ee');
f.box(-11, -27, 10, 3, navy);
f.box(-10, -27, 7, 1, '#e35b50');
f.ellipse(-3, -9, 4, 4, navy);
f.ellipse(-3, -9, 3, 3, '#63c4d6');
f.ellipse(-3, -9, 2, 2, '#253568');
const wheel = () => {
  let art = '';
  for (let i = 0; i < 8; i++) {
    let a = (i * pi) / 4;
    art +=
      '<path d="M0 0L' +
      (cos(a) * 9).toFixed(2) +
      ' ' +
      (sin(a) * 9).toFixed(2) +
      '" stroke="#b6c5ed" stroke-width=".6"/>';
  }
  art +=
    '<circle r="9.7" stroke="#100d32" stroke-width="2.5" fill="none"/><circle r="8.5" stroke="#72dcec" stroke-width="1" fill="none"/><path d="M-4 -8l4 -1h3" stroke="#faffcf" fill="none" stroke-width="1.2"/><circle r="1.9" fill="#fff5c8"/>';
  return '<g class="rolling">' + art + '</g>';
};
function pedal(t, near) {
  const P = pixmap();
  const x = -3 + 4.5 * cos(t),
    y = -9 + 4.5 * sin(t);
  const hipX = near ? -5 : -7,
    hipY = -24;
  const angle = Math.atan2(y - hipY, x - hipX),
    reach = Math.hypot(y - hipY, x - hipX);
  const phi = Math.acos(Math.min(1, reach / 21));
  const kneeX = hipX + 10.5 * cos(angle - phi),
    kneeY = hipY + 10.5 * sin(angle - phi);
  P.line(-3, -9, x, y, navy, 2);
  P.line(-3, -9, x, y, ice);
  P.line(hipX - 1, hipY - 1, kneeX - 1, kneeY - 1, navy, 4);
  P.line(kneeX - 1, kneeY - 1, x - 1, y - 1, navy, 4);
  P.line(hipX, hipY, kneeX, kneeY, near ? yellow : '#ee7a39', 2);
  P.line(kneeX, kneeY, x, y, near ? orange : '#be4860', 2);
  P.box(x - 1, y - 1, 7, 3, navy);
  P.box(x - 1, y - 1, 6, 2, near ? yellow : orange);
  P.box(x, y - 2, 3, 1, orange);
  return P.paths();
}
const B = pixmap();
// Tail, body, neck, head and the pelican's long pouch.
B.polygon(
  [
    [-25, -34],
    [-11, -32],
    [-11, -26],
    [-20, -28],
  ],
  navy,
);
B.polygon(
  [
    [-23, -33],
    [-12, -31],
    [-13, -28],
    [-18, -29],
  ],
  ice,
);
B.ellipse(-7, -32, 12, 8, navy);
B.ellipse(-7, -32, 11, 7, ice);
B.ellipse(-7, -33, 11, 6, white);
B.line(-3, -39, 0, -32, navy, 7);
B.polygon(
  [
    [-4, -34],
    [-4, -42],
    [0, -51],
    [7, -48],
    [4, -38],
    [7, -33],
    [4, -28],
    [-1, -28],
  ],
  navy,
);
B.polygon(
  [
    [-3, -34],
    [-3, -42],
    [1, -50],
    [6, -47],
    [3, -38],
    [6, -33],
    [3, -29],
    [-1, -30],
  ],
  white,
);
B.line(-3, -43, -3, -37, ice, 1);
B.line(-2, -46, -2, -42, ice, 1);
B.ellipse(5, -49, 9, 9, navy);
B.ellipse(5, -49, 8, 8, white);
B.ellipse(8, -51, 2, 2, navy);
B.point(9, -52, white);
B.line(5, -55, 8, -55, navy);
B.box(3, -48, 3, 2, '#ffad95');
B.polygon(
  [
    [10, -50],
    [20, -49],
    [34, -47],
    [37, -44],
    [36, -41],
    [33, -43],
    [30, -41],
    [24, -37],
    [17, -36],
    [12, -38],
    [8, -46],
  ],
  navy,
);
B.polygon(
  [
    [11, -48],
    [26, -47],
    [35, -45],
    [32, -43],
    [28, -41],
    [23, -38],
    [17, -37],
    [13, -39],
    [10, -44],
  ],
  orange,
);
B.polygon(
  [
    [11, -48],
    [20, -48],
    [33, -46],
    [36, -44],
    [35, -43],
    [33, -44],
    [12, -44],
    [10, -46],
  ],
  yellow,
);
B.line(12, -48, 29, -46, '#fff7ae');
B.line(12, -44, 33, -44, '#9e3742');
B.line(15, -40, 19, -38, '#ffb942');
B.line(20, -38, 24, -39, '#ffb942');
// Cap, scarf and the near wing holding the handlebars.
B.polygon(
  [
    [-6, -53],
    [-4, -59],
    [0, -62],
    [6, -62],
    [10, -60],
    [12, -56],
    [15, -55],
    [15, -53],
  ],
  navy,
);
B.polygon(
  [
    [-4, -54],
    [-3, -58],
    [0, -61],
    [6, -61],
    [9, -59],
    [11, -55],
    [14, -55],
    [14, -54],
  ],
  '#00b5ce',
);
B.line(-2, -58, 4, -60, '#93fff6', 2);
B.line(-3, -54, 14, -54, '#604491');
B.box(1, -62, 3, 1, '#ffe171');
B.line(-4, -41, 3, -39, navy, 4);
B.line(-4, -41, 3, -39, red, 3);
B.line(-3, -41, 1, -40, '#ff927b');
B.polygon(
  [
    [-11, -35],
    [-3, -35],
    [3, -34],
    [12, -32],
    [14, -30],
    [11, -28],
    [1, -27],
    [-6, -28],
    [-11, -30],
  ],
  navy,
);
B.polygon(
  [
    [-10, -34],
    [-4, -34],
    [4, -33],
    [12, -31],
    [11, -29],
    [2, -28],
    [-5, -29],
    [-10, -31],
  ],
  ice,
);
B.line(-8, -34, 4, -33, white, 2);
B.line(-5, -32, 8, -31, white);
B.line(-1, -29, 5, -29, blue);
B.line(5, -31, 10, -30, blue);
const poses = 12;
let far = '',
  near = '',
  scarves = '',
  css = '';
for (let i = 0; i < poses; i++) {
  const t = (2 * pi * i) / poses;
  const P = pixmap();
  const sprite = (art) => '<g class="phase f' + i + '" opacity="' + (i === 0 ? 1 : 0) + '">' + art + '</g>';
  for (let j = 22; j >= 0; j--) {
    const h = -41 + round(sin(j * 0.34 - t * 2) * j * 0.081);
    P.box(-j - 4, h - 1, 1, 5, navy);
    P.box(-j - 4, h, 1, 3, j % 8 === 5 ? '#ff8475' : red);
    P.point(-j - 4, h + 2, '#ab2c5b');
  }
  scarves += sprite(P.paths());
  far += sprite(pedal(t + pi, false));
  near += sprite(pedal(t, true));
  css += '.f' + i + '{animation-delay:-' + ((poses - i) * 0.15).toFixed(2) + 's}';
}
const rider = group(
  'translate(0 0)',
  [
    '<ellipse cx="1" cy="1" rx="31" ry="1.55" fill="#100f31" opacity=".64"/>',
    group('translate(-16 -10)', wheel()),
    group('translate(17 -10)', wheel()),
    '<g shape-rendering="crispEdges">',
    far,
    f.paths(),
    near,
    '<g class="float">',
    scarves,
    B.paths(),
    '</g></g>',
  ].join(''),
);
const motion =
  twinkling +
  '.reflection{animation:glow 3.1s steps(4) infinite}.beacon{animation:glow 5.2s ease-in-out infinite}@keyframes glow{0%,100%{opacity:1}35%,70%{opacity:.1}}' +
  '.rider{animation:ride 13.2s linear -4.6s infinite}@keyframes ride{0%{transform:translateX(-42px)}100%{transform:translateX(642px)}}' +
  '.rolling{animation:spin 1.176s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}' +
  '.float{animation:bob .9s steps(2) infinite}@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(1px)}}' +
  '.phase{animation:pedal 1.8s steps(1,end) infinite}@keyframes pedal{0%{opacity:1}8.33333%,100%{opacity:0}}' +
  css;
const scene = group(
  'scale(3)',
  base +
    sparks +
    signal +
    sea +
    group('translate(0 80)', '<g style="transform:translateX(197px)" class="rider">' + rider + '</g>'),
);
write(
  'seaside',
  svg(
    width * 3,
    height * 3,
    'A pelican cycles past the lighthouse at sundown. Open the pelican-bike project.',
    scene,
    defs,
    motion,
    25,
  ),
);
