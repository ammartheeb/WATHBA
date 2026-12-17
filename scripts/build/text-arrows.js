// iPhone (Safari/iOS) draws the arrow ↗ (U+2197) as a coloured emoji; Android draws it as text.
// Adding the text variation selector U+FE0E after every ↗ makes iPhones draw the plain text arrow
// too (owner, 2026-12-17). Runs on the generated pages and source scripts before minification.
const fs = require('node:fs'), path = require('node:path');
module.exports.textArrows = function textArrows(root) {
  const files = fs.readdirSync(root).filter(n => n.endsWith('.html')).map(n => path.join(root, n))
    .concat(fs.readdirSync(path.join(root, 'assets/js')).filter(n => n.endsWith('.js') && !n.endsWith('.min.js')).map(n => path.join(root, 'assets/js', n)));
  let changed = 0;
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    const next = text.replace(/\u2197(?!\uFE0E)/g, '\u2197\uFE0E');
    if (next !== text) { fs.writeFileSync(file, next); changed++; }
  }
  return changed;
};
