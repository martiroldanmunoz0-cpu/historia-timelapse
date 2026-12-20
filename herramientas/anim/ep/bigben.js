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
  // Short 047 · Big Ben se ajusta con peniques viejos (0,4 s/día cada uno) · reglas 25-30
  // escenas: gancho | gancho2 | pendulo | viento | escaleras | respuesta | bob | bob2 | pregunta (+ final)
  const BOB = { ...S.BOB, cuerpo: '#4a5a3a', cuello: '#e8e2d2', pantalon: true };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const RELOJERO = S.nuevo({ cuerpo: '#3a3a4a', cuello: '#ffffff', gorra: '#2a2a3a', pelo: 'corto', colorPelo: '#8a8a8a', barba: '#9a9a9a', gafas: true, pantalon: true });
  const BRONCE = '#7a5a2a', BRONCE2 = '#a07a3a', PIEDRA = '#d8c89a';
  function interior(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a2218'); g.addColorStop(1, '#4a3a28'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 4; for (let y = 0; y < H; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (let x = (y / 90 % 2) * 90; x < W; x += 180) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 90); c.stroke(); } }
    for (let i = 0; i < 3; i++) { rect(60 + i * 360, 520, 240, 420, '#1a2a3a', 6); c.strokeStyle = '#3a3a3a'; c.lineWidth = 8; c.beginPath(); c.moveTo(180 + i * 360, 520); c.lineTo(180 + i * 360, 940); c.moveTo(60 + i * 360, 730); c.lineTo(300 + i * 360, 730); c.stroke(); }
    rect(0, 0, W, 90, '#3a2a1a', 6); c.fillStyle = '#5a4a3a'; c.fillRect(0, 1700, W, H - 1700); }
  function campana(x, y, s, sw = 0) { c.save(); c.translate(x, y); c.rotate(sw); c.scale(s, s); rect(-40, -330, 80, 60, '#3a3a3a', 6);
    poly([[-150, -280], [150, -280], [190, -120], [230, 60], [300, 140], [-300, 140], [-230, 60], [-190, -120]], BRONCE, 8); poly([[-120, -260], [-60, -260], [-110, 100], [-200, 100]], BRONCE2, 0);
    c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 6; c.beginPath(); c.moveTo(-250, 90); c.lineTo(250, 90); c.stroke(); c.restore(); }
  function martillo(x, y, s, ang) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); c.fillStyle = '#5a5a5a'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(-12, 0, 24, 300); c.strokeRect(-12, 0, 24, 300); rect(-60, 280, 120, 90, '#3a3a3a', 6); c.restore(); }
  function moneda(x, y, r, rot = 0) { c.save(); c.translate(x, y); c.scale(Math.cos(rot), 1); circ(0, 0, r, '#b87333', Math.max(3, r / 8)); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = r / 10; c.beginPath(); c.arc(0, 0, r * .75, 0, 7); c.stroke(); c.fillStyle = 'rgba(255,230,180,.5)'; c.beginPath(); c.arc(-r * .3, -r * .3, r * .25, 0, 7); c.fill(); c.restore(); }
  function esfera(x, y, r, t, vel = 1) { circ(x, y, r + 30, '#c8a040', 8); circ(x, y, r, '#f4efe0', 6); c.fillStyle = INK; c.font = `900 ${r * .2}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle';
    const N = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 - 1.571; c.fillText(N[i], x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78); }
    const m = t * vel * .5, hh = m / 12; c.strokeStyle = INK; c.lineCap = 'round'; c.lineWidth = r * .07; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(hh - 1.571) * r * .45, y + Math.sin(hh - 1.571) * r * .45); c.stroke();
    c.lineWidth = r * .045; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(m - 1.571) * r * .7, y + Math.sin(m - 1.571) * r * .7); c.stroke(); circ(x, y, r * .06, INK, 0); }
  function pendulo(x, y, L, ang, pennies = 0, s = 1) { c.save(); c.translate(x, y); c.rotate(ang); c.strokeStyle = '#6a6a6a'; c.lineWidth = 16 * s; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, L); c.stroke();
    rect(-70 * s, L * .3, 140 * s, 20 * s, '#8a8a8a', 4); for (let i = 0; i < pennies; i++) moneda(-45 * s + (i % 4) * 30 * s, L * .3 - 16 * s - Math.floor(i / 4) * 26 * s, 16 * s, 0);
    circ(0, L, 110 * s, '#5a5a5a', 7); circ(0, L, 70 * s, '#7a7a7a', 0); c.restore(); }
  const BS = 2.9, BX = 300, BY = 1700;
  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('respuesta')) - .15], [ini(esc('respuesta')) + .3, ini(esc('bob2')) + .4]]); };

  // ---------- fotograma 0: Bob ENORME junto a la campana con las manos llenas de peniques; el martillo ya baja ----------
  const ledger0 = () => [T('CLOCK', 'BIG BEN', ORO), T('FIXED WITH', 'PENNIES', ORO), T('BOB', 'NEXT TO BELL', ROJO)];
  const gancho0 = (t, k = 1) => { interior(t); const sw = .03 * Math.sin(t * 5); campana(700, 1160, 1.25, sw); const ma = -.35 + .5 * ease((t * .8) % 1); martillo(900, 380, 1.3, ma);
    bob(BX, BY, BS, { cara: 'contento', mira: .5, manoD: [60, -130], manoT: [30, -120], codoD: 1, codoT: 1 }); for (let i = 0; i < 6; i++) moneda(BX + 60 + (i % 3) * 30, BY - 130 * BS * .62 - 20 - Math.floor(i / 3) * 24, 24, t * 3 + i);
    for (let i = 0; i < 3; i++) { const q = ((t * 1.2 + i * .33) % 1); moneda(BX + 120 + i * 30, lerp(BY - 300, BY - 20, q), 20, t * 9 + i); }
    flecha(960, 980, 860, 880, ROJO); if (k != null) B('1 PENNY. HOW?', '#ffffff'); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('campana', 0, .9); sfx('golpe', 0, 1); } if ((t * 1.2) % 1 < .05) sfx('clink', t, .5); gancho0(t); return ledger0(); },
    gancho2(t, lt, d, l) { const k = lt / d; c.fillStyle = '#1a2a44'; c.fillRect(0, 0, W, H); esfera(540, 1050, 380, t * (k > .4 ? 40 : 2), 1); moneda(540, 1050 - 520 + Math.sin(t * 3) * 20, 90, t * 4);
      if (k > .4) { R.sello(c, 540, 1300, 'WRONG TIME', ROJO, (lt - .4 * d) / .4, -.1, 0, 90); if (k < .43) sfx('rayado', t, 1); }
      B('HOW?', ORO); return [T('COIN', '1 PENNY', ORO), T('CLOCK', 'WRONG?', ROJO), T('HOW', '?', ORO)]; },
    pendulo(t, lt, d, l) { const k = lt / d; c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, W, H); rect(260, 560, 560, 1200, PIEDRA, 7); rect(300, 600, 480, 1120, '#2a2218', 5);
      const a = .22 * Math.sin(t * Math.PI); pendulo(540, 640, 900, a, 6, 1.1); if (Math.abs(Math.sin(t * Math.PI)) > .995) sfx('tic', t, .7);
      etq(880, 1100, '~4 M', ORO, 80, .08); R.rueda(c, 540, 1560, 1859, clamp(k / .5), { año: true, size: 90, etiqueta: 'SINCE', desde: lt - .5 * d });
      B('TICK… TOCK', '#ffffff'); return [T('PENDULUM', '~3.9 M', ORO), T('BEAT', '2 S', ORO), T('SINCE', '1859', ORO)]; },
    viento(t, lt, d, l) { const k = lt / d; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7a9ab8'); g.addColorStop(1, '#c8d4de'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      rect(190, 600, 700, H, PIEDRA, 7); esfera(540, 1050, 300, t * (1 + 6 * Math.sin(t * 2.2)), 1);
      c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 8; c.lineCap = 'round'; for (let i = 0; i < 6; i++) { const x = ((t * 700 + i * 260) % 1500) - 300, y = 640 + i * 180; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 90, y - 30, x + 180, y); c.stroke(); }
      const f = Math.sin(t * 2.2) > 0; etq(540, 1500, f ? 'FAST' : 'SLOW', f ? ROJO : '#8ac8ff', 110, f ? -.06 : .06); if ((t * 2.2 / Math.PI) % 1 < .05) sfx('whoosh', t, .6);
      B('HEAT · COLD · WIND', '#ffffff'); return [T('HEAT', 'FAST', ROJO), T('COLD', 'SLOW', '#8ac8ff'), T('WIND', 'BOTH', ORO)]; },
    escaleras(t, lt, d, l) { const k = lt / d; interior(t); for (let i = 0; i < 14; i++) { const y = 1750 - i * 90, x = 540 + Math.sin(i * .9 + k * 2) * 300; rect(x - 130, y, 260, 34, '#8a7a5a', 5); }
      const i0 = k * 10, y = 1750 - i0 * 90, x = 540 + Math.sin(i0 * .9 + k * 2) * 300; S.dibujar(c, x, y, 1.8, { ...RELOJERO, t, cara: 'cansado', anda: t * 2, manoD: [50, -110], codoD: 1 });
      if ((t * 4) % 1 < .1) sfx('clink', t, .4); for (let j = 0; j < 3; j++) moneda(x + 60, y - 150 + j * 20 + Math.sin(t * 9 + j) * 10, 18, t * 5 + j);
      R.rueda(c, 540, 600, 334, clamp(k / .6), { size: 100, etiqueta: 'STEPS', desde: lt - .6 * d }); if ((t * 10) % 1 < .12 && k < .6) sfx('tic', t, .3);
      B('POCKETS FULL', ORO); return [T('STEPS', '334', ORO), T('TOOL', 'COINS', ORO), T('LIFT', 'NONE', ROJO)]; },
    respuesta(t, lt, d, l) { const k = lt / d; interior(t); const a = .12 * Math.sin(t * Math.PI); const n = Math.min(4, Math.floor(k / .2)); pendulo(540, 150, 1350, a, n, 2.2);
      const q = (k % .2) / .2; if (n < 4) { moneda(540 - Math.sin(a) * 405 - 99 + n * 66, lerp(-60, 520, q), 35, t * 8); if (q > .95) sfx('clink', t, .9); }
      etq(540, 1150, `+${(n * .4).toFixed(1)} S / DAY`, ORO, 110, -.04); B('EACH PENNY: 0.4 S', ORO); return [T('1 PENNY', '0.4 S/DAY', ORO), T('ON', 'PENDULUM', ORO), T('SOURCE', 'PARLIAMENT', VERDE)]; },
    bob(t, lt, d, l) { const k = lt / d; interior(t); campana(760, 1150, 1.0); bob(320, 1700, 3.1, { cara: 'orgulloso', mira: .4, manoD: [120, -260], codoD: 1, manoT: [60, -240], codoT: 1 });
      rect(330, 760, 180, 200, '#8a6a3a', 6); etq(420, 860, '£', ORO, 90, 0); for (let i = 0; i < 10; i++) moneda(480 + rnd(i) * 160, lerp(900, 1500, ((t * 1.5 + rnd(i + 2)) % 1)), 22, t * 7 + i); if ((t * 6) % 1 < .1) sfx('clink', t, .5);
      R.rueda(c, 540, 600, 500, clamp(k / .5), { prefijo: '+', size: 120, etiqueta: 'PENNIES', desde: lt - .5 * d }); if ((t * 10) % 1 < .12 && k < .5) sfx('tic', t, .4);
      if (k > .55) etq(760, 1400, '~3 MIN/DAY FAST', ROJO, 64, -.05); B('JUST TO BE SAFE', ROJO); return [T('BOB ADDS', '500', ROJO), T('CLOCK', '~3 MIN FAST', ROJO), T('BELL', 'SOON', ROJO)]; },
    bob2(t, lt, d, l) { const k = lt / d; interior(t); const hit = .3; const ma = k < hit ? lerp(-.6, .15, ease(k / hit)) : .15 - .3 * Math.exp(-(k - hit) * 12);
      c.save(); if (k > hit && k < hit + .25) temblor(1, 40); campana(700, 1160, 1.25, k > hit ? .05 * Math.sin(t * 20) * Math.exp(-(k - hit) * 4) : 0); martillo(900, 380, 1.3, ma);
      if (k < hit) { bob(BX, BY, BS, { cara: k < .15 ? 'contento' : 'sorpresa', mira: .6 }); }
      else { const q = clamp((k - hit) / .25); c.save(); c.translate(lerp(BX, -150, q), BY - Math.sin(q * 3.14) * 600); c.rotate(-q * 5); bob(0, 0, BS, { cara: 'muerto' }); c.restore(); }
      if (k > hit) for (let i = 0; i < 4; i++) { const r = ((k - hit) * 3 + i * .25) % 1; c.strokeStyle = `rgba(255,210,90,${1 - r})`; c.lineWidth = 12; c.beginPath(); c.arc(700, 1160, 200 + r * 700, 0, 7); c.stroke(); } c.restore();
      if (Math.abs(k - hit) < .015) { sfx('campana', t, 1.6); sfx('golpe', t, 1.4); } if (k > hit && k < hit + .2) etq(540, 900, 'BONG!', ORO, 170, -.1);
      if (k > .62) { const r = (k - .62) / .38; ghost(300, 1500, r / .7, 1.8); R.sello(c, 640, 1250, 'RIP BOB', ROJO, r / .15, -.08, 0, 110); }
      B(k < hit ? 'BIG BEN RANG EARLY' : 'BONG', ROJO); return [T('CLOCK', 'EARLY', ROJO), T('BELL', '~13.7 T', ORO), T('BOB', k > .62 ? 'GHOST' : 'NEXT TO IT', k > .62 ? '#c9c4ff' : ROJO)]; },
    pregunta(t, lt, d, l) { const k = lt / d; c.fillStyle = '#1a2a44'; c.fillRect(0, 0, W, H); esfera(540, 1250, 330, t * 2, 1); ghost(540, 1450, .4 + .05 * Math.sin(t * 2), 1.6);
      caja2('WOULD YOU TRUST IT? YES / NO', 760, ORO); if (k > .4) sig('TOMORROW: BOB VS. ANOTHER FAMOUS PLACE'); B('YES OR NO?', '#ffffff');
      return [T('1 PENNY', '0.4 S/DAY', ORO), T('BOB', '500 PENNIES', ROJO), T('YOU', '?', ORO)]; },
    final(t, lt, d, l) { return ESC.pregunta(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.4], pendulo: [], viento: [], escaleras: [], respuesta: [], bob: [.55], bob2: [.3], pregunta: [] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = .4; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -760); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'BIG BEN RUNS', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'ON PENNIES', 1, 1.1, ORO); c.restore(); c.restore(); c = prev; };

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
