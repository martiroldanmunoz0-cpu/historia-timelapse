// Exporta la foto de perfil y el banner del canal: node herramientas/anim/marca.js canal/marca
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e.message); process.exit(1); });
  await p.goto('file://' + path.join(__dirname, 'marca.html')); await p.evaluate(() => document.fonts.load('900 92px Inter')); await p.waitForFunction(() => window.__ready);
  for (const [id, f] of [['a', 'avatar.png'], ['b', 'banner.png']]) fs.writeFileSync(path.join(out, f), Buffer.from((await p.evaluate(i => document.getElementById(i).toDataURL('image/png'), id)).split(',')[1], 'base64'));
  await b.close(); console.log('→', out);
})();
