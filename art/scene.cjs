// SVG composition for GitHub. The raster illustrations are kept intact.
const fs = require('node:fs');
const path = require('node:path');
const assets = path.resolve(__dirname, '../assets');
fs.mkdirSync(assets, { recursive: true });
function write(file, source) {
  fs.mkdirSync(path.join(assets, 'still'), { recursive: true });
  const filename = file + '.svg';
  fs.writeFileSync(path.join(assets, filename), source + '\n');
  // An image proxy can drop the #still fragment. Supply the composed first frame separately.
  const still = source.replace(/<style>[\s\S]*?<\/style>/, '');
  fs.writeFileSync(path.join(assets, 'still', filename), still + '\n');
}
function sheet(name, x = 0) {
  const data = fs.readFileSync(path.join(__dirname, name + '.webp')).toString('base64');
  return '<image x="' + x + '" width="2172" height="724" xlink:href="data:image/webp;base64,' + data + '"/>';
}
function svg(width, height, desc, art, defs = '', anim = '', rad = 0) {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' +
      width +
      '" height="' +
      height +
      '" viewBox="0 0 ' +
      width +
      ' ' +
      height +
      '" id="still" role="img">',
    '<title>' + desc + '</title>',
    '<defs>',
    rad
      ? '<clipPath id="frame"><rect width="' +
        width +
        '" height="' +
        height +
        '" rx="' +
        rad +
        '"/></clipPath>'
      : '',
    defs,
    anim ? '<style>@media (prefers-reduced-motion:no-preference){\n' + anim + '\n}#still:target *{animation:none!important}</style>' : '',
    '</defs>',
    rad ? '<g clip-path="url(#frame)">' : '<g>',
    art,
    '</g></svg>',
  ].join('\n');
}
const group = (transform, body, other = '') =>
  '<g transform="' + transform + '" ' + other + '>' + body + '</g>';
function rect(x, y, w, h, fill, other = '') {
  return (
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" fill="' +
    fill +
    '" ' +
    other +
    '/>'
  );
}
// The 5 × 7 face used by the prompt and the cartridge names.
const font = {
  ' ': [0, 0, 0, 0, 0, 0, 0],
  a: [0, 0, 14, 1, 15, 17, 15],
  b: [16, 16, 22, 25, 17, 17, 30],
  c: [0, 0, 15, 16, 16, 16, 15],
  d: [1, 1, 13, 19, 17, 17, 15],
  e: [0, 0, 14, 17, 31, 16, 14],
  f: [6, 9, 8, 28, 8, 8, 8],
  g: [0, 0, 15, 17, 17, 15, 1, 14],
  h: [16, 16, 22, 25, 17, 17, 17],
  i: [4, 0, 12, 4, 4, 4, 14],
  j: [2, 0, 6, 2, 2, 2, 18, 12],
  k: [16, 16, 18, 20, 24, 20, 18],
  l: [12, 4, 4, 4, 4, 4, 14],
  m: [0, 0, 26, 21, 21, 17, 17],
  n: [0, 0, 22, 25, 17, 17, 17],
  o: [0, 0, 14, 17, 17, 17, 14],
  p: [0, 0, 30, 17, 17, 30, 16, 16],
  q: [0, 0, 15, 17, 17, 15, 1, 1],
  r: [0, 0, 22, 25, 16, 16, 16],
  s: [0, 0, 15, 16, 14, 1, 30],
  t: [8, 8, 28, 8, 8, 9, 6],
  u: [0, 0, 17, 17, 17, 19, 13],
  v: [0, 0, 17, 17, 17, 10, 4],
  w: [0, 0, 17, 17, 21, 21, 10],
  x: [0, 0, 17, 10, 4, 10, 17],
  y: [0, 0, 17, 17, 17, 15, 1, 14],
  z: [0, 0, 31, 2, 4, 8, 31],
  A: [14, 17, 17, 31, 17, 17, 17],
  B: [30, 17, 17, 30, 17, 17, 30],
  C: [15, 16, 16, 16, 16, 16, 15],
  D: [30, 17, 17, 17, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31],
  F: [31, 16, 16, 30, 16, 16, 16],
  G: [14, 17, 16, 23, 17, 17, 14],
  H: [17, 17, 17, 31, 17, 17, 17],
  I: [14, 4, 4, 4, 4, 4, 14],
  J: [7, 2, 2, 2, 2, 18, 12],
  K: [17, 18, 20, 24, 20, 18, 17],
  L: [16, 16, 16, 16, 16, 16, 31],
  M: [17, 27, 21, 21, 17, 17, 17],
  N: [17, 25, 25, 21, 19, 19, 17],
  O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16],
  Q: [14, 17, 17, 17, 21, 18, 13],
  R: [30, 17, 17, 30, 20, 18, 17],
  S: [15, 16, 16, 14, 1, 1, 30],
  T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14],
  V: [17, 17, 17, 17, 17, 10, 4],
  W: [17, 17, 17, 21, 21, 21, 10],
  X: [17, 17, 10, 4, 10, 17, 17],
  Y: [17, 17, 10, 4, 4, 4, 4],
  Z: [31, 1, 2, 4, 8, 16, 31],
  '>': [16, 8, 4, 2, 4, 8, 16],
  '!': [4, 4, 4, 4, 4, 0, 4],
  ',': [0, 0, 0, 0, 0, 4, 4, 8],
  '.': [0, 0, 0, 0, 0, 0, 4],
  '/': [1, 1, 2, 4, 8, 16, 16],
  '+': [0, 4, 4, 31, 4, 4, 0],
  '?': [14, 17, 1, 2, 4, 0, 4],
  '-': [0, 0, 0, 31, 0, 0, 0],
  ':': [0, 4, 4, 0, 4, 4, 0],
};
function pixels(rows, x = 0, y = 0) {
  let d = '';
  rows.forEach((row, j) => {
    for (const bit of row.matchAll(/1+/g)) {
      const n = bit[0].length;
      d += 'M' + (x + bit.index) + ' ' + (y + j) + 'h' + n + 'v1h-' + n + 'z';
    }
  });
  return d;
}
function letters(s, x = 0, y = 0) {
  return [...s]
    .map((c, i) => {
      if (!font[c]) throw Error('missing glyph ' + c);
      return pixels(
        font[c].map((bin) => bin.toString(2).padStart(5, '0')),
        x + 6 * i,
        y,
      );
    })
    .join('');
}
const paint = (d, fill, extra = '') => '<path fill="' + fill + '" d="' + d + '" ' + extra + '/>';
function type(s, x, y, size, ink, extra = '') {
  return group('translate(' + x + ' ' + y + ') scale(' + size + ')', paint(letters(s), ink, extra));
}
function seed(n) {
  return () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296;
}
const rand = seed(4918);
const glint = 'M-1 -4h2v2h1v1h2v2h-2v1h-1v2h-2v-2h-1v-1h-2v-2h2v-1h1z';
function star(x, y, r, color, delay) {
  return group(
    'translate(' + x + ' ' + y + ') scale(' + r + ')',
    paint(glint, color, 'class="twinkle" style="animation-delay:-' + delay + 's"') +
      rect(-1, -1, 2, 2, '#fffcec'),
  );
}
const twinkling =
  '.twinkle{animation:tw 3.8s steps(5,end) infinite}@keyframes tw{0%,100%{opacity:.4;transform:scale(.58)}50%{opacity:1;transform:scale(1.12)}}';
function starfield(count, w, h, keep) {
  let art = '';
  for (let i = 0; i < count; i++) {
    const x = Math.round(rand() * w),
      y = Math.round(rand() * h);
    if (keep && !keep(x, y)) continue;
    let s = rand() > 0.88 ? 5 : rand() > 0.63 ? 4 : 2;
    let color = ['#ffd69d', '#e0d7ff', '#bad9ff', '#9297ff'][i % 4];
    art += rect(x, y, s, s, color, 'opacity="' + (0.15 + rand() * 0.6).toFixed(2) + '"');
  }
  return art;
}
module.exports = {
  svg,
  sheet,
  write,
  group,
  rect,
  pixels,
  letters,
  type,
  paint,
  star,
  starfield,
  twinkling,
  seed,
};
