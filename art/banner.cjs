const {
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
} = require('./scene.cjs');
// An original lowercase wordmark on an eleven-unit baseline.
const logo = {
  s: ['0111111', '1111111', '1100000', '1111110', '0111111', '0000011', '1111111', '1111110'],
  u: ['1100011', '1100011', '1100011', '1100011', '1100011', '1100011', '1111111', '0111101'],
  p: [
    '1111110',
    '1111111',
    '1100011',
    '1100011',
    '1100011',
    '1100011',
    '1111111',
    '1111110',
    '1100000',
    '1100000',
    '1100000',
  ],
  e: ['0111110', '1111111', '1100011', '1111111', '1111111', '1100000', '1111111', '0111110'],
  r: ['110111', '111111', '111000', '110000', '110000', '110000', '110000', '110000'],
  m: [
    '11111011110',
    '11111111111',
    '11001110011',
    '11001100011',
    '11001100011',
    '11001100011',
    '11001100011',
    '11001100011',
  ],
  i: ['11', '11', '11', '11', '11', '11', '11', '11'],
  o: ['0111110', '1111111', '1100011', '1100011', '1100011', '1100011', '1111111', '0111110'],
  k: [
    '1100000',
    '1100000',
    '1100000',
    '1100011',
    '1100111',
    '1101110',
    '1111100',
    '1111100',
    '1101110',
    '1100111',
    '1100011',
  ],
};
let pos = 0,
  word = '',
  dot;
for (const c of 'supermeipork') {
  if (c === 'i') dot = pos;
  word += pixels(logo[c], pos, c === 'k' ? 0 : 3);
  pos += logo[c][0].length + 1.55;
}
const name = group(
  'translate(116 223) scale(11.6 12.1)',
  [
    '<g fill="#43276d" transform="translate(0 1.05)"><use xlink:href="#word"/></g>',
    '<g fill="#a386d1" transform="translate(0 .49)"><use xlink:href="#word"/></g>',
    '<use xlink:href="#word" fill="url(#letters)"/>',
    rect(dot - 0.25, -0.65, 2.5, 2.4, '#ffaf56'),
  ].join(''),
);
const heart = pixels([
  '01110001110',
  '11111011111',
  '11111111111',
  '11111111111',
  '11111111111',
  '01111111110',
  '00111111100',
  '00011111000',
  '00001110000',
  '00000100000',
]);
const hearts = [0, 1, 2]
  .map((i) =>
    group(
      'translate(' + (117 + 70 * i) + ' 146) scale(4.7)',
      '<g class="pulse" style="animation-delay:' +
        i * 0.19 +
        's">' +
        paint(heart, '#873360', 'transform="translate(0 1)"') +
        paint(heart, 'url(#red)') +
        rect(2, 1, 2, 1, '#ffe3bc') +
        rect(1, 2, 1, 2, '#ffe3bc') +
        '</g>',
    ),
  )
  .join('');
let defs = [
  '<path id="word" d="' + word + '"/>',
  '<linearGradient id="letters" x2="0" y2="1"><stop stop-color="#fffce9"/><stop offset=".58" stop-color="#ffecca"/><stop offset="1" stop-color="#ffbb98"/></linearGradient>',
  '<linearGradient id="red" x2="0" y2="1"><stop stop-color="#ff9478"/><stop offset=".42" stop-color="#ff6479"/><stop offset="1" stop-color="#ec385d"/></linearGradient>',
  '<radialGradient id="led"><stop stop-color="#7ff8ff" stop-opacity=".62"/><stop offset="1" stop-color="#0bfaff" stop-opacity="0"/></radialGradient>',
  '<linearGradient id="trail"><stop stop-color="#ffddb3"/><stop offset=".35" stop-color="#ffa8a2" stop-opacity=".62"/><stop offset="1" stop-color="#9f7dff" stop-opacity="0"/></linearGradient>',
].join('\n');
let motion = [
  twinkling,
  '.pulse{animation:beat 6s steps(4) infinite;transform-origin:5px 5px}@keyframes beat{0%,14%,100%{transform:scale(1)}7%{transform:scale(1.18)}}',
  '.led{animation:light 4.4s ease-in-out infinite}@keyframes light{0%,100%{opacity:.35}40%{opacity:1}54%{opacity:.65}63%{opacity:.95}}',
  '.comet{animation:shoot 11.4s linear infinite}@keyframes shoot{0%{opacity:0;transform:translateX(0)}1.4%,6.5%{opacity:1}10%,100%{opacity:0;transform:translateX(-535px)}}',
  '.prompt{animation:blink 1.12s steps(1,end) infinite}@keyframes blink{0%,47%{opacity:1}48%,100%{opacity:0}}',
].join('\n');
const phrases = ['hello, world!', 'building AI tools', 'making pixels move', 'one more commit...'];
let terminal = type('>', 117, 435, 7.7, '#ffb966');
for (let i = 0; i < phrases.length; i++) {
  const message = phrases[i],
    w = message.length * 43.2,
    n = message.length;
  // Negative offsets make the first frame readable before the first animation tick.
  const delay = i * 5 - 1.68 + 's',
    offset = 'translateX(' + w.toFixed(2) + 'px)';
  defs +=
    '\n<clipPath id="cut' +
    i +
    '"><rect class="cut' +
    i +
    '" x="-' +
    w.toFixed(2) +
    '" y="-4" height="76" width="' +
    w.toFixed(2) +
    '" style="transform:' +
    offset +
    '"/></clipPath>';
  motion +=
    '\n.l' +
    i +
    '{animation:show 20s steps(1,end) ' +
    delay +
    ' infinite}.cut' +
    i +
    '{animation:print' +
    i +
    ' 20s linear ' +
    delay +
    ' infinite}';
  motion +=
    '@keyframes print' +
    i +
    '{0%{transform:translateX(0);animation-timing-function:steps(' +
    n +
    ',end)}6%,20%{transform:' +
    offset +
    ';animation-timing-function:steps(' +
    n +
    ',end)}24%,100%{transform:translateX(0)}}';
  terminal += group(
    'translate(187 437)',
    '<g class="l' +
      i +
      '" opacity="' +
      (i === 0 ? 1 : 0) +
      '"><g clip-path="url(#cut' +
      i +
      ')">' +
      type(message, 0, 0, 7.2, '#a5f5f6') +
      '</g><g class="cut' +
      i +
      '" style="transform:' +
      offset +
      '">' +
      rect(3, 45, 34, 8, '#ffe5b3', 'class="prompt"') +
      '</g></g>',
  );
}
motion += '\n@keyframes show{0%{opacity:1}25%,100%{opacity:0}}';
function comet(x, y, a, delay, scale) {
  return group(
    'translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + scale + ')',
    '<g class="comet" opacity="0" style="animation-delay:' +
      delay +
      's">' +
      rect(0, -2, 210, 4, 'url(#trail)') +
      rect(-5, -4, 10, 9, '#ffedcf') +
      rect(15, 9, 6, 4, '#ffd494') +
      rect(71, 9, 5, 4, '#fa9d8b') +
      rect(118, -10, 6, 4, '#9b8ee6') +
      '</g>',
  );
}
const stars =
  starfield(127, 1445, 624, (x, y) => !(x > 64 && x < 1220 && y > 134 && y < 512)) +
  [
    [67, 154, 2.8, '#fff5da', 1.2],
    [453, 77, 3.2, '#ffe1a1', 2.7],
    [1013, 140, 3.7, '#9be8ff', 0.3],
    [674, 536, 2.2, '#ffb6ac', 1.7],
    [1349, 124, 2.3, '#ffecd2', 0.88],
    [801, 186, 1.8, '#d5b8ff', 2.1],
    [1254, 388, 3.1, '#ffd6a2', 3.2],
    [337, 530, 1.9, '#c4baff', 0.55],
    [2036, 202, 2.8, '#fffac9', 2.7],
    [1553, 194, 2, '#fff6df', 1.5],
  ]
    .map((s) => star(...s))
    .join('');
const header =
  sheet('night-shift') +
  '\n' +
  stars +
  '\n' +
  comet(900, 5, -17, -0.22, 1) +
  comet(677, 357, -20, 3.3, 0.87) +
  comet(1447, 15, -18, 7.1, 0.62) +
  '<ellipse class="led" cx="1543" cy="415" rx="106" ry="42" fill="url(#led)"/>\n' +
  hearts +
  '\n' +
  name +
  '\n' +
  terminal;
write(
  'night-shift',
  svg(2172, 724, 'supermeipork — a little pig coding under the stars.', header, defs, motion, 32),
);
console.log('word width', Math.round((pos - 1.55) * 11.6));

const scenes = [
  [
    'operator-rag',
    'Operator RAG',
    'An open book holding a planet. Search Ascend docs and source code.',
    [
      [263, 90, 5],
      [571, 185, 3.9],
      [363, 427, 3.1],
      [121, 151, 2.2],
    ],
    '#ffdab0',
  ],
  [
    'piultra',
    'PiUltra',
    'A tiny robot with rocket boots. Meet a coding agent.',
    [
      [471, 68, 3.8],
      [193, 59, 2.9],
      [665, 204, 2.9],
      [213, 481, 2.7],
    ],
    '#9befff',
  ],
  [
    'eye-mouse',
    'Eye Mouse',
    'A watchful computer. Wink to click.',
    [
      [312, 208, 3.3],
      [112, 259, 2.6],
      [618, 77, 2.9],
      [594, 468, 2.4],
    ],
    '#ffb9a3',
  ],
];
for (let i = 0; i < 3; i++) {
  const [file, label, alt, sparks, color] = scenes[i];
  const size = 8.5,
    start = Math.round((724 - (label.length * 6 - 1) * size) / 2);
  const text =
    type(label, start, 607, size, '#513782', 'stroke="#513782" stroke-width=".12"') +
    type(label, start, 601, size, '#fff5da', 'stroke="#fff5da" stroke-width=".095"');
  let particles = sparks
    .map(([x, y, r], j) => star(x, y, r, j % 2 ? color : '#fff9e1', 0.69 * j + 0.25 * i))
    .join('');
  if (i === 1) particles += '<circle cx="460" cy="63" r="70" fill="url(#glow)" class="signal"/>';
  const glow =
    '<radialGradient id="glow"><stop stop-color="#fff7b0" stop-opacity=".68"/><stop offset="1" stop-color="#ff9420" stop-opacity="0"/></radialGradient>';
  const rule =
    '.signal{animation:light 2.9s ease-in-out infinite}@keyframes light{0%,60%,90%,100%{opacity:.06}70%,84%{opacity:1}}';
  // Put the gaps inside the viewports so three adjacent 33% links fit narrow phones.
  const viewport = '<clipPath id="portal"><rect x="2" y="2" width="720" height="720" rx="39"/></clipPath>';
  const content = group(
    'translate(' + (i * 10 - 2) + ' 0)',
    '<g clip-path="url(#portal)">' + sheet('portals', -724 * i) + '\n' + particles + '\n' + text + '</g>',
  );
  write(file, svg(740, 724, alt, content, glow + viewport, twinkling + '\n' + rule));
}
