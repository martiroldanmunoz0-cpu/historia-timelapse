// Plantilla de Short con las reglas 25-30 (20-12-2026): las escenas van en el marcador DEFS (armar_v2.sh) (ver docs/11-analisis-techo-1000.md).
(function () {
  const W = 1080, H = 1920, S = Stickman, C = Capa, R = Recompensas;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', ORO = R.ORO, ROJO = R.ROJO, VERDE = R.VERDE, TX = 430, SUELO = 1420;
  let TL = null, NOW = 0; const SFX = [], vistos = new Set(); window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  const ini = l => l.inicio - .05, esc = n => TL.lineas.find(l => l.escena === n);
  const T = (k, v, color) => ({ k, v, color });
  const etq = (x, y, txt, col = '#fff', sz = 50, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.font = `900 ${sz}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = sz / 5; c.strokeStyle = INK; c.strokeText(txt, 0, 0); c.fillStyle = col; c.fillText(txt, 0, 0); c.restore(); };
  const big = (txt, y = TX, sc = 1, col = '#ffffff') => C.grande(c, W, y, txt, 1, sc, col);
  const caja = (txt, y = 1700, col = ORO) => { const p = 1 + .06 * Math.sin(NOW * 8); c.save(); c.translate(W / 2, y); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.9)'; c.beginPath(); c.roundRect(-300, -55, 600, 110, 30); c.fill(); c.strokeStyle = col; c.lineWidth = 5; c.stroke(); c.fillStyle = col; c.font = '900 54px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 4); c.restore(); };
  const cuenta = (n, k, sfxOn = true) => { const r = clamp(k); return r; };
  const fmt = n => Math.round(n).toLocaleString('en-US');
  // ---------- reglas 25-30 (20-12-2026, docs/11): primer plano, sello de serie los 2 primeros segundos, pregunta hablada ----------
  const caja2 = (txt, y = 1735, col = ORO, w = 940, sz = 46) => { const p = 1 + .04 * Math.sin(NOW * 8); c.save(); c.translate(W / 2, y); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.92)'; c.beginPath(); c.roundRect(-w / 2, -52, w, 104, 28); c.fill(); c.strokeStyle = col; c.lineWidth = 5; c.stroke(); c.fillStyle = col; c.font = `900 ${sz}px Inter`; const mw = c.measureText(txt).width; if (mw > w - 60) c.font = `900 ${Math.floor(sz * (w - 60) / mw)}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 4); c.restore(); };
  const sig = txt => { c.save(); c.font = '800 34px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(txt).width + 50; c.fillStyle = ROJO; c.beginPath(); c.roundRect(W / 2 - w / 2, 1830 - 30, w, 60, 18); c.fill(); c.fillStyle = '#fff'; c.fillText(txt, W / 2, 1832); c.restore(); };
  const ghost = (x, y, k, s = 1.4) => { S.fantasma(c, x, y, s, clamp(k), NOW); };
  const flecha = (x1, y1, x2, y2, col = ROJO) => { c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); const a = Math.atan2(y2 - y1, x2 - x1); c.beginPath(); c.moveTo(x2 + Math.cos(a) * 24, y2 + Math.sin(a) * 24); c.lineTo(x2 + Math.cos(a + 2.5) * 46, y2 + Math.sin(a + 2.5) * 46); c.lineTo(x2 + Math.cos(a - 2.5) * 46, y2 + Math.sin(a - 2.5) * 46); c.fill(); c.restore(); };
  const B = (txt, col = '#ffffff', y = TX) => C.grande(c, W, y, txt, 1, (txt.length <= 8 ? 1.2 : 1), col);
  const rect = (x, y, w, h, f, lw = 6) => { c.fillStyle = f; c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); c.rect(x, y, w, h); c.fill(); c.stroke(); };
  const poly = (pts, f, lw = 6) => { c.fillStyle = f; c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); if (lw) c.stroke(); };
  const circ = (x, y, r, f, lw = 6) => { c.fillStyle = f; c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); if (lw) c.stroke(); };
  const temblor = (k, a = 14) => { if (k > 0) c.translate((rnd(Math.floor(NOW * 30)) - .5) * a * k, (rnd(Math.floor(NOW * 30) + 7) - .5) * a * k); };
  const destello = (k, col = '255,240,200') => { if (k > 0 && k < 1) { c.fillStyle = `rgba(${col},${(1 - k) * .85})`; c.fillRect(0, 0, W, H); } };
  const humo = (x, y, k, n = 10, col = '90,90,100') => { for (let i = 0; i < n; i++) { const a = rnd(i) * 6.28, r = 40 + k * (120 + rnd(i + 3) * 260); c.fillStyle = `rgba(${col},${.5 * (1 - k)})`; c.beginPath(); c.arc(x + Math.cos(a) * r, y + Math.sin(a) * r * .6 - k * 120, 40 + k * 90, 0, 7); c.fill(); } };
  const SELLO = 'BOB DIES IN EVERY VIDEO';
  function selloSerie(a) { if (a <= 0) return; c.save(); c.globalAlpha = clamp(a); c.font = '900 50px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(SELLO).width + 90, y = 190;
    c.translate(W / 2, y); c.rotate(-.02 + .01 * Math.sin(NOW * 6)); c.fillStyle = ROJO; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.roundRect(-w / 2, -50, w, 100, 26); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.fillText(SELLO, 0, 4); c.restore(); }
  // Short 052 · Santa Maria della Salute sobre ~1 millón de pilotes · reglas 25-30
  // escenas: gancho | gancho2 | laguna | pilotes | millon | respuesta | bob | bob2 | pregunta (+ final)
  const BOB = { ...S.BOB, cuerpo: '#2a2a2a', cuello: '#f0ece0', pantalon: '#2a2a2a' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const OBR = [S.nuevo({ cuerpo: '#8a5a3a', cuello: '#e8e2d2', pelo: 'corto', colorPelo: '#2a1a10', barba: '#2a1a10' }), S.nuevo({ cuerpo: '#5a6a8a', cuello: '#e8e2d2', pelo: 'despeinado', colorPelo: '#6a4a2a' })];
  const MARMOL = '#f0ebe0', MARMOL2 = '#c8c0b0', MADERA = '#8a5a32', MADERA2 = '#6a4222', BARRO = '#5a4a38', LAG = '#3a8a9a';
  const txt = (x, y, t, k, col) => { c.save(); c.translate(x - W / 2, 0); C.grande(c, W, y, t, 1, k, col); c.restore(); };
  const cielo = () => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9ccbe8'); g.addColorStop(1, '#f4ead8'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
  // iglesia: base en y (nivel del agua); inclinación ang
  function iglesia(x, y, s = 1, ang = 0) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
    rect(-360, -360, 720, 360, MARMOL, 7); for (let i = 0; i < 4; i++) rect(-300 + i * 180, -330, 40, 300, MARMOL2, 4); poly([[-380, -360], [0, -470], [380, -360]], MARMOL, 7);
    rect(-200, -560, 400, 200, MARMOL, 7); c.fillStyle = MARMOL; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.arc(0, -560, 200, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = MARMOL2; c.lineWidth = 5; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(0, -760); c.quadraticCurveTo(i * 60, -700, i * 64, -560); c.stroke(); }
    rect(-30, -840, 60, 90, MARMOL, 6); c.fillStyle = ORO; c.beginPath(); c.arc(0, -860, 18, 0, 7); c.fill(); rect(-70, -160, 140, 160, '#5a4a3a', 6); c.restore(); }
  function pilote(x, y, h, w = 26, col = MADERA) { c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x + w / 2, y + h - 20); c.lineTo(x, y + h); c.lineTo(x - w / 2, y + h - 20); c.closePath(); c.fill(); c.stroke(); }
  // corte: agua arriba hasta yA, barro desde yB; n pilotes
  function corte(yA, yB, n, o = {}) { rect(-10, yA, W + 20, yB - yA, LAG, 0); rect(-10, yB, W + 20, H - yB, BARRO, 0);
    c.fillStyle = 'rgba(0,0,0,.15)'; for (let i = 0; i < 40; i++) c.fillRect(rnd(i) * W, yB + 30 + rnd(i + 3) * (H - yB), 18, 6);
    const sep = W / n; for (let i = 0; i < n; i++) { if (o.falta === i) continue; pilote(sep * (i + .5), yB - 30, o.h || 420, Math.min(40, sep * .8), i % 3 ? MADERA : MADERA2); } rect(-10, yB - 50, W + 20, 30, '#a08060', 5); }
  const burbujas = (x, y) => { c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 4; for (let i = 0; i < 5; i++) { const yy = y - ((NOW * 120 + i * 50) % 260); c.beginPath(); c.arc(x + 20 * Math.sin(i + NOW * 3), yy, 10 + i * 2, 0, 7); c.stroke(); } };
  const BS = 2.6;
  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) + .8]]); };

  // ---------- fotograma 0: Bob ENORME buceando en el barro bajo la iglesia, abrazado a un pilote que tira hacia fuera; arriba la iglesia ----------
  const ledger0 = () => [T('TREES', '~1,000,000', ORO), T('SEEN', '0', ROJO), T('BOB', 'PULLING ONE', ROJO)];
  const gancho0 = (t, k = 1) => { cielo(); iglesia(540, 900, .55, .02 * Math.sin(t * 3)); corte(900, 1150, 14, { falta: 7, h: 500 });
    const tira = 160 + 30 * Math.sin(t * 6); pilote(540, 1120 - tira, 500, 46, '#c8843a'); c.strokeStyle = ORO; c.lineWidth = 8; c.strokeRect(517, 1120 - tira, 46, 480); c.save(); c.translate(380, 1830); c.rotate(-.15); bob(0, 0, BS, { cara: 'esfuerzo', mira: .6, manoD: [150, -330], manoT: [130, -280], codoD: 1, codoT: 1 }); c.restore(); burbujas(330, 1300);
    flecha(850, 760, 600, 930, ROJO); if (k != null) B('1,000,000 TREES?', '#ffffff'); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1.1); sfx('rio', 0, .5); } gancho0(t); return ledger0(); },
    gancho2(t, lt, d, l) { const k = lt / d; cielo(); iglesia(540, 1350, .8); rect(-10, 1350, W + 20, H, LAG, 0); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 5; for (let i = 0; i < 8; i++) { const x = (NOW * 50 + i * 160) % 1200 - 60; c.beginPath(); c.moveTo(x, 1420 + (i % 3) * 120); c.lineTo(x + 70, 1420 + (i % 3) * 120); c.stroke(); }
      if (k > .3) { R.sello(c, 540, 1150, 'NOT ONE TREE?', ROJO, (lt - .3 * d) / .4, -.08, 0, 80); if (k < .33) sfx('golpe', t, .8); }
      B('WHERE ARE THEY?', ORO); return [T('CHURCH', 'SALUTE', ORO), T('TREES', 'INVISIBLE', ROJO), T('ROT', '?', ROJO)]; },
    laguna(t, lt, d, l) { const k = lt / d; cielo(); rect(-10, 1100, W + 20, H, LAG, 0); for (let i = 0; i < 3; i++) { c.fillStyle = '#c8b090'; c.beginPath(); c.ellipse(200 + i * 340, 1160, 140, 30, 0, 0, 7); c.fill(); }
      if (k > .4) { const q = ease(clamp((k - .4) / .3)); c.save(); c.beginPath(); c.rect(0, 1100, W, 820); c.clip(); rect(-10, lerp(1920, 1350, q), W + 20, 700, BARRO, 5); c.restore(); etq(540, 1250, 'MUD, NOT ROCK', ROJO, 64); if (k < .43) sfx('pop', t, .8); }
      etq(540, 1800, 'VENICE · 1631', '#ffffff', 50); B('A CITY ON A LAGOON', '#ffffff'); return [T('YEAR', '1631', ORO), T('GROUND', 'MUD', ROJO), T('ROCK', 'NONE', ROJO)]; },
    pilotes(t, lt, d, l) { const k = lt / d; cielo(); rect(-10, 900, W + 20, 250, LAG, 0); rect(-10, 1150, W + 20, H, BARRO, 0); const n = 1 + Math.floor(k * 9);
      for (let i = 0; i < n; i++) { const baj = i === n - 1 ? (k * 9) % 1 : 1; pilote(120 + i * 105, lerp(700, 1110, baj), 460, 44, i % 2 ? MADERA : MADERA2); }
      const x = 120 + (n - 1) * 105; S.dibujar(c, Math.min(900, x + 140), 890, 1.4, { ...OBR[0], t, cara: 'esfuerzo', mira: -.5, dir: -1, manoD: [-110, -140 + 50 * Math.abs(Math.sin(t * 7))], codoD: 1, prop: 'martillo' }); if ((t * 2.3) % 1 < .07) sfx('golpe', t, .5);
      B('HAMMER THEM IN', ORO); return [T('WOOD', 'TRUNKS', ORO), T('WHERE', 'IN THE MUD', ORO), T('COUNT', '+' + n, VERDE)]; },
    millon(t, lt, d, l) { const k = lt / d; cielo(); iglesia(540, 900, .55); const n = Math.floor(lerp(14, 60, ease(k))); corte(900, 1150, n, { h: 600 });
      R.rueda(c, 540, 1250, 1000000, clamp(k / .6), { prefijo: '~', size: 100, etiqueta: 'WOODEN PILES', desde: lt - .6 * d }); if ((t * 10) % 1 < .12 && k < .6) sfx('tic', t, .4);
      B('A MILLION OF THEM', ORO); return [T('PILES', '~1,000,000', ORO), T('UNDER', '1 CHURCH', ORO), T('VISIBLE', '0', ROJO)]; },
    respuesta(t, lt, d, l) { const k = lt / d; rect(0, 0, W, H, BARRO, 0); pilote(540, 600, 1100, 160, MADERA); for (let i = 0; i < 8; i++) { c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.arc(200 + i * 100, 700 + ((NOW * 40 + i * 140) % 900), 14, 0, 7); c.fill(); }
      rect(140, 760, 280, 140, '#1a1a22', 5); txt(280, 850, 'O₂ ≈ 0', .55, VERDE); if (k > .45) { R.sello(c, 540, 1150, 'NO ROT', VERDE, (lt - .45 * d) / .4, -.06, 0, 110); if (k < .48) sfx('ding', t, 1); }
      B('NO OXYGEN', VERDE); return [T('OXYGEN', '~NONE', VERDE), T('ROT', 'NO', VERDE), T('WOOD', 'HARDENS', ORO)]; },
    bob(t, lt, d, l) { const k = lt / d; cielo(); iglesia(540, 900, .55); corte(900, 1150, 14, { h: 500 }); const y = lerp(1000, 1830, ease(clamp(k / .6)));
      c.save(); c.translate(400, y); c.rotate(-.1); bob(0, 0, BS, { cara: 'serio', mira: .5, manoD: [120, -260], codoD: 1 }); c.restore(); burbujas(340, y - 500); if (Math.abs(k - .05) < .02) sfx('rio', t, .8);
      etq(760, 1300, 'JUST TO CHECK', ORO, 60); B('BOB DIVED DOWN', ORO); return [T('BOB', 'DIVING', ORO), T('DOUBT', 'HIGH', ROJO), T('PLAN', 'CHECK ONE', ROJO)]; },
    bob2(t, lt, d, l) { const k = lt / d; cielo(); const hit = .35; const inc = k < hit ? 0 : .35 * ease(clamp((k - hit) / .25)); const caer = clamp((k - hit - .1) / .2);
      corte(900, 1150, 14, { falta: 7, h: 500 }); iglesia(540 - 150 * inc, 900 + 950 * caer * caer, .55 + .2 * caer, -inc);
      if (k < hit) { const tira = 160 + 200 * ease(clamp(k / hit)); pilote(540, 1120 - tira, 500, 46, '#c8843a'); c.save(); c.translate(380, 1830); c.rotate(-.15); bob(0, 0, BS, { cara: k < .2 ? 'esfuerzo' : 'contento', mira: .6, manoD: [150, -330], manoT: [130, -280], codoD: 1, codoT: 1 }); c.restore(); if (Math.abs(k - .2) < .02) sfx('pop', t, 1); }
      else if (caer < 1) { pilote(560, 760, 500, 46, '#c8843a'); c.save(); c.translate(380, 1830); bob(0, 0, BS, { cara: 'miedo', mira: .4, manoD: [120, -300], manoT: [-120, -300] }); c.restore(); if ((t * 6) % 1 < .1) sfx('derrumbe', t, .6); }
      else { S.aplastado(c, 300, 1840, 2.6, BOB); }
      if (Math.abs(caer - 1) < .03 && k > hit) { sfx('golpe', t, 1.5); sfx('derrumbe', t, 1); }
      if (k > .78) { const r = (k - .78) / .22; if (r < .05) sfx('campana', t, .6); ghost(400, 1450, r / .7, 1.8); R.sello(c, 700, 1000, 'RIP BOB', ROJO, r / .12, -.08, 0, 110); }
      B(k < hit ? 'JUST ONE…' : 'OOPS', ROJO); return [T('PILES', k < hit ? '999,999' : 'MISSING 1', ROJO), T('CHURCH', k > hit ? 'TILTING' : 'FINE', k > hit ? ROJO : VERDE), T('BOB', k > .78 ? 'GHOST' : 'UNDER', k > .78 ? '#c9c4ff' : ROJO)]; },
    pregunta(t, lt, d, l) { const k = lt / d; cielo(); iglesia(540, 900, .55); corte(900, 1150, 14, { h: 500 }); ghost(400, 1450, .4 + .05 * Math.sin(t * 2), 1.8);
      caja2('WOULD YOU LIVE ON A BURIED FOREST? YES / NO', 1000, ORO); if (k > .4) sig('TOMORROW: BOB VS. ANOTHER WONDER'); B('YES OR NO?', '#ffffff');
      return [T('PILES', '~1,000,000', ORO), T('ROT', 'NO', VERDE), T('YOU', '?', ORO)]; },
    final(t, lt, d, l) { return ESC.pregunta(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.3], laguna: [.4], pilotes: [], millon: [.6], respuesta: [.45], bob: [], bob2: [.2, .6], pregunta: [] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.0; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'BUILT ON', 1, 1.1, '#ffffff'); C.grande(c, 1080, 480, '1M TREES', 1, 1.1, ORO); c.restore(); c.restore(); c = prev; };

  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => gancho0(tf)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); } gancho0(tf); return ledger0(); }
  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    NOW = t; const L = TL.lineas; let i = 0; for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx) * (1 + (i === 0 ? .14 * ease(clamp(t / 2.2)) : .06 * clamp(lt / d))); c.save(); if (i === 0) temblor(1 - clamp(t / 1.5), 12); if (z > 1.001) { c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45); }
    const v0 = L[L.length - 1].fin + .35;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.gancho)(t, lt, d, l);
    c.restore();
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .4); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(\d[\d,]*|…)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    if (t < 2.3) selloSerie(t < 2 ? 1 : 1 - (t - 2) / .3); if (t > 2) C.ledger(c, W, campos, clamp((t - 2) / .3), camb);
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, null, { pop: true });
  };
  window.__ready = true;
})();
