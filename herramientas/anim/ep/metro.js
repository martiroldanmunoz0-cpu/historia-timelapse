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
  // Short 015 · serie Bob wakes up in… (Londres 1940) · los londinenses se refugian en el metro aunque el gobierno no quería. Escenas propias (9:16).
  const BOB = { ...S.BOB, cuerpo: '#4f5d6e', cuello: '#e8e2d2' };
  const MIN = S.nuevo({ cuerpo: '#26262e', cuello: '#efe6d2', pelo: 'calvo', chistera: '#1a1a1a', barba: '#d8d8d8' });
  const GENTE = [0, 1, 2, 3].map(i => S.nuevo({ cuerpo: ['#7a3a3a', '#3e5a4a', '#8a7a5a', '#4a4a6a'][i], cuello: '#e0d8c8', pelo: ['mono', 'corto', 'lado', 'despeinado'][i], colorPelo: ['#6b3e1f', '#2a1a10', '#8a6a3a', '#3a2414'][i] }));
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('truco')) - .2], [ini(esc('truco')) + .15, ini(esc('bob2'))], [ini(esc('final')), tl.total + .2]]); sfx('ciudad', 0, .1, tl.total); };
  function roundel(x, y, s, txt = 'UNDERGROUND') { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#c8202a'; c.lineWidth = 40; c.beginPath(); c.arc(0, 0, 130, 0, 7); c.stroke(); c.fillStyle = '#1a3a8a'; c.fillRect(-200, -34, 400, 68); c.fillStyle = '#fff'; c.font = '900 40px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 2); c.restore(); }
  function noche(t) { const g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, '#0b0f22'); g.addColorStop(1, '#3a2030'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO);
    for (let i = 0; i < 4; i++) { c.strokeStyle = 'rgba(220,230,255,.2)'; c.lineWidth = 30; c.beginPath(); c.moveTo(100 + i * 300, SUELO); c.lineTo(100 + i * 300 + Math.sin(t * .7 + i) * 420, 0); c.stroke(); }
    for (let i = 0; i < 3; i++) { const f = (t * .6 + i / 3) % 1; c.fillStyle = `rgba(255,140,60,${.6 * (1 - f)})`; c.beginPath(); c.arc(150 + i * 380, 700, 40 + f * 200, 0, 7); c.fill(); }
    c.fillStyle = '#1a1014'; for (let i = 0; i < 8; i++) c.fillRect(i * 140, 760 - (i % 3) * 80, 130, SUELO); c.fillStyle = '#2a2a30'; c.fillRect(0, SUELO, W, H - SUELO); }
  function anden(t, o = {}) { c.fillStyle = '#e4dcc4'; c.fillRect(0, 0, W, H); c.fillStyle = '#d0c6a8'; c.beginPath(); c.ellipse(W / 2, 1000, 900, 820, 0, Math.PI, 0); c.fill(); c.strokeStyle = '#a89a7a'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(W / 2, 1000, 900 - i * 10, 820 - i * 10, 0, Math.PI, 0); c.stroke(); }
    roundel(W / 2, 640, .9, o.nombre || 'BANK'); c.fillStyle = '#8a8a8e'; c.fillRect(0, 1000, W, 260); c.fillStyle = ORO; c.fillRect(0, 1250, W, 14); c.fillStyle = '#3a3036'; c.fillRect(0, 1264, W, H - 1264);
    c.strokeStyle = '#8a8a92'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 1380); c.lineTo(W, 1380); c.moveTo(0, 1440); c.lineTo(W, 1440); c.stroke(); c.strokeStyle = '#c0c4cc'; c.lineWidth = 16; c.beginPath(); c.moveTo(0, 1330); c.lineTo(W, 1330); c.stroke(); }
  function durmiente(x, y, i, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = ['#6a5040', '#3e5a4a', '#7a3a3a', '#4a4a6a', '#8a7a5a'][i % 5]; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.roundRect(20, -46, 200, 60, 26); c.fill(); c.stroke(); c.fillStyle = '#f0d8b8'; c.beginPath(); c.arc(0, -24, 34, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-14, -26); c.lineTo(-4, -26); c.moveTo(8, -26); c.lineTo(18, -26); c.stroke(); c.restore(); }
  const ledger0 = () => [T('WHERE', 'LONDON'), T('WHEN', 'SEPT 1940'), T('THE TUBE', 'NO!', ROJO)];
  const gancho0 = t => { noche(t); roundel(540, 1000, 1.1); c.fillStyle = '#efe6d2'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(300, 1180, 480, 110); c.strokeRect(300, 1180, 480, 110); c.fillStyle = ROJO; c.font = '900 50px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NOT A SHELTER', 540, 1237);
    bob(180 + Math.sin(t * 3) * 20, SUELO + 40, 1.3, { anda: t * 3, cara: 'miedo', manoD: [60, -300], manoT: [-60, -300], codoD: -1, codoT: 1 }); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); sfx('sirena', 0, .5, 4); } gancho0(t); big('LONDON, 1940', TX, 1, '#ffffff'); if (lt > d * .5) R.sello(c, 540, 1680, 'SO WHERE DO YOU HIDE?', ORO, (lt - d * .5) / .35, -.06, 0, 60); return ledger0(); },
    miedo(t, lt, d, l) { const k = lt / d; c.fillStyle = '#4a3a30'; c.fillRect(0, 0, W, H); c.fillStyle = '#6a4a30'; c.fillRect(0, 1180, W, 60); c.fillStyle = '#5a3a24'; c.fillRect(80, 1240, 920, 200);
      S.dibujar(c, 300, 1180, 1.4, { ...MIN, t, cara: 'serio', manoD: [130, -180], codoD: 1, habla: Math.abs(Math.sin(t * 9)) });
      c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(720, 820, 300, 220, 0, 0, 7); c.fill(); c.stroke(); for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(500 - i * 50, 1000 + i * 40, 22 - i * 5, 0, 7); c.fill(); c.stroke(); }
      c.save(); c.beginPath(); c.ellipse(720, 820, 290, 210, 0, 0, 7); c.clip(); c.fillStyle = '#d0c6a8'; c.fillRect(420, 860, 600, 200); for (let i = 0; i < 5; i++) durmiente(500 + i * 100 + (i % 2) * 20, 920 + (i % 2) * 50, i, .45); c.restore();
      etq(720, 690, 'NEVER COME UP', ROJO, 46); if (k > .4) R.sello(c, 540, 1680, 'BAD FOR THE WAR', ROJO, (k - .4) / .2, .06, 0, 70); big('THE GOVERNMENT', TX, .95, '#ffffff');
      return [T('WHO', 'GOVERNMENT'), T('FEAR', 'NEVER COME UP', ROJO), T('WHEN', 'SEPT 1940')]; },
    truco(t, lt, d, l) { const k = lt / d; if (lt < .05) { sfx('ding', t, 1.3); sfx('boom', t, .5); }
      if (k < .45) { c.fillStyle = '#d8d0b8'; c.fillRect(0, 0, W, H); c.fillStyle = '#6a4a30'; c.fillRect(0, 900, W, 520); c.fillStyle = '#2a2a30'; c.fillRect(560, 500, 440, 400); c.fillStyle = '#ffd98a'; c.fillRect(600, 560, 360, 260); etq(780, 460, 'TICKETS', INK, 54);
        bob(380, SUELO + 40, 1.6, { cara: 'pillo', manoD: [150, -230], codoD: 1 }); const tk = ease(clamp((lt - .3) / .5)); c.save(); c.translate(lerp(700, 560, tk), lerp(700, 800, tk)); c.rotate(-.1); c.fillStyle = '#f2e8c8'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-120, -60, 240, 120); c.strokeRect(-120, -60, 240, 120); c.fillStyle = INK; c.font = '900 30px Inter'; c.textAlign = 'center'; c.fillText('PLATFORM', 0, -8); c.fillText('TICKET', 0, 30); c.restore();
        big('STEP 1: A TICKET', TX, .95, ORO); }
      else { anden(t); const n = Math.floor(clamp((k - .45) / .45) * 10); for (let i = 0; i < n; i++) durmiente(60 + (i % 5) * 210, 1120 + Math.floor(i / 5) * 110, i); bob(900, 1250, 1.3, { cara: 'contento', manoD: [60, -230], manoT: [-60, -230], codoD: -1, codoT: 1 });
        etq(540, 900, 'NOT LEAVING', '#fff', 60); big('STEP 2: STAY', TX, .95, VERDE); }
      return [T('TRICK', 'PLATFORM TICKET', VERDE), T('THEN', k < .45 ? '…' : 'STAY PUT', VERDE), T('WHEN', 'SEPT 1940')]; },
    rinde(t, lt, d, l) { const k = lt / d; c.fillStyle = '#4a3a30'; c.fillRect(0, 0, W, H); c.fillStyle = '#5a3a24'; c.fillRect(0, SUELO, W, H - SUELO);
      S.dibujar(c, 420, SUELO + 40, 1.6, { ...MIN, t, cara: 'triste', manoD: [90, -330], codoD: -1 }); const wx = 420 + 90 * 1.6, wy = SUELO + 40 - 330 * 1.6; c.strokeStyle = '#6a4a30'; c.lineWidth = 8; c.beginPath(); c.moveTo(wx, wy + 40); c.lineTo(wx, wy - 220); c.stroke();
      c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(wx, wy - 220); for (let i = 0; i <= 8; i++) c.lineTo(wx + i * 30, wy - 220 + Math.sin(t * 8 + i) * 12); c.lineTo(wx + 240, wy - 90 + Math.sin(t * 8 + 8) * 12); for (let i = 8; i >= 0; i--) c.lineTo(wx + i * 30, wy - 90 + Math.sin(t * 8 + i) * 12); c.closePath(); c.fill(); c.stroke();
      etq(820, 1200, '"OK. FINE."', '#fff', 60); R.sello(c, 540, 1680, 'GOVERNMENT GIVES UP', VERDE, (lt - .3) / .35, -.06, 0, 64); big('WITHIN WEEKS', TX, 1, '#ffffff');
      return [T('WHO', 'GOVERNMENT'), T('RESULT', 'GAVE UP', VERDE), T('TUBE', 'OPEN', VERDE)]; },
    cifra(t, lt, d, l) { const k = lt / d; anden(t, { nombre: 'ALDWYCH' }); const n = Math.floor(clamp(k / .7) * 24); for (let i = 0; i < n; i++) durmiente(30 + (i % 6) * 175 + Math.floor(i / 6) % 2 * 60, 1060 + Math.floor(i / 6) * 60, i, .8);
      for (let i = 0; i < 18; i++) { c.fillStyle = 'rgba(29,27,38,.5)'; c.beginPath(); c.arc(60 + i * 60, 960 + Math.sin(i) * 10, 20, 0, 7); c.fill(); }
      const r = clamp(k / .7); if (lt < .05) sfx('tics', t, .5, .7 * d); if (r >= 1 && k < .74) sfx('ding', t, 1.2); R.rueda(c, W / 2, 1680, 177000, r, { prefijo: '~', etiqueta: 'PEOPLE · ONE NIGHT', size: 110 });
      big('27 SEPT 1940', TX, 1, ORO); return [T('WHEN', '27 SEPT 1940'), T('SLEEPING', r >= 1 ? '~177,000' : '…', ORO), T('WHERE', 'THE TUBE')]; },
    bobDib(t, lt, tb) { const tf = lt - tb; anden(t); for (let i = 0; i < 5; i++) durmiente(30 + i * 175, 1110, i, .8);
      if (tf < 0) { const k = lt / (esc('bob2').inicio - esc('bob').inicio); c.save(); c.translate(560, 1230); c.rotate(-Math.PI / 2); S.dibujar(c, 0, 0, 1.1, { ...BOB, t, cara: k > .5 ? 'contento' : 'pillo', manoD: [40, -130], codoD: 1 }); c.restore();
        etq(400, 1220, '→', ORO, 60); etq(780, 1080, 'EDGE', ORO, 46); if (k > .4) etq(780 + Math.sin(t * 2) * 10, 1000 - ((t * 40) % 80), 'zzz', '#fff', 60); big('THE PERFECT SPOT', TX, .95, ORO);
        return [T('BOB', 'COMFY', VERDE), T('SPOT', 'PLATFORM EDGE', ORO), T('RAIL', 'LIVE', ROJO)]; }
      if (tf < .5) { const q = tf / .5; c.save(); c.translate(560, lerp(1230, 1330, q)); c.rotate(-Math.PI / 2 + q * 2.5); S.dibujar(c, 0, 0, 1.1, { ...BOB, t, cara: 'sorpresa' }); c.restore(); big('ROLL…', TX, 1, '#ff9a8a'); return [T('BOB', 'ROLLING', ROJO), T('SPOT', 'PLATFORM EDGE'), T('RAIL', 'LIVE', ROJO)]; }
      const q = tf - .5; if (q < .7) { const on = Math.floor(q * 20) % 2; c.fillStyle = on ? 'rgba(150,200,255,.75)' : 'rgba(20,20,40,.75)'; c.fillRect(0, 0, W, H);
        for (let i = 0; i < 8; i++) { c.strokeStyle = on ? '#fff' : '#9ad0ff'; c.lineWidth = 6; c.beginPath(); let x = 560, y = 1330; c.moveTo(x, y); for (let j = 0; j < 5; j++) { x += Math.cos(i * .8 + j) * 60; y -= 50 + rnd(i * 7 + j + Math.floor(q * 20)) * 50; c.lineTo(x, y); } c.stroke(); }
        etq(540, 1000, 'ZAP', '#9ad0ff', 140, -.1); }
      else { c.fillStyle = '#1a1a1a'; c.beginPath(); c.ellipse(560, 1330, 160, 30, 0, 0, 7); c.fill(); for (let i = 0; i < 4; i++) { const f = (t * .4 + i / 4) % 1; c.fillStyle = `rgba(80,80,90,${.5 * (1 - f)})`; c.beginPath(); c.arc(560, 1300 - f * 400, 30 + f * 80, 0, 7); c.fill(); }
        S.fantasma(c, 560, 1300, 1.3, clamp((q - .7) / 1.4), t); R.sello(c, 540, 1680, 'MIND THE RAIL', ROJO, (q - .9) / .35, -.06, 0, 80); }
      if (q < .05) { sfx('chispazo', t, 1); sfx('golpe', t, .8); }
      big('THE ELECTRIC RAIL', TX, .9, '#9ad0ff'); return [T('BOB', 'GHOST', '#c9c4ff'), T('RAIL', 'LIVE', ROJO), T('WHEN', 'SEPT 1940')]; },
    bob(t, lt, d, l) { return ESC.bobDib(t, lt, 99); },
    bob2(t, lt, d, l) { if (Math.abs(lt - 1.5) < .02) sfx('rayado', t, .5); return ESC.bobDib(t, lt, 0); },
    final(t, lt, d, l) { anden(t, { nombre: 'HOLBORN' }); for (let i = 0; i < 24; i++) durmiente(30 + (i % 6) * 175 + Math.floor(i / 6) % 2 * 60, 1060 + Math.floor(i / 6) * 60, i, .8);
      big('SLEEP DOWN HERE?', TX, 1.05 + .03 * Math.sin(t * 6), ORO); caja('YES / NO ↓'); return [T('WHERE', 'THE TUBE'), T('PEAK', '~177,000'), T('YOUR VOTE', '↓', VERDE)]; },
  };
  const GOLPES = { gancho: [0], miedo: [.4], truco: [0, .45], rinde: [.3], cifra: [.7], bob2: [.5], final: [0] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { const flecha = (x0, y0, x1, y1) => { c.strokeStyle = ROJO; c.fillStyle = ROJO; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 + 80, (y0 + y1) / 2, x1, y1); c.stroke(); const a = Math.atan2(y1 - (y0 + y1) / 2, x1 - (x0 + x1) / 2 - 80); c.save(); c.translate(x1, y1); c.rotate(a); c.beginPath(); c.moveTo(30, 0); c.lineTo(-30, -40); c.lineTo(-30, 40); c.closePath(); c.fill(); c.restore(); };
    const sudor = (x, y, r) => { c.fillStyle = '#bfe4ff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y - r * 1.8); c.quadraticCurveTo(x + r, y, x, y + r); c.quadraticCurveTo(x - r, y, x, y - r * 1.8); c.fill(); c.stroke(); };
      anden(t); for (let i = 0; i < 18; i++) durmiente(30 + (i % 6) * 175 + Math.floor(i / 6) % 2 * 60, 1060 + Math.floor(i / 6) * 60, i, .8);
      for (let i = 0; i < 8; i++) { c.strokeStyle = i % 2 ? '#fff' : '#9ad0ff'; c.lineWidth = 7; c.beginPath(); let x = 700 + i * 30, y = 1330; c.moveTo(x, y); for (let j = 0; j < 4; j++) { x += Math.cos(i + j * 2) * 50; y -= 40 + rnd(i * 5 + j) * 40; c.lineTo(x, y); } c.stroke(); }
      etq(820, 1520, 'LIVE RAIL', '#9ad0ff', 64); flecha(980, 1720, 830, 1400);
      const SB = 3.0, bx = 330, by = 1960 + 20; S.dibujar(c, bx, by, SB, { ...BOB, t, cara: 'miedo', habla: 1, mira: .8, cabeza: .25, inclina: .12, manoD: [130, -280], manoT: [-120, -240], codoD: -1, codoT: 1 });
      const hy = by - 220 * SB; sudor(bx - 180, hy - 60, 22); sudor(bx + 180, hy - 20, 18); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'TOLD NOT TO', 1, 1.0, '#ffffff'); C.grande(c, 1080, 470, 'SLEPT HERE', 1, 1.1, ORO); c.restore();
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
