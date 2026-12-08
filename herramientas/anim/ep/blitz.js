// Largo L02 · Serie "Bob wakes up in…" · Episodio 1: Londres, sábado 7 de septiembre de 1940 (primer día del Blitz). 16:9, 1920x1080.
// Bob vive el día hora a hora (06:30 → noche). Escenas ORIGINALES de este episodio (no se reutilizan decorados de otros vídeos).
// El Ledger lleva la HORA del día y la cuenta atrás hasta las sirenas (16:43).
(function () {
  const cv = document.getElementById('c'), W = cv.width, H = cv.height, S = Stickman, C = Capa, R = Recompensas;
  const c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', ORO = R.ORO, ROJO = R.ROJO, VERDE = R.VERDE, G = 880, LADRILLO = '#8e4a36';
  let TXT = null; const grande = (txt, y = 290, sc = 1, col = ORO, a = 1) => (y = Math.max(y, 290), TXT) ? TXT.push([txt, y, sc, col, a]) : C.grande(c, W, y, txt, a, sc * .8, col);
  const etq = (x, y, txt, col = '#fff', sz = 44, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.font = `900 ${sz}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = sz / 5; c.strokeStyle = INK; c.strokeText(txt, 0, 0); c.fillStyle = col; c.fillText(txt, 0, 0); c.restore(); };

  // ---------- reparto (Londres, 1940) ----------
  const BOB = { ...S.BOB, cuerpo: '#4f5d6e', cuello: '#e8e2d2', cinto: '#2a2a30' };
  const PJ = {
    'MRS. COLLINS': { nombre: 'MRS. COLLINS · NEXT DOOR', color: '#ffb3d0', ropa: S.nuevo({ cuerpo: '#8a4a6a', cuello: '#efe6d2', pelo: 'mono', colorPelo: '#a8a29a' }) },
    FOREMAN: { nombre: 'FOREMAN · LONDON DOCKS', color: '#9ad0ff', ropa: S.nuevo({ cuerpo: '#34404e', cuello: '#d8d0c0', pelo: 'corto', colorPelo: '#2a1a10', gorro: '#2a2a30', barba: '#3a2a1a' }) },
    WARDEN: { nombre: 'A.R.P. WARDEN', color: '#ffd35a', ropa: S.nuevo({ cuerpo: '#262c3a', cuello: '#3a4256', pelo: 'corto', colorPelo: '#1a1a1a', casco: true }) },
  };
  const VEC = PJ['MRS. COLLINS'].ropa, CAP = PJ.FOREMAN.ropa, VIG = PJ.WARDEN.ropa;
  const GENTE = [0, 1, 2, 3, 4].map(i => S.nuevo({ cuerpo: ['#6a5040', '#3e5a4a', '#7a3a3a', '#4a4a6a', '#8a7a5a'][i], cuello: '#e0d8c8', pelo: ['corto', 'mono', 'lado', 'calvo', 'corto'][i], colorPelo: ['#3a2414', '#6b3e1f', '#1a1a1a', '#555', '#8a6a3a'][i], gorro: i === 0 ? '#3a3a40' : undefined }));
  const NINOS = [0, 1, 2].map(i => S.nuevo({ cuerpo: ['#a04a3a', '#4a6a9a', '#6a8a4a'][i], cuello: '#efe6d2', pelo: ['lado', 'mono', 'despeinado'][i], colorPelo: ['#5a3a20', '#c9a46a', '#3a2414'][i] }));

  // ---------- sonido ----------
  let TL = null, NOW = 0; const SFX = [], vistos = new Set(); window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  const ini = l => l.inicio - .05, esc = n => TL.lineas.find(l => l.escena === n);
  window.setTimeline = tl => { TL = tl;
    R.musica(sfx, [[0, ini(esc('sirenas')) - .3], [ini(esc('fuego')), ini(esc('bob2'))], [ini(esc('cierre')) + 1, tl.total + .2]], .32);
    sfx('ciudad', ini(esc('calle')), .18, ini(esc('sirenas')) - ini(esc('calle')));
    sfx('sirena', ini(esc('sirenas')), 1, 7); sfx('pajaros', ini(esc('allclear')) + 1.5, .3, 4); sfx('fuego', ini(esc('fuego')), .35, ini(esc('refugio')) - ini(esc('fuego'))); };
  const T = (k, v, color) => ({ k, v, color });
  const hhmm = m => { m = ((Math.floor(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const SIRENA = 16 * 60 + 43;
  const reloj = (min, extra) => { const f = [T('LONDON', 'SAT 7 SEP 1940'), T('TIME', hhmm(min), '#ffffff')];
    f.push(min < SIRENA ? T('SIRENS IN', hhmm(SIRENA - min), ROJO) : T('RAID', 'ON', ROJO)); if (extra) f.push(extra); return f; };

  // ---------- piezas de dibujo ----------
  function cielo(t, o = {}) { const g = c.createLinearGradient(0, 0, 0, G); const [a, b] = o.noche ? ['#0b0f22', '#25203a'] : o.naranja ? ['#3a1210', '#ff7a2a'] : o.tarde ? ['#7ab0e0', '#ffe2b0'] : ['#8ec0ea', '#e6f2fa'];
    g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, G);
    if (o.noche) for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${.3 + .5 * rnd(i)})`; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * 500, 2, 2); } }
  function suelo(col = '#6a6a72') { c.fillStyle = col; c.fillRect(0, G, W, H - G); c.fillStyle = 'rgba(0,0,0,.12)'; for (let x = 0; x < W; x += 120) c.fillRect(x, G, 3, H - G); }
  function ventana(x, y, w, h, o = {}) { c.fillStyle = o.luz ? '#ffd98a' : o.negra ? '#14141c' : '#9ec4dc'; c.fillRect(x, y, w, h); c.strokeStyle = '#e8e0d0'; c.lineWidth = 7; c.strokeRect(x, y, w, h);
    c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.stroke();
    if (o.cinta) { c.strokeStyle = 'rgba(240,230,200,.95)'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y + h); c.moveTo(x + w, y); c.lineTo(x, y + h); c.stroke(); } }
  function fila(t, o = {}) { // fila de casas adosadas del East End
    for (let i = -1; i < 6; i++) { const x = i * 360 + (o.off || 0); c.fillStyle = i % 2 ? LADRILLO : '#9a5440'; c.fillRect(x, 260, 360, G - 260);
      c.strokeStyle = 'rgba(50,20,10,.25)'; c.lineWidth = 2; for (let y = 280; y < G; y += 24) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 360, y); c.stroke(); }
      c.fillStyle = '#4a3a3a'; c.fillRect(x, 240, 360, 26); c.fillStyle = '#6a3a2a'; c.fillRect(x + 250, 170, 60, 80);
      ventana(x + 50, 340, 110, 150, { cinta: o.cinta, negra: o.noche, luz: o.luz && i === 2 }); ventana(x + 200, 340, 110, 150, { cinta: o.cinta, negra: o.noche });
      ventana(x + 50, 600, 110, 150, { cinta: o.cinta, negra: o.noche }); c.fillStyle = ['#1e3a2a', '#3a1e1e', '#1e2a3a'][((i % 3) + 3) % 3]; c.fillRect(x + 215, 600, 90, G - 600); c.fillStyle = ORO; c.beginPath(); c.arc(x + 290, 750, 6, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.font = '700 24px Inter'; c.textAlign = 'center'; c.fillText(String(12 + i * 2), x + 260, 590);
      if (o.sacos) sacos(x + 205, G, 3); } }
  function sacos(x, y, filas = 3) { for (let f = 0; f < filas; f++) for (let i = 0; i < 4 - (f % 2); i++) { const sx = x + i * 30 + (f % 2) * 15, sy = y - 18 - f * 26; c.fillStyle = '#c9b48a'; c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.roundRect(sx - 4, sy - 12, 38, 26, 10); c.fill(); c.stroke(); } }
  function globo(x, y, s, t) { c.save(); c.translate(x, y + Math.sin(t * .8 + x) * 8); c.scale(s, s); c.strokeStyle = 'rgba(40,40,50,.6)'; c.lineWidth = 2 / s; c.beginPath(); c.moveTo(0, 30); c.lineTo(0, 900); c.stroke();
    c.fillStyle = '#c8ccd2'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 90, 34, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#aeb3ba'; for (const a of [-1, 0, 1]) { c.beginPath(); c.moveTo(-70, a * 6); c.lineTo(-120, a * 34 - (a ? 0 : 0)); c.lineTo(-96, a * 6); c.fill(); c.stroke(); } c.restore(); }
  function bombardero(x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s); c.fillStyle = o.col || '#2a2a30';
    c.beginPath(); c.ellipse(0, 0, 120, 16, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-30, -4); c.lineTo(10, -4); c.lineTo(-30, -150); c.lineTo(-60, -150); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-30, 4); c.lineTo(10, 4); c.lineTo(-30, 150); c.lineTo(-60, 150); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-110, 0); c.lineTo(-130, -50); c.lineTo(-100, -50); c.lineTo(-90, 0); c.lineTo(-100, 50); c.lineTo(-130, 50); c.fill(); c.beginPath(); c.ellipse(-20, -80, 26, 10, 0, 0, 7); c.ellipse(-20, 80, 26, 10, 0, 0, 7); c.fill(); c.restore(); }
  function caza(x, y, s, ang, col = '#3a4a3a') { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, 60, 9, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(-6, 0, 18, 70, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-50, 0); c.lineTo(-62, -24); c.lineTo(-62, 24); c.fill(); c.restore(); }
  function humo(x, y, t, n = 6, col = '60,55,60', esc = 1) { for (let i = 0; i < n; i++) { const f = (t * .25 + i / n) % 1; c.fillStyle = `rgba(${col},${.55 * (1 - f)})`; c.beginPath(); c.arc(x + Math.sin(i * 3 + t) * 30 * esc + f * 80 * esc, y - f * 420 * esc, (40 + f * 120) * esc, 0, 7); c.fill(); } }
  function llamas(x, y, w, h, t) { for (let i = 0; i < 3; i++) { c.fillStyle = ['#ff4a1a', '#ff9a2a', '#ffe08a'][i]; c.beginPath(); c.moveTo(x - w / 2, y); for (let j = 0; j <= 8; j++) { const xx = x - w / 2 + j * w / 8, hh = h * (1 - i * .3) * (.55 + .45 * Math.abs(Math.sin(t * 7 + j * 1.7 + x))); c.lineTo(xx, y - (j % 2 ? hh : hh * .5)); } c.lineTo(x + w / 2, y); c.fill(); } }
  function bomba(x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.lineJoin = 'round';
    // aletas de cola
    c.fillStyle = '#5a6a44'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-34, -96); c.lineTo(-62, -170); c.lineTo(62, -170); c.lineTo(34, -96); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0, -100); c.lineTo(0, -170); c.stroke(); c.fillStyle = '#3a4430'; c.fillRect(-62, -176, 124, 14); c.strokeRect(-62, -176, 124, 14);
    // cuerpo con brillo metálico
    const g = c.createLinearGradient(-50, 0, 50, 0); g.addColorStop(0, '#2e3826'); g.addColorStop(.35, '#8a9a6a'); g.addColorStop(.55, '#6a7a50'); g.addColorStop(1, '#262e1e'); c.fillStyle = g;
    c.beginPath(); c.moveTo(-36, -100); c.lineTo(36, -100); c.bezierCurveTo(62, -40, 62, 60, 0, 120); c.bezierCurveTo(-62, 60, -62, -40, -36, -100); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ffd23f'; c.beginPath(); c.rect(-52, -40, 104, 18); c.fill(); c.stroke(); c.beginPath(); c.rect(-48, 0, 96, 10); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-20, 10, 8, 50, .08, 0, 7); c.fill(); c.fillStyle = '#c94a3a'; c.beginPath(); c.arc(0, 112, 10, 0, 7); c.fill(); c.stroke();
    // estelas de caída
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 7; c.lineCap = 'round'; for (const sx of [-40, 0, 40]) { c.beginPath(); c.moveTo(sx, -200); c.lineTo(sx, -300 - Math.abs(sx)); c.stroke(); } c.restore(); }
  function rueda(x, y, v, k, o) { R.rueda(c, x, y, v, k, o); }
  function bob(x, y, s, a, b) { const o = typeof a === 'object' ? a : (b || {}); S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o }); }
  function pj(nom, x, y, s, t, o = {}) { S.dibujar(c, x, y, s, { ...PJ[nom].ropa, t, ...o }); }
  function taza(x, y, s = 1, humea = 0, t = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#f4efe2'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-26, -40); c.lineTo(26, -40); c.lineTo(20, 0); c.lineTo(-20, 0); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(30, -22, 12, -1.4, 1.4); c.stroke(); c.fillStyle = '#8a5a2a'; c.fillRect(-22, -38, 44, 8);
    if (humea) for (let i = 0; i < 3; i++) { const f = (t * .6 + i / 3) % 1; c.strokeStyle = `rgba(255,255,255,${.7 * (1 - f)})`; c.lineWidth = 4; c.beginPath(); c.moveTo(-10 + i * 10, -50 - f * 60); c.quadraticCurveTo(-20 + i * 10, -70 - f * 60, -10 + i * 10, -90 - f * 60); c.stroke(); } c.restore(); }
  function carnetRacion(x, y, s, rot = 0, txt = 'RATION BOOK') { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#d9c9a0'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-90, -120, 180, 240); c.strokeRect(-90, -120, 180, 240);
    c.fillStyle = INK; c.font = '900 24px Inter'; c.textAlign = 'center'; c.fillText(txt, 0, -80); c.font = '700 16px Inter'; c.fillText('MINISTRY OF FOOD', 0, -54); c.fillText('1940', 0, -32);
    c.strokeStyle = 'rgba(29,27,38,.4)'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-70, 0 + i * 26); c.lineTo(70, 0 + i * 26); c.stroke(); } c.restore(); }
  function radio(x, y, s, t, on) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#6a3e22'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.roundRect(-90, -130, 180, 130, [60, 60, 8, 8]); c.fill(); c.stroke();
    c.fillStyle = '#d9c9a0'; c.beginPath(); c.arc(0, -78, 40, 0, 7); c.fill(); c.stroke(); c.strokeStyle = '#6a3e22'; c.lineWidth = 3; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 10, -112); c.lineTo(i * 10, -44); c.stroke(); }
    if (on) for (let i = 0; i < 3; i++) { const f = (t * 1.2 + i / 3) % 1; c.strokeStyle = `rgba(255,210,63,${1 - f})`; c.lineWidth = 4; c.beginPath(); c.arc(0, -78, 50 + f * 60, -.6, .6); c.stroke(); c.beginPath(); c.arc(0, -78, 50 + f * 60, Math.PI - .6, Math.PI + .6); c.stroke(); } c.restore(); }
  function tetera(x, y, s, t, silba) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#b8bcc4'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(0, -50, 70, 55, 0, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(60, -60); c.lineTo(120, -100); c.lineTo(125, -90); c.lineTo(66, -40); c.fill(); c.stroke(); c.beginPath(); c.arc(0, -110, 40, Math.PI, 0); c.stroke();
    if (silba) { for (let i = 0; i < 4; i++) { const f = (t * 1.5 + i / 4) % 1; c.fillStyle = `rgba(255,255,255,${.8 * (1 - f)})`; c.beginPath(); c.arc(130 + f * 80, -110 - f * 90, 12 + f * 26, 0, 7); c.fill(); } } c.restore(); }
  function sirenaPoste(x, y, t, on) { c.fillStyle = '#3a3a40'; c.fillRect(x - 8, y - 420, 16, 420); c.save(); c.translate(x, y - 440); c.fillStyle = '#8a8e96'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.roundRect(-50, -40, 100, 70, 14); c.fill(); c.stroke();
    if (on) for (let i = 0; i < 4; i++) { const f = (t * 1.1 + i / 4) % 1; c.strokeStyle = `rgba(255,80,60,${1 - f})`; c.lineWidth = 6; for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 50, 0, 30 + f * 200, sx > 0 ? -.7 : Math.PI - .7, sx > 0 ? .7 : Math.PI + .7); c.stroke(); } } c.restore(); }
  function mapaTamesis(t, k, o = {}) { c.fillStyle = '#d8d0b8'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(120,100,70,.25)'; c.lineWidth = 2; for (let x = 0; x < W; x += 80) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.strokeStyle = '#4a7aa0'; c.lineWidth = 46; c.lineCap = 'round'; c.beginPath(); c.moveTo(-50, 560); c.bezierCurveTo(300, 520, 420, 700, 640, 640); c.bezierCurveTo(860, 580, 900, 420, 1120, 480); c.bezierCurveTo(1350, 540, 1500, 700, 1980, 640); c.stroke();
    etq(380, 480, 'LONDON', INK, 50); etq(1650, 560, 'THAMES ESTUARY →', '#2a4a6a', 34); if (o.muelles) { c.fillStyle = ROJO; c.globalAlpha = .55 + .3 * Math.sin(t * 6); c.beginPath(); c.ellipse(760, 620, 180, 90, 0, 0, 7); c.fill(); c.globalAlpha = 1; etq(760, 760, 'THE DOCKS', ROJO, 46); } }

  // ---------- escenarios ----------
  function dormitorio(t, o = {}) { const luz = o.luz ?? 1; c.fillStyle = '#7a6a8a'; c.fillRect(0, 0, W, H); c.fillStyle = '#86769a'; for (let x = 0; x < W; x += 90) c.fillRect(x, 0, 45, G);
    c.fillStyle = '#5a3e2a'; c.fillRect(0, G, W, H - G);
    const vx = 1180, vy = 200; c.fillStyle = luz > .5 ? '#ffe9b8' : '#2a3050'; c.fillRect(vx, vy, 420, 420); c.strokeStyle = '#efe6d2'; c.lineWidth = 14; c.strokeRect(vx, vy, 420, 420); c.beginPath(); c.moveTo(vx + 210, vy); c.lineTo(vx + 210, vy + 420); c.moveTo(vx, vy + 210); c.lineTo(vx + 420, vy + 210); c.stroke();
    if (luz > .5) { c.fillStyle = 'rgba(255,230,160,.18)'; c.beginPath(); c.moveTo(vx, vy + 420); c.lineTo(vx + 420, vy + 420); c.lineTo(vx + 200, G + 200); c.lineTo(vx - 400, G + 200); c.fill(); }
    const ab = o.cortina ?? 0; c.fillStyle = '#16161e'; c.fillRect(vx - 30, vy - 40, 240 * (1 - ab), 500); c.fillRect(vx + 450 - 240 * (1 - ab), vy - 40, 240 * (1 - ab), 500); c.fillStyle = '#3a3a40'; c.fillRect(vx - 60, vy - 56, 540, 18);
    // cama
    c.fillStyle = '#6a4a30'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(140, 640, 36, 260); c.strokeRect(140, 640, 36, 260); c.fillRect(140, 760, 760, 60); c.strokeRect(140, 760, 760, 60); c.fillRect(870, 700, 36, 200); c.strokeRect(870, 700, 36, 200);
    c.fillStyle = '#efe6d2'; c.fillRect(176, 720, 694, 44); c.strokeRect(176, 720, 694, 44);
    // mesilla con la caja de la máscara
    c.fillStyle = '#6a4a30'; c.fillRect(960, 720, 140, 180); c.strokeRect(960, 720, 140, 180); c.fillStyle = '#b8935a'; c.fillRect(985, 650, 90, 70); c.strokeRect(985, 650, 90, 70); c.strokeStyle = '#5a3a20'; c.lineWidth = 4; c.beginPath(); c.moveTo(990, 655); c.quadraticCurveTo(1030, 600, 1070, 655); c.stroke();
    // reloj despertador
    c.fillStyle = '#e8e0d0'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(1030 + 0, 600, 0, 0, 7); c.fill(); }
  function cocina(t, o = {}) { c.fillStyle = '#d9c9a0'; c.fillRect(0, 0, W, H); c.fillStyle = '#c9b88e'; c.fillRect(0, 520, W, G - 520); c.strokeStyle = 'rgba(80,60,30,.25)'; c.lineWidth = 2; for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x, 520); c.lineTo(x, G); c.stroke(); }
    c.fillStyle = '#5a4030'; c.fillRect(0, G, W, H - G); ventana(1450, 160, 300, 260, { cinta: true });
    c.fillStyle = '#efe6d2'; c.strokeStyle = INK; c.lineWidth = 4; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(760 + i * 120, 330, 40, 0, 7); c.fill(); c.stroke(); } // platos en la pared
    c.fillStyle = '#3a3a40'; c.fillRect(1180, 560, 220, 320); c.strokeRect(1180, 560, 220, 320); c.fillStyle = '#2a2a30'; c.fillRect(1200, 540, 180, 30); // fogón
    if (o.mesa !== false) { c.fillStyle = '#8a5a3a'; c.fillRect(300, 700, 760, 40); c.strokeRect(300, 700, 760, 40); c.fillRect(340, 740, 30, 160); c.fillRect(990, 740, 30, 160); } }
  function muelle(t, o = {}) { cielo(t, { naranja: o.fuego, noche: o.noche }); c.fillStyle = o.fuego ? '#3a1a14' : '#4a6a8a'; c.fillRect(0, 700, W, 120);
    // barco
    c.fillStyle = o.fuego ? '#1a1010' : '#2a2a30'; c.beginPath(); c.moveTo(200, 620); c.lineTo(1000, 620); c.lineTo(950, 740); c.lineTo(250, 740); c.closePath(); c.fill(); c.fillRect(420, 520, 160, 100); c.fillStyle = o.fuego ? '#2a1a1a' : '#c94a3a'; c.fillRect(470, 440, 50, 80);
    // grúas
    for (const gx of [1150, 1500]) { c.strokeStyle = o.fuego ? '#140a08' : '#3a3a40'; c.lineWidth = 14; c.beginPath(); c.moveTo(gx, G); c.lineTo(gx, 300); c.lineTo(gx - 380, 300); c.moveTo(gx, 360); c.lineTo(gx - 300, 300); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(gx - 340, 300); c.lineTo(gx - 340, 470 + Math.sin(t + gx) * 20); c.stroke(); }
    // almacenes
    c.fillStyle = o.fuego ? '#2a1410' : '#6a4a3a'; c.fillRect(1650, 380, 300, G - 380); c.fillRect(-20, 820, W + 40, 60); suelo(o.fuego ? '#2a2020' : '#7a7a80'); }
  function pub(t, o = {}) { c.fillStyle = '#4a2e22'; c.fillRect(0, 0, W, H); c.fillStyle = '#5a3a2a'; for (let x = 0; x < W; x += 160) c.fillRect(x, 0, 12, G);
    c.fillStyle = '#7a4a2a'; c.fillRect(0, 620, W, 60); c.fillStyle = '#5a3020'; c.fillRect(0, 680, W, G - 680); c.fillStyle = '#2a1a12'; c.fillRect(0, G, W, H - G);
    for (let i = 0; i < 7; i++) { c.fillStyle = ['#7ab048', '#c9a24a', '#6a3a8a', '#b8bcc4'][i % 4]; c.fillRect(120 + i * 80, 300, 40, 90); } c.fillStyle = '#3a2418'; c.fillRect(80, 390, 600, 16);
    c.fillStyle = 'rgba(255,220,150,.15)'; c.beginPath(); c.arc(W / 2, 100, 400, 0, 7); c.fill(); }
  function jardin(t, o = {}) { cielo(t, { tarde: !o.noche && !o.naranja, noche: o.noche, naranja: o.naranja }); c.fillStyle = o.noche ? '#2a2016' : LADRILLO; c.fillRect(0, 300, W, 420); for (let i = 0; i < 5; i++) ventana(120 + i * 380, 380, 110, 140, { cinta: true, negra: o.noche });
    c.fillStyle = o.noche ? '#1a2a14' : '#5a8a3a'; c.fillRect(0, 720, W, H - 720); c.fillStyle = o.noche ? '#2a2018' : '#6a4a30'; c.fillRect(0, 700, W, 24); for (let x = 0; x < W; x += 50) c.fillRect(x, 640, 16, 80); }
  function anderson(x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#6a7a5a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-200, 0); c.lineTo(-200, -120); c.quadraticCurveTo(-200, -260, 0, -260); c.quadraticCurveTo(200, -260, 200, -120); c.lineTo(200, 0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(29,27,38,.35)'; c.lineWidth = 3; for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * 44, 0); c.lineTo(i * 44, -250 + Math.abs(i) * 14); c.stroke(); }
    c.fillStyle = '#5a7a3a'; c.beginPath(); c.ellipse(0, -260, 220, 50, 0, Math.PI, 0); c.fill(); c.fillStyle = '#1a1a18'; c.fillRect(-60, -150, 120, 150); c.restore(); }

  // ---------- escenas ----------
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); } const k = lt / d;
      dormitorio(t, { cortina: .9 }); bob(560, 760, 1.25, { inclina: -.15, cara: k < .4 ? 'cansado' : 'sorpresa', manoD: [80, -300], codoD: -1, manoT: [-60, -120] });
      // a través de la ventana: el futuro (cielo naranja y bombarderos) parpadea
      if (k > .45) { c.save(); c.beginPath(); c.rect(1180, 200, 420, 420); c.clip(); c.globalAlpha = .5 + .5 * Math.sin(t * 8); c.fillStyle = '#ff6a2a'; c.fillRect(1180, 200, 420, 420); for (let i = 0; i < 4; i++) bombardero(1250 + i * 90, 280 + (i % 2) * 50, .3); c.restore(); }
      etq(1390, 680, '06:30', '#fff', 60); rueda(W / 2, 470, 10, clamp(lt / 1.2), { sufijo: ' HOURS', etiqueta: 'UNTIL THE SKY CATCHES FIRE', size: 110 });
      grande('LONDON · 7 SEPTEMBER 1940', 150, .7, '#ffffff'); return reloj(390); },
    gancho2(t, lt, d, l) { const k = lt / d; dormitorio(t, { cortina: .9 }); bob(560, 760, 1.25, { cara: 'contento', manoD: [80, -200], mira: .5 });
      for (let h = 0; h < 12; h++) { const a = h / 12 * 6.283 - Math.PI / 2, on = k * 12 > h; c.fillStyle = on ? ORO : 'rgba(255,255,255,.25)'; c.beginPath(); c.arc(1390 + Math.cos(a) * 160, 410 + Math.sin(a) * 160, 20, 0, 7); c.fill(); }
      etq(1390, 410, 'HOUR BY HOUR', '#fff', 40); grande('ONE DAY. 100% REAL.', 200, .9, ORO); return reloj(391); },
    regla(t, lt, d, l) { c.fillStyle = '#16141e'; c.fillRect(0, 0, W, H); const g = clamp(lt / d); bob(W / 2 - 300, 860, 1.3, { cara: 'contento', manoD: [70, -200] }); S.fantasma(c, W / 2 + 260, 860, 1.3, .2 + .1 * Math.sin(t * 2), t);
      etq(W / 2 - 20, 600, '→', ORO, 120); R.sello(c, W / 2, 330, 'BOB NEVER SURVIVES THE DAY', ROJO, lt / .4, -.05, 0, 70); return reloj(392); },
    titulo(t, lt, d, l) { if (lt < .05) sfx('boom', t, .7); c.fillStyle = '#10121c'; c.fillRect(0, 0, W, H); const k = ease(clamp(lt / .8));
      c.save(); c.globalAlpha = .35; fila(t, { noche: true, off: -t * 20 }); c.restore(); c.fillStyle = 'rgba(16,18,28,.6)'; c.fillRect(0, 0, W, H);
      etq(W / 2, 330, 'BOB WAKES UP IN…', '#ffffff', 70 * k + 1); C.grande(c, W, 520, 'LONDON, 1940', k, 1.1, ORO); etq(W / 2, 680, 'EPISODE 1', '#9ad0ff', 44); return reloj(393); },
    despierta(t, lt, d, l) { const k = lt / d; if (k < .5) { dormitorio(t, { cortina: 0, luz: 0 }); c.fillStyle = 'rgba(10,10,20,.55)'; c.fillRect(0, 0, W, H); bob(520, 770, 1.2, { cara: k < .2 ? 'cansado' : 'neutral', inclina: -.1, manoD: [60, -260], codoD: -1 }); grande('06:30 A.M.', 250, 1, '#fff'); }
      else { mapaTamesis(t, k, { muelles: true }); c.fillStyle = ORO; c.beginPath(); c.arc(820, 560, 14, 0, 7); c.fill(); etq(820, 510, "BOB'S HOUSE", ORO, 36); grande('THE EAST END', 200, .9, ORO); }
      return reloj(390); },
    cortinas(t, lt, d, l) { const k = clamp(lt / d * 1.2); dormitorio(t, { cortina: ease(k), luz: 1 }); bob(1100 + Math.sin(k * 3) * 40, 900, 1.25, { cara: 'esfuerzo', manoD: [120, -330], manoT: [-60, -300], codoD: -1, codoT: 1 });
      etq(760, 330, 'BLACKOUT CURTAINS', '#fff', 46); grande('EVERY WINDOW. EVERY NIGHT.', 160, .75); return reloj(392); },
    apagon(t, lt, d, l) { const k = lt / d; cielo(t, { noche: true }); fila(t, { noche: true }); suelo('#1a1a20'); c.fillStyle = 'rgba(0,0,10,.45)'; c.fillRect(0, 0, W, H);
      // coche con faros tapados
      const cx = lerp(-300, W + 300, k); c.fillStyle = '#1a1a1e'; c.beginPath(); c.roundRect(cx - 170, G - 110, 340, 80, 20); c.fill(); c.beginPath(); c.roundRect(cx - 90, G - 170, 180, 70, 20); c.fill(); for (const wx of [-100, 100]) { c.fillStyle = '#0a0a0a'; c.beginPath(); c.arc(cx + wx, G - 28, 30, 0, 7); c.fill(); }
      c.fillStyle = '#ffe9a8'; c.fillRect(cx + 160, G - 82, 14, 4); c.fillStyle = 'rgba(255,233,168,.15)'; c.beginPath(); c.moveTo(cx + 174, G - 82); c.lineTo(cx + 420, G - 50); c.lineTo(cx + 420, G - 30); c.fill();
      bombardero(W / 2 + 200, 160, .55); c.strokeStyle = 'rgba(255,80,60,.6)'; c.setLineDash([12, 10]); c.lineWidth = 3; c.beginPath(); c.moveTo(W / 2 + 200, 200); c.lineTo(cx + 170, G - 80); c.stroke(); c.setLineDash([]);
      etq(W / 2 + 200, 280, 'SEES A LIGHT?', ROJO, 40); grande('NO LIGHTS. ANYWHERE.', 200, .85, '#fff'); return reloj(393); },
    apagon2(t, lt, d, l) { const k = lt / d; cielo(t, { noche: true }); suelo('#1a1a20'); c.fillStyle = '#12121a'; c.fillRect(0, 300, W, G - 300);
      const bar = (x, v, kk, lab, col) => { const B = 820, h = 300 * v / 1130 * ease(kk); c.fillStyle = col; c.fillRect(x - 110, B - h, 220, h); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(x - 110, B - h, 220, h); etq(x, B + 40, lab, '#fff', 38); };
      bar(650, 554, clamp(k / .3), 'SEPT 1938', '#7a8a9a'); bar(1270, 1130, clamp((k - .3) / .35), 'SEPT 1939', ROJO);
      rueda(650, 450, 554, clamp(k / .3), { prefijo: '~', size: 70 }); if (k > .3) rueda(1270, 450, 1130, clamp((k - .3) / .35), { prefijo: '~', size: 70 }); if (Math.abs(k - .65) < .02) sfx('ding', t, 1);
      grande('ROAD DEATHS: ×2', 150, .85, ROJO); return reloj(394, T('SOURCE', 'HANSARD 1939')); },
    mascara(t, lt, d, l) { const k = lt / d; dormitorio(t, { cortina: 1 }); bob(700, 900, 1.25, { cara: 'neutral', manoD: [110, -200], manoT: [40, -200], codoD: 1 });
      // máscara antigás en la mano
      c.save(); c.translate(820, 640); c.fillStyle = '#3a3a3a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 0, 60, 74, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#9ad0ff'; c.beginPath(); c.arc(-24, -16, 17, 0, 7); c.arc(24, -16, 17, 0, 7); c.fill(); c.fillStyle = '#5a5a5a'; c.beginPath(); c.arc(0, 40, 26, 0, 7); c.fill(); c.stroke(); c.restore();
      const r = clamp(k / .7); if (lt < .05) sfx('tics', t, .5, .7 * d); if (r >= 1 && k < .74) sfx('ding', t, 1); rueda(1390, 760, 38000000, r, { prefijo: '~', etiqueta: 'GAS MASKS HANDED OUT', size: 80 });
      grande('CARRY IT EVERYWHERE', 160, .8); return reloj(396); },
    carnet(t, lt, d, l) { dormitorio(t, { cortina: 1 }); c.fillStyle = 'rgba(16,15,22,.5)'; c.fillRect(0, 0, W, H); const k = ease(clamp(lt / .6));
      c.save(); c.translate(W / 2, 560); c.rotate(-.06); c.scale(k, k); c.fillStyle = '#e8dcb8'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-360, -200, 720, 400); c.strokeRect(-360, -200, 720, 400);
      c.fillStyle = INK; c.font = '900 46px Inter'; c.textAlign = 'center'; c.fillText('NATIONAL REGISTRATION', 0, -130); c.font = '800 36px Inter'; c.fillText('IDENTITY CARD', 0, -80); c.textAlign = 'left'; c.font = '700 34px Inter'; c.fillText('NAME:  BOB', -300, 10); c.fillText('ADDRESS:  EAST END, LONDON', -300, 70); c.fillText('JOB:  DOCKER', -300, 130); c.restore();
      grande('SINCE 1939: ALWAYS CARRY IT', 170, .75); return reloj(397); },
    desayuno(t, lt, d, l) { cocina(t); bob(560, 900, 1.25, { cara: 'contento', manoD: [90, -190], codoD: 1 }); taza(700, 690, 1.1, 1, t); c.fillStyle = '#f4efe2'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(880, 690, 90, 20, 0, 0, 7); c.fill(); c.stroke();
      grande('07:00 · BREAKFAST', 200, .95, '#fff'); return reloj(420); },
    cartilla(t, lt, d, l) { const k = lt / d; cocina(t); pj('MRS. COLLINS', 1500, 900, 1.2, t, { cara: 'serio', dir: -1, manoD: [90, -200] }); carnetRacion(W / 2 - 100, 520, 1.6, -.08);
      for (let i = 0; i < 4; i++) if (k > .3 + i * .15) { c.strokeStyle = ROJO; c.lineWidth = 8; const y = 520 + i * 42; c.beginPath(); c.moveTo(W / 2 - 200, y + 10); c.lineTo(W / 2, y - 10); c.stroke(); if (k - (.3 + i * .15) < .03) sfx('escribe', t, .7); }
      grande('THE RATION BOOK', 170, .9); return reloj(425); },
    raciones(t, lt, d, l) { const k = lt / d; cocina(t); const kb = clamp(k / .25), ks = clamp((k - .35) / .25), kt = clamp((k - .7) / .2);
      // bacon
      for (let i = 0; i < 4; i++) if (kb * 4 > i) { c.save(); c.translate(500 + i * 40, 650 - i * 10); c.rotate(-.2); c.fillStyle = '#e8908a'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.roundRect(-80, -16, 160, 32, 10); c.fill(); c.stroke(); c.fillStyle = '#f4e0d0'; c.fillRect(-70, -4, 140, 8); c.restore(); }
      if (kb > 0) rueda(560, 470, 4, kb, { sufijo: ' oz', etiqueta: 'BACON', size: 70 });
      if (ks > 0) { taza(960, 690, 1.3); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(960, 632, 30, 8, 0, 0, 7); c.fill(); rueda(960, 470, 8, ks, { sufijo: ' oz', etiqueta: 'SUGAR (≈1 CUP)', size: 70 }); }
      if (kt > 0) { c.fillStyle = '#4a3020'; c.beginPath(); c.ellipse(1360, 680, 70 * kt, 22 * kt, 0, 0, 7); c.fill(); rueda(1360, 470, 2, kt, { sufijo: ' oz', etiqueta: 'TEA', size: 70 }); }
      if ([.25, .6, .9].some(x => Math.abs(k - x) < .015)) sfx('ding', t, 1);
      grande('FOR THE WHOLE WEEK', 170, .85, ROJO); return reloj(428, T('PER WEEK', '~1940 RATION')); },
    vecina(t, lt, d, l) { cocina(t); bob(700, 900, 1.25, { cara: 'pillo', manoD: [80, -190], codoD: 1 }); taza(830, 690, 1.1, 1, t); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(780, 640); c.lineTo(880, 640); c.lineTo(830, 560); c.fill();
      pj('MRS. COLLINS', 1250, 900, 1.25, t, { cara: 'enfadado', dir: -1, manoD: [120, -260 + Math.sin(t * 14) * 12], codoD: -1, habla: Math.abs(Math.sin(t * 9)) }); return reloj(430); },
    raciones2(t, lt, d, l) { cocina(t); bob(800, 900, 1.25, { cara: 'triste', manoD: [100, -220], codoD: -1 }); taza(960, 690, 1.3);
      R.sello(c, 1400, 420, 'TEA: RATIONED', ROJO, lt / .4, -.1, 0, 70); etq(1400, 540, 'JULY 1940', '#fff', 40); grande('WORSE THAN BOMBS?', 170, .9); return reloj(435); },
    calle(t, lt, d, l) { cielo(t); fila(t, { cinta: true, off: -lt * 40 }); suelo(); bob(W / 2, G + 10, 1.2, { anda: t * 1.4, cara: 'neutral', manoD: [30, -100] }); grande('08:00 · TO WORK', 170, .95, '#fff'); return reloj(480); },
    sacos(t, lt, d, l) { cielo(t); c.save(); c.translate(W / 2, H / 2); c.scale(1.5, 1.5); c.translate(-W / 2, -H / 2 + 60); fila(t, { cinta: true, sacos: true }); suelo(); c.restore();
      etq(560, 380, 'TAPED GLASS', ORO, 42); etq(1190, 760, 'SANDBAGS', ORO, 42); grande('LONDON IS WAITING', 170, .85, '#fff'); return reloj(483); },
    globos(t, lt, d, l) { cielo(t); for (let i = 0; i < 14; i++) globo(1000 + rnd(i) * 900 - (i % 3) * 300, 260 + rnd(i + 5) * 260, .5 + rnd(i + 2) * .6, t); c.save(); c.translate(0, 300); fila(t, { cinta: true, off: 200 }); c.restore(); suelo();
      bob(400, G, 1.2, { cara: 'sorpresa', mira: -.3, cabeza: -.4, manoD: [60, -300], codoD: -1 }); grande('BARRAGE BALLOONS', 170, .9, '#fff'); return reloj(486, T('BALLOONS', 'HUNDREDS')); },
    globos2(t, lt, d, l) { const k = lt / d; cielo(t); globo(1100, 360, 2.2, t); c.strokeStyle = '#2a2a30'; c.lineWidth = 4; c.beginPath(); c.moveTo(1100, 430); c.lineTo(1100, G); c.stroke();
      const px = lerp(-200, 1100, clamp(k / .6)); bombardero(px, 600, .6); if (k > .6) { c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(1100, 600, 80 * (k - .6) * 4, 0, 7); c.fill(); R.sello(c, 1100, 420, 'SNAP', ROJO, (k - .6) / .2, .1); if (k < .63) sfx('golpe', t, .8); }
      suelo(); grande('SILLY? THEY WORK.', 170, .9); return reloj(487); },
    ninos(t, lt, d, l) { const k = lt / d; cielo(t); c.fillStyle = '#5a5a60'; c.fillRect(0, 700, W, 30); suelo('#4a4a50');
      // tren con niños evacuados con su etiqueta
      const tx = lerp(200, -900, ease(clamp((k - .5) / .5))); c.fillStyle = '#2a4a3a'; c.fillRect(tx, 420, 1500, 260); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(tx, 420, 1500, 260); for (let i = 0; i < 6; i++) { c.fillStyle = '#9ec4dc'; c.fillRect(tx + 60 + i * 240, 460, 160, 110); }
      for (let i = 0; i < 6; i++) { const n = NINOS[i % 3]; c.save(); c.beginPath(); c.rect(tx + 60 + i * 240, 460, 160, 110); c.clip(); S.dibujar(c, tx + 140 + i * 240, 640, .55, { ...n, t, cara: i % 2 ? 'triste' : 'neutral', manoD: [50, -240 + Math.sin(t * 6 + i) * 20], codoD: -1 }); c.restore(); }
      const r = clamp(k / .5); if (lt < .05) sfx('tics', t, .5, .5 * d); if (r >= 1 && k < .53) sfx('ding', t, 1); rueda(W / 2, 260, 1500000, r, { prefijo: '~', etiqueta: 'EVACUATED IN DAYS (SEPT 1939)', size: 80 });
      return reloj(490); },
    ninos2(t, lt, d, l) { const k = lt / d; cielo(t); fila(t, { cinta: true }); suelo(); NINOS.forEach((n, i) => S.dibujar(c, 600 + i * 260, G + 10, .8, { ...n, t, cara: 'contento', salto: Math.abs(Math.sin(t * 6 + i)) * 20, manoD: [40, -240], codoD: -1 }));
      grande(k < .6 ? 'NO BOMBS… SO THEY CAME HOME' : 'BAD TIMING', 170, k < .6 ? .7 : 1, k < .6 ? '#fff' : ROJO); return reloj(492); },
    cartel(t, lt, d, l) { cielo(t); c.fillStyle = '#7a6a5a'; c.fillRect(0, 260, W, G - 260); const P = [['DIG FOR VICTORY', '#3a6a3a'], ['CARELESS TALK COSTS LIVES', '#7a2a2a'], ['IS YOUR JOURNEY REALLY NECESSARY?', '#2a4a7a']];
      P.forEach(([txt, col], i) => { c.save(); c.translate(360 + i * 600, 540); c.rotate((i - 1) * .03); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-240, -220, 480, 440); c.strokeRect(-240, -220, 480, 440);
        c.fillStyle = '#fff'; c.font = '900 44px Inter'; c.textAlign = 'center'; const w = txt.split(' '); let line = '', y = -100; for (const p of w) { if (c.measureText(line + p).width > 400) { c.fillText(line, 0, y); y += 54; line = ''; } line += p + ' '; } c.fillText(line, 0, y); c.restore(); });
      suelo(); bob(W / 2, G + 10, 1.1, { cara: 'neutral', mira: -.5, manoD: [30, -100] }); return reloj(495); },
    cartel2(t, lt, d, l) { c.fillStyle = '#16141e'; c.fillRect(0, 0, W, H); const k = ease(clamp(lt / .5)); c.save(); c.translate(W / 2 - 250, 540); c.scale(k, k); c.fillStyle = '#c8202a'; c.fillRect(-260, -380, 520, 740); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(-260, -380, 520, 740);
      c.fillStyle = '#fff'; c.font = '900 26px Inter'; c.textAlign = 'center'; c.beginPath(); c.arc(0, -270, 40, Math.PI, 0); c.fill(); c.fillRect(-46, -270, 92, 20); ['KEEP', 'CALM', 'AND', 'CARRY', 'ON'].forEach((w, i) => { c.font = `900 ${i === 2 ? 50 : 90}px Inter`; c.fillText(w, 0, -150 + i * 110 - (i > 2 ? 40 : 0)); }); c.restore();
      if (lt > .8) { R.sello(c, W / 2 + 460, 460, 'ALMOST NOBODY', ROJO, (lt - .8) / .35, -.1, 0, 74); etq(W / 2 + 460, 600, 'SAW IT IN 1940', '#fff', 48); } return reloj(496); },
    cartel3(t, lt, d, l) { const k = lt / d; c.fillStyle = '#e8e0cc'; c.fillRect(0, 0, W, H);
      if (k < .5) { for (let i = 0; i < 30; i++) { c.fillStyle = '#c8202a'; c.save(); c.translate(200 + (i % 10) * 160, 260 + Math.floor(i / 10) * 200); c.rotate(rnd(i) * .3 - .15); c.fillRect(-50, -70, 100, 140); c.restore(); }
        rueda(W / 2, 880 - 140, 2450000, clamp(k / .4), { prefijo: '~', etiqueta: 'PRINTED IN 1939', size: 80 }); if (k > .35) R.sello(c, W / 2, 470, 'PULPED', ROJO, (k - .35) / .1, -.1, 0, 110); }
      else { c.fillStyle = '#6a4a30'; for (let i = 0; i < 5; i++) c.fillRect(0, 200 + i * 150, W, 20); for (let i = 0; i < 60; i++) { c.fillStyle = ['#8a3a2a', '#2a4a6a', '#3a6a3a', '#c9a24a'][i % 4]; c.fillRect((i % 15) * 128 + 10, 130 + Math.floor(i / 15) * 150, 40 + rnd(i) * 50, 70); }
        S.dibujar(c, 700, G, 1.2, { ...GENTE[3], t, cara: 'sorpresa', manoD: [90, -250], codoD: -1 }); c.save(); c.translate(900, 560); c.rotate(.1); c.fillStyle = '#c8202a'; c.fillRect(-80, -110, 160, 220); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-80, -110, 160, 220); c.fillStyle = '#fff'; c.font = '900 30px Inter'; c.textAlign = 'center'; c.fillText('KEEP', 0, -40); c.fillText('CALM', 0, 0); c.restore();
        grande('FOUND IN A BOOKSHOP · 2000', 170, .75, '#fff'); }
      return reloj(497, T('KEEP CALM', '~2.45M PRINTED')); },
    muelles(t, lt, d, l) { muelle(t); for (let i = 0; i < 3; i++) S.dibujar(c, 1200 + i * 200, G, 1.05, { ...GENTE[i], t, cara: 'esfuerzo', anda: t * (i + 1) * .5, manoD: [40, -250], manoT: [-20, -250], codoD: -1, codoT: 1 });
      bob(760, G, 1.2, { cara: 'esfuerzo', manoD: [40, -250], manoT: [-20, -250], codoD: -1, codoT: 1 }); c.fillStyle = '#d8c8a0'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.roundRect(700, 520, 130, 80, 20); c.fill(); c.stroke(); etq(765, 565, 'SUGAR', INK, 26);
      grande('09:00 · THE DOCKS', 170, .95, '#fff'); return reloj(540); },
    capataz(t, lt, d, l) { muelle(t); bob(760, G, 1.2, { cara: 'pillo', manoD: [60, -130], codoD: 1 }); c.fillStyle = '#fff'; for (let i = 0; i < 10; i++) { c.beginPath(); c.arc(800 + rnd(i) * 20, 760 + ((t * 200 + i * 30) % 120), 3, 0, 7); c.fill(); }
      pj('FOREMAN', 1200, G, 1.3, t, { dir: -1, cara: 'enfadado', manoD: [130, -240 + Math.sin(t * 12) * 12], codoD: -1, habla: Math.abs(Math.sin(t * 9)) }); return reloj(560); },
    muelles2(t, lt, d, l) { const k = lt / d; c.fillStyle = '#3a6a9a'; c.fillRect(0, 0, W, H); c.fillStyle = '#7a9a5a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(860, 180); c.bezierCurveTo(1000, 220, 1020, 400, 980, 520); c.bezierCurveTo(1060, 640, 1100, 800, 960, 880); c.lineTo(780, 890); c.bezierCurveTo(840, 760, 760, 620, 820, 500); c.bezierCurveTo(760, 360, 780, 220, 860, 180); c.fill(); c.stroke();
      etq(930, 560, 'BRITAIN', INK, 40); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, rr = lerp(900, 260, (k * 1.5 + i / 8) % 1); const x = 930 + Math.cos(a) * rr, y = 540 + Math.sin(a) * rr * .6; c.fillStyle = '#2a2a30'; c.beginPath(); c.moveTo(x - 30, y); c.lineTo(x + 30, y); c.lineTo(x + 20, y + 14); c.lineTo(x - 20, y + 14); c.fill(); }
      grande('NO SHIPS = NO FOOD', 150, .9, '#fff'); return reloj(600); },
    mediodia(t, lt, d, l) { cielo(t); c.fillStyle = '#fff6c0'; c.beginPath(); c.arc(1600, 180, 90, 0, 7); c.fill(); fila(t, { cinta: true }); suelo(); bob(W / 2, G + 10, 1.2, { cara: 'feliz', anda: t * 1.4, manoD: [60, -300], codoD: -1 });
      grande('12:00 · SATURDAY AFTERNOON', 170, .85, '#fff'); return reloj(720, T('WEATHER', 'SUNNY')); },
    pub(t, lt, d, l) { const k = lt / d; pub(t); bob(760, G, 1.25, { cara: k < .5 ? 'feliz' : 'triste', manoD: [100, -230], codoD: 1 });
      c.save(); c.translate(880, 640); c.fillStyle = k < .5 ? '#c98a2a' : '#e8c86a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-34, -90); c.lineTo(34, -90); c.lineTo(28, 30); c.lineTo(-28, 30); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.fillRect(-34, -100, 68, 14); c.restore();
      S.dibujar(c, 1300, G, 1.2, { ...GENTE[4], t, dir: -1, cara: 'contento', manoD: [90, -200] });
      grande(k < .5 ? 'BEER: NOT RATIONED' : '…BUT WEAKER', 170, .95, k < .5 ? VERDE : ROJO); return reloj(760); },
    radio(t, lt, d, l) { const k = lt / d; if (k < .45) { pub(t); radio(W / 2, 560, 1.6, t, true); bob(500, G, 1.2, { cara: 'serio', mira: .6 }); S.dibujar(c, 1400, G, 1.2, { ...GENTE[0], t, dir: -1, cara: 'serio' }); }
      else { cielo(t); for (let i = 0; i < 5; i++) { const a = t * 1.3 + i * 1.3; caza(W / 2 + Math.cos(a) * (300 + i * 60), 380 + Math.sin(a * 1.4) * 160, .9, a + 1.6, i % 2 ? '#3a4a3a' : '#6a6a6a'); } c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(W / 2, 400, 200 + i * 90, t + i, t + i + 1.4); c.stroke(); } suelo('#5a7a4a'); }
      grande('THE BATTLE OF BRITAIN', 170, .9, '#fff'); return reloj(900); },
    radio2(t, lt, d, l) { const k = lt / d; c.fillStyle = '#5a7a4a'; c.fillRect(0, 0, W, H); c.fillStyle = '#7a7a70'; c.fillRect(300, 380, 1300, 160); for (let i = 0; i < 6; i++) { c.fillStyle = '#4a4a50'; c.fillRect(380 + i * 200, 600, 120, 60); }
      if (k < .5) { etq(W / 2, 300, 'TARGET: AIRFIELDS', '#fff', 60); } else { c.fillStyle = 'rgba(16,15,22,.7)'; c.fillRect(0, 0, W, H); mapaTamesis(t, k, { muelles: true }); c.globalAlpha = 1; etq(W / 2, 300, 'NEW TARGET: LONDON', ROJO, 70); if (k < .53) sfx('rayado', t, .7); }
      grande('THIS AFTERNOON, IT CHANGES', 150, .8); return reloj(950); },
    sirenas(t, lt, d, l) { cielo(t, { tarde: true }); fila(t, { cinta: true }); suelo(); sirenaPoste(1500, G, t, true); bob(700, G, 1.3, { cara: 'miedo', mira: .8, cabeza: -.2, manoD: [60, -300], manoT: [-60, -300], codoD: -1, codoT: 1, salto: Math.abs(Math.sin(t * 10)) * 10 });
      grande('16:43', 230, 1.3, ROJO); return reloj(SIRENA); },
    bombarderos(t, lt, d, l) { const k = lt / d; mapaTamesis(t, k); for (let i = 0; i < 40; i++) { const row = i % 8, col = Math.floor(i / 8), x = lerp(2100, 1100, k) + col * 70 + row * 20, y = 520 + (row - 4) * 34 + col * 10; bombardero(x, y, .16, { dir: -1 }); }
      const r = clamp(k / .7); if (lt < .05) sfx('tics', t, .5, .7 * d); if (r >= 1 && k < .74) sfx('ding', t, 1); rueda(1450, 820, 350, r, { prefijo: '~', etiqueta: 'GERMAN BOMBERS', size: 90 }); if (lt < .05) sfx('trueno', t, .4);
      grande('UP THE THAMES', 120, .8, '#fff'); return reloj(SIRENA + 3, T('BOMBERS', r >= 1 ? '~350' : '…', ROJO)); },
    objetivo(t, lt, d, l) { const k = lt / d; if (k < .5) { muelle(t); c.strokeStyle = ROJO; c.lineWidth = 10; c.beginPath(); c.arc(W / 2, 560, 260 + Math.sin(t * 6) * 10, 0, 7); c.moveTo(W / 2 - 320, 560); c.lineTo(W / 2 + 320, 560); c.moveTo(W / 2, 240); c.lineTo(W / 2, 880); c.stroke(); grande("BOB'S DOCKS", 170, 1, ROJO); }
      else { cielo(t, { tarde: true }); fila(t, { cinta: true }); suelo(); c.strokeStyle = ROJO; c.lineWidth = 10; c.beginPath(); c.arc(W / 2, 560, 260 + Math.sin(t * 6) * 10, 0, 7); c.stroke(); grande("BOB'S STREET", 170, 1, ROJO); }
      return reloj(SIRENA + 5); },
    vigilante(t, lt, d, l) { cielo(t, { tarde: true }); fila(t, { cinta: true }); suelo(); pj('WARDEN', 1100, G, 1.35, t, { dir: -1, cara: 'enfadado', manoD: [140, -300 + Math.sin(t * 10) * 20], codoD: -1, habla: Math.abs(Math.sin(t * 10)) });
      [0, 1, 2].forEach(i => S.dibujar(c, lerp(1400 + i * 120, -200, (lt * .25 + i * .2) % 1), G, 1.05, { ...GENTE[i], t, anda: t * 2.5, cara: 'miedo', manoD: [60, -280], codoD: -1 })); return reloj(SIRENA + 6); },
    anderson(t, lt, d, l) { const k = lt / d; jardin(t); anderson(1100, 860, 1.4); bob(lerp(300, 1000, ease(clamp(k / .7))), 900, 1.2, { anda: t * 3, cara: 'miedo', manoD: [70, -280], codoD: -1 });
      etq(1100, 420, 'ANDERSON SHELTER', ORO, 48); grande('IN THE GARDEN', 170, .85, '#fff'); return reloj(SIRENA + 8); },
    anderson2(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a2a22'; c.fillRect(0, 0, W, H); c.fillStyle = '#4a4a3a'; c.beginPath(); c.moveTo(100, G); c.lineTo(100, 500); c.quadraticCurveTo(100, 180, W / 2, 180); c.quadraticCurveTo(W - 100, 180, W - 100, 500); c.lineTo(W - 100, G); c.fill();
      c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 4; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(200 + i * 130, G); c.lineTo(200 + i * 130, 240); c.stroke(); } c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(W / 2, 330, 14, 0, 7); c.fill();
      const P = [BOB, VEC, ...GENTE.slice(0, 4)]; P.forEach((p, i) => S.dibujar(c, 360 + i * 240, 930, 1, { ...p, t, cara: i ? 'miedo' : 'cansado', inclina: Math.sin(t * 20) * .02, manoD: [30, -130] }));
      c.fillStyle = 'rgba(90,110,130,.35)'; c.fillRect(100, 820, W - 200, 60); const r = clamp(k / .6); rueda(1500, 110, 2000000, r, { prefijo: '+', etiqueta: 'HANDED OUT', size: 70 }); if (Math.floor(t * 1.2) !== Math.floor((t - 1 / 30) * 1.2)) sfx('boom', t, .25);
      return reloj(SIRENA + 12, T('IN HERE', '6 PEOPLE')); },
    anderson3(t, lt, d, l) { c.fillStyle = '#2a2a22'; c.fillRect(0, 0, W, H); c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(W / 2, 260, 16, 0, 7); c.fill(); const g = c.createRadialGradient(W / 2, 600, 50, W / 2, 600, 900); g.addColorStop(0, 'rgba(255,220,150,.2)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      bob(600, 930, 1.15, { cara: 'pillo', manoD: [90, -160], codoD: 1 }); pj('MRS. COLLINS', 1000, 930, 1.15, t, { cara: 'serio', manoD: [70, -150] }); S.dibujar(c, 1380, 930, 1.15, { ...GENTE[2], t, cara: 'contento', habla: Math.abs(Math.sin(t * 6)), manoD: [40, -280], codoD: -1 });
      for (let i = 0; i < 5; i++) { c.fillStyle = '#f4efe2'; c.strokeStyle = INK; c.lineWidth = 3; c.save(); c.translate(760 + i * 40, 700); c.rotate((i - 2) * .2); c.fillRect(-25, -40, 50, 80); c.strokeRect(-25, -40, 50, 80); c.restore(); }
      etq(1380, 400, '♪ ♪', ORO, 60); if (Math.floor(t * .8) !== Math.floor((t - 1 / 30) * .8)) sfx('boom', t, .3); return reloj(SIRENA + 20); },
    metro(t, lt, d, l) { c.fillStyle = '#d8d0b8'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8bea0'; c.beginPath(); c.ellipse(W / 2, 700, 1100, 700, 0, Math.PI, 0); c.fill(); c.fillStyle = '#5a5a60'; c.fillRect(0, 760, W, 120); c.fillStyle = '#3a3a40'; c.fillRect(0, G, W, H - G);
      c.save(); c.translate(W / 2, 330); c.strokeStyle = '#c8202a'; c.lineWidth = 34; c.beginPath(); c.arc(0, 0, 110, 0, 7); c.stroke(); c.fillStyle = '#1a3a8a'; c.fillRect(-180, -28, 360, 56); c.fillStyle = '#fff'; c.font = '900 34px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('UNDERGROUND', 0, 2); c.restore();
      pj('WARDEN', 400, 760, 1.2, t, { cara: 'serio', manoD: [130, -200], codoD: -1 }); R.sello(c, 400, 260, 'NOT A SHELTER!', ROJO, lt / .4, -.1, 0, 56); return reloj(SIRENA + 10); },
    metro2(t, lt, d, l) { const k = lt / d; c.fillStyle = '#d8d0b8'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8bea0'; c.beginPath(); c.ellipse(W / 2, 700, 1100, 700, 0, Math.PI, 0); c.fill(); c.fillStyle = '#5a5a60'; c.fillRect(0, 760, W, 120); c.fillStyle = '#3a3a40'; c.fillRect(0, G, W, H - G);
      if (k < .35) { c.save(); c.translate(W / 2, 480); c.rotate(-.05); c.fillStyle = '#f2e8c8'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-260, -120, 520, 240); c.strokeRect(-260, -120, 520, 240); c.fillStyle = INK; c.font = '900 50px Inter'; c.textAlign = 'center'; c.fillText('PLATFORM TICKET', 0, -20); c.font = '700 30px Inter'; c.fillText('LONDON TRANSPORT', 0, 40); c.restore(); grande('BUY A TICKET…', 160, .9, '#fff'); }
      else { const n = Math.floor(clamp((k - .35) / .5) * 16); for (let i = 0; i < n; i++) { const x = 60 + (i % 8) * 230 + Math.floor(i / 8) * 90, y = 640 + Math.floor(i / 8) * 110; c.fillStyle = ['#6a5040', '#3e5a4a', '#7a3a3a', '#4a4a6a'][i % 4]; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.roundRect(x + 40, y - 40, 170, 56, 22); c.fill(); c.stroke(); c.fillStyle = '#f0d8b8'; c.beginPath(); c.arc(x + 30, y - 20, 30, 0, 7); c.fill(); c.stroke(); }
        etq(W / 2 + 200, 520 + Math.sin(t * 2) * 10, 'zzz', '#fff', 70); grande('…AND REFUSE TO LEAVE', 160, .9, VERDE); }
      return reloj(SIRENA + 15, T('THE TUBE', 'SHELTER')); },
    fuego(t, lt, d, l) { muelle(t, { fuego: true }); for (let i = 0; i < 6; i++) { llamas(200 + i * 320, 820, 260, 300, t + i); humo(200 + i * 320, 600, t + i, 5, '40,30,30', 1.4); }
      bob(W / 2, G, 1.25, { cara: 'miedo', mira: .3, manoD: [60, -300], manoT: [-60, -300], codoD: -1, codoT: 1 }); grande('18:00', 200, 1.2, '#fff'); return reloj(1080); },
    fuego2(t, lt, d, l) { const k = lt / d; muelle(t, { fuego: true }); for (let i = 0; i < 8; i++) { llamas(100 + i * 250, 820, 230, 360, t + i); humo(100 + i * 250, 560, t + i, 4, '40,30,30', 1.2); }
      if (k < .45) { etq(500, 420, 'TIMBER', '#fff', 46); etq(980, 360, 'SUGAR', '#fff', 46); etq(1460, 420, 'RUM', '#fff', 46); }
      else { const r = clamp((k - .45) / .45); if (Math.abs(k - .45) < .02) sfx('tics', t, .5, .45 * d); if (r >= 1 && k < .93) sfx('ding', t, 1); rueda(W / 2, 420, 1000, r, { prefijo: '+', etiqueta: 'FIRES BY 10 P.M.', size: 110 }); }
      return reloj(1095, T('FIRES', k > .9 ? '1,000+' : '…', ROJO)); },
    bomberos(t, lt, d, l) { muelle(t, { fuego: true }); llamas(1300, 820, 700, 500, t); humo(1300, 500, t, 6, '40,30,30', 2);
      for (let i = 0; i < 3; i++) { const x = 300 + i * 220; S.dibujar(c, x, G, 1.2, { ...GENTE[i], casco: true, t, cara: 'esfuerzo', manoD: [120, -200], manoT: [60, -200], codoD: 1, codoT: 1 });
        c.strokeStyle = '#d8e8ff'; c.lineWidth = 8; c.beginPath(); c.moveTo(x + 140, G - 250); c.quadraticCurveTo(x + 500, G - 500, 1100 + i * 80, G - 200 + Math.sin(t * 10 + i) * 20); c.stroke(); }
      ['TAXI DRIVER', 'CLERK', 'SHOP WORKER'].forEach((s, i) => etq(300 + i * 220, 520, s, ORO, 28)); grande('VOLUNTEERS', 170, 1, '#fff'); return reloj(1110); },
    fuego3(t, lt, d, l) { cielo(t, { noche: true }); c.fillStyle = '#0a0a10'; c.fillRect(0, 620, W, H); for (let i = 0; i < 10; i++) llamas(100 + i * 190, 700, 140, 120 + 40 * Math.sin(i), t + i);
      const px = lerp(W + 200, 600, clamp(lt / d)); bombardero(px, 220, .5, { dir: -1 }); c.strokeStyle = 'rgba(255,120,60,.6)'; c.lineWidth = 3; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(px, 260); c.lineTo(900, 680); c.stroke(); c.setLineDash([]);
      grande('A GLOWING TARGET', 170, .9, ROJO); return reloj(1150); },
    segunda(t, lt, d, l) { if (lt < .05) sfx('sirena', t, .6, 3); cielo(t, { noche: true }); for (let i = 0; i < 20; i++) bombardero(W + 200 - ((t * 120 + i * 150) % (W + 600)), 120 + (i % 5) * 60, .22, { dir: -1 });
      for (let i = 0; i < 6; i++) { c.strokeStyle = 'rgba(220,230,255,.25)'; c.lineWidth = 30; c.beginPath(); c.moveTo(200 + i * 300, G); c.lineTo(200 + i * 300 + Math.sin(t * .6 + i) * 400, 0); c.stroke(); }
      c.fillStyle = '#0a0a10'; c.fillRect(0, 700, W, H); for (let i = 0; i < 8; i++) llamas(100 + i * 250, 720, 160, 140, t + i); grande('20:00 · SECOND WAVE', 170, .9, '#fff'); return reloj(1200, T('UNTIL', '~04:30')); },
    segunda2(t, lt, d, l) { const sh = Math.sin(t * 70) * 8 * Math.max(0, Math.sin(t * 2.5)); c.save(); c.translate(sh, sh * .5); ESC.anderson3(t, lt, d, l); c.restore(); if (Math.floor(t * 1.2) !== Math.floor((t - 1 / 30) * 1.2)) sfx('boom', t, .6);
      c.fillStyle = `rgba(0,0,0,${.2 + .2 * Math.max(0, Math.sin(t * 2.5))})`; c.fillRect(0, 0, W, H); grande('CLOSER…', 170, 1, '#fff'); return reloj(1230); },
    victimas(t, lt, d, l) { const k = lt / d; c.fillStyle = '#121018'; c.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,210,140,${.25 + .5 * rnd(i)})`; c.beginPath(); c.arc(200 + rnd(i) * 1500, 700 + rnd(i + 3) * 120, 4, 0, 7); c.fill(); }
      const r1 = clamp(k / .45), r2 = clamp((k - .45) / .4); rueda(W / 2 - 360, 540, 430, r1, { prefijo: '~', etiqueta: 'KILLED', size: 110 }); if (k > .45) rueda(W / 2 + 360, 540, 1600, r2, { prefijo: '~', etiqueta: 'BADLY INJURED', size: 110 });
      if (Math.abs(k - .45) < .02 || Math.abs(k - .85) < .02) sfx('campana', t, .5); grande('ONE NIGHT', 170, .9, '#fff'); return reloj(1260, T('SOURCE', 'MUSEUM OF LONDON')); },
    victimas2(t, lt, d, l) { const k = lt / d; c.fillStyle = '#121018'; c.fillRect(0, 0, W, H); const n = Math.floor(clamp(k / .8) * 57);
      for (let i = 0; i < 57; i++) { const x = 240 + (i % 12) * 120, y = 390 + Math.floor(i / 12) * 104; c.fillStyle = i < n ? '#2a1a1a' : '#2a2a34'; c.strokeStyle = i < n ? ROJO : '#4a4a5a'; c.lineWidth = 3; c.fillRect(x, y, 96, 86); c.strokeRect(x, y, 96, 86); if (i < n) { c.strokeStyle = ROJO; c.lineWidth = 5; c.beginPath(); c.moveTo(x + 14, y + 14); c.lineTo(x + 82, y + 72); c.moveTo(x + 82, y + 14); c.lineTo(x + 14, y + 72); c.stroke(); } }
      if (n > 0 && Math.floor(k * 57 / .8) !== Math.floor((k - 1 / 30 / d) * 57 / .8)) sfx('tic', t, .5); grande(`${n} NIGHTS IN A ROW`, 170, .95, ROJO); return reloj(1280, T('NIGHTS', String(n))); },
    refugio(t, lt, d, l) { return ESC.segunda2(t, lt, d, l); },
    te(t, lt, d, l) { c.fillStyle = '#2a2a22'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(W / 2, 500, 50, W / 2, 500, 700); g.addColorStop(0, 'rgba(255,220,150,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      bob(700, 930, 1.3, { cara: 'triste', mira: .8, manoD: [80, -180], codoD: 1 }); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(1220, 360, 260, 160, 0, 0, 7); c.fill(); c.stroke();
      for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(960 - i * 70, 520 + i * 60, 22 - i * 5, 0, 7); c.fill(); c.stroke(); } taza(1220, 420, 2.2, 1, t); etq(1220, 260, 'MY TEA…', INK, 40); return reloj(1290); },
    vecina2(t, lt, d, l) { c.fillStyle = '#2a2a22'; c.fillRect(0, 0, W, H); bob(800, 930, 1.3, { cara: 'pillo', mira: .8, inclina: .2, manoD: [120, -140] }); pj('MRS. COLLINS', 1200, 930, 1.3, t, { dir: -1, cara: 'enfadado', manoD: [130, -270], codoD: -1, habla: Math.abs(Math.sin(t * 8)) }); return reloj(1291); },
    bobDibujo(t, lt, tb, muere) { const tf = lt - tb;
      if (tf < 0) { const k = clamp(lt / 3); cocina(t, { mesa: false }); c.fillStyle = 'rgba(255,90,30,.18)'; c.fillRect(0, 0, W, H);
        bob(lerp(200, 1080, ease(clamp(k * 1.5))), 900, 1.3, { anda: t * 3, cara: 'contento', manoD: [90, -200], codoD: 1 }); tetera(1290, 560, 1.1, t, k > .6); if (k > .6) etq(1500, 380, 'WHEEEE', '#fff', 50, .1);
        const sh = Math.sin(t * 60) * 4; c.translate(sh, 0); grande('THE KETTLE', 170, .9, ORO); return reloj(1292, T('BOB', 'HAPPY', VERDE)); }
      if (tf < .5) { const q = tf / .5; c.fillStyle = `rgb(255,${Math.round(240 - q * 100)},${Math.round(200 - q * 160)})`; c.fillRect(0, 0, W, H); grande('', 170); return reloj(1293, T('BOB', '…', ROJO)); }
      const q = tf - .5; jardin(t, { naranja: true }); c.fillStyle = '#3a2a20'; for (let i = 0; i < 14; i++) { c.save(); c.translate(500 + rnd(i) * 900, 880 - rnd(i + 2) * 120); c.rotate(rnd(i + 4) * 2); c.fillRect(-60, -20, 120, 40); c.restore(); } humo(W / 2, 700, t, 6, '50,40,40', 1.6);
      taza(W / 2, 880, 1.4); const g = clamp(q / 2); S.fantasma(c, W / 2, 860, 1.3, g, t); if (g > .05 && g < .9) { const gy = 860 - g * 420 * 1.3; taza(W / 2 + 60, gy - 200, .9, 1, t); }
      R.sello(c, W / 2, 330, 'RIP BOB · 1940', ROJO, (q - .3) / .35, -.06, 0, 80); grande('VERY BRITISH. VERY STUPID.', 170, .8, ROJO); return reloj(1295, T('BOB', 'GHOST', '#c9c4ff')); },
    bob(t, lt, d, l) { return ESC.bobDibujo(t, lt, 99, false); },
    bob2(t, lt, d, l) { if (lt < .05) { sfx('boom', t, 1.2); sfx('golpe', t, 1); sfx('derrumbe', t, .8, 2); } if (Math.abs(lt - 1.2) < .02) sfx('rayado', t, .5); return ESC.bobDibujo(t, lt, 0, true); },
    tienda(t, lt, d, l) { const k = lt / d; cielo(t); c.fillStyle = '#2a4a3a'; c.fillRect(260, 300, 1400, G - 300); c.fillStyle = '#efe6d2'; c.fillRect(300, 360, 1320, 100); etq(960, 412, 'J. HARRIS · GROCER', '#2a4a3a', 60);
      c.fillStyle = '#9ec4dc'; c.fillRect(320, 470, 560, 330); c.fillRect(1040, 470, 560, 330); ventana(320, 470, 560, 330, { cinta: true }); ventana(1040, 470, 560, 330, { cinta: true });
      for (let i = 0; i < 6; i++) { c.fillStyle = ['#c9a24a', '#8a3a2a', '#3a6a3a'][i % 3]; c.fillRect(360 + i * 80, 700, 60, 90); } c.fillStyle = '#1e3a2a'; c.fillRect(900, 470, 120, G - 470); suelo();
      c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(1180, 540, 300, 150); c.strokeRect(1180, 540, 300, 150); c.fillStyle = ROJO; c.font = '900 30px Inter'; c.textAlign = 'center'; c.fillText('REGISTERED', 1330, 600); c.fillText('CUSTOMERS ONLY', 1330, 645);
      const P = [VEC, GENTE[1], GENTE[2], BOB, GENTE[4]]; P.forEach((p, i) => { const x = 820 - i * 170 + Math.min(0, Math.sin(t * .8) * 6); S.dibujar(c, x, G + 10, 1.05, { ...p, t, dir: 1, cara: p === BOB ? 'cansado' : 'serio', manoD: [70, -160], codoD: 1 }); c.save(); c.translate(x + 70 * 1.05, G + 10 - 165 * 1.05); c.fillStyle = '#d9c9a0'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-18, -24, 36, 48); c.strokeRect(-18, -24, 36, 48); c.restore(); });
      etq(820 - 3 * 170, 590, 'BOB', ORO, 44); grande('ONE GROCER. ONE BUTCHER.', 170, .75, '#fff'); return reloj(426, T('SHOP', 'REGISTERED ONLY')); },
    mapa(t, lt, d, l) { const k = lt / d; c.fillStyle = '#c8c0a0'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(120,100,70,.18)'; for (let i = 0; i < 80; i++) c.fillRect(rnd(i) * W, rnd(i + 3) * H, 30 + rnd(i + 5) * 70, 20 + rnd(i + 7) * 50);
      c.strokeStyle = '#3a6a9a'; c.lineWidth = 70; c.lineCap = 'round'; c.beginPath(); c.moveTo(-60, 420); c.bezierCurveTo(400, 400, 640, 380, 760, 420); c.bezierCurveTo(900, 480, 880, 880, 1080, 880); c.bezierCurveTo(1280, 880, 1260, 470, 1400, 420); c.bezierCurveTo(1560, 380, 1780, 460, 1990, 440); c.stroke();
      c.fillStyle = '#b8a880'; c.beginPath(); c.ellipse(1070, 640, 120, 170, 0, 0, 7); c.fill(); etq(1070, 640, 'ISLE OF DOGS', INK, 34); etq(260, 340, 'CITY OF LONDON', INK, 36); etq(1700, 340, '→ THE SEA', '#2a4a6a', 36);
      const sh = ease(clamp(k / .6)); c.save(); c.globalAlpha = .45; bombardero(lerp(W + 200, 1300, sh), lerp(120, 300, sh), .9, { dir: -1 }); c.restore();
      if (k > .5) { const r = 230 + 15 * Math.sin(t * 6); c.strokeStyle = ROJO; c.lineWidth = 10; c.beginPath(); c.arc(1070, 660, r, 0, 7); c.moveTo(1070 - r - 50, 660); c.lineTo(1070 + r + 50, 660); c.moveTo(1070, 660 - r - 50); c.lineTo(1070, 660 + r + 50); c.stroke(); if (k < .53) sfx('rayado', t, .6); }
      grande('SEEN FROM 5 KM UP', 170, .8, '#fff'); return reloj(960, T('TARGET', k > .5 ? 'THE LOOP' : '…', ROJO)); },
    falsa(t, lt, d, l) { const k = lt / d; cielo(t, { tarde: true }); fila(t, { cinta: true }); suelo(); sirenaPoste(1500, G, t, true);
      bob(700, G, 1.3, { cara: k < .6 ? 'cansado' : 'miedo', mira: .6, cabeza: k < .6 ? .1 : -.2, manoD: k < .6 ? [40, -120] : [60, -300], codoD: k < .6 ? 1 : -1 });
      c.fillStyle = 'rgba(16,15,22,.82)'; c.beginPath(); c.roundRect(120, 380, 440, 360, 24); c.fill(); etq(340, 430, 'FALSE ALARMS', '#fff', 40); const n = Math.floor(clamp(k / .5) * 23);
      c.strokeStyle = '#fff'; c.lineWidth = 7; for (let i = 0; i < n; i++) { const g5 = Math.floor(i / 5), j = i % 5, gx = 160 + (g5 % 3) * 130, gy = 500 + Math.floor(g5 / 3) * 120; c.beginPath(); if (j < 4) { c.moveTo(gx + j * 20, gy); c.lineTo(gx + j * 20, gy + 80); } else { c.moveTo(gx - 10, gy + 70); c.lineTo(gx + 80, gy + 10); } c.stroke(); }
      if (k > .7) R.sello(c, 1180, 600, 'NOT TODAY', ROJO, (k - .7) / .15, -.08, 0, 110); grande('"JUST ANOTHER ONE…"', 170, .8, '#fff'); return reloj(SIRENA + 1); },
    banco(t, lt, d, l) { const k = lt / d; c.fillStyle = '#d8d0b8'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8bea0'; c.beginPath(); c.ellipse(W / 2, 700, 1100, 700, 0, Math.PI, 0); c.fill(); c.fillStyle = '#5a5a60'; c.fillRect(0, 760, W, 120); c.fillStyle = '#3a3a40'; c.fillRect(0, G, W, H - G);
      c.save(); c.translate(W / 2, 500); c.rotate(-.04); c.strokeStyle = '#c8202a'; c.lineWidth = 34; c.beginPath(); c.arc(0, 0, 110, 0, 7); c.stroke(); c.fillStyle = '#1a3a8a'; c.fillRect(-180, -28, 360, 56); c.fillStyle = '#fff'; c.font = '900 40px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('BANK', 0, 2); c.restore();
      if (k > .3) { const q = clamp((k - .3) / .15); c.strokeStyle = INK; c.lineWidth = 8; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(W / 2, 400); let x = W / 2, y = 400; for (let j = 0; j < 4; j++) { x += Math.cos(i * 1.1 + j) * 70 * q; y += 60 * q; c.lineTo(x, y); } c.stroke(); } c.fillStyle = `rgba(120,110,100,${.6 * (1 - q * .5)})`; c.beginPath(); c.arc(W / 2, 470, 260 * q, 0, 7); c.fill(); if (k < .33) { sfx('boom', t, 1); sfx('derrumbe', t, .7, 1.5); } }
      if (k > .5) { etq(W / 2 + 480, 520, '~56 KILLED', ROJO, 80); R.sello(c, W / 2 - 480, 520, 'JANUARY 1941', '#fff', (k - .5) / .2, -.05, 0, 60); }
      grande('NOT ALWAYS SAFE', 170, .9, '#fff'); return reloj(SIRENA + 16, T('BANK, 1941', '~56 KILLED', ROJO)); },
    pimienta(t, lt, d, l) { muelle(t, { fuego: true }); c.fillStyle = '#4a2a20'; c.fillRect(1100, 380, 700, G - 380); c.fillStyle = '#efe6d2'; c.fillRect(1180, 420, 540, 80); etq(1450, 462, 'SPICE WAREHOUSE', '#4a2a20', 44); llamas(1450, 820, 600, 420, t);
      for (let i = 0; i < 70; i++) { const f = (t * .5 + rnd(i)) % 1; c.fillStyle = `rgba(${i % 2 ? '60,30,20' : '200,60,30'},${.8 * (1 - f)})`; c.beginPath(); c.arc(1300 - f * 1100 + Math.sin(i + t * 3) * 40, 300 + rnd(i + 9) * 500 + f * 100, 4 + rnd(i + 2) * 5, 0, 7); c.fill(); }
      for (let i = 0; i < 2; i++) S.dibujar(c, 380 + i * 280, G, 1.25, { ...GENTE[i + 1], casco: true, t, cara: 'esfuerzo', inclina: .25 + .05 * Math.sin(t * 9 + i), manoD: [70, -230], manoT: [40, -220], codoD: -1, codoT: -1 });
      etq(520, 520, '*COUGH*', '#fff', 56, -.1); etq(1450, 600, 'PEPPER', ORO, 60); grande('BREATHING FIRE', 170, .95, ROJO); return reloj(1115, T('WAREHOUSE', 'PEPPER', ORO)); },
    allclear(t, lt, d, l) { const k = lt / d; const g = c.createLinearGradient(0, 0, 0, G); g.addColorStop(0, '#3a3a6a'); g.addColorStop(1, '#ffb08a'); c.fillStyle = g; c.fillRect(0, 0, W, G);
      for (let i = -1; i < 6; i++) { if (i === 2) continue; const x = i * 360; c.fillStyle = '#5a3a30'; c.fillRect(x, 300, 360, G - 300); ventana(x + 50, 380, 110, 150, { cinta: true, negra: true }); ventana(x + 200, 380, 110, 150, { cinta: true, negra: true }); }
      c.fillStyle = '#4a3a30'; for (let i = 0; i < 16; i++) { c.save(); c.translate(720 + rnd(i) * 360, G - rnd(i + 2) * 160); c.rotate(rnd(i + 4) * 2); c.fillRect(-60, -24, 120, 48); c.restore(); } humo(900, 700, t, 4, '90,80,80', 1.2); suelo();
      c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 6; c.beginPath(); c.moveTo(1500, 220); c.lineTo(1880, 220); c.stroke(); etq(1690, 180, 'ALL CLEAR', '#fff', 40);
      [VEC, GENTE[0], GENTE[3]].forEach((p, i) => S.dibujar(c, 360 + i * 520 + (i === 1 ? 0 : 0), G + 10, 1.15, { ...p, t, cara: i === 1 ? 'triste' : 'sorpresa', mira: i === 0 ? .8 : -.6, manoD: [60, -150 - 60 * (i === 2)], codoD: 1 }));
      if (k > .55) S.fantasma(c, 900, 760, .9, .35, t); grande('SOME HOMES ARE GONE', 170, .85, '#fff');
      return [T('LONDON', 'SUN 8 SEP 1940'), T('TIME', '04:30', '#ffffff'), T('RAID', 'OVER', VERDE)]; },
    cierre(t, lt, d, l) { const k = lt / d; cielo(t); c.fillStyle = '#8a8a8e'; c.fillRect(0, 600, W, G - 600); for (let i = 0; i < 20; i++) { c.fillStyle = ['#7a5a4a', '#6a6a6a', '#8e4a36'][i % 3]; c.save(); c.translate(rnd(i) * W, 640 + rnd(i + 1) * 200); c.rotate(rnd(i + 2)); c.fillRect(-70, -30, 140, 60); c.restore(); } suelo();
      for (let i = 0; i < 4; i++) S.dibujar(c, (lt * 120 + i * 480) % (W + 200) - 100, G, 1.1, { ...GENTE[i], t, anda: t * 1.4, cara: 'serio', manoD: [30, -100] });
      const r = clamp(k / .6); rueda(W / 2, 500, 43000, r, { prefijo: '~', etiqueta: 'KILLED IN THE BLITZ (8 MONTHS)', size: 100 }); if (r >= 1 && k < .64) sfx('campana', t, .5);
      grande('LONDON CARRIED ON', 160, .85, '#fff'); return [T('LONDON', 'SEP 1940 - MAY 1941'), T('BLITZ', '~43,000 KILLED', ROJO), T('NEXT MORNING', 'WORK')]; },
    comentario(t, lt, d, l) { c.fillStyle = '#16141e'; c.fillRect(0, 0, W, H); anderson(520, 820, 1.2); c.save(); c.translate(1400, 560); c.strokeStyle = '#c8202a'; c.lineWidth = 30; c.beginPath(); c.arc(0, 0, 150, 0, 7); c.stroke(); c.fillStyle = '#1a3a8a'; c.fillRect(-230, -34, 460, 68); c.fillStyle = '#fff'; c.font = '900 40px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('THE TUBE', 0, 2); c.restore();
      etq(520, 440, 'A · SHELTER', ORO, 60); etq(1400, 790, 'B · TUBE', ORO, 60); const p = 1 + .05 * Math.sin(t * 7); c.save(); c.translate(W / 2, 640); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.9)'; c.beginPath(); c.roundRect(-270, -50, 540, 100, 30); c.fill(); c.strokeStyle = ORO; c.lineWidth = 5; c.stroke(); c.fillStyle = ORO; c.font = '900 50px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('COMMENT A OR B ↓', 0, 4); c.restore();
      grande('WHERE WOULD YOU HIDE?', 170, .9, '#fff'); return [T('YOUR CHOICE', 'A OR B', ORO)]; },
    siguiente(t, lt, d, l) { const k = lt / d; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f0a060'); g.addColorStop(1, '#ffe0a0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = '#6a5a4a'; c.beginPath(); c.moveTo(700, G); c.lineTo(1050, 330); c.lineTo(1200, 330); c.lineTo(1600, G); c.fill(); humo(1125, 330, t, 7, '80,70,70', 1.6);
      c.fillStyle = '#e8d8b0'; for (let i = 0; i < 6; i++) c.fillRect(100 + i * 110, 700, 80, G - 700); c.fillStyle = '#c9a46a'; c.fillRect(0, G, W, H - G);
      bob(560, G, 1.3, { cara: k < .4 ? 'cansado' : 'miedo', cuerpo: '#efe6d2', cuello: '#c94a3a', manoD: [80, -300], codoD: -1, mira: .9, cabeza: -.2 });
      etq(W / 2, 280, 'NEXT EPISODE', '#fff', 50); grande('POMPEII · 24 AUGUST AD 79', 370, .85, ROJO); return [T('NEXT', 'POMPEII, AD 79', ROJO), T('BOB', 'ALIVE (FOR NOW)', VERDE)]; },
  };
  const GOLPES = { falsa: [.7], banco: [.3], mapa: [.5], gancho: [0], regla: [.05], titulo: [0], apagon2: [.65], raciones: [.25, .6, .9], cartel2: [.4], cartel3: [.35], sirenas: [0], bombarderos: [.7], objetivo: [0, .5], fuego: [0], fuego2: [.9], victimas: [.45, .85], bob2: [0], cierre: [.6] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; c.save(); c.scale(MW / W, MH / H); const t = 1.3; NOW = t;
    // noche del 7-9-1940: cielo en llamas, casas ardiendo, bombarderos y una bomba cayendo hacia Bob, que grita
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a0c24'); g.addColorStop(.45, '#6a1a14'); g.addColorStop(.8, '#ff6a1a'); g.addColorStop(1, '#ffb04a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 5; i++) { c.strokeStyle = 'rgba(220,230,255,.18)'; c.lineWidth = 40; c.beginPath(); c.moveTo(1000 + i * 220, H); c.lineTo(700 + i * 330, 0); c.stroke(); }
    for (let i = 0; i < 7; i++) humo(1000 + i * 150, 620, t + i * .7, 4, '30,20,24', 2);
    c.save(); c.translate(0, 120); fila(t, { noche: true }); c.restore(); c.fillStyle = 'rgba(40,8,4,.45)'; c.fillRect(0, 380, W, H);
    for (let i = 0; i < 9; i++) llamas(80 + i * 230, 1000 - (i % 2) * 120, 300, 420 + (i % 3) * 120, t + i);
    for (let i = 0; i < 7; i++) bombardero(1020 + (i % 4) * 230 + Math.floor(i / 4) * 110, 120 + (i % 4) * 50 + Math.floor(i / 4) * 150, .5, { dir: -1, col: '#101018' });
    // bomba cayendo: halo para que destaque sobre el fondo
    const hb = c.createRadialGradient(1300, 470, 20, 1300, 470, 300); hb.addColorStop(0, 'rgba(255,220,140,.55)'); hb.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = hb; c.fillRect(1000, 170, 600, 600);
    bomba(1300, 470, 1.55, .25);
    // viñeta
    const v = c.createRadialGradient(W * .45, H * .55, 300, W * .45, H * .55, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.7)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
    // Bob enorme, gritando, brazos arriba, la taza saliendo volando
    const SB = 4.6, bx = 600, by = H + 700; S.dibujar(c, bx, by, SB, { ...BOB, t, cara: 'miedo', habla: 1, inclina: -.08, cabeza: -.12, mira: .55, manoD: [150, -330], manoT: [-150, -320], codoD: -1, codoT: 1 });
    const hy = by - 220 * SB; c.fillStyle = '#bfe4ff'; c.strokeStyle = INK; c.lineWidth = 5; for (const [dx, dy, r] of [[-230, -60, 26], [-270, 40, 20], [235, -40, 24], [270, 60, 18]]) { c.beginPath(); c.moveTo(bx + dx, hy + dy - r * 1.8); c.quadraticCurveTo(bx + dx + r, hy + dy, bx + dx, hy + dy + r); c.quadraticCurveTo(bx + dx - r, hy + dy, bx + dx, hy + dy - r * 1.8); c.fill(); c.stroke(); }
    c.save(); c.translate(1000, 760); c.rotate(.7); taza(0, 0, 2.2); c.restore(); c.fillStyle = '#8a5a2a'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(1040 + i * 30, 700 - i * 26 + (i % 2) * 14, 14 - i, 0, 7); c.fill(); }
    // flecha roja hacia la bomba
    c.strokeStyle = ROJO; c.fillStyle = ROJO; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(1700, 700); c.quadraticCurveTo(1640, 520, 1480, 520); c.stroke(); c.beginPath(); c.moveTo(1440, 520); c.lineTo(1500, 475); c.lineTo(1505, 570); c.closePath(); c.fill();
    // texto: 2-3 palabras
    c.save(); c.translate(1500, 860); c.rotate(-.05); c.fillStyle = ROJO; c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.roundRect(-330, -95, 660, 190, 24); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.font = '900 140px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NO WAY', 0, 8); c.restore();
    etq(1500, 1010, 'OUT', ORO, 150, -.05);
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
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && f.k !== 'TIME' && f.k !== 'SIRENS IN' && !/^(…|\d+)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    const q = PJ[l.quien]; if (q) C.etiqueta(c, W, H, q.nombre, q.color, clamp((t - l.inicio + .1) * 5) * clamp((l.fin + .2 - t) * 5));
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, q ? q.color : null, { pop: true });
  };
  window.__ready = true;
})();
