// Exporta las opciones de marca: node herramientas/anim/marca.js canal/marca/opciones
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e.message); process.exit(1); });
  await p.goto('file://' + path.join(__dirname, 'marca.html')); await p.evaluate(() => Promise.all([document.fonts.load('900 120px Inter'), document.fonts.load('800 30px Inter')])); await p.waitForFunction(() => window.__ready);
  const ids = await p.evaluate(() => [...document.querySelectorAll('canvas')].map(x => x.id));
  for (const id of ids) fs.writeFileSync(path.join(out, (id[0] === 'a' ? 'avatar-' : 'banner-') + id.slice(1) + '.png'), Buffer.from((await p.evaluate(i => document.getElementById(i).toDataURL('image/png'), id)).split(',')[1], 'base64'));
  await b.close(); console.log('→', out, ids.join(' '));
})();
