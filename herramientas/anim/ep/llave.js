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
  // Short 044 · La llave del Titanic (¿abría los prismáticos? probablemente el teléfono) · reglas 25-30
  // escenas: gancho | gancho2 | blair | cofa | bob | respuesta | bob2 | pregunta (+ final)
  const BOB = { ...S.BOB, cuerpo: '#3a4a6a', cuello: '#e8e2d2', pantalon: true };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const OFICIAL = S.nuevo({ cuerpo: '#1e2a44', cuello: '#ffffff', gorra: '#1e2a44', pelo: 'corto', colorPelo: '#3a2a1a', barba: '#3a2a1a', pantalon: true });
  const VIGIA = [S.nuevo({ cuerpo: '#2a2a30', cuello: '#e8e2d2', gorra: '#2a2a30', pelo: 'corto', colorPelo: '#6a4a2a', pantalon: true }), S.nuevo({ cuerpo: '#3a3a44', cuello: '#e8e2d2', gorra: '#3a3a44', pelo: 'corto', colorPelo: '#2a1a10', pantalon: true })];
  const NOCHE = (g0 = '#05070f', g1 = '#1b2a4a') => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, g0); g.addColorStop(1, g1); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(255,255,255,${.4 + .5 * rnd(i + 40) * (.6 + .4 * Math.sin(NOW * 3 + i))})`; c.fillRect(rnd(i) * W, rnd(i + 9) * 900, 3, 3); } };
  const mar = (y = 1500) => { c.fillStyle = '#0a1426'; c.fillRect(0, y, W, H - y); c.strokeStyle = 'rgba(160,190,230,.25)'; c.lineWidth = 3; for (let i = 0; i < 14; i++) { const x = (rnd(i) * W + NOW * 40) % W; c.beginPath(); c.moveTo(x, y + 30 + i * 28); c.lineTo(x + 70, y + 30 + i * 28); c.stroke(); } };
  function iceberg(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); poly([[-300, 0], [-220, -260], [-120, -330], [-40, -520], [60, -420], [150, -460], [240, -220], [320, 0]], '#e8f4ff', 7);
    poly([[-40, -520], [60, -420], [10, -200], [-80, -260]], '#b8d4ee', 0); poly([[150, -460], [240, -220], [120, -150]], '#c8e0f4', 0); c.restore(); }
  function proa(y = 1580) { poly([[-60, y], [760, y], [1000, y - 220], [1180, y - 240], [1180, H], [-60, H]], '#15151b', 7); rect(-60, y - 30, 1060, 30, '#7a5a3a', 5);
    c.strokeStyle = '#d8d8d8'; c.lineWidth = 5; for (let x = 0; x < 760; x += 70) { c.beginPath(); c.moveTo(x, y - 30); c.lineTo(x, y - 110); c.stroke(); } c.beginPath(); c.moveTo(-60, y - 110); c.lineTo(760, y - 110); c.stroke(); }
  function llave(x, y, s, rot = 0, brillo = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    if (brillo > 0) { const g = c.createRadialGradient(0, 0, 10, 0, 0, 260); g.addColorStop(0, `rgba(255,220,120,${.55 * brillo})`); g.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = g; c.fillRect(-260, -260, 520, 520); }
    c.fillStyle = '#e0b24a'; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.arc(-90, 0, 62, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#05070f'; c.beginPath(); c.arc(-90, 0, 24, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#e0b24a'; c.beginPath(); c.rect(-30, -14, 190, 28); c.rect(110, 14, 22, 40); c.rect(146, 14, 18, 28); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(-20, -9, 150, 6); c.restore(); }
  const botellas = (x, y, s, ang = 0) => { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); for (const dy of [-16, 16]) { c.fillStyle = '#2f7a3a'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.roundRect(0, dy - 13, 70, 26, 8); c.fill(); c.stroke(); c.beginPath(); c.rect(70, dy - 7, 26, 14); c.fill(); c.stroke(); } c.fillStyle = '#e8e2d2'; c.fillRect(30, -20, 10, 40); c.restore(); };
  function hielo(x, y, r, rot) { c.save(); c.translate(x, y); c.rotate(rot); poly([[-r, -r * .5], [-r * .3, -r], [r * .8, -r * .7], [r, r * .3], [r * .2, r], [-r * .8, r * .6]], '#dff0ff', 6); c.restore(); }
  const BS = 3.1, BX = 470, BY = 1560;
  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('respuesta')) - .15], [ini(esc('respuesta')) + .4, ini(esc('bob2')) + 1.2]]); };

  // ---------- fotograma 0: Bob ENORME en la proa con sus "prismáticos" de botella, el iceberg se le echa encima, hielo cayendo; la llave brilla ----------
  const ledger0 = () => [T('KEY', 'MISSING', ROJO), T('BINOCULARS', 'NONE', ROJO), T('ICEBERG', 'AHEAD', ORO)];
  const gancho0 = (t, k = 1) => { NOCHE(); const s = .9 + .18 * clamp(t / 3); iceberg(760, 1420, s); mar(1420); proa(1660);
    bob(BX, BY + 40, BS, { cara: 'contento', mira: .7, manoD: [48, -222], manoT: [30, -210], codoD: 1, codoT: 1 }); botellas(BX + 22 * BS, BY + 40 - 226 * BS, BS * .9, -.05);
    const hy = 230 + ((t * 420) % 520); hielo(BX + 60, hy, 80, t * 3); flecha(BX + 330, hy - 110, BX + 170, hy - 10, ROJO);
    llave(830, 760, .95, -.35 + .12 * Math.sin(t * 3), .8 + .2 * Math.sin(t * 6)); if (k != null) B('THE KEY THAT SANK IT?', ORO); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1.2); sfx('whoosh', 0, .7); } gancho0(t); return ledger0(); },
    gancho2(t, lt, d, l) { const k = lt / d; NOCHE('#0a0a12', '#1a1a2a'); llave(540, 980, 1.9, -.2 + .06 * Math.sin(t * 4), 1);
      if (k > .55) { c.save(); c.translate(540, 1330); c.rotate(.05 * Math.sin(t * 9)); rect(-110, -70, 220, 150, '#8a8a92', 7); c.strokeStyle = INK; c.lineWidth = 16; c.beginPath(); c.arc(0, -70, 70, Math.PI, 0); c.stroke(); etq(0, 10, '?', ORO, 120); c.restore(); if (k < .58) sfx('golpe', t, 1); }
      R.rueda(c, 540, 680, 1500, clamp(k / .45), { prefijo: '~', size: 110, etiqueta: 'DIED', desde: lt - .45 * d }); if ((t * 10) % 1 < .12 && k < .45) sfx('tic', t, .4);
      B('WHAT DID IT OPEN?', '#ffffff'); return [T('DIED', '~1,500', ROJO), T('KEY', '?', ORO), T('OPENS', '?', ORO)]; },
    blair(t, lt, d, l) { const k = lt / d; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9cc8e8'); g.addColorStop(1, '#e8eef2'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      rect(0, 600, W, 760, '#15151b', 7); rect(0, 600, W, 70, '#f0f0f0', 5); for (let x = 60; x < W; x += 110) circ(x, 820, 22, '#e8d8a0', 4); rect(0, 1240, W, 120, '#7a1a1a', 5);
      for (let i = 0; i < 4; i++) { rect(120 + i * 240, 260, 110, 340, '#e8a020', 6); rect(120 + i * 240, 260, 110, 70, '#1a1a1a', 6); }
      c.fillStyle = '#8a7a6a'; c.fillRect(0, 1360, W, H - 1360); poly([[640, 1000], [900, 1360], [940, 1360], [680, 1000]], '#a07850', 5);
      const x = lerp(700, 980, clamp(k / .7)), y = lerp(1030, 1380, clamp(k / .7)); S.dibujar(c, x, y + 60, 2.0, { ...OFICIAL, t, cara: k < .4 ? 'triste' : 'serio', anda: k < .7 ? t : null, dir: 1 });
      llave(x - 10, y - 50, .28, .3, 1); flecha(x - 260, y - 180, x - 50, y - 70, ORO); etq(x - 280, y - 220, 'THE KEY', ORO, 60, -.05);
      B('KICKED OFF THE CREW', ROJO); etq(540, 1700, 'SOUTHAMPTON · APRIL 1912', '#ffffff', 46); return [T('OFFICER', 'GONE', ROJO), T('KEY', 'IN POCKET', ORO), T('SAILING', 'APR 10', ORO)]; },
    cofa(t, lt, d, l) { const k = lt / d; NOCHE(); mar(1600); rect(500, 0, 80, H, '#6a4a2a', 6); c.save(); c.translate(540, 1050); temblor(.3, 6);
      poly([[-330, 0], [330, 0], [290, 260], [-290, 260]], '#8a6a3a', 7); for (let i = 0; i < 2; i++) S.dibujar(c, -150 + i * 300, 40, 2.1, { ...VIGIA[i], t: t + i, cara: k > .5 ? 'triste' : 'serio', mira: i ? -.3 : .5, dir: i ? -1 : 1, manoD: [60, -200], codoD: 1 });
      poly([[-330, 0], [330, 0], [290, 260], [-290, 260]], '#8a6a3a', 7); c.restore();
      for (let i = 0; i < 2; i++) { const bx = 390 + i * 300, by = 640 - 10 * Math.sin(t * 2 + i); c.fillStyle = `rgba(255,255,255,${.25 + .2 * Math.sin(t * 3 + i)})`; c.beginPath(); c.arc(bx + 50, by, 22 + 8 * Math.sin(t * 3 + i), 0, 7); c.fill(); }
      if (k > .5) { R.sello(c, 540, 1290, 'NO BINOCULARS', ROJO, (lt - .5 * d) / .4, -.1, 0, 84); if (k < .52) sfx('golpe', t, 1); }
      B(k < .5 ? 'UP TOP, AT NIGHT' : 'SEEN SOONER?', '#ffffff'); return [T('LOOKOUTS', '2', ORO), T('BINOCULARS', 'NONE', ROJO), T('TEMP', '~-2°C', ORO)]; },
    bob(t, lt, d, l) { const k = lt / d; NOCHE(); mar(1500); proa(1700); const zz = 1 + .2 * ease(k); c.save(); c.translate(540, 1100); c.scale(zz, zz); c.translate(-540, -1100);
      bob(440, 1640, 3.4, { cara: 'orgulloso', mira: .6, manoD: [48, -222], manoT: [30, -210], codoD: 1, codoT: 1 }); botellas(440 + 22 * 3.4, 1640 - 226 * 3.4, 3.4 * .9, -.05); c.restore();
      if (k > .3) { R.sello(c, 760, 760, 'HOMEMADE', ORO, (lt - .3 * d) / .4, .12, 0, 70); if (k < .33) sfx('pop', t, .8); }
      B('BOB HAD AN IDEA', ORO); return [T('BOB', 'LOOKOUT', ORO), T('BINOCULARS', '2 BOTTLES', VERDE), T('ZOOM', '0x', ROJO)]; },
    respuesta(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a2018'; c.fillRect(0, 0, W, H); rect(240, 640, 600, 820, '#6a4a2a', 8); const ab = ease(clamp(k / .3));
      rect(270, 680, 540, 740, '#3a2a1a', 6); c.fillStyle = '#111'; c.beginPath(); c.roundRect(400, 900, 280, 380, 30); c.fill(); circ(540, 980, 50, '#e8e2d2', 5); rect(460, 1120, 160, 100, '#222', 4); c.strokeStyle = '#111'; c.lineWidth = 12; c.beginPath(); c.moveTo(680, 1100); c.quadraticCurveTo(800, 1200, 700, 1320); c.stroke();
      c.save(); c.translate(270, 680); c.scale(1 - ab * .92, 1); rect(0, 0, 540, 740, '#7a5a3a', 6); circ(480, 380, 24, '#e0b24a', 4); c.restore(); if (k < .03) sfx('clink', t, 1);
      if (k > .35) { R.sello(c, 540, 1330, 'PHONE: WORKED', VERDE, (lt - .35 * d) / .4, -.08, 0, 80); if (k < .38) sfx('golpe', t, 1); }
      if (k > .6) etq(540, 540, '"ICEBERG RIGHT AHEAD!"', '#ffffff', 58, .03); llave(880, 1500, .4, .4, .6);
      B('PLOT TWIST', ORO); return [T('LOCKER', 'PHONE', VERDE), T('BINOCULARS', 'NOT THERE', ORO), T('KEY SOLD', '~£90K', ORO)]; },
    bob2(t, lt, d, l) { const k = lt / d; NOCHE(); const q = clamp(k / .5); iceberg(lerp(900, 620, q), 1480, 1.25); mar(1480); proa(1700);
      c.save(); if (q > .3 && q < .9) temblor(1, 20); const dead = k > .55; if ((t * 3) % 1 < .1 && q > .3 && q < .9) sfx('derrumbe', t, .5);
      if (!dead) { bob(440, 1640, 3.1, { cara: q < .35 ? 'contento' : 'miedo', mira: .7, manoD: [48, -222], manoT: [30, -210], codoD: 1, codoT: 1 }); botellas(440 + 22 * 3.1, 1640 - 226 * 3.1, 2.8, -.05); }
      else { S.aplastado(c, 560, 1650, 3.0, BOB); hielo(470, 1540, 170, .2); botellas(830, 1620, 1.8, .6); }
      if (k > .3 && k <= .55) { const f = ease((k - .3) / .25); hielo(470, lerp(-250, 1540, f), 170, .2 + f); }
      for (let i = 0; i < 4; i++) { const hy = lerp(-150 - i * 160, 1500, clamp((k - .1 - i * .06) / .4)); if (hy < 1480) hielo(300 + i * 160, hy, 40, t * 4 + i); } c.restore();
      if (Math.abs(k - .55) < .015) sfx('golpe', t, 1.4); if (k < .02) sfx('derrumbe', t, .8);
      if (k > .6) { const r = (k - .6) / .4; if (r < .04) sfx('campana', t, .6); ghost(520, 1480, r / .7, 1.8); R.sello(c, 760, 1000, 'RIP BOB', ROJO, r / .15, -.08, 0, 110); }
      B(dead ? 'NICE SPOTTING, BOB' : 'BOB SAW IT FIRST', dead ? ROJO : ORO); return [T('ICEBERG', 'SPOTTED', VERDE), T('BY', 'BOB', ORO), T('BOB', dead ? 'GHOST' : 'ALIVE', dead ? '#c9c4ff' : VERDE)]; },
    pregunta(t, lt, d, l) { const k = lt / d; NOCHE(); iceberg(760, 1380, 1.0); mar(1380); proa(1700); ghost(520, 1500, .35 + .05 * Math.sin(t * 2), 1.8);
      caja2('COULD THEY HAVE DODGED IT? YES / NO', 1000, ORO); if (k > .4) sig('WATCH: BOB WAKES UP ON THE TITANIC'); B('YES OR NO?', '#ffffff');
      return [T('KEY', 'PHONE', VERDE), T('ICEBERG', 'HIT', ROJO), T('YOU', '?', ORO)]; },
    final(t, lt, d, l) { return ESC.pregunta(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.55], blair: [], cofa: [.5], bob: [.3], respuesta: [.35], bob2: [.55], pregunta: [] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.2; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'THIS KEY', 1, 1.1, ORO); C.grande(c, 1080, 480, 'SANK IT?', 1, 1.1, '#ffffff'); c.restore(); c.restore(); c = prev; };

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
