// Render each sheet HTML to PNG at its SVG size.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const dir = process.argv[2], out = process.argv[3];
  const b = await chromium.launch();
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.html'))) {
    const p = await b.newPage({ viewport: { width: 1600, height: 1600 } });
    await p.goto('file://' + path.join(dir, f));
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(400);
    await (await p.$('svg')).screenshot({ path: path.join(out, f.replace('.html', '.png')) });
    await p.close();
  }
  await b.close();
})();
