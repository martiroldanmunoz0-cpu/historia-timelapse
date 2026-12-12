// Largo L03 · Serie "Bob wakes up in…" · Episodio 2: Pompeya, 79 d. C. 16:9, 1920x1080.
// Bob vive el último día de Pompeya hora a hora (06:00 → 07:00 del día siguiente). Escenas ORIGINALES de este episodio.
// El Ledger lleva la HORA y la cuenta atrás hasta la erupción (13:00).
(function () {
  const cv = document.getElementById('c'), W = cv.width, H = cv.height, S = Stickman, C = Capa, R = Recompensas;
  const c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', ORO = R.ORO, ROJO = R.ROJO, VERDE = R.VERDE, G = 880;
  const OCRE = '#d9a35a', ROJOP = '#a8362a', CREMA = '#e8dcc0', TEJA = '#b5562e', PIEDRA = '#8f8a80', POMEZ = '#cfc8b8';
  let TXT = null; const grande = (txt, y = 290, sc = 1, col = ORO, a = 1) => (y = Math.max(y, 290), TXT) ? TXT.push([txt, y, sc, col, a]) : C.grande(c, W, y, txt, a, sc * .8, col);
  const etq = (x, y, txt, col = '#fff', sz = 44, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.font = `900 ${sz}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = sz / 5; c.strokeStyle = INK; c.strokeText(txt, 0, 0); c.fillStyle = col; c.fillText(txt, 0, 0); c.restore(); };

  // ---------- reparto (Pompeya, 79 d. C.) ----------
  const BOB = { ...S.BOB, cuerpo: '#d9c9a0', cuello: '#c9b48a', cinto: '#7a4a2a' };
  const PJ = {
    'GARUM SELLER': { nombre: 'GARUM SELLER · THE FORUM', color: '#9ad0ff', ropa: S.nuevo({ cuerpo: '#6a7a8a', cuello: '#d8d0c0', cinto: '#4a3020', pelo: 'calvo', barba: '#3a2a1a', manchas: true }) },
    CORNELIA: { nombre: 'CORNELIA · NEXT DOOR', color: '#ffb3d0', ropa: S.nuevo({ cuerpo: '#8a4a6a', cuello: '#efe6d2', pelo: 'mono', colorPelo: '#3a2414' }) },
  };
  const VEN = PJ['GARUM SELLER'].ropa, COR = PJ.CORNELIA.ropa;
  const GENTE = [0, 1, 2, 3, 4].map(i => S.nuevo({ cuerpo: ['#b85a3a', '#e8e0d0', '#5a7a4a', '#c9a46a', '#7a4a6a'][i], cuello: '#e0d8c8', cinto: '#5a3a20', pelo: ['corto', 'mono', 'lado', 'calvo', 'corto'][i], colorPelo: ['#3a2414', '#1a1a1a', '#6b3e1f', '#555', '#2a1a10'][i], laurel: i === 3 }));
  const PLINIO = S.nuevo({ cuerpo: '#c9282d', cuello: '#e8dcc0', casco: true, pelo: 'calvo' });
  const SOBRINO = S.nuevo({ cuerpo: '#efe6d2', cuello: '#c9b48a', pelo: 'despeinado', colorPelo: '#3a2414' });
  const FIOR = S.nuevo({ cuerpo: '#2a2a30', cuello: '#efe6d2', pelo: 'corto', colorPelo: '#555', barba: '#666', chistera: true });

  // ---------- sonido ----------
  let TL = null, NOW = 0; const SFX = [], vistos = new Set(); window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  const ini = l => l.inicio - .05, esc = n => TL.lineas.find(l => l.escena === n);
  window.setTimeline = tl => { TL = tl;
    R.musica(sfx, [[0, ini(esc('una')) - .3], [ini(esc('columna')), ini(esc('bob2'))], [ini(esc('cierre')) + 1, tl.total + .2]], .32);
    sfx('ciudad', ini(esc('calle')), .18, ini(esc('una')) - ini(esc('calle')));
    sfx('lluvia', ini(esc('piedras')), .35, ini(esc('herculano')) - ini(esc('piedras'))); sfx('viento', ini(esc('viento')), .5, 4);
    sfx('gritos', ini(esc('huyen')), .4, 4); sfx('fuego', ini(esc('flujo')), .5, ini(esc('herculano2')) - ini(esc('flujo'))); };
  const T = (k, v, color) => ({ k, v, color });
  const hhmm = m => { m = ((Math.floor(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const ERUP = 13 * 60;
  const reloj = (min, extra) => { const f = [T('POMPEII', min >= 1440 ? 'AD 79 · DAY 2' : 'AD 79 · DAY 1'), T('TIME', hhmm(min), '#ffffff')];
    f.push(min < ERUP ? T('ERUPTION IN', hhmm(ERUP - min), ROJO) : T('VESUVIUS', 'ERUPTING', ROJO)); if (extra) f.push(extra); return f; };

  // ---------- piezas de dibujo ----------
  function cielo(o = {}) { const g = c.createLinearGradient(0, 0, 0, G);
    const [a, b] = o.noche ? ['#0b0f22', '#25203a'] : o.ceniza ? ['#1e1a18', '#5a4a3a'] : o.alba ? ['#3a3a5a', '#e8a07a'] : o.tarde ? ['#7ab0e0', '#ffe2b0'] : ['#7fb8ea', '#f2ead2'];
    g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, G);
    if (o.noche) for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${.3 + .5 * rnd(i)})`; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * 500, 2, 2); } }
  function puff(x, y, r, col) { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; c.moveTo(x + Math.cos(a) * r * .55 + r * .6, y + Math.sin(a) * r * .4); c.arc(x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .4, r * .6, 0, 7); } c.fill(); }
  // Vesubio: cono ancho con viñedos; o.erup 0..1 hace crecer la columna en forma de pino
  function vesubio(x, y, s, t, o = {}) { const top = y - 430 * s;
    c.save(); c.beginPath(); c.moveTo(x - 760 * s, y); c.quadraticCurveTo(x - 330 * s, y - 220 * s, x - 150 * s, top); c.lineTo(x + 150 * s, top); c.quadraticCurveTo(x + 330 * s, y - 220 * s, x + 760 * s, y); c.closePath();
    c.fillStyle = o.gris ? '#5a5450' : o.noche ? '#1e2a1e' : '#5f8a3a'; c.fill(); c.lineWidth = 4; c.strokeStyle = 'rgba(29,27,38,.5)'; c.stroke(); c.clip();
    if (!o.gris) { c.fillStyle = o.noche ? 'rgba(10,20,10,.6)' : '#3f6a2a'; for (let r = 0; r < 9; r++) for (let i = 0; i < 40; i++) { const yy = y - 20 * s - r * 26 * s, xx = x - 740 * s + i * 38 * s + (r % 2) * 19 * s; c.beginPath(); c.arc(xx, yy, 6 * s, 0, 7); c.fill(); } }
    c.fillStyle = 'rgba(255,255,255,.08)'; c.beginPath(); c.moveTo(x - 150 * s, top); c.lineTo(x - 60 * s, top); c.lineTo(x - 420 * s, y); c.lineTo(x - 700 * s, y); c.fill(); c.restore();
    if (o.brilla) { const g = c.createRadialGradient(x, top, 10, x, top, 200 * s); g.addColorStop(0, 'rgba(255,120,40,.9)'); g.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = g; c.fillRect(x - 220 * s, top - 220 * s, 440 * s, 440 * s); }
    const k = o.erup || 0; if (k > 0) { const hT = Math.min(top - 10, 900 * s * ease(k) + 60), yT = top - hT * 1; // tronco
      for (let i = 0; i < 18; i++) { const f = i / 17, yy = lerp(top, top - hT, f), w = (40 + f * 60) * s; puff(x + Math.sin(t * 2 + i) * 12 * s, yy, w + 20 * s, i % 2 ? '#6a5e56' : '#7a6e64'); }
      const um = ease(clamp((k - .35) / .65)); if (um > 0) for (let i = 0; i < 14; i++) { const a = (i / 13 - .5), ux = x + a * 900 * s * um + (o.viento || 0) * 400 * s * um * (a + .6), uy = top - hT + Math.abs(a) * 80 * s * um; puff(ux, uy, (90 + 40 * rnd(i)) * s * (.4 + .6 * um), i % 2 ? '#5a4e48' : '#6e625a'); }
      c.fillStyle = 'rgba(255,140,60,.5)'; c.beginPath(); c.ellipse(x, top, 120 * s, 30 * s, 0, 0, 7); c.fill(); } }
  // fila de casas pompeyanas: revoco rojo/ocre, tejas, tiendas con persianas
  function casas(t, o = {}) { const y0 = o.y0 || 420;
    for (let i = -1; i < 6; i++) { const x = i * 400 + (o.off || 0), col = [ROJOP, OCRE, CREMA][((i % 3) + 3) % 3];
      c.fillStyle = col; c.fillRect(x, y0, 400, G - y0); c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(x, G - 150, 400, 150);
      c.fillStyle = TEJA; c.beginPath(); c.moveTo(x - 20, y0); c.lineTo(x + 200, y0 - 70); c.lineTo(x + 420, y0); c.closePath(); c.fill(); c.strokeStyle = 'rgba(80,30,10,.5)'; c.lineWidth = 3; for (let j = 0; j < 10; j++) { c.beginPath(); c.moveTo(x + j * 44, y0 - (j < 5 ? j : 10 - j) * 14); c.lineTo(x + j * 44, y0); c.stroke(); }
      c.fillStyle = '#2a1a12'; c.fillRect(x + 40, y0 + 60, 50, 40); c.fillRect(x + 300, y0 + 60, 50, 40);
      if (i % 2) { c.fillStyle = '#5a3a22'; c.fillRect(x + 60, G - 280, 280, 280); c.strokeStyle = '#3a2414'; c.lineWidth = 4; for (let j = 1; j < 7; j++) { c.beginPath(); c.moveTo(x + 60 + j * 40, G - 280); c.lineTo(x + 60 + j * 40, G); c.stroke(); } }
      else { c.fillStyle = '#2a1a12'; c.beginPath(); c.moveTo(x + 150, G); c.lineTo(x + 150, G - 230); c.arc(x + 200, G - 230, 50, Math.PI, 0); c.lineTo(x + 250, G); c.fill(); }
      if (o.grafiti) { c.fillStyle = 'rgba(150,20,20,.85)'; c.font = '900 26px Inter'; c.textAlign = 'center'; c.fillText(['VOTE POLYBIUS', 'C · IVLIVM', 'AED · O · V · F', 'HELLO'][((i % 4) + 4) % 4], x + 200, y0 + 160); } }
    if (o.pomez) { const h = o.pomez; c.fillStyle = POMEZ; c.beginPath(); c.moveTo(0, G); for (let x = 0; x <= W; x += 40) c.lineTo(x, G - h + Math.sin(x * .05) * 10 + rnd(x) * 12); c.lineTo(W, G); c.fill(); } }
  // calzada romana con piedras de paso y rodadas
  function calzada(o = {}) { c.fillStyle = '#9a948a'; c.fillRect(0, G, W, H - G); c.fillStyle = '#7a746a'; c.fillRect(0, G + 40, W, H - G - 40);
    c.strokeStyle = 'rgba(40,36,30,.35)'; c.lineWidth = 3; for (let i = 0; i < 40; i++) { const x = rnd(i) * W, y = G + 50 + rnd(i + 3) * 150; c.beginPath(); c.ellipse(x, y, 60, 20, 0, 0, 7); c.stroke(); }
    if (o.piedras !== false) { c.fillStyle = '#b8b2a6'; c.strokeStyle = INK; c.lineWidth = 3; for (const sx of (o.px || [860, 960, 1060])) { c.beginPath(); c.ellipse(sx, G + 110, 40, 26, 0, 0, 7); c.fill(); c.stroke(); } }
    if (o.barro) { c.fillStyle = 'rgba(90,60,30,.55)'; c.fillRect(0, G + 120, W, 80); } }
  function lapilli(t, n = 80, sp = 1) { for (let i = 0; i < n; i++) { const f = (t * (.6 + rnd(i) * .5) * sp + rnd(i + 7)) % 1, x = rnd(i + 2) * W + Math.sin(i) * 20, y = -20 + f * (G + 60); c.fillStyle = i % 3 ? POMEZ : '#9a9286'; c.beginPath(); c.arc(x, y, 4 + rnd(i + 4) * 7, 0, 7); c.fill(); } }
  function pan(x, y, s = 1, carb = false) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = carb ? '#2a1a12' : '#c98a3a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 0, 70, 40, 0, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = carb ? '#4a3020' : '#8a5a20'; c.lineWidth = 4; for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI; c.beginPath(); c.moveTo(Math.cos(a) * 64, Math.sin(a) * 35); c.lineTo(-Math.cos(a) * 64, -Math.sin(a) * 35); c.stroke(); }
    if (!carb) { c.fillStyle = 'rgba(255,240,200,.4)'; c.beginPath(); c.ellipse(-20, -14, 26, 10, -.2, 0, 7); c.fill(); } c.restore(); }
  function horno(x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#9a5a3a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-200, 0); c.lineTo(-200, -160); c.arc(0, -160, 200, Math.PI, 0); c.lineTo(200, 0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(60,20,10,.35)'; c.lineWidth = 3; for (let r = 0; r < 5; r++) { c.beginPath(); c.arc(0, -160, 200 - r * 2 - 40 * (r % 2), Math.PI, 0); c.stroke(); }
    c.fillStyle = '#1a0e0a'; c.beginPath(); c.moveTo(-90, -20); c.lineTo(-90, -120); c.arc(0, -120, 90, Math.PI, 0); c.lineTo(90, -20); c.closePath(); c.fill();
    if (o.fuego) { const g = c.createRadialGradient(0, -60, 10, 0, -60, 100); g.addColorStop(0, `rgba(255,180,60,${.7 + .2 * Math.sin(t * 9)})`); g.addColorStop(1, 'rgba(255,80,20,0)'); c.fillStyle = g; c.fillRect(-90, -210, 180, 190); }
    if (o.panes) for (let i = 0; i < o.panes; i++) pan(-50 + (i % 3) * 50, -40 - Math.floor(i / 3) * 30, .45, o.carb);
    c.fillStyle = '#b8b2a6'; c.fillRect(-220, -20, 440, 26); c.strokeRect(-220, -20, 440, 26); c.restore(); }
  function molino(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#4a4a4e'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-110, -40, 220, 40); c.strokeRect(-110, -40, 220, 40);
    c.fillStyle = '#5a5a5e'; c.beginPath(); c.moveTo(-90, -40); c.lineTo(0, -170); c.lineTo(90, -40); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#6a6a6e'; c.beginPath(); c.moveTo(-80, -280); c.lineTo(0, -170); c.lineTo(80, -280); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-80, -100); c.lineTo(0, -170); c.lineTo(80, -100); c.closePath(); c.fill(); c.stroke();
    const a = t * 1.2; c.strokeStyle = '#6a4a2a'; c.lineWidth = 12; c.beginPath(); c.moveTo(-Math.cos(a) * 160, -175 + Math.sin(a) * 12); c.lineTo(Math.cos(a) * 160, -175 - Math.sin(a) * 12); c.stroke(); c.restore(); }
  function burro(x, y, s, t, dir = 1) { c.save(); c.translate(x, y); c.scale(s * dir, s); c.fillStyle = '#8a8580'; c.strokeStyle = INK; c.lineWidth = 4;
    for (const lx of [-50, -30, 40, 60]) { const sw = Math.sin(t * 6 + lx) * 10; c.beginPath(); c.moveTo(lx, -60); c.lineTo(lx + sw, 0); c.stroke(); }
    c.beginPath(); c.ellipse(0, -80, 80, 36, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(60, -100); c.lineTo(100, -150); c.lineTo(140, -120); c.lineTo(80, -80); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(100, -170, 8, 26, -.3, 0, 7); c.ellipse(118, -166, 8, 26, .2, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(112, -132, 4, 0, 7); c.fill(); c.restore(); }
  function columnas(x0, n, sp, yb, h, col = '#efe6d2') { for (let i = 0; i < n; i++) { const x = x0 + i * sp; c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(x - 26, yb - h, 52, h); c.strokeRect(x - 26, yb - h, 52, h); c.fillRect(x - 38, yb - h - 18, 76, 18); c.strokeRect(x - 38, yb - h - 18, 76, 18);
    c.strokeStyle = 'rgba(29,27,38,.25)'; for (const d of [-12, 0, 12]) { c.beginPath(); c.moveTo(x + d, yb - h); c.lineTo(x + d, yb); c.stroke(); } } }
  function anfora(x, y, s = 1, rot = 0, col = '#c97a4a') { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-14, -150); c.lineTo(14, -150); c.lineTo(16, -120); c.quadraticCurveTo(60, -100, 50, -40); c.quadraticCurveTo(30, 10, 0, 30); c.quadraticCurveTo(-30, 10, -50, -40); c.quadraticCurveTo(-60, -100, -16, -120); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-14, -140); c.quadraticCurveTo(-46, -140, -40, -104); c.moveTo(14, -140); c.quadraticCurveTo(46, -140, 40, -104); c.stroke(); c.restore(); }
  function pez(x, y, s = 1, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#8aa0b0'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 40, 16, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-36, 0); c.lineTo(-60, -16); c.lineTo(-60, 16); c.closePath(); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(24, -4, 3, 0, 7); c.fill(); c.restore(); }
  function hedor(x, y, t, col = '120,160,60') { for (let i = 0; i < 4; i++) { const f = (t * .7 + i / 4) % 1; c.strokeStyle = `rgba(${col},${.9 * (1 - f)})`; c.lineWidth = 6; c.beginPath(); for (let j = 0; j < 12; j++) { const yy = y - f * 160 - j * 8, xx = x + (i - 1.5) * 40 + Math.sin(j * .9 + t * 4) * 12; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } }
  function mostrador(x, y, s = 1, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e8dcc0'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-380, -200, 760, 200); c.strokeRect(-380, -200, 760, 200);
    c.fillStyle = '#c9a46a'; c.fillRect(-390, -220, 780, 24); c.strokeRect(-390, -220, 780, 24); c.fillStyle = '#3a2418'; for (const dx of [-240, -40, 160]) { c.beginPath(); c.ellipse(dx, -208, 48, 10, 0, 0, 7); c.fill(); }
    if (o.pintura) { // patos y gallo pintados
      c.fillStyle = '#e8c070'; c.fillRect(-350, -180, 700, 160); c.strokeRect(-350, -180, 700, 160);
      for (const dx of [-240, -140]) { c.save(); c.translate(dx + 20, -90); c.fillStyle = '#5a7a6a'; c.beginPath(); c.ellipse(0, 0, 50, 22, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#2a6a5a'; c.beginPath(); c.arc(46, 0, 16, 0, 7); c.fill(); c.stroke(); c.fillStyle = ORO; c.beginPath(); c.moveTo(60, -4); c.lineTo(78, 0); c.lineTo(60, 4); c.fill(); c.restore(); }
      c.save(); c.translate(120, -80); c.fillStyle = '#c94a2a'; c.beginPath(); c.ellipse(0, 0, 50, 34, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(44, -36, 18, 0, 7); c.fill(); c.stroke(); c.fillStyle = ROJO; c.beginPath(); c.moveTo(36, -54); c.lineTo(44, -74); c.lineTo(54, -54); c.fill(); c.fillStyle = '#2a2a6a'; c.beginPath(); c.moveTo(-44, -10); c.quadraticCurveTo(-100, -70, -70, 10); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-10, 30); c.lineTo(-10, 60); c.moveTo(10, 30); c.lineTo(10, 60); c.stroke(); c.restore();
      c.fillStyle = '#4a7a3a'; c.beginPath(); c.arc(280, -100, 40, 0, 7); c.fill(); c.stroke(); }
    else { c.fillStyle = ROJOP; for (let i = 0; i < 4; i++) c.fillRect(-340 + i * 180, -150, 120, 100); }
    c.restore(); }
  function perroMosaico(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#f2ece0'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(-300, -200, 600, 400); c.strokeRect(-300, -200, 600, 400);
    c.strokeStyle = 'rgba(29,27,38,.08)'; c.lineWidth = 1; for (let i = -300; i < 300; i += 14) { c.beginPath(); c.moveTo(i, -200); c.lineTo(i, 200); c.stroke(); } for (let j = -200; j < 200; j += 14) { c.beginPath(); c.moveTo(-300, j); c.lineTo(300, j); c.stroke(); }
    c.fillStyle = '#1a1a1e'; c.beginPath(); c.ellipse(-20, 0, 150, 50, -.05, 0, 7); c.fill(); for (const [lx, ly, a] of [[-130, 40, .5], [-100, 40, -.2], [80, 40, .4], [110, 40, -.4]]) { c.save(); c.translate(lx, ly); c.rotate(a); c.fillRect(-10, 0, 20, 90); c.restore(); }
    c.beginPath(); c.moveTo(110, -30); c.lineTo(190, -90); c.lineTo(250, -60); c.lineTo(240, -20); c.lineTo(150, 10); c.fill(); c.beginPath(); c.moveTo(180, -86); c.lineTo(170, -130); c.lineTo(200, -96); c.fill(); c.beginPath(); c.moveTo(-160, -20); c.quadraticCurveTo(-250, -100, -220, -140); c.lineWidth = 14; c.strokeStyle = '#1a1a1e'; c.stroke();
    c.fillStyle = '#c94a2a'; c.beginPath(); c.arc(130, -20, 12, 0, 7); c.fill(); c.fillStyle = '#fff'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(200 + i * 12, -40); c.lineTo(206 + i * 12, -24); c.lineTo(212 + i * 12, -40); c.fill(); }
    c.fillStyle = INK; c.font = '900 64px Inter'; c.textAlign = 'center'; c.fillText('CAVE CANEM', 0, 170); c.restore(); }
  function barco(x, y, s, t, o = {}) { c.save(); c.translate(x, y + Math.sin(t * 2) * 6); c.scale(s * (o.dir || 1), s); c.strokeStyle = INK; c.lineWidth = 5;
    c.strokeStyle = '#4a3020'; c.lineWidth = 5; for (let i = 0; i < 9; i++) { const a = Math.sin(t * 4 + i * .3) * .3; c.beginPath(); c.moveTo(-200 + i * 50, -10); c.lineTo(-200 + i * 50 - 40 * Math.sin(a), 60); c.stroke(); }
    c.fillStyle = '#6a3e22'; c.strokeStyle = INK; c.beginPath(); c.moveTo(-300, -40); c.lineTo(300, -40); c.lineTo(340, -90); c.lineTo(260, 20); c.lineTo(-260, 20); c.quadraticCurveTo(-320, 0, -340, -70); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = ROJOP; c.fillRect(-260, -30, 520, 14); c.fillStyle = '#5a3a22'; c.fillRect(-6, -320, 12, 280); c.fillStyle = '#efe6d2'; c.beginPath(); c.moveTo(-140, -300); c.lineTo(140, -300); c.quadraticCurveTo(160, -180, 120, -100); c.lineTo(-120, -100); c.quadraticCurveTo(-160, -180, -140, -300); c.fill(); c.stroke(); c.restore(); }
  function mapaBahia(t, k, o = {}) { c.fillStyle = '#4a7aa0'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#c9b88a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, H); c.lineTo(1500, H); c.bezierCurveTo(1300, 900, 1250, 820, 1100, 760); c.bezierCurveTo(900, 700, 760, 520, 560, 470); c.bezierCurveTo(380, 430, 260, 520, 200, 470); c.bezierCurveTo(150, 430, 100, 520, 0, 520); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#7a6a4a'; c.beginPath(); c.moveTo(780, 470); c.lineTo(880, 330); c.lineTo(980, 470); c.closePath(); c.fill(); c.stroke(); etq(880, 300, 'VESUVIUS', '#fff', 34);
    const pt = (x, y, n, col = INK) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); etq(x, y + 42, n, col === INK ? '#fff' : col, 30); };
    pt(1100, 700, 'POMPEII', o.pompeya || ORO); pt(700, 520, 'HERCULANEUM'); pt(330, 470, 'NAPLES'); pt(120, 560, 'MISENUM'); pt(1300, 900, 'STABIAE');
    if (o.pluma) { const q = ease(clamp(o.pluma)); c.fillStyle = 'rgba(70,60,55,.6)'; c.beginPath(); c.moveTo(860, 360); c.quadraticCurveTo(1000, 420 * q + 300, lerp(880, 1500, q), lerp(360, 900, q)); c.lineTo(lerp(880, 1700, q), lerp(360, 700, q)); c.quadraticCurveTo(1000, 300, 900, 340); c.fill(); }
    if (o.barco) barco(lerp(140, 1240, ease(o.barco)), lerp(650, 900, ease(o.barco)), .25, t); }
  function cubiculo(t, o = {}) { c.fillStyle = ROJOP; c.fillRect(0, 0, W, G); c.fillStyle = '#1e1a18'; c.fillRect(0, 0, W, 90); c.fillStyle = OCRE; for (let x = 120; x < W; x += 520) { c.fillRect(x, 200, 300, 380); c.fillStyle = ROJOP; c.fillRect(x + 20, 220, 260, 340); c.fillStyle = OCRE; }
    c.fillStyle = '#2a1e18'; c.fillRect(0, 600, W, 40); c.fillStyle = '#c9b48a'; c.fillRect(0, G, W, H - G); c.strokeStyle = 'rgba(60,40,20,.25)'; c.lineWidth = 2; for (let x = 0; x < W; x += 40) { c.beginPath(); c.moveTo(x, G); c.lineTo(x, H); c.stroke(); }
    if (o.lampara) { c.fillStyle = '#c9a24a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(o.lampara, 720, 50, 20, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#ffd35a'; c.beginPath(); c.ellipse(o.lampara + 46, 700, 10, 20 + Math.sin(t * 12) * 3, 0, 0, 7); c.fill(); const g = c.createRadialGradient(o.lampara + 46, 700, 10, o.lampara + 46, 700, 400); g.addColorStop(0, 'rgba(255,200,100,.35)'); g.addColorStop(1, 'rgba(255,200,100,0)'); c.fillStyle = g; c.fillRect(o.lampara - 400, 300, 900, 800); } }
  function bob(x, y, s, a, b) { const o = typeof a === 'object' ? a : (b || {}); S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o }); }
  function pj(nom, x, y, s, t, o = {}) { S.dibujar(c, x, y, s, { ...PJ[nom].ropa, t, ...o }); }
  function rueda(x, y, v, k, o) { R.rueda(c, x, y, v, k, o); }
  // figura de yeso: dibuja en la capa y la tiñe de gris
  function yeso(fn) { enCapa(() => { fn(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(196,190,178,.92)'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; }); c.drawImage(oc, 0, 0); }
  function oleada(xf, t, alto = 760) { // frente de la oleada piroclástica avanzando hacia la derecha
    c.fillStyle = '#3a302a'; c.fillRect(-50, G - alto, Math.max(0, xf - 100), alto + 300);
    for (let i = 0; i < 16; i++) { const yy = G + 100 - i * alto / 14, r = 90 + rnd(i) * 70; puff(xf - 60 + Math.sin(t * 3 + i) * 30, yy, r, i % 2 ? '#4a3e36' : '#5a4c42'); }
    const g = c.createLinearGradient(0, G - 200, 0, G + 100); g.addColorStop(0, 'rgba(255,110,40,0)'); g.addColorStop(1, 'rgba(255,110,40,.45)'); c.fillStyle = g; c.fillRect(-50, G - 200, xf + 40, 400); }

  // ---------- escenas ----------
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('temblor', 0, .4); } const k = lt / d; cielo({ alba: true }); vesubio(1400, 700, .9, t, { erup: k > .45 ? (.35 + .2 * Math.sin(t * 8)) : 0 });
      if (k > .45) { c.fillStyle = `rgba(255,90,40,${.12 + .08 * Math.sin(t * 8)})`; c.fillRect(0, 0, W, H); }
      casas(t, { y0: 560, off: -200 }); calzada();
      bob(520, G + 10, 1.3, { cara: k < .4 ? 'cansado' : 'sorpresa', mira: .7, manoD: [80, -300], codoD: -1, manoT: [-60, -120] });
      rueda(W / 2 + 80, 470, 7, clamp(lt / 1.2), { sufijo: ' HOURS', etiqueta: 'UNTIL THE MOUNTAIN EXPLODES', size: 110 });
      grande('POMPEII · AD 79', 150, .8, '#ffffff'); return reloj(360); },
    gancho2(t, lt, d, l) { const k = lt / d; cielo({ alba: true }); vesubio(1400, 700, .9, t); casas(t, { y0: 560, off: -200 }); calzada();
      // reloj de sol romano: la sombra gira hora a hora
      c.save(); c.translate(1220, 760); c.fillStyle = '#e8dcc0'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 200, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
      for (let h = 0; h <= 12; h++) { const a = Math.PI + h / 12 * Math.PI; c.strokeStyle = k * 12 > h ? ORO : 'rgba(29,27,38,.4)'; c.lineWidth = 4; c.beginPath(); c.moveTo(Math.cos(a) * 40, Math.sin(a) * 40); c.lineTo(Math.cos(a) * 190, Math.sin(a) * 190); c.stroke(); }
      const a = Math.PI + clamp(k) * Math.PI; c.strokeStyle = INK; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 180, Math.sin(a) * 180); c.stroke(); c.fillStyle = '#5a5a5e'; c.fillRect(-60, 0, 120, 120); c.strokeRect(-60, 0, 120, 120); c.restore();
      bob(560, G + 10, 1.3, { cara: 'contento', manoD: [90, -200], mira: .5 }); etq(1220, 520, 'HOUR BY HOUR', '#fff', 44); grande('EVERY HOUR. ALL TRUE.', 200, .9, ORO); return reloj(361); },
    regla(t, lt, d, l) { c.fillStyle = '#16141e'; c.fillRect(0, 0, W, H); bob(W / 2 - 360, 880, 1.3, { cara: 'contento', manoD: [70, -200] }); pan(W / 2 - 250, 680, .8);
      // lápida romana
      c.fillStyle = '#d8d0c0'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(W / 2 + 140, 880); c.lineTo(W / 2 + 140, 560); c.arc(W / 2 + 290, 560, 150, Math.PI, 0); c.lineTo(W / 2 + 440, 880); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = INK; c.font = '900 56px Inter'; c.textAlign = 'center'; c.fillText('D · M', W / 2 + 290, 560); c.fillText('BOB', W / 2 + 290, 650); c.font = '800 34px Inter'; c.fillText('AGAIN', W / 2 + 290, 720);
      S.fantasma(c, W / 2 + 600, 880, 1, .25 + .1 * Math.sin(t * 2), t); etq(W / 2 - 40, 700, '→', ORO, 120);
      R.sello(c, W / 2, 400, 'BOB NEVER SURVIVES THE DAY', ROJO, lt / .4, -.05, 0, 70); return reloj(362); },
    titulo(t, lt, d, l) { if (lt < .05) sfx('boom', t, .7); c.fillStyle = '#10121c'; c.fillRect(0, 0, W, H); const k = ease(clamp(lt / .8));
      c.save(); c.globalAlpha = .45; vesubio(W / 2, 900, 1.1, t, { noche: true }); c.restore(); c.fillStyle = 'rgba(16,18,28,.55)'; c.fillRect(0, 0, W, H);
      etq(W / 2, 330, 'BOB WAKES UP IN…', '#ffffff', 70 * k + 1); C.grande(c, W, 520, 'POMPEII, AD 79', k, 1.1, ORO); etq(W / 2, 680, 'EPISODE 2', '#9ad0ff', 44); return reloj(363); },
    despierta(t, lt, d, l) { const k = lt / d;
      if (k < .45) { cubiculo(t, { lampara: 1400 }); c.fillStyle = '#6a4a30'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(200, 760, 760, 50); c.strokeRect(200, 760, 760, 50); c.fillStyle = '#efe6d2'; c.fillRect(220, 730, 720, 34); c.strokeRect(220, 730, 720, 34);
        bob(560, 880, 1.25, { cara: k < .2 ? 'cansado' : 'neutral', inclina: -.1, manoD: [60, -280], codoD: -1 }); grande('06:00 A.M.', 250, 1, '#fff'); }
      else { mapaBahia(t, k); rueda(1560, 520, 11000, clamp((k - .5) / .35), { prefijo: '~', etiqueta: 'PEOPLE IN POMPEII', size: 80 }); grande('THE BAY OF NAPLES', 200, .9, ORO); }
      return reloj(360); },
    monte(t, lt, d, l) { const k = lt / d; cielo(); vesubio(1100, 640, 1.1, t); casas(t, { y0: 600 }); calzada({ piedras: false });
      bob(500, G + 10, 1.25, { cara: 'contento', mira: .8, cabeza: -.15, manoD: [120, -290], codoD: -1 }); etq(1100, 220, 'VESUVIUS', '#fff', 56); etq(1450, 440, 'VINEYARDS', '#d8f0b0', 38);
      grande('JUST A BIG GREEN HILL', 160, .8, '#fff'); return reloj(365); },
    monte2(t, lt, d, l) { const k = lt / d; cielo(); vesubio(W / 2, 1100, 2, t); bob(760, 860, 1.25, { cara: 'feliz', manoD: [100, -200], codoD: 1, inclina: .05 }); anfora(900, 860, .9, .1);
      c.fillStyle = '#5a2a6a'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(1300 + (i % 3) * 26 + Math.floor(i / 3) * 13, 560 + Math.floor(i / 3) * 24, 14, 0, 7); c.fill(); }
      if (k > .35) R.sello(c, 1350, 760, 'A VOLCANO?', ROJO, (k - .35) / .15, -.08, 0, 80); etq(480, 520, 'LAST ERUPTION: CENTURIES AGO', '#fff', 40);
      grande('NOBODY KNEW', 160, .9, ORO); return reloj(368); },
    fecha(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a2420'; c.fillRect(0, 0, W, H);
      // libro abierto con la fecha tradicional
      c.save(); c.translate(W / 2, 620); c.rotate(-.03); c.fillStyle = '#efe6d2'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(-560, -260, 1120, 520); c.strokeRect(-560, -260, 1120, 520); c.beginPath(); c.moveTo(0, -260); c.lineTo(0, 260); c.stroke();
      c.fillStyle = INK; c.font = '700 30px Inter'; c.textAlign = 'center'; for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(29,27,38,.25)'; c.fillRect(-500, -180 + i * 60, 420, 12); }
      c.fillStyle = ROJO; c.font = '900 90px Inter'; c.fillText('24', 280, -40); c.font = '900 60px Inter'; c.fillText('AUGUST', 280, 40); c.fillStyle = INK; c.font = '800 40px Inter'; c.fillText('AD 79', 280, 110); c.restore();
      grande('THE OFFICIAL DATE…', 200, .85, '#fff'); return reloj(370, T('DATE', '24 AUG?')); },
    fecha2(t, lt, d, l) { const k = lt / d; c.fillStyle = CREMA; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(150,120,80,.15)'; for (let i = 0; i < 60; i++) c.fillRect(rnd(i) * W, rnd(i + 3) * H, 40 + rnd(i + 5) * 90, 20 + rnd(i + 7) * 40);
      // inscripción a carboncillo
      c.save(); c.translate(W / 2 - 120, 560); c.rotate(-.04); c.strokeStyle = '#2a2420'; c.fillStyle = '#2a2420'; c.font = 'italic 900 96px Inter'; c.textAlign = 'center'; const tx = 'XVI K NOV'; const n = Math.floor(clamp(k / .4) * tx.length); c.fillText(tx.slice(0, n), 0, 0); c.restore();
      if (k > .4) etq(W / 2 - 120, 680, '= ~17 OCTOBER', '#fff', 56); if (k > .55) R.sello(c, 1500, 420, '2018', ROJO, (k - .55) / .15, .1, 0, 90);
      if (k > .7) { c.save(); c.translate(1500, 700); c.fillStyle = '#efe6d2'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-170, -70, 340, 140); c.strokeRect(-170, -70, 340, 140); c.fillStyle = INK; c.font = '900 40px Inter'; c.textAlign = 'center'; c.fillText('24 AUGUST', 0, 14); c.strokeStyle = ROJO; c.lineWidth = 10; c.beginPath(); c.moveTo(-160, 0); c.lineTo(160, 0); c.stroke(); c.restore(); }
      grande('PROBABLY AUTUMN', 170, .9, ORO); return reloj(372, T('DATE', k > .7 ? 'AUTUMN?' : '24 AUG?')); },
    temblor(t, lt, d, l) { const k = lt / d; const sh = Math.sin(t * 60) * 7 * (k < .5 ? 1 : .3); if (lt < .05) sfx('temblor', t, .8, 1.5); c.save(); c.translate(sh, 0);
      cielo(); casas(t, { y0: 440 }); calzada({ piedras: false });
      // grietas y andamio de reparación
      c.strokeStyle = INK; c.lineWidth = 5; for (const [x, y] of [[300, 520], [760, 480], [1180, 560]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 30, y + 60); c.lineTo(x + 10, y + 120); c.lineTo(x + 40, y + 200); c.stroke(); }
      c.strokeStyle = '#8a6a3a'; c.lineWidth = 12; for (const x of [1350, 1550, 1750]) { c.beginPath(); c.moveTo(x, G); c.lineTo(x, 400); c.stroke(); } for (const y of [520, 680]) { c.beginPath(); c.moveTo(1330, y); c.lineTo(1770, y); c.stroke(); }
      S.dibujar(c, 1550, 680, 1, { ...GENTE[0], t, cara: 'esfuerzo', manoD: [80, -200], codoD: -1, prop: 'martillo' }); c.restore();
      bob(600, G + 10, 1.25, { cara: 'neutral', manoD: [60, -160], codoD: 1 }); etq(1550, 360, 'STILL REPAIRING', '#fff', 40);
      R.sello(c, 700, 340, 'EARTHQUAKE · AD 62', ROJO, lt / .4, -.06, 0, 64); return reloj(375, T('GROUND', 'SHAKING', ORO)); },
    desayuno(t, lt, d, l) { cubiculo(t); c.fillStyle = '#8a5a3a'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(500, 720, 760, 36); c.strokeRect(500, 720, 760, 36); c.fillRect(540, 756, 30, 124); c.fillRect(1190, 756, 30, 124);
      bob(400, 880, 1.25, { cara: 'contento', manoD: [120, -190], codoD: 1 }); pan(700, 690, .9); c.fillStyle = '#f2e6a0'; c.beginPath(); c.moveTo(880, 715); c.lineTo(1000, 715); c.lineTo(1000, 660); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#3a4a2a'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(1080 + (i % 3) * 34, 700 - Math.floor(i / 3) * 18, 15, 11, 0, 0, 7); c.fill(); }
      etq(700, 610, 'BREAD', '#fff', 36); etq(940, 610, 'CHEESE', '#fff', 36); etq(1120, 610, 'OLIVES', '#fff', 36); grande('07:00 · BREAKFAST', 200, .95, '#fff'); return reloj(420); },
    panaderia(t, lt, d, l) { const k = lt / d; c.fillStyle = '#c9a46a'; c.fillRect(0, 0, W, H); c.fillStyle = '#b8935a'; c.fillRect(0, 0, W, 120); c.fillStyle = '#8a7a6a'; c.fillRect(0, G, W, H - G);
      horno(1500, G, 1.1, t, { fuego: true, panes: 6 });
      for (const [mx, ph] of [[420, 0], [900, 2]]) { molino(mx, G, 1, t + ph); const a = (t * 1.2 + ph); burro(mx + Math.cos(a) * 200, G + 20 + Math.sin(a) * 20, .9, t, Math.sin(a) > 0 ? -1 : 1); }
      rueda(W / 2 + 60, 280, 30, clamp(k / .5), { prefijo: '~', etiqueta: 'BAKERIES IN POMPEII', size: 90 }); if (Math.abs(k - .5) < .02) sfx('ding', t, 1); return reloj(425); },
    pan(t, lt, d, l) { const k = lt / d; c.fillStyle = '#3a2a20'; c.fillRect(0, 0, W, H); c.fillStyle = '#6a4a30'; c.fillRect(0, 720, W, H - 720);
      const s = 3.2; pan(W / 2, 600, s); const n = Math.min(8, Math.floor(clamp(k / .7) * 8) + 1);
      for (let i = 0; i < n; i++) { const a = (i + .5) / 8 * 6.283; etq(W / 2 + Math.cos(a) * 160, 600 + Math.sin(a) * 85, String(i + 1), '#fff', 46); if (Math.abs(k - i / 8 * .7) < .015) sfx('pop', t, .6); }
      bob(380, 880, 1.25, { cara: 'feliz', manoD: [140, -240], codoD: 1 }); grande('8 SLICES. PRE-CUT.', 170, .9, ORO); return reloj(430, T('BREAD', 'ROUND')); },
    calle(t, lt, d, l) { const k = lt / d; cielo(); casas(t, { y0: 440, off: -lt * 30 }); calzada({ barro: true });
      const ps = [760, 960, 1160], j = Math.min(2, Math.floor(k * 3)), q = (k * 3) % 1, x = lerp(ps[Math.max(0, j - 1)] - (j ? 0 : 200), ps[j], ease(clamp(q * 1.4))), salto = Math.sin(clamp(q * 1.4) * Math.PI) * 50;
      bob(x, G + 70, 1.15, { cara: 'esfuerzo', salto, manoD: [90, -260], manoT: [-90, -250], codoD: -1, codoT: 1 }); etq(1650, G + 40, 'MUD & WORSE', '#c9a46a', 36);
      grande('08:00 · STEPPING STONES', 170, .9, '#fff'); return reloj(480); },
    grafiti(t, lt, d, l) { const k = lt / d; cielo(); casas(t, { y0: 300, grafiti: true }); calzada({ piedras: false });
      const msgs = [['VOTE POLYBIUS!', 300, 560, ROJOP], ['SUCCESSUS WAS HERE', 880, 600, INK], ['I LOVE MY GIRL', 1460, 560, '#2a4a8a'], ['LOST: 1 DONKEY', 560, 720, INK], ['FELIX = THIEF', 1200, 720, ROJOP]];
      msgs.forEach(([m, x, y, col], i) => { if (k > i * .15) { c.save(); c.translate(x, y); c.rotate(-.05 + i * .02); c.fillStyle = col; c.font = 'italic 900 48px Inter'; c.textAlign = 'center'; const n = Math.floor(clamp((k - i * .15) / .12) * m.length); c.fillText(m.slice(0, n), 0, 0); c.restore(); if (Math.abs(k - i * .15) < .01) sfx('escribe', t, .5); } });
      bob(980, G + 10, 1.25, { cara: 'pillo', manoD: [110, -300], codoD: -1, dir: -1 }); grande('WALLS = SOCIAL MEDIA', 170, .85, ORO); return reloj(490); },
    grafiti2(t, lt, d, l) { const k = lt / d; c.fillStyle = OCRE; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(120,60,20,.15)'; for (let i = 0; i < 50; i++) c.fillRect(rnd(i) * W, rnd(i + 3) * H, 60, 30);
      c.save(); c.translate(W / 2, 470); c.rotate(-.02); c.fillStyle = '#2a1a12'; c.font = 'italic 900 52px Inter'; c.textAlign = 'center'; c.fillText('ADMIROR, PARIES, TE NON CECIDISSE…', 0, 0); c.restore();
      if (k > .3) { c.fillStyle = 'rgba(16,15,22,.85)'; c.beginPath(); c.roundRect(260, 560, 1400, 200, 24); c.fill(); c.fillStyle = '#fff'; c.font = '800 44px Inter'; c.textAlign = 'center'; c.fillText('"WALL, I\'M AMAZED YOU HAVEN\'T COLLAPSED,', W / 2, 640); c.fillText('HOLDING UP SO MUCH BORING WRITING."', W / 2, 705); }
      if (k > .6) { const sh = Math.sin(t * 20) * 3; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(1650 + sh, 200); c.lineTo(1690, 300); c.lineTo(1660, 380); c.stroke(); } etq(1500, 880, 'REAL GRAFFITI · POMPEII', '#fff', 34);
      grande('A WALL ROASTING ITSELF', 170, .85, ORO); return reloj(495); },
    foro(t, lt, d, l) { const k = lt / d; cielo(); vesubio(W / 2, 560, .9, t);
      c.fillStyle = CREMA; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(620, 420, 680, 30); c.strokeRect(620, 420, 680, 30); c.beginPath(); c.moveTo(600, 420); c.lineTo(W / 2, 330); c.lineTo(1320, 420); c.closePath(); c.fill(); c.stroke(); columnas(680, 6, 112, 720, 270); c.fillStyle = '#d8ccb0'; c.fillRect(600, 720, 720, 60); c.strokeRect(600, 720, 720, 60);
      columnas(60, 4, 150, G, 360, '#e0d4bc'); columnas(1420, 4, 150, G, 360, '#e0d4bc'); c.fillStyle = '#c9bea4'; c.fillRect(0, G, W, H - G);
      for (let i = 0; i < 5; i++) S.dibujar(c, (lt * 90 + i * 430) % (W + 200) - 100, G + 10, 1, { ...GENTE[i], t, anda: t * 1.3, cara: 'neutral', manoD: [30, -100] });
      bob(W / 2, G + 20, 1.2, { cara: 'contento', manoD: [70, -180], codoD: 1 }); etq(W / 2, 380, 'TEMPLE OF JUPITER', INK, 30); grande('09:00 · THE FORUM', 170, .95, '#fff'); return reloj(540); },
    garum(t, lt, d, l) { const k = lt / d; c.fillStyle = '#d9c9a0'; c.fillRect(0, 0, W, H); c.fillStyle = '#b8a880'; c.fillRect(0, G, W, H - G);
      for (let i = 0; i < 5; i++) anfora(250 + i * 150, G, 1.2, (i - 2) * .05, i % 2 ? '#c97a4a' : '#b86a3a'); hedor(550, 640, t);
      c.fillStyle = '#6a4a2a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(1380, 760, 220, 70, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#7a6a3a'; c.beginPath(); c.ellipse(1380, 740, 190, 40, 0, 0, 7); c.fill();
      for (let i = 0; i < 6; i++) pez(1260 + (i % 3) * 110, 730 + Math.floor(i / 3) * 20, .8, (i - 2) * .3); hedor(1380, 680, t + .5, '140,170,60');
      for (let i = 0; i < 6; i++) { c.fillStyle = INK; c.beginPath(); c.arc(1380 + Math.cos(t * 5 + i) * (80 + i * 10), 560 + Math.sin(t * 7 + i * 2) * 50, 5, 0, 7); c.fill(); }
      etq(1380, 900, 'FISH GUTS + SALT + SUN', '#fff', 38); etq(1380, 470, '~WEEKS', ORO, 44); bob(950, G + 10, 1.2, { cara: 'esfuerzo', manoD: [64, -190], codoD: -1, inclina: -.12 });
      grande('GARUM: ON EVERYTHING', 170, .9, ORO); return reloj(550); },
    vendedor(t, lt, d, l) { c.fillStyle = '#d9c9a0'; c.fillRect(0, 0, W, H); c.fillStyle = '#b8a880'; c.fillRect(0, G, W, H - G); c.fillStyle = ROJOP; c.fillRect(0, 300, W, 40); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#efe6d2' : ROJOP; c.beginPath(); c.moveTo(i * 260, 340); c.lineTo(i * 260 + 260, 340); c.lineTo(i * 260 + 130, 400); c.fill(); }
      for (let i = 0; i < 3; i++) anfora(250 + i * 140, G, 1.1, 0); hedor(400, 640, t);
      pj('GARUM SELLER', 1150, G + 10, 1.3, t, { dir: -1, cara: 'feliz', habla: Math.abs(Math.sin(t * 9)), manoD: [120, -240 + Math.sin(t * 10) * 10], codoD: -1 }); anfora(1150 - 156, G - 230, .6, -.5); hedor(980, 560, t + .3);
      bob(700, G + 10, 1.2, { cara: 'enfadado', manoD: [64, -190], codoD: -1, inclina: -.18 }); etq(1150, 420, 'FRESH!', ORO, 60, -.06); return reloj(555); },
    almuerzo(t, lt, d, l) { cielo(); casas(t, { y0: 380 }); c.fillStyle = '#c9bea4'; c.fillRect(0, G, W, H - G); mostrador(W / 2 + 120, G, 1.1);
      S.dibujar(c, W / 2 + 120, G - 200, 1, { ...GENTE[1], t, cara: 'contento', manoD: [90, -140], codoD: 1 }); for (let i = 0; i < 3; i++) S.dibujar(c, 300 + i * 220 + (i > 1 ? 1100 : 0), G + 20, 1.1, { ...GENTE[i + 2], t, cara: 'feliz', manoD: [70, -190], codoD: 1, dir: i > 1 ? -1 : 1 });
      bob(1560, G + 20, 1.2, { dir: -1, cara: 'feliz', manoD: [70, -200], codoD: 1 }); pan(1560 - 84, G - 210, .4);
      grande('11:00 · ROMAN FAST FOOD', 170, .9, '#fff'); return reloj(660); },
    termopolio(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a2420'; c.fillRect(0, 0, W, H); c.fillStyle = '#5a4a3a'; c.fillRect(0, G, W, H - G); mostrador(W / 2, G - 40, 1.5, { pintura: true });
      etq(W / 2 - 200, 230 + 140, 'DUCKS', '#fff', 40); etq(W / 2 + 180, 360, 'ROOSTER', '#fff', 40); if (k > .3) R.sello(c, 1600, 300, 'DUG UP ~2020', ROJO, (k - .3) / .15, .08, 0, 54);
      etq(300, 300, 'DOZENS FOUND', ORO, 50); return reloj(665, T('LUNCH', 'TAKEAWAY')); },
    perro(t, lt, d, l) { const k = lt / d; c.fillStyle = CREMA; c.fillRect(0, 0, W, H); c.fillStyle = ROJOP; c.fillRect(0, 0, 200, H); c.fillRect(W - 200, 0, 200, H); c.fillStyle = '#b8b2a6'; c.fillRect(0, G, W, H - G);
      perroMosaico(W / 2, 620, 1.2, t); bob(lerp(200, 1700, k), G + 20, 1.15, { anda: t * 2, cara: 'miedo', mira: -.6, manoD: [60, -260], codoD: -1, salto: Math.abs(Math.sin(t * 7)) * 8 });
      grande('BEWARE OF THE DOG', 170, .9, ROJO); return reloj(690); },
    termas(t, lt, d, l) { const k = lt / d; c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, W, H); for (let i = 0; i < 4; i++) { c.fillStyle = '#c9a46a'; c.beginPath(); c.moveTo(120 + i * 460, 500); c.arc(300 + i * 460, 500, 180, Math.PI, 0); c.lineTo(480 + i * 460, 500); c.fill(); }
      c.fillStyle = ROJOP; c.fillRect(0, 500, W, 40); c.fillStyle = '#4a9ac0'; c.fillRect(0, 760, 1100, 120); c.fillStyle = 'rgba(255,255,255,.3)'; for (let i = 0; i < 8; i++) c.fillRect((i * 160 + t * 40) % 1100, 790 + (i % 2) * 30, 60, 6); c.fillStyle = '#d8ccb0'; c.fillRect(1100, 760, W - 1100, 120); c.fillStyle = '#c9bea4'; c.fillRect(0, G, W, H - G);
      for (let i = 0; i < 6; i++) { const f = (t * .3 + i / 6) % 1; c.fillStyle = `rgba(255,255,255,${.5 * (1 - f)})`; c.beginPath(); c.arc(200 + i * 160 + Math.sin(t + i) * 30, 740 - f * 300, 40 + f * 60, 0, 7); c.fill(); }
      S.dibujar(c, 400, 880, 1, { ...GENTE[3], t, cara: 'feliz', manoD: [60, -120] }); S.dibujar(c, 700, 880, 1, { ...GENTE[4], t, cara: 'contento', habla: Math.abs(Math.sin(t * 8)), dir: -1 });
      const sw = Math.sin(t * 5) * 40; bob(1450, G + 10, 1.25, { cara: 'esfuerzo', manoD: [40, -200 + sw], manoT: [80, -160], codoD: 1, codoT: -1 }); etq(1700, 520, 'STRIGIL', ORO, 44); etq(1700, 580, '(SWEAT SCRAPER)', '#fff', 30);
      grande('12:00 · THE BATHS', 170, .95, '#fff'); return reloj(720); },
    una(t, lt, d, l) { const k = lt / d; if (lt < .05) { sfx('boom', t, 1.3); sfx('trueno', t, .8); } cielo(); vesubio(1250, 700, 1, t, { erup: clamp(k * .25) }); if (lt < .3) { c.fillStyle = `rgba(255,255,255,${.7 * (1 - lt / .3)})`; c.fillRect(0, 0, W, H); }
      casas(t, { y0: 640, off: -100 }); calzada({ piedras: false });
      for (let i = 0; i < 3; i++) S.dibujar(c, 200 + i * 260, G + 20, 1.1, { ...GENTE[i], t, cara: 'sorpresa', mira: .9, cabeza: -.15, manoD: [70, -150 - i * 40], codoD: 1 }); bob(1000, G + 20, 1.25, { cara: 'sorpresa', mira: .9, cabeza: -.2, manoD: [120, -300], codoD: -1 });
      grande('1:00 P.M. · BOOM', 170, 1, ROJO); return reloj(780); },
    columna(t, lt, d, l) { const k = lt / d; cielo(); vesubio(1000, 880, 1, t, { erup: .25 + .75 * clamp(k / .7) }); c.fillStyle = '#c9bea4'; c.fillRect(0, G, W, H - G);
      // pino piñonero para comparar la forma
      c.save(); c.translate(1700, G); c.strokeStyle = '#5a3a22'; c.lineWidth = 22; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-20, -200, 10, -380); c.stroke(); for (let i = 0; i < 7; i++) puff(-140 + i * 46, -420 - Math.sin(i / 6 * Math.PI) * 50, 80, i % 2 ? '#3f6a2a' : '#4f7a3a'); c.restore();
      if (k > .5) { etq(1650, 680, '= A PINE TREE', '#fff', 42); etq(1650, 730, '— PLINY THE YOUNGER', ORO, 30); } return reloj(785); },
    columna2(t, lt, d, l) { const k = lt / d; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e1430'); g.addColorStop(1, '#8ec0ea'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#5f8a3a'; c.fillRect(0, 960, W, 120);
      const B = 960, esc = 26; // px por km
      const hc = 30 * esc * ease(clamp(k / .6)); for (let i = 0; i < 14; i++) puff(700 + Math.sin(i + t) * 20, B - i / 13 * hc, 70 + i * 4, i % 2 ? '#6a5e56' : '#7a6e64'); if (hc > 600) for (let i = 0; i < 8; i++) puff(700 + (i - 3.5) * 90, B - hc, 90, '#5a4e48');
      c.strokeStyle = '#fff'; c.lineWidth = 3; c.setLineDash([10, 10]); c.beginPath(); c.moveTo(0, B - 11 * esc); c.lineTo(W, B - 11 * esc); c.stroke(); c.setLineDash([]); c.save(); c.translate(1400, B - 11 * esc - 30); c.fillStyle = '#e8e8ee'; c.beginPath(); c.ellipse(0, 0, 90, 14, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-10, 0); c.lineTo(-50, 50); c.lineTo(-30, 50); c.lineTo(20, 0); c.fill(); c.restore();
      etq(1400, B - 11 * esc + 40, 'JET: ~11 KM', '#fff', 36); rueda(1400, 250, 30, clamp(k / .6), { prefijo: '~', sufijo: ' KM', etiqueta: 'COLUMN HEIGHT', size: 90 }); return reloj(795); },
    viento(t, lt, d, l) { const k = lt / d; mapaBahia(t, k, { pluma: clamp(k / .7), pompeya: ROJO });
      c.strokeStyle = '#fff'; c.lineWidth = 16; c.lineCap = 'round'; const ax = lerp(500, 900, (t * .5) % 1); for (let i = 0; i < 3; i++) { c.globalAlpha = .7; c.beginPath(); c.moveTo(ax - 200 + i * 40, 480 + i * 60); c.quadraticCurveTo(ax, 440 + i * 60, ax + 200, 520 + i * 60); c.stroke(); } c.globalAlpha = 1; etq(700, 430, 'WIND →', '#fff', 50);
      grande('STRAIGHT AT POMPEII', 170, .9, ROJO); return reloj(810); },
    piedras(t, lt, d, l) { const k = lt / d; cielo({ ceniza: true }); casas(t, { y0: 420, pomez: 20 + k * 60 }); calzada({ piedras: false }); lapilli(t, 120, 1.2);
      for (let i = 0; i < 2; i++) S.dibujar(c, 300 + i * 300, G + 20, 1.1, { ...GENTE[i + 1], t, anda: t * 2, cara: 'miedo', manoD: [40, -280], manoT: [-40, -280], codoD: -1, codoT: 1 });
      bob(1200, G + 20, 1.25, { cara: 'sorpresa', manoD: [110, -250], codoD: -1, mira: .3 }); c.fillStyle = POMEZ; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(1200 + 110 * .98, G + 20 - 250 * 1.14, 28, 0, 7); c.fill(); c.stroke(); c.fillStyle = 'rgba(29,27,38,.4)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(1200 + 110 * .98 - 12 + (i % 3) * 12, G + 20 - 250 * 1.14 - 8 + Math.floor(i / 3) * 14, 3, 0, 7); c.fill(); }
      etq(1400, 420, 'PUMICE', '#fff', 56); grande('IT RAINS STONES', 170, .95, ORO); return reloj(840); },
    oscuro(t, lt, d, l) { const k = lt / d; c.fillStyle = '#100c0a'; c.fillRect(0, 0, W, H); const a = 1 - clamp(k / .5); c.fillStyle = `rgba(255,220,150,${.6 * a})`; c.beginPath(); c.arc(1500, 220, 60, 0, 7); c.fill();
      c.save(); c.globalAlpha = .5; casas(t, { y0: 420, pomez: 90 }); c.restore(); c.fillStyle = 'rgba(10,8,6,.55)'; c.fillRect(0, 0, W, H); lapilli(t, 90, 1.2);
      for (const x of [500, 900, 1300]) { c.fillStyle = '#ffd35a'; c.beginPath(); c.ellipse(x, 640, 10, 18 + Math.sin(t * 12 + x) * 3, 0, 0, 7); c.fill(); const g = c.createRadialGradient(x, 640, 5, x, 640, 160); g.addColorStop(0, 'rgba(255,200,100,.35)'); g.addColorStop(1, 'rgba(255,200,100,0)'); c.fillStyle = g; c.fillRect(x - 160, 480, 320, 320); }
      bob(900, G + 20, 1.2, { cara: 'miedo', manoD: [70, -230], codoD: -1 }); grande('3:00 P.M. · DARK AS NIGHT', 170, .85, '#fff'); return reloj(900, T('SUN', 'GONE', ROJO)); },
    decision(t, lt, d, l) { const k = lt / d; cielo({ ceniza: true }); lapilli(t, 50);
      // izquierda: la puerta de la ciudad; derecha: la casa
      c.fillStyle = '#8f8a80'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(100, 380, 620, G - 380); c.strokeRect(100, 380, 620, G - 380); c.fillStyle = '#2a2420'; c.beginPath(); c.moveTo(300, G); c.lineTo(300, 600); c.arc(410, 600, 110, Math.PI, 0); c.lineTo(520, G); c.fill();
      c.fillStyle = OCRE; c.fillRect(1200, 420, 620, G - 420); c.strokeRect(1200, 420, 620, G - 420); c.fillStyle = TEJA; c.beginPath(); c.moveTo(1180, 420); c.lineTo(1510, 320); c.lineTo(1840, 420); c.fill(); c.stroke(); c.fillStyle = '#5a3a22'; c.fillRect(1440, 640, 140, G - 640); c.strokeRect(1440, 640, 140, G - 640);
      c.fillStyle = POMEZ; c.fillRect(0, G - 40, W, 40); c.fillStyle = '#7a746a'; c.fillRect(0, G, W, H - G);
      etq(410, 320, 'A · RUN', ORO, 64); etq(1510, 270, 'B · HIDE', ORO, 64); bob(W / 2 + 40, G, 1.3, { cara: 'miedo', mira: Math.sin(t * 3), cabeza: Math.sin(t * 3) * .15, manoD: [90, -220], codoD: -1 });
      return reloj(905, T('CHOICE', 'A OR B?', ORO)); },
    huyen(t, lt, d, l) { const k = lt / d; cielo({ ceniza: true }); c.fillStyle = '#5a5450'; c.beginPath(); c.moveTo(0, 600); c.lineTo(W, 520); c.lineTo(W, G); c.lineTo(0, G); c.fill(); lapilli(t, 70); c.fillStyle = POMEZ; c.fillRect(0, G - 30, W, 30); c.fillStyle = '#7a746a'; c.fillRect(0, G, W, H - G);
      for (let i = 0; i < 7; i++) { const x = (lt * 260 + i * 300) % (W + 300) - 150; S.dibujar(c, x, G + 10 + (i % 2) * 30, 1, { ...GENTE[i % 5], t: t + i, anda: t * 2.4 + i, cara: 'miedo', inclina: .15, manoD: [60, -250], manoT: [-40, -260], codoD: -1, codoT: 1 }); c.fillStyle = '#8a6a4a'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.roundRect(x - 50, G - 290 + (i % 2) * 30, 80, 50, 12); c.fill(); c.stroke(); }
      const cx = (lt * 180) % (W + 500) - 250; c.fillStyle = '#6a4a2a'; c.fillRect(cx - 120, G - 120, 240, 70); c.strokeRect(cx - 120, G - 120, 240, 70); for (const wx of [-80, 80]) { c.beginPath(); c.arc(cx + wx, G - 40, 38, 0, 7); c.stroke(); }
      grande('MOST PEOPLE GOT OUT', 170, .9, VERDE); return reloj(920); },
    quedan(t, lt, d, l) { cubiculo(t, { lampara: 1300 }); c.fillStyle = 'rgba(10,8,6,.35)'; c.fillRect(0, 0, W, H);
      // larario: altar doméstico
      c.fillStyle = CREMA; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(760, 360, 400, 300); c.strokeRect(760, 360, 400, 300); c.beginPath(); c.moveTo(740, 360); c.lineTo(960, 260); c.lineTo(1180, 360); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#2a6a5a'; c.beginPath(); c.moveTo(800, 600); c.quadraticCurveTo(960, 420, 1120, 600); c.lineWidth = 10; c.strokeStyle = '#2a6a5a'; c.stroke();
      for (let i = 0; i < 3; i++) S.dibujar(c, 600 + i * 360, 880, 1.1, { ...GENTE[i + 1], t, agacha: .5, cara: 'triste', manoD: [50, -200], manoT: [40, -200], codoD: 1, codoT: 1 });
      grande('OTHERS HIDE AND PRAY', 170, .85, '#fff'); return reloj(960); },
    vecina(t, lt, d, l) { cubiculo(t, { lampara: 300 }); c.fillStyle = 'rgba(10,8,6,.35)'; c.fillRect(0, 0, W, H); c.fillStyle = '#100c0a'; c.fillRect(1260, 300, 380, G - 300); c.save(); c.beginPath(); c.rect(1260, 300, 380, G - 300); c.clip(); lapilli(t, 40); c.restore(); c.strokeStyle = INK; c.lineWidth = 8; c.strokeRect(1260, 300, 380, G - 300);
      horno(560, G, .9, t, { fuego: true, panes: 1 }); bob(900, G + 10, 1.25, { cara: 'neutral', manoD: [90, -200], codoD: 1, dir: 1 });
      pj('CORNELIA', 1440, G + 10, 1.25, t, { dir: -1, cara: 'miedo', habla: Math.abs(Math.sin(t * 9)), manoD: [130, -260 + Math.sin(t * 12) * 14], codoD: -1, manoT: [-40, -220] }); c.fillStyle = '#8a6a4a'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.roundRect(1560, G - 60, 90, 60, 14); c.fill(); c.stroke();
      return reloj(970); },
    bobqueda(t, lt, d, l) { const k = lt / d; cubiculo(t, { lampara: 300 }); c.fillStyle = 'rgba(10,8,6,.3)'; c.fillRect(0, 0, W, H); horno(W / 2 + 200, G, 1.3, t, { fuego: true, panes: 1 });
      bob(W / 2 - 300, G + 10, 1.3, { cara: 'contento', agacha: .4, manoD: [110, -150], codoD: 1, mira: .6 }); hedor(W / 2 + 200, 600, t, '255,230,180');
      R.sello(c, 600, 420, 'BREAD FIRST', ROJO, (k - .3) / .15, -.08, 0, 70); return reloj(975, T('BREAD', 'BAKING', ORO)); },
    techo(t, lt, d, l) { const k = lt / d; cielo({ ceniza: true }); const h = lerp(60, 330, ease(clamp(k / .8))); casas(t, { y0: 380, pomez: h }); lapilli(t, 120, 1.4);
      c.fillStyle = '#e8dcc0'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(1700, G - 360, 40, 360); c.strokeRect(1700, G - 360, 40, 360); for (let m = 0; m <= 3; m++) { const y = G - m * 110; c.beginPath(); c.moveTo(1690, y); c.lineTo(1750, y); c.stroke(); etq(1800, y, m + ' M', '#fff', 30); }
      rueda(W / 2, 280, 2.8, clamp(k / .8), { prefijo: '~', sufijo: ' M', decimales: 1, etiqueta: 'PUMICE IN THE STREETS', size: 90 }); return reloj(lerp(1000, 1260, k)); },
    techo2(t, lt, d, l) { const k = lt / d; cielo({ ceniza: true }); lapilli(t, 120, 1.4); c.fillStyle = OCRE; c.fillRect(500, 360, 920, G - 360); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(500, 360, 920, G - 360);
      const cae = ease(clamp((k - .55) / .25)), comba = Math.min(1, k / .55) * 60 + cae * 300; c.fillStyle = TEJA; c.beginPath(); c.moveTo(480, 360); c.quadraticCurveTo(960, 260 + comba * 2, 1440, 360); c.lineTo(1440, 380); c.quadraticCurveTo(960, 290 + comba * 2, 480, 380); c.fill(); c.stroke();
      c.fillStyle = POMEZ; c.beginPath(); c.moveTo(480, 360); c.quadraticCurveTo(960, 120 + comba * 2, 1440, 360); c.quadraticCurveTo(960, 260 + comba * 2, 480, 360); c.fill();
      if (k > .55) { for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? TEJA : POMEZ; c.save(); c.translate(700 + rnd(i) * 520, 400 + cae * (200 + rnd(i + 1) * 300)); c.rotate(rnd(i + 2) * 3); c.fillRect(-30, -12, 60, 24); c.restore(); } if (k < .58) { sfx('derrumbe', t, 1, 1.5); sfx('golpe', t, .8); } }
      c.fillStyle = POMEZ; c.fillRect(0, G - 300, 500, 300); c.fillRect(1420, G - 300, W - 1420, 300); c.fillStyle = '#7a746a'; c.fillRect(0, G, W, H - G);
      grande('THE ROOFS GIVE WAY', 170, .9, ROJO); return reloj(1200); },
    plinio(t, lt, d, l) { const k = lt / d; c.fillStyle = '#6a7a8a'; c.fillRect(0, 0, W, H); const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(60,50,45,0)'); g.addColorStop(1, 'rgba(40,32,28,.95)'); c.fillStyle = g; c.fillRect(0, 0, W, H); lapilli(t, 30);
      c.fillStyle = '#3a5a7a'; c.fillRect(0, 760, W, H - 760); c.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 12; i++) c.fillRect((i * 200 + t * 60) % W, 800 + (i % 3) * 40, 80, 5);
      barco(lerp(500, 900, k), 770, 1, t); S.dibujar(c, lerp(500, 900, k) + 160, 730, .9, { ...PLINIO, t, cara: 'serio', manoD: [110, -250], codoD: -1 }); barco(lerp(100, 400, k), 820, .5, t + 1);
      etq(lerp(500, 900, k) + 160, 440, 'PLINY THE ELDER', '#fff', 40); grande('THE FLEET SAILS IN', 170, .9, ORO); return [T('ACROSS THE BAY', 'MISENUM'), T('ADMIRAL', 'PLINY THE ELDER'), T('FLEET', 'SAILING', VERDE)]; },
    plinio2(t, lt, d, l) { const k = lt / d; cubiculo(t, { lampara: 1500 }); c.fillStyle = '#6a4a30'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(600, 700, 700, 36); c.strokeRect(600, 700, 700, 36);
      S.dibujar(c, 520, 880, 1.25, { ...SOBRINO, t, cara: 'triste', manoD: [150, -170], codoD: 1, inclina: .1 });
      c.save(); c.translate(950, 640); c.rotate(-.03); c.fillStyle = '#efe6c8'; c.fillRect(-260, -60, 520, 120); c.strokeRect(-260, -60, 520, 120); c.fillStyle = '#c9a46a'; c.fillRect(-280, -70, 30, 140); c.fillRect(250, -70, 30, 140); c.fillStyle = INK; c.font = 'italic 800 30px Inter'; c.textAlign = 'center'; c.fillText('C. PLINIUS TACITO SUO…', 0, -10); c.fillText('LETTERS 6.16 & 6.20', 0, 34); c.restore();
      if (k > .2) R.sello(c, 1500, 420, 'NEVER CAME HOME', ROJO, (k - .2) / .15, -.06, 0, 60); etq(520, 520, 'PLINY THE YOUNGER', '#fff', 38);
      grande('THE EYEWITNESS', 170, .9, ORO); return [T('SOURCE', 'PLINY, LETTERS'), T('ADMIRAL', 'DIED', ROJO)]; },
    herculano(t, lt, d, l) { cielo({ noche: true }); vesubio(800, 760, 1.1, t, { noche: true, brilla: true, erup: .9 }); c.fillStyle = '#1a2a3a'; c.fillRect(0, 760, W, H - 760);
      for (let i = 0; i < 7; i++) { c.fillStyle = '#3a2a24'; c.fillRect(1100 + i * 110, 620 - (i % 3) * 30, 100, 160 + (i % 3) * 30); c.fillStyle = '#ffd35a'; c.fillRect(1130 + i * 110, 660 - (i % 3) * 30, 20, 20); }
      etq(1480, 540, 'HERCULANEUM', '#fff', 44); grande('MIDNIGHT', 170, .95, '#fff'); return [T('HERCULANEUM', 'AD 79 · DAY 2'), T('TIME', '00:00', '#fff'), T('VESUVIUS', 'ERUPTING', ROJO)]; },
    flujo(t, lt, d, l) { const k = lt / d; cielo({ noche: true }); vesubio(400, 880, 1.2, t, { noche: true, brilla: true, erup: .9 }); c.fillStyle = '#1a2a3a'; c.fillRect(0, G, W, H - G);
      for (let i = 0; i < 6; i++) { c.fillStyle = '#3a2a24'; c.fillRect(1250 + i * 110, 720, 100, 160); }
      oleada(lerp(300, 1500, ease(clamp(k / .9))), t, 700);
      etq(1500, 400, 'HUNDREDS OF °C', ROJO, 56); etq(1500, 470, 'FASTER THAN A CAR', '#fff', 44); grande('PYROCLASTIC SURGE', 170, .9, ORO); return [T('HERCULANEUM', 'AD 79 · DAY 2'), T('TIME', '00:30', '#fff'), T('SURGE', 'COMING', ROJO)]; },
    herculano2(t, lt, d, l) { const k = lt / d; c.fillStyle = '#c9bea4'; c.fillRect(0, 0, W, H); c.fillStyle = '#8a7a64'; c.fillRect(0, 0, W, 360);
      for (let i = 0; i < 5; i++) { const x = 120 + i * 360; c.fillStyle = '#3a2e26'; c.beginPath(); c.moveTo(x, G); c.lineTo(x, 520); c.arc(x + 150, 520, 150, Math.PI, 0); c.lineTo(x + 300, G); c.fill();
        c.strokeStyle = 'rgba(240,235,220,.8)'; c.lineWidth = 5; for (let j = 0; j < 3; j++) { const sx = x + 70 + j * 80, sy = G - 30; c.beginPath(); c.arc(sx, sy - 40, 16, 0, 7); c.moveTo(sx, sy - 24); c.lineTo(sx + 40, sy); c.stroke(); } }
      c.fillStyle = '#b8ac90'; c.fillRect(0, G, W, H - G); rueda(W / 2, 250, 300, clamp(k / .6), { prefijo: '~', etiqueta: 'SKELETONS IN THE BOAT SHEDS', size: 90 }); etq(1700, 420, 'FOUND: 1980s', '#fff', 36);
      return [T('HERCULANEUM', 'BOAT SHEDS'), T('FOUND', '~300'), T('WAITING FOR', 'BOATS', ROJO)]; },
    amanecer(t, lt, d, l) { cielo({ ceniza: true }); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(0, 0, W, H); casas(t, { y0: 520, pomez: 320 }); c.fillStyle = POMEZ; c.fillRect(0, G, W, H - G); lapilli(t, 60, .8);
      for (let i = 0; i < 4; i++) S.dibujar(c, 300 + i * 380, G - 300 + 20, 1, { ...GENTE[i], t, anda: t * 1.2 + i, cara: 'cansado', inclina: .2, manoD: [70, -120], codoD: 1 });
      grande('DAY 2 · STILL DARK', 170, .9, '#fff'); return reloj(1440 + 360); },
    surge(t, lt, d, l) { const k = lt / d; cielo({ ceniza: true }); casas(t, { y0: 520, pomez: 320 }); c.fillStyle = POMEZ; c.fillRect(0, G, W, H - G); oleada(lerp(-100, W + 400, ease(clamp(k))), t, 900);
      grande('7:00 A.M.', 170, 1, ROJO); return reloj(1440 + 420, T('SURGE', 'HERE', ROJO)); },
    fin(t, lt, d, l) { const k = lt / d; c.fillStyle = '#4a403a'; c.fillRect(0, 0, W, H); for (let i = 0; i < 30; i++) { const f = (t * .1 + rnd(i)) % 1; c.fillStyle = `rgba(200,190,170,${.3 * (1 - f)})`; c.beginPath(); c.arc(rnd(i + 1) * W, H - f * H, 3, 0, 7); c.fill(); }
      c.fillStyle = '#6a605a'; c.beginPath(); c.moveTo(0, 700); for (let x = 0; x <= W; x += 60) c.lineTo(x, 700 - (rnd(x) * 40)); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      grande('SILENCE', 170, .9, '#fff'); return [T('POMPEII', 'BURIED', ROJO), T('TIME', '07:10', '#fff')]; },
    moldes(t, lt, d, l) { const k = lt / d; c.fillStyle = '#9a8a74'; c.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#a89880' : '#8a7a64'; c.fillRect(0, 200 + i * 140, W, 140); }
      etq(200, 260, 'ASH', '#fff', 36); etq(200, 540, 'PUMICE', '#fff', 36); const a = clamp(k / .5);
      // hueco con forma de persona tumbada
      c.save(); c.translate(W / 2, 700); c.globalAlpha = 1; enCapa(() => { S.dibujar(c, W / 2 + 120, 700, 1.4, { ...BOB, t: 0, cara: 'neutral', inclina: 1.5, manoD: [60, -160], codoD: 1 }); }); c.restore();
      c.save(); c.globalAlpha = .6 + .4 * a; c.filter = 'brightness(0.1)'; c.drawImage(oc, 0, 0); c.filter = 'none'; c.restore();
      c.strokeStyle = ORO; c.setLineDash([12, 10]); c.lineWidth = 5; c.beginPath(); c.ellipse(W / 2, 640, 340, 120, 0, 0, 7); c.stroke(); c.setLineDash([]);
      if (k > .5) etq(W / 2, 420, 'A HOLLOW SPACE', ORO, 56); return [T('POMPEII', 'BURIED'), T('LATER', 'CENTURIES')]; },
    moldes2(t, lt, d, l) { const k = lt / d; c.fillStyle = '#c9bea4'; c.fillRect(0, 0, W, H); c.fillStyle = '#9a8a74'; c.fillRect(0, 700, W, H - 700);
      S.dibujar(c, 520, 700, 1.25, { ...FIOR, t, cara: 'esfuerzo', manoD: [160, -200], manoT: [120, -140], codoD: -1, inclina: .2 });
      c.save(); c.translate(720, 470); c.rotate(.9 * clamp(k / .3)); c.fillStyle = '#7a6a5a'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-50, -60, 100, 120); c.strokeRect(-50, -60, 100, 120); c.restore();
      if (k < .5) { c.fillStyle = '#efeae0'; c.fillRect(760, 520, 22, 200); }
      if (k > .45) { const up = ease(clamp((k - .45) / .4)); yeso(() => S.dibujar(c, 1300, 900 - up * 80, 1.3, { ...GENTE[2], t: 0, cara: 'neutral', agacha: .8, inclina: .3, manoD: [70, -160], manoT: [40, -170], codoD: 1, codoT: 1 })); }
      etq(250, 470, 'GIUSEPPE FIORELLI', '#fff', 32); R.sello(c, 1500, 360, '1863', ROJO, lt / .4, .08, 0, 80); grande('PLASTER INTO THE HOLES', 170, .85, ORO); return [T('ARCHAEOLOGIST', 'FIORELLI'), T('YEAR', '1863'), T('METHOD', 'PLASTER')]; },
    bob(t, lt, d, l) { const k = lt / d;
      if (k < .45) { cubiculo(t, { lampara: 300 }); c.fillStyle = 'rgba(30,20,15,.35)'; c.fillRect(0, 0, W, H); horno(1100, G, 1.2, t, { fuego: true, panes: 1 }); bob(800, G + 10, 1.3, { cara: 'feliz', manoD: [150, -170], codoD: 1, agacha: .3 }); pan(800 + 150 * 1.01, G - 170 * 1.18, .6);
        const kk = clamp((k - .25) / .2); if (kk > 0) { c.save(); c.beginPath(); c.rect(1500, 300, 380, G - 300); c.clip(); oleada(1500 + kk * 600, t, 700); c.restore(); } c.strokeStyle = INK; c.lineWidth = 8; c.strokeRect(1500, 300, 380, G - 300);
        grande('BOB GOT HIS BREAD', 170, .85, '#fff'); return reloj(1440 + 419, T('BREAD', 'READY!', VERDE)); }
      if (k < .5) { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); if (k < .46) sfx('boom', t, 1); return reloj(1440 + 420, T('BOB', '…', ROJO)); }
      c.fillStyle = '#c9bea4'; c.fillRect(0, 0, W, H); c.fillStyle = '#9a8a74'; c.fillRect(0, G, W, H - G); horno(W / 2, G, 1.6, t, { panes: 9, carb: true });
      rueda(W / 2, 260, 81, clamp((k - .5) / .35), { etiqueta: 'LOAVES STILL IN THE OVEN', size: 90 }); if (Math.abs(k - .85) < .015) sfx('ding', t, 1);
      return [T('BAKERY', 'EXCAVATED'), T('LOAVES', '81'), T('BAKED IN', 'AD 79')]; },
    bob2(t, lt, d, l) { if (lt < .05) { sfx('golpe', t, 1); sfx('rayado', t, .5); } const k = lt / d; c.fillStyle = '#5a4e44'; c.fillRect(0, 0, W, H); c.fillStyle = '#3a322c'; c.fillRect(0, G, W, H - G); horno(420, G, 1.1, t, { panes: 6, carb: true });
            yeso(() => { S.dibujar(c, 1300, G + 10, 1.35, { ...BOB, t: 0, cara: 'muerto', agacha: .6, inclina: .15, manoD: [130, -150], codoD: 1, manoT: [-40, -160] }); pan(1300 + 130 * 1.06, G + 10 - 150 * 1.23, .55); });
      const g = clamp((k - .2) / .6); S.fantasma(c, 1300, G - 20, 1.2, g, t); if (g > .05 && g < .95) pan(1300 + 70, G - 20 - g * 420 * 1.2 - 120, .45);
      R.sello(c, 560, 400, 'RIP BOB · AD 79', ROJO, (k - .1) / .3, -.06, 0, 80); grande('STILL HOLDING THE BREAD', 170, .8, ROJO); return [T('CAST', 'BOB'), T('HOLDING', 'A LOAF'), T('BOB', 'GHOST', '#c9c4ff')]; },
    cierre(t, lt, d, l) { const k = lt / d; cielo(); vesubio(1400, 640, .9, t);
      for (let i = 0; i < 8; i++) { const x = 60 + i * 240; c.fillStyle = [OCRE, ROJOP, CREMA][i % 3]; c.fillRect(x, 560 + (i % 3) * 40, 200, G - 560 - (i % 3) * 40); c.fillStyle = 'rgba(0,0,0,.15)'; c.beginPath(); c.moveTo(x, 560 + (i % 3) * 40); for (let j = 0; j <= 5; j++) c.lineTo(x + j * 40, 560 + (i % 3) * 40 + rnd(i * 9 + j) * 60); c.lineTo(x + 200, 560); c.fill(); }
      c.fillStyle = 'rgba(90,80,60,.75)'; c.fillRect(1280, 520, W - 1280, G - 520); etq(1600, 700, '~1/3 STILL BURIED', '#fff', 44); c.fillStyle = '#b8b2a6'; c.fillRect(0, G, W, H - G);
      for (let i = 0; i < 3; i++) S.dibujar(c, (lt * 100 + i * 520) % 1200, G + 10, 1, { ...GENTE[i], t, anda: t * 1.2, cara: 'sorpresa', gorra: '#3a6a9a', manoD: [80, -200], codoD: -1 });
      const r = clamp(k / .6); rueda(W / 2 - 200, 300, 1150, r, { prefijo: '~', etiqueta: 'VICTIMS FOUND SO FAR', size: 90 }); if (r >= 1 && k < .63) sfx('campana', t, .5);
      return [T('POMPEII', 'TODAY'), T('VICTIMS FOUND', '~1,150', ROJO), T('UNEXCAVATED', '~1/3')]; },
    cierre2(t, lt, d, l) { const k = lt / d; cielo(); vesubio(W / 2, 760, 1.2, t); c.fillStyle = 'rgba(200,60,40,.22)'; c.beginPath(); c.ellipse(W / 2, 800, 900, 260, 0, 0, 7); c.fill();
      for (let i = 0; i < 40; i++) { const x = rnd(i) * W, y = 700 + rnd(i + 1) * 170; c.fillStyle = ['#efe6d2', '#e8c09a', '#d8d0c0'][i % 3]; c.fillRect(x - 30, y - 40, 60, 40); c.fillStyle = '#a84a2a'; c.fillRect(x - 34, y - 46, 68, 8); }
      c.fillStyle = '#8a8a8e'; c.fillRect(0, G, W, H - G); rueda(W / 2, 260, 600000, clamp(k / .6), { prefijo: '~', etiqueta: 'PEOPLE IN THE DANGER ZONE', size: 90 }); etq(W / 2, 420, 'LAST ERUPTION: 1944', '#fff', 40);
      return [T('VESUVIUS', 'ACTIVE', ROJO), T('LAST ERUPTION', '1944'), T('RED ZONE', '~600,000')]; },
    comentario(t, lt, d, l) { c.fillStyle = '#16141e'; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = .5; vesubio(W / 2, 1000, 1.2, t, { erup: .8, noche: true }); c.restore();
      bob(480, 860, 1.3, { anda: t * 3, cara: 'miedo', inclina: .2, manoD: [80, -250], manoT: [-60, -260], codoD: -1, codoT: 1 }); horno(1450, 880, .8, t, { fuego: true }); bob(1250, 860, 1.2, { cara: 'contento', agacha: .3, manoD: [110, -160], codoD: 1 });
      etq(480, 440, 'A · RUN', ORO, 60); etq(1400, 440, 'B · STAY INSIDE', ORO, 60); const p = 1 + .05 * Math.sin(t * 7); c.save(); c.translate(W / 2, 640); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.9)'; c.beginPath(); c.roundRect(-270, -50, 540, 100, 30); c.fill(); c.strokeStyle = ORO; c.lineWidth = 5; c.stroke(); c.fillStyle = ORO; c.font = '900 50px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('COMMENT A OR B ↓', 0, 4); c.restore();
      grande('WHAT WOULD YOU DO?', 170, .9, '#fff'); return [T('YOUR CHOICE', 'A OR B', ORO)]; },
    siguiente(t, lt, d, l) { const k = lt / d; cielo({ noche: true }); c.fillStyle = '#0a1424'; c.fillRect(0, 700, W, H - 700);
      // transatlántico de cuatro chimeneas de noche
      c.fillStyle = '#16161c'; c.beginPath(); c.moveTo(200, 560); c.lineTo(1700, 560); c.lineTo(1640, 760); c.lineTo(260, 760); c.closePath(); c.fill(); c.fillStyle = '#efe6d2'; c.fillRect(260, 500, 1360, 60);
      for (let i = 0; i < 4; i++) { c.fillStyle = '#d98a2a'; c.fillRect(480 + i * 260, 330, 90, 170); c.fillStyle = '#16161c'; c.fillRect(480 + i * 260, 330, 90, 34); }
      c.fillStyle = '#ffd98a'; for (let i = 0; i < 30; i++) c.fillRect(300 + i * 45, 600 + (i % 2) * 40, 14, 10);
      bob(1500, 500, 1, { cara: k < .4 ? 'cansado' : 'sorpresa', cuerpo: '#2a2a30', cuello: '#efe6d2', manoD: [80, -250], codoD: -1 });
      etq(W / 2, 215, 'NEXT EPISODE', '#fff', 40); etq(W / 2, 290, 'A SHIP THAT CAN\'T SINK', ORO, 72); return [T('NEXT', 'APRIL 1912', ORO), T('BOB', 'ALIVE', VERDE)]; },
  };
  const GOLPES = { gancho: [0], regla: [.05], titulo: [0], temblor: [.1], una: [.05], columna: [.3], piedras: [.1], techo2: [.6], flujo: [.3], surge: [.4], bob2: [0], cierre: [.6], fecha2: [.55] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; c.save(); c.scale(MW / W, MH / H); const t = 1.3; NOW = t;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a1a14'); g.addColorStop(.6, '#a0401a'); g.addColorStop(1, '#ffb04a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    vesubio(1350, 900, 1.25, t, { erup: 1, brilla: true });
    c.save(); c.translate(0, 120); casas(t, { y0: 620 }); c.restore(); c.fillStyle = 'rgba(40,10,4,.35)'; c.fillRect(0, 500, W, H); lapilli(t, 60);
    const v = c.createRadialGradient(W * .4, H * .55, 300, W * .4, H * .55, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.65)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
    const SB = 4.4, bx = 560, by = H + 680; S.dibujar(c, bx, by, SB, { ...BOB, t, cara: 'miedo', habla: 1, inclina: -.08, cabeza: -.12, mira: .55, manoD: [150, -330], manoT: [-150, -320], codoD: -1, codoT: 1 });
    pan(900, 740, 1.5);
    c.save(); c.translate(1500, 820); c.rotate(-.05); c.fillStyle = ROJO; c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.roundRect(-380, -95, 760, 190, 24); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.font = '900 130px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('7 HOURS', 0, 8); c.restore();
    etq(1500, 980, 'LEFT', ORO, 140, -.05);
    c.restore(); c = prev; };

  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    NOW = t; const L = TL.lineas; let i = 0; for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); TXT = [];
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx) * (1 + .05 * clamp(lt / d)); c.save(); c.translate(W / 2, H * .5); c.scale(z, z); c.translate(-W / 2, -H * .5);
    const campos = (ESC[l.escena] || ESC.titulo)(t, lt, d, l); c.restore();
    c.setTransform(1, 0, 0, 1, 0, 0); const txt = TXT; TXT = null; txt.forEach(([s, y, sc, col, a]) => s && grande(s, y, sc, col, a));
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.3 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .3); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && f.k !== 'TIME' && f.k !== 'ERUPTION IN' && !/^(…|\d+)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    const q = PJ[l.quien]; if (q) C.etiqueta(c, W, H, q.nombre, q.color, clamp((t - l.inicio + .1) * 5) * clamp((l.fin + .2 - t) * 5));
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, q ? q.color : null, { pop: true });
  };
  window.__ready = true;
})();
