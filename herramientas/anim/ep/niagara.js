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
  // Short 049 · Apagaron las cataratas del Niágara (1969) · reglas 25-30
  // escenas: gancho | gancho2 | presa | seca | rocas | respuesta | bob | bob2 | pregunta (+ final)
  const BOB = { ...S.BOB, cuerpo: '#3a6ea5', cuello: '#e8e2d2', pantalon: '#2a3a5a' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const ING = [S.nuevo({ cuerpo: '#5a6a3a', cuello: '#e8e2d2', pelo: 'corto', colorPelo: '#2a1a10' }), S.nuevo({ cuerpo: '#5a6a3a', cuello: '#e8e2d2', pelo: 'corto', colorPelo: '#8a6a3a', bigote: '#8a6a3a' })];
  const ROCA = '#7a6e62', ROCA2 = '#5a5048', AGUA = '#4aa8d8';
  const cielo = (a = '#9cd0f0', b = '#e8f4fa') => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); };
  // acantilado: borde superior en y=ARR, pared hasta y=ABJ
  const ARR = 700, ABJ = 1500;
  function acantilado(seco = 0, o = {}) { rect(-10, ARR - 60, W + 20, 70, '#4a8a3a', 0); poly([[-10, ARR], [W + 10, ARR], [W + 10, ABJ], [-10, ABJ]], ROCA, 7);
    c.strokeStyle = ROCA2; c.lineWidth = 6; for (let i = 0; i < 9; i++) { c.beginPath(); const x = 60 + i * 120; c.moveTo(x, ARR + 30); c.lineTo(x + 30 * Math.sin(i), ARR + 260); c.lineTo(x - 20, ABJ - 40); c.stroke(); }
    if (o.grietas) { c.strokeStyle = ROJO; c.lineWidth = 10; for (let i = 0; i < 4; i++) { const x = 180 + i * 230; c.beginPath(); c.moveTo(x, ARR + 20); c.lineTo(x + 40, ARR + 200); c.lineTo(x - 10, ARR + 380); c.lineTo(x + 30, ARR + 560); c.stroke(); } }
    // base: rocas caidas
    for (let i = 0; i < 9; i++) { const x = 40 + i * 125, r = 60 + 30 * rnd(i); c.fillStyle = i % 2 ? ROCA2 : ROCA; c.beginPath(); c.ellipse(x, ABJ + 40, r, r * .7, rnd(i + 1), 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); }
    rect(-10, ABJ + 80, W + 20, H, seco > .5 ? '#8a7a62' : '#3a88b8', 0);
    // agua cayendo
    const a = 1 - seco; if (a > 0.01) { c.save(); c.globalAlpha = a; c.fillStyle = AGUA; c.fillRect(0, ARR - 10, W, ABJ - ARR + 60); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 8; for (let i = 0; i < 22; i++) { const x = 20 + i * 50, off = ((NOW * 900 + i * 137) % 300); c.beginPath(); c.moveTo(x, ARR + off); c.lineTo(x, ARR + off + 120); c.stroke(); c.beginPath(); c.moveTo(x + 20, ARR + off + 380); c.lineTo(x + 20, ARR + off + 500); c.stroke(); }
      c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(40 + i * 80, ABJ + 40 + 20 * Math.sin(NOW * 6 + i), 50, 0, 7); c.fill(); } c.restore(); } }
  function monedas(n, y0 = ABJ + 120, brillo = 1) { for (let i = 0; i < n; i++) { const x = 30 + rnd(i * 3) * 1020, y = y0 + rnd(i * 7) * 220; c.fillStyle = i % 3 ? ORO : '#c0c0c8'; c.beginPath(); c.ellipse(x, y, 22, 14, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); if (brillo && (NOW * 3 + i) % 4 < .2) { c.fillStyle = '#fff'; c.fillRect(x - 3, y - 18, 6, 12); } } }
  function presa(k) { const w = W * clamp(k); poly([[0, ARR - 120], [w, ARR - 120], [w + 60, ARR - 40], [0, ARR - 40]], '#8a7e6e', 6); for (let i = 0; i < w / 70; i++) { c.fillStyle = ROCA2; c.beginPath(); c.arc(30 + i * 70, ARR - 90 + 15 * rnd(i), 28, 0, 7); c.fill(); } }
  const BS = 3.0, BX = 540, BY = 1760;
  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) + .8]]); };

  // ---------- fotograma 0: Bob ENORME en el lecho SECO al pie de la catarata, con un cubo de monedas; arriba asoma una ola ----------
  const ledger0 = () => [T('FALLS', 'OFF', ROJO), T('WATER', '0', ROJO), T('BOB', 'DOWN THERE', ROJO)];
  const gancho0 = (t, k = 1) => { cielo(); acantilado(1); monedas(30, 1640); const ola = 40 * Math.sin(t * 3); poly([[0, ARR - 40], [W, ARR - 40], [W, ARR - 150 + ola], [W * .5, ARR - 200 - ola], [0, ARR - 130]], AGUA, 6);
    bob(BX, BY, BS, { cara: 'feliz', mira: -.3, manoD: [110, -150 + 20 * Math.sin(t * 8)], codoD: 1, manoT: [-90, -120] }); c.fillStyle = '#8a8a90'; c.fillRect(BX + 130, BY - 380, 130, 120); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(BX + 130, BY - 380, 130, 120); for (let i = 0; i < 6; i++) { c.fillStyle = ORO; c.beginPath(); c.arc(BX + 150 + i * 18, BY - 385, 16, 0, 7); c.fill(); }
    flecha(300, 560, 400, 680, ROJO); etq(250, 520, 'WATER', ROJO, 60); if (k != null) B('SWITCHED OFF?!', '#ffffff'); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1.1); sfx('rio', 0, .6); } gancho0(t); return ledger0(); },
    gancho2(t, lt, d, l) { const k = lt / d; cielo(); acantilado(0); R.rueda(c, 540, 1100, 6, clamp(k / .4), { size: 130, etiqueta: 'MONTHS', desde: lt - .4 * d }); if ((t * 8) % 1 < .12 && k < .4) sfx('tic', t, .4);
      if (k > .5) { R.sello(c, 540, 1380, 'WHY?!', ROJO, (lt - .5 * d) / .4, -.1, 0, 120); if (k < .53) sfx('golpe', t, .8); }
      B('6 MONTHS DRY', ORO); return [T('FALLS', 'AMERICAN', ORO), T('TIME', '6 MONTHS', ORO), T('WHY', '?', ROJO)]; },
    presa(t, lt, d, l) { const k = lt / d; cielo(); acantilado(0); presa(k * 1.1); for (let i = 0; i < 3; i++) { const x = (k * 1.1 * W - 80 - i * 150); if (x > 0) S.dibujar(c, x, ARR - 130, 1.2, { ...ING[i % 2], t: t + i, cara: 'esfuerzo', manoD: [80, -60], codoD: 1 }); }
      if ((t * 3) % 1 < .1) sfx('derrumbe', t, .5); R.rueda(c, 540, 1100, 27000, clamp(k / .6), { prefijo: '~', size: 100, etiqueta: 'TONS OF ROCK', desde: lt - .6 * d });
      etq(540, 1760, 'JUNE 1969 · USA', '#ffffff', 50); B('A WALL OF ROCK', ORO); return [T('YEAR', '1969', ORO), T('ROCK', '~27,000 T', ORO), T('BY', 'US ARMY', ORO)]; },
    seca(t, lt, d, l) { const k = lt / d; cielo(); presa(1); acantilado(clamp(k / .6)); if (k < .05) sfx('rio', t, .4); if (Math.abs(k - .6) < .02) sfx('golpe', t, 1);
      if (k > .6) R.sello(c, 540, 1100, 'SILENCE', '#ffffff', (lt - .6 * d) / .4, -.06, 0, 120); B(k < .6 ? 'THE ROAR STOPS' : 'BONE DRY', k < .6 ? '#ffffff' : ROJO); return [T('WATER', k > .6 ? '0' : 'DROPPING', ROJO), T('NOISE', k > .6 ? 'NONE' : 'FADING', ORO), T('FALLS', 'DRY', ROJO)]; },
    rocas(t, lt, d, l) { const k = lt / d; cielo(); presa(1); const z = 1 + .3 * ease(k); c.save(); c.translate(540, 1300); c.scale(z, z); c.translate(-540, -1300); acantilado(1, { grietas: k > .3 }); c.restore();
      if (Math.abs(k - .3) < .02) sfx('derrumbe', t, 1); if (k > .55) { flecha(300, 1250, 250, 1450, ROJO); etq(300, 1200, 'FALLEN BOULDERS', ROJO, 54); }
      B('CRACKED ROCK', ROJO); return [T('WALL', 'CRACKED', ROJO), T('BASE', 'BOULDERS', ORO), T('RISK', 'COLLAPSE', ROJO)]; },
    respuesta(t, lt, d, l) { const k = lt / d; cielo(); presa(1); acantilado(1, { grietas: 1 }); for (let i = 0; i < 2; i++) { S.dibujar(c, 300 + i * 480, 1740, 1.8, { ...ING[i], t: t + i, cara: 'serio', mira: i ? -.5 : .5, manoD: [90, -160], codoD: 1 }); }
      c.fillStyle = '#f4f0e0'; c.fillRect(380, 1440, 140, 100); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(380, 1440, 140, 100);
      if (k > .35) { R.sello(c, 540, 1150, 'THE ANSWER', VERDE, (lt - .35 * d) / .4, -.06, 0, 100); if (k < .38) sfx('ding', t, 1); }
      B('IS IT CRUMBLING?', ORO); return [T('JOB', 'INSPECT', VERDE), T('QUESTION', 'CRUMBLING?', ORO), T('ANSWER', 'STUDY IT', VERDE)]; },
    bob(t, lt, d, l) { const k = lt / d; cielo(); presa(1); acantilado(1); monedas(Math.floor(20 + 60 * k), 1580); const zz = 1 + .2 * ease(k); c.save(); c.translate(540, 1600); c.scale(zz, zz); c.translate(-540, -1600);
      bob(BX, BY - 40, 2.8, { cara: 'pillo', mira: .2, manoD: [120, -100], manoT: [-120, -100] }); c.restore(); if ((t * 4) % 1 < .1) sfx('clink', t, .5);
      R.rueda(c, 840, 760, 1000, clamp(k / .5), { prefijo: '+', size: 80, etiqueta: 'COINS', desde: lt - .5 * d }); B('COINS!', ORO); return [T('BOB', 'RICH?', ORO), T('COINS', 'THOUSANDS', ORO), T('DAM', 'TEMPORARY', ROJO)]; },
    bob2(t, lt, d, l) { const k = lt / d; cielo(); const hit = .45; const ag = clamp((k - .2) / .3);
      presa(1 - ag); acantilado(1 - ag); monedas(40, 1640); if (Math.abs(k - .2) < .02) { sfx('derrumbe', t, 1); sfx('rio', t, 1); }
      if (k < hit) { bob(BX, BY, BS, { cara: k < .2 ? 'feliz' : 'sorpresa', mira: k < .2 ? .3 : -.2, manoD: [110, -150], codoD: 1 }); etq(540, 820, k < .2 ? 'NOV 25, 1969' : 'DAM REMOVED', k < .2 ? '#ffffff' : ROJO, 60); }
      else { const q = clamp((k - hit) / .2); c.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 10; i++) { c.beginPath(); c.arc(60 + i * 110, 1720 + 30 * Math.sin(t * 9 + i), 80, 0, 7); c.fill(); }
        c.save(); c.translate(BX + q * 220, BY - 150 - 120 * Math.sin(q * 3.1)); c.rotate(q * 5); bob(0, 0, BS * .85, { cara: 'miedo', manoD: [100, -240], manoT: [-100, -240] }); c.restore();
        c.fillStyle = AGUA; c.globalAlpha = .55; c.fillRect(0, 1450, W, 500); c.globalAlpha = 1; }
      if (Math.abs(k - hit) < .015) sfx('golpe', t, 1.4);
      if (k > .68) { const r = (k - .68) / .32; if (r < .05) sfx('campana', t, .6); ghost(BX, 1450, r / .7, 1.8); R.sello(c, 700, 1100, 'RIP BOB', ROJO, r / .15, -.08, 0, 110); }
      B(k < hit ? 'NOBODY TOLD BOB' : 'BOB. RUN.', ROJO); return [T('DAM', k > .2 ? 'GONE' : 'UP', k > .2 ? ROJO : VERDE), T('WATER', k > .2 ? 'BACK' : '0', ROJO), T('BOB', k > .68 ? 'GHOST' : 'DOWN THERE', k > .68 ? '#c9c4ff' : ROJO)]; },
    pregunta(t, lt, d, l) { const k = lt / d; cielo(); acantilado(0); ghost(BX, 1450, .4 + .05 * Math.sin(t * 2), 1.8);
      caja2('WOULD YOU WALK DOWN THERE? YES / NO', 1000, ORO); if (k > .4) sig('TOMORROW: BOB BUYS STONEHENGE'); B('YES OR NO?', '#ffffff');
      return [T('FALLS', 'BACK ON', VERDE), T('BOB', 'GHOST', '#c9c4ff'), T('YOU', '?', ORO)]; },
    final(t, lt, d, l) { return ESC.pregunta(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.5], presa: [], seca: [.6], rocas: [.3], respuesta: [.35], bob: [], bob2: [.2, .45], pregunta: [] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.0; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'NIAGARA', 1, 1.1, '#ffffff'); C.grande(c, 1080, 480, 'TURNED OFF', 1, 1.1, ROJO); c.restore(); c.restore(); c = prev; };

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
