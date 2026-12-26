const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
const cdn = 'https://cdn.jsdelivr.net/gh/supermeipork/supermeipork@';

// Pin each illustration to the last commit that changed it.
// This avoids refreshing every image when only one of them changes.
function urlFor(asset) {
  const revision = git('log', '-1', '--format=%H', '--', asset);
  if (!revision || git('status', '--porcelain', '--', asset)) {
    throw Error('Commit the artwork first: ' + asset);
  }
  return cdn + revision + '/' + asset;
}

const sources = new Map();
for (const file of ['night-shift', 'operator-rag', 'piultra', 'eye-mouse', 'seaside']) {
  sources.set(file, {
    animated: urlFor('assets/' + file + '.svg'),
    still: urlFor('assets/still/' + file + '.svg'),
  });
}

for (const file of ['README.md', 'README.zh-CN.md', 'art/README.md']) {
  const dest = path.join(root, file);
  const original = fs.readFileSync(dest, 'utf8');
  const updated = original.replace(/<picture>[\s\S]*?<\/picture>/g, (element) => {
    const [, name] = element.match(/<img [^>]*src="[^"]*\/([\w-]+)\.svg"/) || [];
    const pair = sources.get(name);
    if (!pair) return element;
    return element
      .replace(/srcset="[^"]*"/, 'srcset="' + pair.still + '"')
      .replace(/src="[^"]*"/, 'src="' + pair.animated + '"');
  });
  if (original !== updated) fs.writeFileSync(dest, updated);
}
