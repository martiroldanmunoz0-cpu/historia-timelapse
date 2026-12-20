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
  // Short 045 · La antorcha de la Estatua de la Libertad, cerrada desde Black Tom (30-7-1916) · reglas 25-30
  // escenas: gancho | gancho2 | muelle | espias | boom | bob | bob2 | respuesta | pregunta (+ final)
  const BOB = { ...S.BOB, cuerpo: '#6a4a3a', cuello: '#e8e2d2', pantalon: true };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const ESPIA = [S.nuevo({ cuerpo: '#2a2a2a', cuello: '#3a3a3a', gorra: '#1a1a1a', pelo: 'corto', colorPelo: '#1a1a1a', barba: '#2a2a2a', pantalon: true }), S.nuevo({ cuerpo: '#3a3228', cuello: '#3a3a3a', gorra: '#2a2218', pelo: 'corto', colorPelo: '#4a3a2a', pantalon: true })];
  const GUARDA = S.nuevo({ cuerpo: '#4a5a3a', cuello: '#e8e2d2', gorra: '#5a4a2a', pelo: 'corto', colorPelo: '#3a2a1a', pantalon: true });
  const VERDIN = '#5fae96', VERDIN2 = '#3f8a74', DORADO = '#f0c040';
  const NOCHE = (g0 = '#060814', g1 = '#22304e') => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, g0); g.addColorStop(1, g1); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${.3 + .5 * rnd(i + 40)})`; c.fillRect(rnd(i) * W, rnd(i + 9) * 1000, 3, 3); } };
  const agua = (y) => { c.fillStyle = '#0c1a2c'; c.fillRect(0, y, W, H - y); c.strokeStyle = 'rgba(160,190,230,.22)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const x = (rnd(i) * W + NOW * 30) % W; c.beginPath(); c.moveTo(x, y + 25 + i * 30); c.lineTo(x + 60, y + 25 + i * 30); c.stroke(); } };
  function llama(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); const f = 1 + .05 * Math.sin(t * 9);
    const g = c.createRadialGradient(0, -150, 20, 0, -150, 380); g.addColorStop(0, 'rgba(255,220,120,.55)'); g.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = g; c.fillRect(-380, -530, 760, 760);
    c.scale(1, f); poly([[-120, 0], [-150, -140], [-70, -240], [-40, -330], [10, -420], [50, -300], [110, -250], [150, -130], [120, 0]], DORADO, 7); poly([[-60, 0], [-70, -120], [0, -260], [60, -130], [60, 0]], '#ffe08a', 0); c.restore(); }
  function antorcha(x, y, s, t, o = {}) { // y = suelo del balcón
    c.save(); c.translate(x, y); c.scale(s, s);
    poly([[-90, 0], [90, 0], [60, 420], [-60, 420]], VERDIN, 7); for (let i = 0; i < 4; i++) { c.strokeStyle = VERDIN2; c.lineWidth = 5; c.beginPath(); c.moveTo(-70 + i * 10, 60 + i * 90); c.lineTo(70 - i * 10, 60 + i * 90); c.stroke(); }
    poly([[-260, 0], [260, 0], [230, 40], [-230, 40]], VERDIN2, 7); poly([[-130, 0], [130, 0], [110, -140], [-110, -140]], VERDIN, 7);
    if (o.cerrada) { c.strokeStyle = '#9a9aa2'; c.lineWidth = 14; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(-60 + i * 24, -70 + (i % 2) * 10, 14, 0, 7); c.stroke(); } rect(-34, -60, 68, 56, '#b0a020', 5); }
    c.restore(); if (!o.sinLlama) llama(x, y - 140 * s, s, t);
    c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = VERDIN2; c.lineWidth = 7; c.beginPath(); c.moveTo(-250, -90); c.lineTo(250, -90); c.stroke(); for (let px = -240; px <= 240; px += 40) { c.beginPath(); c.moveTo(px, -90); c.lineTo(px, 0); c.stroke(); } c.restore(); }
  function brazo(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); poly([[-80, 380], [80, 380], [260, 1400], [-200, 1400]], VERDIN, 7); c.strokeStyle = VERDIN2; c.lineWidth = 6; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-60 + i * 30, 420 + i * 150); c.quadraticCurveTo(i * 30, 520 + i * 150, 60 + i * 40, 460 + i * 150); c.stroke(); } c.restore(); }
  function metralla(x, y, r, rot) { c.save(); c.translate(x, y); c.rotate(rot); poly([[-r, -r * .3], [-r * .2, -r], [r, -r * .4], [r * .5, r * .8], [-r * .6, r * .5]], '#4a4a52', 5); c.fillStyle = 'rgba(255,140,40,.8)'; c.beginPath(); c.arc(0, 0, r * .35, 0, 7); c.fill(); c.restore(); }
  function explosion(x, y, k, s = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); const r = 80 + 520 * Math.pow(clamp(k), .5);
    const g = c.createRadialGradient(0, 0, 10, 0, 0, r); g.addColorStop(0, `rgba(255,255,220,${1 - k * .5})`); g.addColorStop(.35, `rgba(255,170,40,${.9 - k * .5})`); g.addColorStop(1, 'rgba(200,40,20,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.restore(); humo(x, y - 60, clamp(k), 10, '70,60,60'); }
  function ciudad(y, rotas = 0) { for (let i = 0; i < 9; i++) { const w = 90 + rnd(i) * 60, h = 200 + rnd(i + 5) * 380, x = i * 125 - 20; rect(x, y - h, w, h, '#1a1e2e', 4);
      for (let v = 0; v < 10; v++) { const vx = x + 15 + (v % 3) * 25, vy = y - h + 25 + Math.floor(v / 3) * 50; if (vy > y - 20) continue; c.fillStyle = rnd(i * 10 + v) < rotas ? '#3a2a2a' : '#f0d070'; c.fillRect(vx, vy, 14, 22); } } }
  function muelle(t, k) { NOCHE(); agua(1150); c.save(); c.translate(150, 1150); c.scale(.55, .55); brazo(0, -1200, .8); antorcha(0, -1200, .8, t, { sinLlama: false }); c.restore();
    rect(420, 1080, 660, 70, '#5a4a3a', 5); for (let i = 0; i < 3; i++) { rect(460 + i * 200, 960, 180, 120, '#6a2a1a', 5); circ(500 + i * 200, 1085, 18, '#222', 4); circ(600 + i * 200, 1085, 18, '#222', 4); }
    for (let i = 0; i < 8; i++) { rect(450 + (i % 4) * 150, 840 - Math.floor(i / 4) * 80, 120, 80, '#8a6a3a', 4); etq(510 + (i % 4) * 150, 880 - Math.floor(i / 4) * 80, i % 2 ? 'TNT' : 'SHELLS', '#ffd23f', 24); } }
  const BS = 2.6, BX = 300, BY = 1250, TXX = 680;
  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('boom')) - .2], [ini(esc('boom')) + .6, ini(esc('bob2')) + .3]]); };

  // ---------- fotograma 0: Bob GRANDE en el balcón de la antorcha, de noche; detrás estalla el muelle y la metralla vuela hacia él ----------
  const ledger0 = () => [T('TORCH', 'CLOSED', ROJO), T('SINCE', '1916', ORO), T('BOB', 'ON IT', ROJO)];
  const gancho0 = (t, k = 1) => { NOCHE(); agua(1700); const kk = (t % 1.6) / 1.6; explosion(170, 1650, kk, 1.1); brazo(TXX, BY, 1); antorcha(TXX, BY, 1, t);
    bob(BX, BY, BS, { cara: 'sorpresa', mira: -.6, manoD: [70, -150], manoT: [-60, -150], codoD: -1, codoT: -1 });
    for (let i = 0; i < 3; i++) { const q = ((t * .9 + i * .33) % 1); metralla(lerp(100, BX + 40, q), lerp(1500, 760 + i * 70, q), 26 - i * 4, t * 5 + i); }
    flecha(140, 1280, 240, 1000, ROJO); if (k != null) B('CLOSED. WHY?', '#ffffff'); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('boom', 0, 1); sfx('golpe', 0, 1); } if ((t % 1.6) < .04) sfx('boom', t, .5); gancho0(t); return ledger0(); },
    gancho2(t, lt, d, l) { const k = lt / d; NOCHE(); const z = 1.6; c.save(); c.translate(540, 1500); c.scale(z, z); c.translate(-540, -1250); antorcha(540, 1250, 1.3, t, { cerrada: true }); c.restore();
      if (k > .4) { R.sello(c, 540, 1300, 'NO ENTRY', ROJO, (lt - .4 * d) / .4, -.1, 0, 100); if (k < .43) sfx('golpe', t, 1); }
      R.rueda(c, 540, 700, 1916, clamp(k / .35), { año: true, size: 110, etiqueta: 'LAST VISITOR', desde: lt - .35 * d }); if ((t * 10) % 1 < .12 && k < .35) sfx('tic', t, .4);
      B('WHAT HAPPENED?', ORO); return [T('TORCH', 'LOCKED', ROJO), T('VISITORS', '0', ROJO), T('WHY', '?', ORO)]; },
    muelle(t, lt, d, l) { const k = lt / d; muelle(t, k); etq(250, 620, '2:00 AM', '#ffffff', 70, -.05);
      R.rueda(c, 540, 1300, 2000000, clamp(k / .5), { prefijo: '~', sufijo: ' LB', size: 70, etiqueta: 'EXPLOSIVES', desde: lt - .5 * d }); if ((t * 10) % 1 < .12 && k < .5) sfx('tic', t, .4);
      B('BLACK TOM PIER', '#ffffff'); return [T('PIER', 'BLACK TOM', ORO), T('CARGO', 'EXPLOSIVES', ROJO), T('TIME', '2 AM', ORO)]; },
    espias(t, lt, d, l) { const k = lt / d; muelle(t, k); for (let i = 0; i < 2; i++) S.dibujar(c, 520 + i * 260 + k * 60, 1560, 2.2, { ...ESPIA[i], t: t + i, cara: 'pillo', mira: .5, anda: t, manoD: [90, -120], codoD: 1 });
      const fx = 720 + k * 60, fy = 1240; for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffd23f' : '#ff7a2a'; c.fillRect(fx + 60 + (rnd(i + t * 30) - .5) * 60, fy + (rnd(i + 3 + t * 30) - .5) * 60, 8, 8); } if ((t * 6) % 1 < .1) sfx('chispazo', t, .5);
      B('SABOTEURS', ROJO); return [T('WHO', 'GERMAN SPIES', ROJO), T('WAR', 'WWI', ORO), T('FUSE', 'LIT', ROJO)]; },
    boom(t, lt, d, l) { const k = lt / d; c.save(); temblor(1 - k, 30); NOCHE('#2a0a04', '#6a2a10'); explosion(540, 1100, clamp(k / .6), 1.8); ciudad(1700, clamp(k * 1.4)); agua(1700);
      for (let i = 0; i < 14; i++) { const q = clamp(k * 1.5 - rnd(i) * .3); c.fillStyle = 'rgba(200,230,255,.85)'; c.save(); c.translate(rnd(i + 2) * W, 1000 + q * 700 + rnd(i) * 200); c.rotate(q * 6 + i); c.fillRect(-14, -6, 28, 12); c.restore(); } c.restore();
      destello(clamp(k / .25)); if (k < .03) { sfx('boom', t, 1.4); sfx('derrumbe', t, 1); } if (Math.abs(k - .35) < .02) sfx('rayado', t, .5);
      B('BOOM', ORO); return [T('BLAST', 'HUGE', ROJO), T('WINDOWS', 'SMASHED', ROJO), T('FELT IN', 'MANHATTAN', ORO)]; },
    bob(t, lt, d, l) { const k = lt / d; NOCHE(); for (let i = 0; i < 4; i++) { const q = ((t * .7 + i * .25) % 1); explosion(150 + i * 240, 1500 - i * 40, q, .5); } agua(1700); brazo(TXX, BY, 1); antorcha(TXX, BY, 1, t);
      const ap = Math.sin(t * 14) > 0; bob(BX, BY, BS, { cara: 'feliz', mira: -.5, manoD: ap ? [20, -190] : [80, -190], manoT: ap ? [-10, -190] : [-70, -190], codoD: -1, codoT: -1 }); if ((t * 7) % 1 < .1) sfx('pop', t, .5);
      etq(BX + 20, 540, 'OOOH!', ORO, 90, -.08); B('FIREWORKS?', ORO); return [T('BOB THINKS', 'FIREWORKS', VERDE), T('IT IS', 'A BOMB', ROJO), T('BOB', 'CLAPPING', ORO)]; },
    bob2(t, lt, d, l) { const k = lt / d; NOCHE(); explosion(170, 1650, .5, 1.1); agua(1700); brazo(TXX, BY, 1); antorcha(TXX, BY, 1, t); const hit = .32;
      if (k < hit) { const ap = Math.sin(t * 14) > 0; bob(BX, BY, BS, { cara: 'feliz', mira: -.5, manoD: ap ? [20, -190] : [80, -190], manoT: ap ? [-10, -190] : [-70, -190], codoD: -1, codoT: -1 }); metralla(lerp(-60, BX, k / hit), lerp(1500, 750, k / hit), 34, t * 6); }
      else { const q = clamp((k - hit) / .25); c.save(); c.translate(lerp(BX, BX - 200, q), BY + q * 700); c.rotate(-q * 2.4); bob(0, 0, BS, { cara: 'muerto' }); c.restore(); }
      if (Math.abs(k - hit) < .015) { sfx('golpe', t, 1.4); sfx('rayado', t, .6); }
      if (k > .55) { const r = (k - .55) / .45; if (r < .04) sfx('campana', t, .6); ghost(BX, 1150, r / .7, 1.8); R.sello(c, 620, 900, 'RIP BOB', ROJO, r / .15, -.08, 0, 110); }
      B(k < hit ? 'HE CLAPPED' : 'OH, BOB', k < hit ? ORO : ROJO); return [T('SHRAPNEL', 'INCOMING', ROJO), T('BOB', k > .55 ? 'GHOST' : 'CLAPPING', k > .55 ? '#c9c4ff' : ORO), T('TORCH', 'DAMAGED', ROJO)]; },
    respuesta(t, lt, d, l) { const k = lt / d; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8ac0e8'); g.addColorStop(1, '#e0eef6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.save(); c.translate(540, 0); poly([[-170, 700], [170, 700], [260, H], [-260, H]], VERDIN, 8); poly([[-120, 740], [120, 740], [190, H], [-190, H]], '#1a2a24', 0);
      c.strokeStyle = '#c8c8c8'; c.lineWidth = 8; c.beginPath(); c.moveTo(-50, 760); c.lineTo(-50, H); c.moveTo(50, 760); c.lineTo(50, H); c.stroke(); for (let y = 800; y < H; y += 60) { c.beginPath(); c.moveTo(-50, y); c.lineTo(50, y); c.stroke(); }
      S.dibujar(c, 0, lerp(1700, 1150, ease(k)), 1.7, { ...GUARDA, t, cara: 'esfuerzo', manoD: [40, -230], manoT: [-40, -200], codoD: 1, codoT: 1 }); c.restore(); antorcha(540, 700, .9, t, { cerrada: true });
      etq(840, 1300, '~40 FT', ORO, 70, .08); flecha(800, 1360, 650, 1500, ORO); if (k > .5) { R.sello(c, 540, 1250, 'CLOSED SINCE 1916', ROJO, (lt - .5 * d) / .4, -.08, 0, 70); if (k < .53) sfx('golpe', t, 1); }
      B('STAFF ONLY', '#ffffff'); return [T('TORCH', 'CLOSED', ROJO), T('LADDER', '~40 FT', ORO), T('WHO', 'STAFF', VERDE)]; },
    pregunta(t, lt, d, l) { const k = lt / d; NOCHE(); agua(1700); brazo(TXX, BY, 1); antorcha(TXX, BY, 1, t, { cerrada: true }); ghost(BX, 1150, .35 + .05 * Math.sin(t * 2), 1.8);
      caja2('WOULD YOU CLIMB IT? YES / NO', 1000, ORO); if (k > .4) sig('TOMORROW: BOB VS. ANOTHER FAMOUS PLACE'); B('YES OR NO?', '#ffffff');
      return [T('TORCH', 'CLOSED', ROJO), T('LADDER', '~40 FT', ORO), T('YOU', '?', ORO)]; },
    final(t, lt, d, l) { return ESC.pregunta(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.4], muelle: [], espias: [], boom: [.02], bob: [], bob2: [.32], respuesta: [.5], pregunta: [] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.0; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -650); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'CLOSED', 1, 1.1, ROJO); C.grande(c, 1080, 480, 'SINCE 1916', 1, 1.0, '#ffffff'); c.restore(); c.restore(); c = prev; };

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
