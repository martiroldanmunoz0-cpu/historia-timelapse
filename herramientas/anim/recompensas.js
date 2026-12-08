// Piezas de "recompensa" para los Shorts (estilo aprobado con el 008, 8-12-2026): quiz A/B/C con cuenta atrás y recordatorio,
// números tragaperras, sellos que se estampan, chispas, golpes de zoom y música que calla antes de cada revelación.
// Todas reciben el contexto c (y W cuando hace falta). Ver docs/06-retencion.md, regla 16. SIN barra de peligro de Bob.
(function (G) {
  const INK = '#1d1b26', ORO = '#ffd23f', ROJO = '#ff3b30', VERDE = '#5ee87a';
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const back = k => { k = clamp(k); const s = 1.7; return 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };

  // contador de tragaperras: cada cifra gira y se para de izquierda a derecha. o: {size, etiqueta, desde (s desde que paró), año, prefijo, sufijo}
  function rueda(c, cx, cy, valor, k, o = {}) {
    const txt = (o.prefijo || '') + (o.año ? String(valor) : valor.toLocaleString('en-US')) + (o.sufijo || ''), n = txt.length, size = o.size || 130, cw = size * .62, w = n * cw + 60, h = size * 1.25;
    c.save(); c.translate(cx, cy); const pop = k >= 1 ? 1 + .12 * Math.max(0, 1 - (o.desde || 0) * 4) : 1; c.scale(pop, pop);
    c.fillStyle = 'rgba(16,15,22,.88)'; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 26); c.fill(); c.strokeStyle = k >= 1 ? ORO : 'rgba(232,193,90,.7)'; c.lineWidth = 6; c.stroke();
    c.font = `900 ${size}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; let dig = 0; const nd = txt.replace(/\D/g, '').length || 1;
    for (let i = 0; i < n; i++) { const x = -w / 2 + 30 + cw * (i + .5), ch = txt[i];
      if (!/\d/.test(ch)) { c.fillStyle = k >= 1 ? ORO : '#fff'; c.fillText(ch, x, 6); continue; }
      const para = .25 + .75 * (dig + 1) / nd; dig++;
      c.save(); c.beginPath(); c.rect(x - cw / 2, -h / 2 + 8, cw, h - 16); c.clip();
      if (k >= para) { c.fillStyle = k >= 1 ? ORO : '#fff'; c.fillText(ch, x, 6); }
      else { const v = k * 38 + i * 1.7, d0 = Math.floor(v) % 10, fr = v - Math.floor(v); c.fillStyle = 'rgba(255,255,255,.85)';
        c.fillText(String(d0), x, 6 - fr * size); c.fillText(String((d0 + 1) % 10), x, 6 + (1 - fr) * size); }
      c.restore(); }
    if (o.etiqueta) { c.fillStyle = '#fff'; c.font = '900 46px Inter'; c.lineWidth = 8; c.strokeStyle = INK; c.strokeText(o.etiqueta, 0, h / 2 + 46); c.fillText(o.etiqueta, 0, h / 2 + 46); }
    c.restore(); }
  // estallido de confeti (k 0→1)
  function chispas(c, x, y, k, n = 26, col = [ORO, '#ffffff', '#ff8a3a']) { if (k <= 0 || k >= 1) return;
    for (let i = 0; i < n; i++) { const a = rnd(i) * 6.28, v = 260 + rnd(i + 9) * 420, r = v * k; c.fillStyle = col[i % col.length]; c.globalAlpha = 1 - k;
      c.save(); c.translate(x + Math.cos(a) * r, y + Math.sin(a) * r + 300 * k * k); c.rotate(a + k * 6); c.fillRect(-9, -4, 18, 8); c.restore(); } c.globalAlpha = 1; }
  // sello de goma que entra grande y se estampa (k: segundos/0.4 desde que empieza); tachado 0→1
  function sello(c, x, y, txt, col, k = 1, rot = -.16, tachado = 0, size = 92) {
    if (k <= 0) return; const s = 1.6 + (1 - 1.6) * back(clamp(k / .35)); c.save(); c.globalAlpha = clamp(k / .1); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    c.font = `900 ${size}px Inter`; const w = c.measureText(txt).width + 70, h = size * 1.5; c.strokeStyle = col; c.lineWidth = 12; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 18); c.stroke();
    c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 6);
    if (tachado) { c.strokeStyle = INK; c.lineWidth = 18; c.beginPath(); c.moveTo(-w / 2 - 10, 0); c.lineTo(-w / 2 - 10 + (w + 20) * clamp(tachado), 0); c.stroke(); }
    c.restore(); }
  // tarjeta del quiz. estado: null | 'ok' | 'no'
  function tarjeta(c, W, y, letra, txt, k, estado) { if (k <= 0) return; const s = back(k), ok = estado === 'ok', no = estado === 'no';
    c.save(); c.translate(W / 2, y); c.scale(s, s); c.globalAlpha = no ? .45 : 1; c.fillStyle = ok ? '#1f6a35' : 'rgba(16,15,22,.9)'; c.beginPath(); c.roundRect(-410, -72, 820, 144, 30); c.fill();
    c.strokeStyle = ok ? VERDE : ORO; c.lineWidth = 7; c.stroke(); c.fillStyle = ok ? VERDE : ORO; c.beginPath(); c.arc(-330, 0, 50, 0, 7); c.fill();
    c.fillStyle = INK; c.font = '900 64px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(letra, -330, 4);
    c.fillStyle = '#fff'; c.textAlign = 'left'; c.font = '900 58px Inter'; c.fillText(txt, -250, 4, 560); if (ok) { c.fillStyle = VERDE; c.font = '900 80px Inter'; c.fillText('✓', 310, 4); }
    c.restore(); }
  // el quiz completo: oscurece lo de debajo (dibujado antes), enseña las 3 opciones y la cuenta atrás 3-2-1 en la pausa.
  // opc: [['A','…'],…]; tl = segundos desde el inicio de la frase; tc = segundos desde el fin de la frase (cuenta atrás). sfx(s,v) suena ya.
  function quiz(c, W, opc, tl, tc, sfx, y0 = 700) {
    opc.forEach(([L, txt], i) => { const f = clamp((tl - .15 - i * .45) / .3); if (f > 0 && f < .1) sfx('pop', .6); tarjeta(c, W, y0 + i * 190, L, txt, f); });
    if (tc <= 0) return; const n = 3 - Math.floor(tc / .8), f = (tc % .8) / .8; if (n < 1) return; if (f < .05) sfx('tic', 1);
    const cy = y0 + 3 * 190 + 0; c.save(); c.translate(W / 2, cy); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 16; c.beginPath(); c.arc(0, 0, 100, 0, 7); c.stroke();
    c.strokeStyle = n === 1 ? ROJO : ORO; c.beginPath(); c.arc(0, 0, 100, -Math.PI / 2, -Math.PI / 2 + 6.283 * (1 - f)); c.stroke();
    const s = 1 + .35 * Math.max(0, 1 - f * 5); c.scale(s, s); c.fillStyle = '#fff'; c.font = '900 130px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(n), 0, 8); c.restore();
    c.fillStyle = '#fff'; c.font = '900 44px Inter'; c.textAlign = 'center'; c.lineWidth = 8; c.strokeStyle = INK; c.strokeText('COMMENT YOUR GUESS', W / 2, cy + 160); c.fillText('COMMENT YOUR GUESS', W / 2, cy + 160); }
  // recordatorio del quiz arriba a la derecha (el bucle abierto sigue a la vista)
  function chip(c, W, t, txt, ok) { c.save(); const x = W - 300, y = 290, w = 260; c.fillStyle = ok ? 'rgba(31,106,53,.92)' : 'rgba(16,15,22,.85)'; c.beginPath(); c.roundRect(x, y, w, 50, 14); c.fill();
    c.strokeStyle = ok ? VERDE : ORO; c.lineWidth = 3; c.stroke(); c.fillStyle = ok ? '#fff' : ORO; c.font = '900 30px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(txt, x + w / 2, y + 27 + (ok ? 0 : Math.sin(t * 5) * 2), w - 20); c.restore(); }
  // freeze «WAIT.»: dibuja la imagen (canvas) en gris y el WAIT encima. lt en segundos desde el corte.
  function wait(c, W, H, img, lt, gris = true) { c.filter = gris ? 'grayscale(1) contrast(1.2)' : 'none'; c.drawImage(img, 0, 0); c.filter = 'none';
    if (!gris) return; c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 0, W, H); G.Capa.grande(c, W, 900, 'WAIT.', 1, 1.6 + .2 * Math.max(0, 1 - lt * 5), '#ffffff'); }
  // golpe de zoom: devuelve la escala para este instante. golpes: lista de fracciones de d (o -segundos). sfx(t,v) para el boom.
  function zoom(golpes, lt, d, s0, sfx) { let z = 1; for (const g of golpes || []) { const tp = g < 0 ? -g : g * d; if (lt >= tp) { z += .09 * Math.exp(-(lt - tp) * 7); if (lt - tp < .04) sfx('boom', s0 + tp, .45); } } return z; }
  // música: trozos de 'ritmo' que se callan antes de cada revelación, con 'subida' antes de volver. cortes: [[desde, hasta], …] en segundos.
  function musica(sfx, trozos, M = .75) { trozos.forEach(([a, b], i) => { if (b - a > .3) sfx('ritmo', a, M, b - a); if (i) sfx('subida', a - 1.5, .9); }); }
  G.Recompensas = { rueda, chispas, sello, tarjeta, quiz, chip, wait, zoom, musica, ORO, ROJO, VERDE };
})(typeof window !== 'undefined' ? window : globalThis);
