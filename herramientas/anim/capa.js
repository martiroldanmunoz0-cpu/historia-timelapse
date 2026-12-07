// Capa de encima del vídeo: barra THE LEDGER, subtítulos (caja oscura, como la referencia del usuario) y textos grandes.
(function (G) {
  const INK = '#1d1b26', ORO = '#e8c15a';
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const MONO = '"DejaVu Sans Mono", "Liberation Mono", monospace';

  // campos: [{k:'YEAR', v:'AD 72'}, ...]; a = opacidad
  function ledger(c, W, campos, a = 1, cambio = {}) {
    if (a <= 0) return; c.save(); c.globalAlpha = a;
    const hz = W > c.canvas.height, x = 40, y = hz ? 36 : 110, w = hz ? 900 : W - 80, h = 168;
    c.fillStyle = 'rgba(16,15,22,.82)'; c.beginPath(); c.roundRect(x, y, w, h, 22); c.fill();
    c.strokeStyle = 'rgba(232,193,90,.7)'; c.lineWidth = 2.5; c.stroke();
    c.fillStyle = ORO; c.font = `800 24px ${MONO}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('THE LEDGER', x + 26, y + 34);
    c.fillStyle = 'rgba(232,193,90,.5)'; c.fillRect(x + 200, y + 33, w - 226, 2);
    const n = campos.length, cw = (w - 40) / n;
    campos.forEach((f, i) => {
      const cx = x + 20 + cw * i + cw / 2, pop = cambio[f.k] != null ? 1 + .25 * Math.max(0, 1 - cambio[f.k] * 4) : 1;
      c.textAlign = 'center'; c.fillStyle = 'rgba(255,255,255,.6)'; c.font = `700 22px ${MONO}`; c.fillText(f.k, cx, y + 76);
      c.save(); c.translate(cx, y + 122); c.scale(pop, pop); c.fillStyle = f.color || '#fff'; c.font = `800 ${f.v.length > 9 ? 30 : 40}px ${MONO}`; c.fillText(f.v, 0, 0); c.restore();
      if (i) { c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(x + 20 + cw * i, y + 62, 2, 86); }
    });
    c.restore();
  }

  // subtítulos palabra a palabra en caja oscura; color según quién habla
  const COLOR = { narrador: '#c9c4ff' };
  function subtitulos(c, W, H, line, t, colorQuien, o = {}) { // o.pop: la palabra que se dice salta y las palabras clave (cifras, line.clave) van en amarillo
    if (!line || t < line.inicio - .05 || t > line.fin + .25) return;
    const words = line.texto.split(' '), lt = clamp((t - line.inicio) / Math.max(.1, line.fin - line.inicio), 0, 1);
    const lens = words.map(w => w.length + 2), tot = lens.reduce((a, b) => a + b, 0);
    let acc = 0, cur = 0, curIni = 0; for (let i = 0; i < words.length; i++) { if (lt * tot >= acc) { cur = i; curIni = acc / tot; } acc += lens[i]; }
    const desde = (lt - curIni) * Math.max(.1, line.fin - line.inicio), clave = new Set((line.clave || []).map(x => x.toLowerCase()));
    const esClave = wd => /\d/.test(wd) || clave.has(wd.toLowerCase().replace(/[^a-z0-9']/g, ''));
    c.save(); c.font = W > H ? '800 54px Inter' : '800 64px Inter'; c.textBaseline = 'middle';
    const chunks = []; let ch = [], w = 0;
    words.forEach((wd, i) => { const ww = c.measureText(wd + ' ').width; if (ch.length && (ch.length >= 4 || w + ww > W * .78)) { chunks.push(ch); ch = []; w = 0; } ch.push(i); w += ww; });
    if (ch.length) chunks.push(ch);
    const shown = chunks.find(x => x.includes(cur)) || chunks[0];
    const ws = shown.map(i => c.measureText(words[i] + ' ').width + (o.pop ? 18 : 0)), total = ws.reduce((a, b) => a + b, 0) - c.measureText(' ').width;
    const y = W > H ? H - 120 : H - 420, bx = W / 2 - total / 2 - 34;
    c.fillStyle = 'rgba(15,15,20,.9)'; c.fillRect(bx, y - 52, total + 68, 104);
    let x = W / 2 - total / 2; const col = colorQuien || COLOR.narrador;
    shown.forEach((i, k) => { c.textAlign = 'left';
      if (o.pop) { const key = esClave(words[i]), sc = i === cur ? 1 + (key ? .22 : .12) * Math.max(0, 1 - desde * 5) : 1, wd = c.measureText(words[i]).width;
        c.save(); c.translate(x + wd / 2, y + 2); c.scale(sc, sc); c.fillStyle = key ? (i <= cur ? '#ffd23f' : '#c9a84a') : i === cur ? '#ffffff' : col; c.fillText(words[i], -wd / 2, 0); c.restore(); }
      else { c.fillStyle = i === cur ? '#ffffff' : col; c.fillText(words[i], x, y + 2); }
      x += ws[k]; });
    c.restore();
  }
  // nombre de quien habla, encima de los subtítulos (pequeño)
  function etiqueta(c, W, H, nombre, color, a) {
    if (!nombre || a <= 0) return; c.save(); c.globalAlpha = a; c.font = '800 30px Inter'; const w = c.measureText(nombre).width + 34;
    const ey = W > H ? H - 210 : H - 520; c.fillStyle = color; c.beginPath(); c.roundRect(W / 2 - w / 2, ey, w, 46, 12); c.fill(); c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(nombre, W / 2, ey + 24); c.restore();
  }
  function grande(c, W, y, txt, a = 1, sc = 1, col = '#ffd23f') {
    if (a <= 0) return; c.save(); c.globalAlpha = clamp(a); c.translate(W / 2, y); c.scale(sc, sc); c.rotate(-.03);
    let size = 120; c.font = `900 ${size}px Inter`; const fit = W * .9 / c.measureText(txt).width; if (fit < 1) { size = Math.floor(size * fit); c.font = `900 ${size}px Inter`; }
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = size * .2; c.strokeStyle = INK; c.strokeText(txt, 0, 0); c.fillStyle = col; c.fillText(txt, 0, 0); c.restore();
  }
  G.Capa = { ledger, subtitulos, etiqueta, grande };
})(typeof window !== 'undefined' ? window : globalThis);
