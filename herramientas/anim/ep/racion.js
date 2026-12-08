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
  // Short 014 · serie Bob wakes up in… (Londres 1940) · la comida de UNA semana en 1940. Escenas propias (9:16).
  const BOB = { ...S.BOB, cuerpo: '#4f5d6e', cuello: '#e8e2d2' };
  const GRANJERA = S.nuevo({ cuerpo: '#6a8a4a', cuello: '#efe6d2', pelo: 'mono', colorPelo: '#8a5a2a' });
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('respuesta')) - .2], [ini(esc('respuesta')) + .15, ini(esc('bob2'))], [ini(esc('final')), tl.total + .2]]); };
  function mantel() { c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(200,60,60,.18)'; for (let x = 0; x < W; x += 120) c.fillRect(x, 0, 60, H); for (let y = 0; y < H; y += 120) c.fillRect(0, y, W, 60); }
  function plato(x, y, r = 300) { c.fillStyle = '#f8f4ea'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.strokeStyle = 'rgba(29,27,38,.15)'; c.beginPath(); c.arc(x, y, r * .72, 0, 7); c.stroke(); }
  function loncha(x, y, rot = 0, s = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#e8908a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-110, -18); c.bezierCurveTo(-40, -38, 40, 2, 110, -18); c.lineTo(110, 18); c.bezierCurveTo(40, 38, -40, -2, -110, 18); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#f6e2d6'; c.fillRect(-100, -4, 200, 8); c.restore(); }
  function montoncito(x, y, col, r, txt) { c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(x, y, r, r * .55, 0, Math.PI, 0); c.closePath(); c.fill(); c.stroke(); if (txt) etq(x, y + 50, txt, INK, 36); }
  function cartilla(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#d9c9a0'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-90, -120, 180, 240); c.strokeRect(-90, -120, 180, 240); c.fillStyle = INK; c.font = '900 26px Inter'; c.textAlign = 'center'; c.fillText('RATION', 0, -76); c.fillText('BOOK', 0, -46); c.font = '700 16px Inter'; c.fillText('MINISTRY OF FOOD', 0, -16); c.restore(); }
  function cerdo(x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s); c.rotate(o.rot || 0); c.fillStyle = '#f2a8b0'; c.strokeStyle = INK; c.lineWidth = 6;
    for (const lx of [-90, -40, 50, 100]) { c.fillRect(lx - 14, 40, 28, 90 - (o.sentado && lx < 0 ? 60 : 0)); c.strokeRect(lx - 14, 40, 28, 90 - (o.sentado && lx < 0 ? 60 : 0)); }
    c.beginPath(); c.ellipse(0, 0, 170, 110, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(170, -30, 80, 70, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#e8909a'; c.beginPath(); c.ellipse(240, -20, 30, 26, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(232, -22, 5, 0, 7); c.arc(250, -22, 5, 0, 7); c.fill(); c.beginPath(); c.arc(190, -60, 8, 0, 7); c.fill();
    if (o.enfadado) { c.lineWidth = 6; c.beginPath(); c.moveTo(172, -82); c.lineTo(206, -70); c.stroke(); }
    c.fillStyle = '#f2a8b0'; c.beginPath(); c.moveTo(130, -80); c.lineTo(150, -130); c.lineTo(175, -90); c.fill(); c.stroke(); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-170, -10); c.bezierCurveTo(-220, -40, -190, -70, -210, -40); c.stroke(); c.restore(); }
  function mar(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9cc6e8'); g.addColorStop(.42, '#d8e8f2'); g.addColorStop(.42, '#3a6a9a'); g.addColorStop(1, '#1a3a5a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 4; for (let i = 0; i < 14; i++) { const y = 840 + i * 80, x = ((i * 173 + t * 40) % 1300) - 100; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 30, y - 12, x + 60, y); c.stroke(); } }
  function barco(x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#3a3a44'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-220, -40); c.lineTo(220, -40); c.lineTo(180, 40); c.lineTo(-180, 40); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#efe6d2'; c.fillRect(40, -110, 110, 70); c.strokeRect(40, -110, 110, 70); c.fillStyle = '#c94a3a'; c.fillRect(70, -160, 40, 50);
    for (let i = 0; i < 3; i++) { c.fillStyle = '#b8935a'; c.fillRect(-190 + i * 70, -90, 60, 50); c.strokeRect(-190 + i * 70, -90, 60, 50); } c.restore(); }
  const semana = (x, y, sel) => { ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].forEach((dd, i) => { const on = sel === i; c.fillStyle = on ? ORO : 'rgba(16,15,22,.75)'; c.beginPath(); c.roundRect(x + i * 132 - 60, y - 40, 120, 80, 14); c.fill(); c.font = '900 36px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = on ? INK : '#fff'; c.fillText(dd, x + i * 132, y + 2); }); };
  const ledger0 = () => [T('WHERE', 'BRITAIN'), T('WHEN', '1940'), T('BACON', '? / WEEK', ORO)];
  const gancho0 = t => { mantel(); plato(540, 1050, 330); cartilla(170, 1500, 1, -.2);
    c.fillStyle = 'rgba(16,15,22,.12)'; c.beginPath(); c.ellipse(540, 960, 170, 60, 0, 0, 7); c.fill(); c.font = '900 200px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = ROJO; c.fillText('?', 540, 930 + Math.sin(t * 4) * 10);
    montoncito(400, 1190, '#ffffff', 60, 'SUGAR'); montoncito(680, 1190, '#4a3020', 40, 'TEA'); semana(144, 650, -1); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); } gancho0(t); big('BRITAIN, 1940', TX, 1, '#ffffff'); if (lt > d * .55) R.sello(c, 540, 1680, 'GUESS THE BACON', ORO, (lt - d * .55) / .35, -.06, 0, 70); return ledger0(); },
    barcos(t, lt, d, l) { const k = lt / d; mar(t); barco(300, 840, 1, 0); const hundido = clamp((k - .45) / .4); barco(760, 860 + hundido * 160, 1, hundido * .5);
      if (k < .5) { c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 6; c.setLineDash([20, 14]); c.beginPath(); c.moveTo(1000, 1500); c.lineTo(lerp(1000, 770, clamp(k / .45)), lerp(1500, 900, clamp(k / .45))); c.stroke(); c.setLineDash([]); }
      c.fillStyle = '#2a2a30'; c.fillRect(980, 1420, 14, 90); c.fillRect(980, 1420, 50, 14); if (k > .45) { R.sello(c, 760, 600, 'SUNK', ROJO, (k - .45) / .15, -.1, 0, 90); if (k < .48) { sfx('boom', t, .9); } }
      etq(300, 700, 'FOOD', '#fff', 50); big('THE FOOD SHIPS', TX, 1, '#ffffff'); return [T('WHEN', '1940'), T('FOOD', 'BY SHIP'), T('U-BOATS', 'HUNTING', ROJO)]; },
    respuesta(t, lt, d, l) { const k = lt / d; if (lt < .05) { sfx('ding', t, 1.3); sfx('boom', t, .5); } mantel(); plato(540, 1050, 330);
      const n = Math.min(4, Math.floor(clamp(k / .5) * 4.99)); for (let i = 0; i < n; i++) loncha(540, 930 + i * 70, (i - 1.5) * .06, 1.05); if (n && Math.floor(k / .5 * 4.99) !== Math.floor((k - 1 / 30 / d) / .5 * 4.99) && k < .52) sfx('pop', t, .9);
      R.rueda(c, W / 2, 1680, 4, clamp(k / .5), { sufijo: ' oz', etiqueta: '≈ 113 g', size: 110 }); if (k > .55) { semana(144, 650, Math.floor((k - .55) / .45 * 7)); etq(540, 760, '7 DAYS', ORO, 54); }
      big('BACON: 4 SLICES', TX, 1, ORO); return [T('WHEN', '1940'), T('BACON', '~4 OZ / WEEK', ORO), T('SLICES', String(n))]; },
    resto(t, lt, d, l) { const k = lt / d; mantel(); const a = clamp(k / .45), b = clamp((k - .5) / .4);
      c.fillStyle = '#f4efe2'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(250, 820); c.lineTo(530, 820); c.lineTo(500, 1180); c.lineTo(280, 1180); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.rect(285, 1180 - 300 * a, 220, 300 * a); c.fill();
      R.rueda(c, 390, 700, 8, a, { sufijo: ' oz', etiqueta: 'SUGAR', size: 90 }); if (b > 0) { montoncito(790, 1150, '#4a3020', 40 + 50 * b); R.rueda(c, 790, 700, 2, b, { sufijo: ' oz', etiqueta: 'TEA', size: 90 }); }
      if (Math.abs(k - .45) < .02 || Math.abs(k - .9) < .02) sfx('ding', t, 1); big('PER WEEK', TX, 1, '#ffffff'); if (k > .9) R.sello(c, 540, 1680, 'JUST TWO', ROJO, (k - .9) / .1, .06, 0, 80);
      return [T('SUGAR', '~8 OZ', ORO), T('TEA', b > .9 ? '~2 OZ' : '…', ORO), T('PER', 'WEEK')]; },
    libre(t, lt, d, l) { const k = lt / d; c.fillStyle = '#5a3a2a'; c.fillRect(0, 0, W, H); c.fillStyle = '#7a4a2a'; c.fillRect(0, 1150, W, 60);
      for (let i = 0; i < 3; i++) { c.save(); c.translate(260 + i * 120, 1060); c.fillStyle = '#d9a05a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 0, 110, 70, 0, Math.PI, 0); c.lineTo(110, 60); c.lineTo(-110, 60); c.closePath(); c.fill(); c.stroke(); c.restore(); }
      c.save(); c.translate(800, 1150); c.fillStyle = '#c98a2a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-70, -260); c.lineTo(70, -260); c.lineTo(58, 0); c.lineTo(-58, 0); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.fillRect(-70, -290, 140, 34); c.restore();
      etq(380, 900, 'BREAD', '#fff', 56); etq(800, 800, 'BEER', '#fff', 56); R.sello(c, 540, 1680, 'NOT RATIONED', VERDE, (lt - .2) / .35, -.06, 0, 80); big('NEVER RATIONED', TX, .95, VERDE);
      return [T('BREAD', 'FREE*', VERDE), T('BEER', 'FREE*', VERDE), T('*', 'IN THE WAR')]; },
    bobDib(t, lt, tb) { const tf = lt - tb;
      if (tf < 0) { const k = lt / (esc('bob2').inicio - esc('bob').inicio);
        if (k < .5) { mantel(); plato(280, 1200, 200); bob(720, SUELO + 40, 1.6, { cara: 'feliz', manoD: [120, -230], codoD: 1, habla: Math.abs(Math.sin(t * 12)) }); for (let i = 0; i < Math.max(0, 4 - Math.floor(k / .5 * 5)); i++) loncha(280, 1150 + i * 34, 0, .6); semana(144, 650, 0); big('MONDAY', TX, 1, ORO); return [T('BOB', 'FULL', VERDE), T('BACON LEFT', '0', ROJO), T('DAY', 'MON')]; }
        c.fillStyle = '#9cc6e8'; c.fillRect(0, 0, W, H); c.fillStyle = '#6a9a4a'; c.fillRect(0, 1000, W, H); c.fillStyle = '#8a6a4a'; for (let x = 60; x < W; x += 90) c.fillRect(x, 900, 20, 200); c.fillRect(0, 940, W, 18); c.fillRect(0, 1010, W, 18);
        etq(780, 830, 'PIG CLUB', '#fff', 50); cerdo(720, 1240, .9, { dir: -1 }); bob(lerp(-80, 330, ease(clamp((k - .5) / .4))), SUELO + 40, 1.4, { anda: t * 2, cara: 'pillo', inclina: .15, manoD: [100, -200], codoD: 1 }); semana(144, 650, 3); big('THURSDAY', TX, 1, ORO);
        return [T('BOB', 'HUNGRY', ROJO), T('PLAN', 'STEAL A PIG', ORO), T('DAY', 'THU')]; }
      c.fillStyle = '#9cc6e8'; c.fillRect(0, 0, W, H); c.fillStyle = '#6a9a4a'; c.fillRect(0, 1000, W, H); c.fillStyle = '#8a6a4a'; for (let x = 60; x < W; x += 90) c.fillRect(x, 900, 20, 200); c.fillRect(0, 940, W, 18); c.fillRect(0, 1010, W, 18);
      const q = clamp(tf / .5), sh = q > .9 && tf < .9 ? Math.sin(t * 90) * 12 : 0; c.save(); c.translate(sh, sh);
      if (q < 1) { bob(420, 1300, 1.4, { cara: 'miedo', manoD: [60, -300], manoT: [-60, -300], codoD: -1, codoT: 1 }); cerdo(lerp(720, 430, q), lerp(1240, 600 + q * 580, q), .9, { dir: -1, enfadado: true, rot: -Math.sin(q * Math.PI) * .2 }); }
      else { S.aplastado(c, 420, 1300, 1.4, BOB); cerdo(430, 1180, .9, { dir: -1, sentado: true }); etq(830, 1280, '← BOB', '#ff9a8a', 50); }
      c.restore(); if (tf > .45 && tf < .55) { sfx('golpe', t, 1); sfx('boom', t, .8); }
      const g = clamp((tf - .8) / 1.5); if (g > 0) S.fantasma(c, 420, 1250, 1.4, g, t); R.sello(c, 540, 1680, 'PIG 1 · BOB 0', ROJO, (tf - 1) / .35, -.06, 0, 84);
      big('THE PIG SAT DOWN', TX, .9, '#ff9a8a'); return [T('BOB', tf > .5 ? 'FLAT' : 'RUN!', '#ff9a8a'), T('PIG', 'COMFY', VERDE), T('DAY', 'THU')]; },
    bob(t, lt, d, l) { return ESC.bobDib(t, lt, 99); },
    bob2(t, lt, d, l) { if (Math.abs(lt - 1.2) < .02) sfx('rayado', t, .5); return ESC.bobDib(t, lt, 0); },
    final(t, lt, d, l) { mantel(); plato(540, 1050, 330); for (let i = 0; i < 4; i++) loncha(540, 940 + i * 60, (i - 1.5) * .06, .9); montoncito(380, 1230, '#ffffff', 50); montoncito(700, 1230, '#4a3020', 36); cartilla(170, 1500, 1, -.2);
      big('7 DAYS ON THIS?', TX, 1.05 + .03 * Math.sin(t * 6), ORO); caja('YES / NO ↓'); return [T('BACON', '~4 OZ', ORO), T('SUGAR', '~8 OZ'), T('YOUR VOTE', '↓', VERDE)]; },
  };
  const GOLPES = { gancho: [0], barcos: [.45], respuesta: [0, .5], resto: [.45, .9], libre: [.1], bob: [.5], bob2: [.08], final: [0] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { const flecha = (x0, y0, x1, y1) => { c.strokeStyle = ROJO; c.fillStyle = ROJO; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 + 80, (y0 + y1) / 2, x1, y1); c.stroke(); const a = Math.atan2(y1 - (y0 + y1) / 2, x1 - (x0 + x1) / 2 - 80); c.save(); c.translate(x1, y1); c.rotate(a); c.beginPath(); c.moveTo(30, 0); c.lineTo(-30, -40); c.lineTo(-30, 40); c.closePath(); c.fill(); c.restore(); };
    const sudor = (x, y, r) => { c.fillStyle = '#bfe4ff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y - r * 1.8); c.quadraticCurveTo(x + r, y, x, y + r); c.quadraticCurveTo(x - r, y, x, y - r * 1.8); c.fill(); c.stroke(); };
      mantel(); plato(700, 860, 250); for (let i = 0; i < 4; i++) loncha(700, 770 + i * 56, (i - 1.5) * .06, .8); cerdo(250, 700, .6, { enfadado: true });
      etq(720, 1180, '= 7 DAYS', ROJO, 80, -.04);
      const SB = 3.3, bx = 300, by = 1960 + 40; S.dibujar(c, bx, by, SB, { ...BOB, t, cara: 'triste', habla: 1, mira: .6, cabeza: .1, manoD: [140, -200], manoT: [-120, -280], codoD: 1, codoT: 1 });
      const hy = by - 220 * SB; c.fillStyle = '#7ac8ff'; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(bx + sx * 60 + 30, hy + 90, 16, 40, 0, 0, 7); c.fill(); }
       };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'ONE WEEK', 1, 1.15, '#ffffff'); C.grande(c, 1080, 470, 'OF BACON', 1, 1.0, ORO); c.restore();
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
