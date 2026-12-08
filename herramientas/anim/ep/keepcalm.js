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
  // Short 013 · serie Bob wakes up in… (Londres 1940) · el póster "Keep Calm and Carry On" que casi nadie vio. Escenas propias (9:16).
  const BOB = { ...S.BOB, cuerpo: '#4f5d6e', cuello: '#e8e2d2' };
  const FUNC = S.nuevo({ cuerpo: '#2a2a34', cuello: '#efe6d2', pelo: 'lado', colorPelo: '#555', chistera: '#1a1a1a' });
  const LIBRERO = S.nuevo({ cuerpo: '#6a5a8a', cuello: '#efe6d2', pelo: 'calvo', gafas: true, barba: '#9a9a9a' });
  const GENTE = [0, 1, 2].map(i => S.nuevo({ cuerpo: ['#7a3a3a', '#3e5a4a', '#8a7a5a'][i], cuello: '#e0d8c8', pelo: ['mono', 'corto', 'lado'][i], colorPelo: ['#6b3e1f', '#2a1a10', '#8a6a3a'][i] }));
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const ROJOP = '#c8202a';
  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('respuesta')) - .2], [ini(esc('respuesta')) + .15, ini(esc('bob2'))], [ini(esc('final')), tl.total + .2]]); };
  function corona(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-50, 20); c.lineTo(-56, -20); c.lineTo(-28, 0); c.lineTo(0, -34); c.lineTo(28, 0); c.lineTo(56, -20); c.lineTo(50, 20); c.closePath(); c.fill(); c.fillRect(-50, 22, 100, 12); c.restore(); }
  function poster(x, y, s, lineas, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.fillStyle = o.col || ROJOP; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(-200, -290, 400, 580); c.strokeRect(-200, -290, 400, 580); corona(0, -210, 1);
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; const n = lineas.length, fs = o.fs || (n > 5 ? 40 : 66); lineas.forEach((w, i) => { c.font = `900 ${w === 'AND' ? fs * .55 : fs}px Inter`; c.fillText(w, 0, 45 + (i - (n - 1) / 2) * fs * 1.15); });
    if (o.tapado) { c.fillStyle = '#b8935a'; c.fillRect(-206, -296, 412, 592); c.strokeStyle = 'rgba(90,60,30,.5)'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-206, -250 + i * 64); c.lineTo(206, -230 + i * 64); c.stroke(); } c.font = '900 260px Inter'; c.fillStyle = INK; c.fillText('?', 0, 20); }
    c.restore(); }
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
  const KC = ['KEEP', 'CALM', 'AND', 'CARRY', 'ON'];
  function pila(x, y, n, s = 1) { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? '#b01a24' : ROJOP; c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; c.fillRect(x - 90 * s + rnd(i) * 8, y - i * 9 * s, 180 * s, 9 * s); c.strokeRect(x - 90 * s + rnd(i) * 8, y - i * 9 * s, 180 * s, 9 * s); } }
  function almacen(t) { c.fillStyle = '#3a3a44'; c.fillRect(0, 0, W, H); c.fillStyle = '#44444e'; for (let x = 0; x < W; x += 120) c.fillRect(x, 0, 8, SUELO); c.fillStyle = '#2a2a30'; c.fillRect(0, SUELO, W, H - SUELO);
    const g = c.createRadialGradient(W / 2, 300, 40, W / 2, 900, 900); g.addColorStop(0, 'rgba(255,240,200,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  function calle(t, o = {}) { const g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, o.noche ? '#0b0f22' : '#9cc6e8'); g.addColorStop(1, o.noche ? '#2a2038' : '#e6f0f6'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO);
    c.fillStyle = o.noche ? '#3a2420' : '#8e4a36'; c.fillRect(0, 560, W, SUELO - 560); c.strokeStyle = 'rgba(40,15,10,.3)'; c.lineWidth = 2; for (let y = 580; y < SUELO; y += 28) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.fillStyle = o.noche ? '#1a1a20' : '#6a6a72'; c.fillRect(0, SUELO, W, H - SUELO); }
  const ledger0 = () => [T('WHERE', 'BRITAIN'), T('WHEN', '1939'), T('POSTER', '???', ORO)];
  const gancho0 = t => { almacen(t); pila(190, SUELO, 60); pila(890, SUELO, 70); pila(190, SUELO - 560, 20, .8); poster(W / 2, 1000, 1.05, KC, { tapado: true, rot: -.03 }); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); } const k = lt / d; gancho0(t);
      const r = clamp(k / .55); if (lt < .05) sfx('tics', t, .5, .55 * d); if (r >= 1 && k < .58) sfx('ding', t, 1.2); R.rueda(c, W / 2, 1640, 2500000, r, { prefijo: '~', etiqueta: 'COPIES PRINTED', size: 110 });
      big('BRITAIN, 1939', TX, 1, '#ffffff'); if (k > .7) R.sello(c, W / 2, 620, 'NOBODY SAW IT', ROJO, (k - .7) / .15, -.08, 0, 76);
      return [T('WHERE', 'BRITAIN'), T('WHEN', '1939'), T('COPIES', r >= 1 ? '~2.5M' : '…', ORO)]; },
    dos(t, lt, d, l) { const k = lt / d; calle(t); poster(300, 950, .95, ['YOUR', 'COURAGE', 'YOUR', 'CHEERFULNESS', 'YOUR', 'RESOLUTION', 'WILL BRING', 'US VICTORY'], { fs: 34, rot: -.02 }); poster(790, 950, .95, ['FREEDOM', 'IS IN', 'PERIL'], { rot: .03, fs: 70 });
      etq(300, 600, '#1', ORO, 60); etq(790, 600, '#2', ORO, 60);
      GENTE.forEach((p, i) => S.dibujar(c, 200 + i * 340, SUELO + 40, 1.35, { ...p, t, cara: k > .45 ? (i === 1 ? 'enfadado' : 'serio') : 'neutral', mira: -.4, cabeza: -.15, manoD: i === 1 && k > .45 ? [110, -200 + Math.sin(t * 14) * 10] : [40, -110] }));
      if (k > .45) R.sello(c, W / 2, 1670, 'PATRONISING', ROJO, (k - .45) / .15, .06, 0, 80); big('POSTERS 1 AND 2', TX, .9);
      return [T('WHEN', '1939'), T('POSTERS', '#1 & #2 UP'), T('PEOPLE', k > .45 ? 'ANNOYED' : '…', '#ff9a8a')]; },
    reserva(t, lt, d, l) { const k = lt / d; almacen(t); const caida = ease(clamp(k / .5));
      c.fillStyle = '#7a5a3a'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(240, 1050, 600, 370); c.strokeRect(240, 1050, 600, 370); c.strokeStyle = '#5a3e26'; c.lineWidth = 4; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(240, 1050 + i * 92); c.lineTo(840, 1050 + i * 92); c.stroke(); }
      c.save(); c.beginPath(); c.rect(0, 0, W, 1050); c.clip(); poster(W / 2, lerp(720, 1250, caida), .8, KC); c.restore();
      if (k > .5) { c.fillStyle = '#6a4a2e'; c.fillRect(240, 1030, 600, 40); c.strokeStyle = INK; c.strokeRect(240, 1030, 600, 40); c.fillStyle = '#c9a23a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(490, 1150, 100, 90, 12); c.fill(); c.stroke(); c.beginPath(); c.arc(540, 1150, 32, Math.PI, 0); c.stroke(); if (k < .53) sfx('golpe', t, .8); }
      if (k > .5) etq(540, 1330, 'ONLY IF DISASTER', '#fff', 46); S.dibujar(c, 930, SUELO + 40, 1.4, { ...FUNC, t, dir: -1, cara: 'serio', manoD: [90, -170] });
      big('LOCKED AWAY', TX, 1, ORO); return [T('POSTER #3', 'LOCKED', ORO), T('FOR', 'A REAL DISASTER'), T('WHEN', '1939')]; },
    respuesta(t, lt, d, l) { const k = lt / d; if (lt < .05) { sfx('ding', t, 1.3); sfx('boom', t, .5); }
      c.fillStyle = '#d8d0c0'; c.fillRect(0, 0, W, H); c.fillStyle = '#9a9a9e'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(220, 1000); c.lineTo(860, 1000); c.lineTo(780, SUELO); c.lineTo(300, SUELO); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#e8dcc0'; c.beginPath(); c.ellipse(540, 1010, 320, 40, 0, 0, 7); c.fill(); c.stroke(); for (let i = 0; i < 6; i++) { const f = (t * .9 + i / 6) % 1; c.save(); c.translate(380 + i * 60, lerp(560, 1000, f)); c.rotate(f * 6 + i); c.globalAlpha = 1 - f * .6; c.fillStyle = ROJOP; c.fillRect(-60, -85, 120, 170); c.restore(); }
      for (let i = 0; i < 4; i++) { c.fillStyle = '#5a5a60'; c.beginPath(); c.arc(420 + i * 80, 1010, 14 + 6 * Math.sin(t * 20 + i), 0, 7); c.fill(); }
      c.fillStyle = '#d8d0c0'; c.fillRect(0, SUELO, W, H - SUELO); const quedan = lerp(2450000, 0, ease(clamp(k / .8)));
      etq(540, 1650, (quedan > 1000 ? '~' : '') + fmt(quedan), ROJO, 100); etq(540, 1760, 'COPIES LEFT', INK, 44); R.sello(c, 540, 820, 'PULPED', ROJO, (k - .25) / .2, -.1, 0, 120);
      big('1940: PAPER SHORTAGE', TX, .8, '#ffffff'); return [T('WHEN', '1940'), T('POSTER #3', 'PULPED', ROJO), T('COPIES LEFT', k > .8 ? '~0' : '…', ROJO)]; },
    hallazgo(t, lt, d, l) { const k = lt / d; c.fillStyle = '#5a3e2a'; c.fillRect(0, 0, W, H); for (let r = 0; r < 6; r++) { c.fillStyle = '#3a2618'; c.fillRect(0, 560 + r * 150, W, 18); for (let i = 0; i < 16; i++) { c.fillStyle = ['#8a3a2a', '#2a4a6a', '#3a6a3a', '#c9a24a', '#6a4a8a'][(i + r) % 5]; c.fillRect(i * 68 + 8, 470 + r * 150, 38 + rnd(i + r * 9) * 20, 90); } }
      c.fillStyle = '#b8935a'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(160, 1220, 420, 200); c.strokeRect(160, 1220, 420, 200); etq(370, 1320, 'OLD BOOKS', INK, 40);
      const sale = ease(clamp((k - .15) / .4)); poster(lerp(370, 700, sale), lerp(1250, 960, sale), lerp(.3, .85, sale), KC, { rot: lerp(.3, -.04, sale) });
      if (sale >= 1) R.chispas(c, 700, 960, (k - .55) / .5, 34, [ORO, '#fff', ROJOP]); if (Math.abs(k - .55) < .02) sfx('ding', t, 1);
      S.dibujar(c, 230, SUELO + 40, 1.5, { ...LIBRERO, t, cara: 'sorpresa', manoD: [130, -260], manoT: [-60, -280], codoD: -1, codoT: 1 });
      big('2000 · A BOOKSHOP', TX, .9, '#ffffff'); etq(540, 1700, 'ALNWICK, ENGLAND', ORO, 54); return [T('WHEN', '2000'), T('WHERE', 'BARTER BOOKS'), T('FOUND', 'KEEP CALM', ORO)]; },
    bobDib(t, lt, tb) { const tf = lt - tb; calle(t, { noche: true }); for (let i = 0; i < 4; i++) { c.strokeStyle = 'rgba(220,230,255,.22)'; c.lineWidth = 34; c.beginPath(); c.moveTo(150 + i * 260, 560); c.lineTo(150 + i * 260 + Math.sin(t * .7 + i) * 380, 0); c.stroke(); }
      if (tf < 0) { poster(700, 950, .8, KC); bob(330, SUELO + 40, 1.6, { cara: 'serio', mira: .9, cabeza: -.1, manoT: [60, -150], manoD: [80, -160], codoD: 1, codoT: 1 });
        const k = lt / (esc('bob2').inicio - esc('bob').inicio); etq(330, 820, k < .5 ? 'HMM…' : 'K-E-E-P…', '#fff', 54); if (k > .6) { const by = lerp(-60, 420, (k - .6) / .4); bomba(330, by, .6, 0); etq(500, by, 'WHEEE…', '#fff', 40); if (k < .63) sfx('subida', t, .5); }
        big('DURING A RAID', TX, .95, '#ffffff'); return [T('BOB', 'READING', ORO), T('RAID', 'ON', ROJO), T('WHEN', '1940')]; }
      if (tf < .35) { c.fillStyle = `rgb(255,${Math.round(240 - tf * 300)},${Math.round(200 - tf * 500)})`; c.fillRect(0, 0, W, H); return [T('BOB', '…', ROJO), T('RAID', 'ON', ROJO), T('WHEN', '1940')]; }
      const q = tf - .35; poster(700, 950, .8, KC, { rot: .08 }); c.fillStyle = '#3a2a20'; for (let i = 0; i < 12; i++) { c.save(); c.translate(120 + rnd(i) * 500, SUELO - rnd(i + 2) * 120); c.rotate(rnd(i + 4) * 2); c.fillRect(-50, -18, 100, 36); c.restore(); }
      for (let i = 0; i < 5; i++) { const f = (t * .25 + i / 5) % 1; c.fillStyle = `rgba(70,60,60,${.5 * (1 - f)})`; c.beginPath(); c.arc(380 + Math.sin(i * 3) * 40, SUELO - 100 - f * 700, 60 + f * 160, 0, 7); c.fill(); }
      const g = clamp(q / 1.6); S.fantasma(c, 360, SUELO - 40, 1.5, g, t); R.sello(c, 540, 1680, 'RIP BOB', ROJO, (q - .4) / .35, -.06, 0, 90);
      big('KEPT CALM.', TX - 50, 1, '#ffffff'); big('DID NOT CARRY ON.', TX + 70, .8, '#ff9a8a'); return [T('BOB', 'GHOST', '#c9c4ff'), T('POSTER', 'FINE', VERDE), T('WHEN', '1940')]; },
    bob(t, lt, d, l) { return ESC.bobDib(t, lt, 99); },
    bob2(t, lt, d, l) { if (lt < .05) { sfx('boom', t, 1.2); sfx('golpe', t, 1); sfx('derrumbe', t, .7, 1.5); } if (Math.abs(lt - 1) < .02) sfx('rayado', t, .5); return ESC.bobDib(t, lt, 0); },
    final(t, lt, d, l) { c.fillStyle = '#d9c9a0'; c.fillRect(0, 0, W, H); c.fillStyle = '#c9b88e'; for (let x = 0; x < W; x += 90) c.fillRect(x, 0, 45, SUELO); c.fillStyle = '#5a4030'; c.fillRect(0, SUELO, W, H - SUELO);
      c.fillStyle = '#6a4a30'; c.fillRect(330, 620, 420, 600); poster(540, 920, .9, KC); c.fillStyle = '#8a5a3a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(180, 1250, 720, 170, 40); c.fill(); c.stroke();
      big('IN YOUR HOUSE?', TX, 1.05 + .03 * Math.sin(t * 6), ORO); caja('YES / NO ↓'); return [T('POSTER', 'KEEP CALM', ORO), T('PRINTED', '~2.5M'), T('YOUR VOTE', '↓', VERDE)]; },
  };
  const GOLPES = { gancho: [0, .55], dos: [.45], reserva: [.5], respuesta: [0, .25], hallazgo: [.55], bob2: [0], final: [0] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { const flecha = (x0, y0, x1, y1) => { c.strokeStyle = ROJO; c.fillStyle = ROJO; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 + 80, (y0 + y1) / 2, x1, y1); c.stroke(); const a = Math.atan2(y1 - (y0 + y1) / 2, x1 - (x0 + x1) / 2 - 80); c.save(); c.translate(x1, y1); c.rotate(a); c.beginPath(); c.moveTo(30, 0); c.lineTo(-30, -40); c.lineTo(-30, 40); c.closePath(); c.fill(); c.restore(); };
    const sudor = (x, y, r) => { c.fillStyle = '#bfe4ff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y - r * 1.8); c.quadraticCurveTo(x + r, y, x, y + r); c.quadraticCurveTo(x - r, y, x, y - r * 1.8); c.fill(); c.stroke(); };
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a0c24'); g.addColorStop(.5, '#6a1a14'); g.addColorStop(1, '#ff7a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 4; i++) { c.strokeStyle = 'rgba(220,230,255,.16)'; c.lineWidth = 40; c.beginPath(); c.moveTo(100 + i * 300, H); c.lineTo(i * 300 - 200, 0); c.stroke(); }
      c.fillStyle = '#3a2420'; c.fillRect(0, 900, W, 1100); poster(760, 1180, 1.0, KC, { rot: .04 });
      const hb = c.createRadialGradient(720, 680, 20, 720, 680, 260); hb.addColorStop(0, 'rgba(255,220,140,.5)'); hb.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = hb; c.fillRect(400, 380, 640, 640); bomba(720, 690, 1.25, .2); etq(900, 560, 'WHEEE…', '#fff', 46);
      flecha(980, 860, 760, 680);
      const SB = 3.3, bx = 330, by = 1960 + 60; S.dibujar(c, bx, by, SB, { ...BOB, t, cara: 'miedo', habla: 1, mira: .7, cabeza: -.2, manoD: [120, -260], manoT: [-110, -300], codoD: -1, codoT: 1 });
      const hy = by - 220 * SB; sudor(bx - 200, hy - 40, 24); sudor(bx + 190, hy - 70, 20); sudor(bx + 210, hy + 40, 16); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'KEEP CALM?', 1, 1.15, '#ffffff'); C.grande(c, 1080, 470, 'NOBODY SAW IT', 1, .8, ROJO); c.restore();
    const vg = c.createRadialGradient(MW / 2, MH * .55, Math.min(MW, MH) * .3, MW / 2, MH * .55, Math.max(MW, MH) * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.6)'); c.fillStyle = vg; c.fillRect(0, 0, MW, MH);
    c.restore(); c = prev; };
  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => gancho0(tf)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); } gancho0(tf); return ledger0(); }
  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    NOW = t; const L = TL.lineas; let i = 0; for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx) * (1 + .06 * clamp(lt / d)); c.save(); if (z > 1.001) { c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45); }
    const v0 = L[L.length - 1].fin + .35;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.gancho)(t, lt, d, l);
    c.restore();
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .4); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(\d[\d,]*|…)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, null, { pop: true });
  };
  window.__ready = true;
})();
