// Dibuja la miniatura de un episodio con su propio motor (window.miniatura del ep), según docs/08-miniaturas.md.
//   node herramientas/anim/miniatura.js <anim> <salida.jpg> [1280x720 | 1080x1920] [lienzo del episodio: 1080x1920 | 1920x1080]
// Sale con código 2 si el episodio no define window.miniatura (entonces producir.yml usa un fotograma del vídeo).
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const [ep, out, tam = '1280x720', lz = '1080x1920'] = process.argv.slice(2); const [MW, MH] = tam.split('x').map(Number), [LW, LH] = lz.split('x').map(Number);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: LW, height: LH } });
  p.on('pageerror', e => { console.error('JS:', e.message); process.exit(1); });
  await p.goto('file://' + path.join(__dirname, 'index.html') + `?ep=${ep}&w=${LW}&h=${LH}`);
  await p.waitForFunction(() => window.__ready === true);
  await p.evaluate(() => Promise.all([document.fonts.load('800 64px Inter'), document.fonts.load('900 120px Inter')]));
  const url = await p.evaluate(([MW, MH]) => { if (!window.miniatura) return null; const cv = document.createElement('canvas'); cv.width = MW; cv.height = MH;
    window.miniatura(cv.getContext('2d'), MW, MH); return cv.toDataURL('image/jpeg', .9); }, [MW, MH]);
  await b.close();
  if (!url) { console.error('el episodio no define window.miniatura'); process.exit(2); }
  fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); console.log('→', out, tam);
})();
