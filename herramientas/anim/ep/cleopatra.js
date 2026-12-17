// Short 020 · Cleopatra vivió más cerca del iPhone que de las pirámides (reglas 19-21b, voz C3).
// escenas: gancho | vieja | mamut | grafiti | bob | bob2 | final  (+ bucle al fotograma 0)
// escenas: gancho | bebe | medir | pulgadas | guardia | bob | bob2 | final  (+ bucle al fotograma 0)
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
  const caja = (txt, y = 1730, col = ORO, w = 900) => { const p = 1 + .05 * Math.sin(NOW * 8); c.save(); c.translate(W / 2, y); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.9)'; c.beginPath(); c.roundRect(-w / 2, -55, w, 110, 30); c.fill(); c.strokeStyle = col; c.lineWidth = 5; c.stroke(); c.fillStyle = col; c.font = '900 50px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 4, w - 40); c.restore(); };

  // ---------- reparto (nuevo) ----------
  const CLEO = S.nuevo({ cuerpo: '#f4efe2', cuello: '#d9b44a', cinto: '#d9b44a' });
  const TURISTA = S.nuevo({ cuerpo: '#f1ece0', cuello: '#e6e0d2', franja: '#9b2a22', pelo: 'corto', colorPelo: '#4a3320' });
  const OBRERO = S.nuevo({ cuerpo: '#e8dcc0', cuello: '#c8b890', cinto: '#7a5a2a', pelo: 'corto', colorPelo: '#1a1a1a' });
  const BOB = { ...S.BOB, cuerpo: '#5a7a9a', cuello: '#e8e2d2' };
  const HEAD = -220, HR = 52;
  // peinado de Cleopatra: melena negra recta con flequillo + diadema de oro con cobra
  function peinado(x, y, s, dir = 1) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.scale(dir, 1); c.fillStyle = '#121016'; c.strokeStyle = INK; c.lineWidth = r * .05;
    c.beginPath(); c.moveTo(-r * 1.08, r * .7); c.lineTo(-r * 1.08, -r * .3); c.quadraticCurveTo(-r * 1.05, -r * 1.18, 0, -r * 1.2); c.quadraticCurveTo(r * 1.05, -r * 1.18, r * 1.08, -r * .3); c.lineTo(r * 1.08, r * .7); c.lineTo(r * .78, r * .7); c.lineTo(r * .78, -r * .38); c.lineTo(-r * .78, -r * .38); c.lineTo(-r * .78, r * .7); c.closePath(); c.fill();
    c.fillStyle = '#d9b44a'; c.fillRect(-r * .95, -r * .6, r * 1.9, r * .16); c.beginPath(); c.moveTo(0, -r * .6); c.quadraticCurveTo(r * .15, -r * .95, 0, -r * 1.1); c.quadraticCurveTo(-r * .12, -r * .9, 0, -r * .6); c.fill(); c.stroke(); c.restore(); }
  const cleo = (x, y, s, o = {}) => { S.dibujar(c, x, y, s, { ...CLEO, t: NOW, ...o }); peinado(x, y - (o.salto || 0) * s, s, o.dir || 1); };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  // iPhone (rectángulo redondeado con pantalla brillante); foto = lo que muestra
  function iphone(x, y, s, rot = 0, flash = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#1a1a1e'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.roundRect(-110, -220, 220, 440, 36); c.fill(); c.stroke();
    const g = c.createLinearGradient(-100, -200, 100, 200); g.addColorStop(0, '#5ad0ff'); g.addColorStop(1, '#8a4aff'); c.fillStyle = g; c.beginPath(); c.roundRect(-96, -200, 192, 400, 24); c.fill(); c.fillStyle = '#1a1a1e'; c.beginPath(); c.roundRect(-34, -192, 68, 18, 9); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(-96, -60); c.lineTo(40, -200); c.lineTo(96, -200); c.lineTo(-96, 40); c.fill(); if (flash > 0) { c.fillStyle = `rgba(255,255,255,${flash})`; c.beginPath(); c.arc(0, 0, 300, 0, 7); c.fill(); } c.restore(); }
  function piramide(x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); const h = o.altura ?? 1; c.fillStyle = '#e2c27a'; c.strokeStyle = INK; c.lineWidth = 6;
    c.beginPath(); c.moveTo(-300, 0); c.lineTo(0, -380); c.lineTo(300, 0); c.closePath(); c.save(); c.clip(); c.fillRect(-300, -380 * h, 600, 380 * h + 2);
    c.fillStyle = '#c9a45a'; c.beginPath(); c.moveTo(0, -380); c.lineTo(300, 0); c.lineTo(60, 0); c.closePath(); c.fill(); c.strokeStyle = 'rgba(90,60,20,.35)'; c.lineWidth = 3; for (let k = 1; k < 12; k++) { c.beginPath(); c.moveTo(-300, -k * 32); c.lineTo(300, -k * 32); c.stroke(); } c.restore();
    c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); if (h >= 1) { c.moveTo(-300, 0); c.lineTo(0, -380); c.lineTo(300, 0); } else { c.moveTo(-300, 0); c.lineTo(-300 + 300 * h, -380 * h); c.lineTo(300 - 300 * h, -380 * h); c.lineTo(300, 0); } c.stroke();
    if (o.desgaste) { c.fillStyle = 'rgba(120,90,40,.35)'; for (let i = 0; i < 10; i++) { c.beginPath(); c.arc(-200 + rnd(i) * 400, -rnd(i + 3) * 250, 8 + rnd(i + 6) * 16, 0, 7); c.fill(); } } c.restore(); }
  function desierto(t, noche) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, noche ? '#1a1a3a' : '#f0a85a'); g.addColorStop(1, noche ? '#4a3a5a' : '#ffe0a0'); c.fillStyle = g; c.fillRect(0, 0, W, 1100);
    c.fillStyle = noche ? '#e8e0c0' : '#fff4c8'; c.beginPath(); c.arc(820, 420, 80, 0, 7); c.fill(); c.fillStyle = '#e8c27a'; c.fillRect(0, 1100, W, H); c.fillStyle = '#d8b06a'; c.beginPath(); c.moveTo(0, 1100); c.quadraticCurveTo(400, 1050, W, 1120); c.lineTo(W, 1180); c.lineTo(0, 1180); c.fill(); }
  function mamut(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 6; const p = Math.sin(t * 3) * 6;
    for (const lx of [-90, -40, 50, 100]) { c.fillStyle = '#6a3e1f'; c.fillRect(lx - 20, -90 + (lx > 0 ? p : -p) * .3, 40, 90); c.strokeRect(lx - 20, -90, 40, 90); }
    c.fillStyle = '#7a4a24'; c.beginPath(); c.ellipse(0, -170, 170, 120, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(-150, -230, 80, 80, 0, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(40,20,10,.5)'; c.lineWidth = 4; for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(-140 + i * 22, -110); c.lineTo(-146 + i * 22, -70); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 6; c.fillStyle = '#7a4a24'; c.beginPath(); c.moveTo(-210, -220); c.quadraticCurveTo(-250, -120, -230 + p, -40); c.lineTo(-206 + p, -44); c.quadraticCurveTo(-222, -120, -190, -190); c.fill(); c.stroke();
    c.fillStyle = '#f4ecd8'; c.beginPath(); c.moveTo(-200, -180); c.quadraticCurveTo(-300, -120, -260, -260); c.quadraticCurveTo(-280, -150, -190, -160); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(-170, -250, 8, 0, 7); c.fill(); c.restore(); }
  function cobra(x, y, s, sube, t, abre = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#b8863a'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-90, 0); c.lineTo(-70, -110); c.lineTo(70, -110); c.lineTo(90, 0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(80,50,20,.5)'; c.lineWidth = 4; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(-80, -i * 28); c.lineTo(80, -i * 28); c.stroke(); }
    if (sube > 0) { const hy = -110 - 260 * sube, sw = Math.sin(t * 4) * 20; c.strokeStyle = '#3a6a2a'; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -100); c.bezierCurveTo(60 + sw, -140 - 100 * sube, -60 - sw, hy + 120, 0, hy + 20); c.stroke();
      c.fillStyle = '#4a8a3a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(0, hy, 70, 60, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#f2d24a'; for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 22, hy - 10, 9, 0, 7); c.fill(); }
      c.fillStyle = INK; for (const sx of [-1, 1]) { c.fillRect(sx * 22 - 2, hy - 18, 4, 16); } if (abre > 0) { c.fillStyle = '#8a1a1a'; c.beginPath(); c.ellipse(0, hy + 30, 30, 26 * abre, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * 14, hy + 10); c.lineTo(sx * 10, hy + 34); c.lineTo(sx * 6, hy + 10); c.fill(); } }
      else { c.strokeStyle = '#c8282d'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, hy + 40); c.lineTo(0, hy + 60 + 8 * Math.sin(t * 20)); c.stroke(); } }
    c.restore(); }
  // jeroglíficos dibujados (ojo, pájaro, ankh, sol, ondas de agua) en 3 filas
  function jeroglificos() { c.strokeStyle = '#2a4a7a'; c.fillStyle = '#2a4a7a'; c.lineWidth = 7; c.lineCap = 'round';
    for (let f = 0; f < 3; f++) for (let i = 0; i < 6; i++) { const x = 200 + i * 135, y = 620 + f * 120, tipo = (i + f * 2) % 5; c.save(); c.translate(x, y);
      if (tipo === 0) { c.beginPath(); c.ellipse(0, 0, 38, 18, 0, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill(); c.beginPath(); c.moveTo(-10, 18); c.quadraticCurveTo(-14, 40, 4, 44); c.stroke(); }
      if (tipo === 1) { c.beginPath(); c.ellipse(0, 0, 30, 18, -.2, 0, 7); c.fill(); c.beginPath(); c.arc(26, -22, 12, 0, 7); c.fill(); c.beginPath(); c.moveTo(36, -22); c.lineTo(50, -18); c.stroke(); c.beginPath(); c.moveTo(-6, 16); c.lineTo(-10, 40); c.moveTo(8, 16); c.lineTo(8, 40); c.stroke(); }
      if (tipo === 2) { c.beginPath(); c.ellipse(0, -24, 14, 20, 0, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-26, 0); c.lineTo(26, 0); c.moveTo(0, -4); c.lineTo(0, 44); c.stroke(); }
      if (tipo === 3) { c.beginPath(); c.arc(0, 0, 26, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, 7, 0, 7); c.fill(); }
      if (tipo === 4) for (let k = 0; k < 3; k++) { c.beginPath(); for (let x2 = -36; x2 <= 36; x2 += 6) c.lineTo(x2, -20 + k * 20 + Math.sin(x2 * .3) * 5); c.stroke(); }
      c.restore(); } }
  // línea del tiempo de las 3 cosas. k: 0→1 cuánto se revela (las distancias)
  function linea(y, k, t) { const xP = 110, xC = 620, xI = 990; c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); c.moveTo(60, y); c.lineTo(1030, y); c.stroke();
    for (const [x, lab, col] of [[xP, '~2560 BC', ORO], [xC, '~69 BC', '#fff'], [xI, '2007', '#5ad0ff']]) { c.fillStyle = col; c.beginPath(); c.arc(x, y, 18, 0, 7); c.fill(); etq(x, y + 60, lab, col, 38); }
    if (k > 0) { c.globalAlpha = clamp(k * 3); c.strokeStyle = ROJO; c.lineWidth = 8; c.beginPath(); c.moveTo(xP + 20, y - 40); c.lineTo(xC - 20, y - 40); c.stroke(); etq((xP + xC) / 2, y - 80, '~2,500 YRS', ROJO, 40);
      c.strokeStyle = VERDE; c.beginPath(); c.moveTo(xC + 20, y - 40); c.lineTo(xI - 20, y - 40); c.stroke(); etq((xC + xI) / 2, y - 80, '~2,000', VERDE, 40); c.globalAlpha = 1; } }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('mamut')) - .1], [ini(esc('mamut')) + .15, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: Cleopatra mira un iPhone gigante; la pirámide, al fondo y pequeña ----------
  const ledger0 = () => [T('WHO', 'CLEOPATRA'), T('PYRAMIDS', '~2560 BC'), T('IPHONE', '2007', '#5ad0ff')];
  const gancho0 = (t, k = 1) => { desierto(t); piramide(170, 1100, .45, {}); etq(170, 870, 'PYRAMIDS', ORO, 34); cleo(400, SUELO + 60, 2.6, { cara: 'sorpresa', mira: .8, manoD: [110, -200], codoD: -1 });
    iphone(800, 1050, 1.25 + .02 * Math.sin(t * 6), .08); c.fillStyle = 'rgba(90,208,255,.18)'; c.beginPath(); c.arc(800, 1050, 380, 0, 7); c.fill(); if (k != null) R.sello(c, 760, 620, 'CLOSER?!', ROJO, k, -.1, 0, 100); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); } gancho0(t, .1 + lt / .4); big('CLEOPATRA → iPHONE', TX, .9);
      const k = lt / d; if (k > .5) linea(1700, (k - .5) / .5, t); return ledger0(); },
    // frase 2: plano nuevo, Cleopatra (joven) ante las pirámides gastadas; Bob de fondo haciendo fotos con su iPhone
    vieja(t, lt, d, l) { const k = lt / d; desierto(t); piramide(560, 1180, 1.5, { desgaste: true }); piramide(160, 1150, .55, { desgaste: true });
      cleo(330, SUELO + 40, 2.0, { cara: 'sorpresa', mira: .6, cabeza: -.25 }); bob(880, SUELO + 40, 1.3, { cara: 'feliz', manoD: [70, -200], codoD: -1 }); iphone(880 + 70 * 1.3, SUELO + 40 - 200 * 1.3, .22, -.1, (t * 1.5) % 1 < .1 ? .8 : 0);
      R.rueda(c, W / 2, 640, 2500, clamp(k / .5), { prefijo: '~', etiqueta: 'YEARS OLD (TO HER)', size: 120 }); if (lt < .05) sfx('tics', t, .5, .5 * d); if (Math.abs(k - .5) < .03) sfx('ding', t, 1.1);
      big('ALREADY ANCIENT', TX, 1, ORO); return [T('CLEOPATRA', '~69 BC'), T('PYRAMIDS', '~2,500 YRS OLD', ORO), T('IPHONE', '2007', '#5ad0ff')]; },
    // giro: cuando se construía la pirámide, aún vivían mamuts (en el Ártico, no en Egipto)
    mamut(t, lt, d, l) { const k = lt / d; if (lt < .05) { sfx('ding', t, 1.2); sfx('boom', t, .4); }
      c.save(); c.beginPath(); c.rect(0, 0, W, 960); c.clip(); desierto(t); piramide(540, 930, 1.1, { altura: .55 + .1 * Math.sin(t) });
      [[260, 0], [420, 1], [700, 2], [860, 3]].forEach(([x, i]) => S.dibujar(c, x, 950, 1.0, { ...OBRERO, t: t + i, ...S.ACCIONES.cargar(t + i) })); etq(540, 900, 'EGYPT · ~2560 BC', '#fff', 46); c.restore();
      c.save(); c.beginPath(); c.rect(0, 960, W, H); c.clip(); const g = c.createLinearGradient(0, 960, 0, H); g.addColorStop(0, '#bcd8ec'); g.addColorStop(1, '#f4f8fb'); c.fillStyle = g; c.fillRect(0, 960, W, H);
      c.fillStyle = '#fff'; c.fillRect(0, 1500, W, H); for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc((rnd(i) * W + t * 40) % W, (960 + rnd(i + 5) * 900 + t * 120) % H, 5, 0, 7); c.fill(); }
      const mx = lerp(1300, 640, ease(clamp(k / .5))); mamut(mx, 1420, 1.15, t); etq(540, 1030, 'ARCTIC ISLAND · SAME TIME', '#ffffff', 44); c.restore();
      c.fillStyle = INK; c.fillRect(0, 952, W, 16); if (k > .5) R.sello(c, W / 2, 1720, 'STILL ALIVE', ROJO, (k - .5) / .2, -.06, 0, 80);
      big('MAMMOTHS?!', TX, 1.05, '#ffffff'); return [T('PYRAMID', '~2560 BC', ORO), T('LAST MAMMOTHS', '~2000 BC'), T('WHERE', 'ARCTIC', '#5ad0ff')]; },
    grafiti(t, lt, d, l) { const k = lt / d; c.fillStyle = '#3a2a1e'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(540, 900, 40, 540, 900, 700); g.addColorStop(0, 'rgba(255,200,120,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = '#d8b87a'; c.fillRect(120, 520, 840, 880); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(120, 520, 840, 880);
      jeroglificos(); c.textAlign = 'center';
      const n = Math.floor(clamp(k / .6) * 14); c.save(); c.translate(560, 1050); c.rotate(-.06); c.fillStyle = '#7a1a1a'; c.font = 'italic 900 64px Inter'; c.fillText('ROMANS WERE HERE'.slice(0, n), 0, 0); c.restore();
      if (n > 0 && n < 14 && (t * 10) % 1 < .3) sfx('escribe', t, .5);
      S.dibujar(c, 230, SUELO + 40, 1.8, { ...TURISTA, t, cara: 'pillo', manoD: [150, -280 + Math.sin(t * 20) * 10], codoD: -1, mira: .8 });
      if (k > .6) R.sello(c, W / 2, 1560, '~1,000 IN ONE TOMB', ORO, (k - .6) / .2, .05, 0, 56);
      big('ANCIENT TOURISTS', TX, .95, '#ffffff'); return [T('TOURISTS', 'ROMANS', ORO), T('WHERE', 'VALLEY OF KINGS'), T('GRAFFITI', k > .6 ? '~1,000' : '…', ROJO)]; },
    // Bob y la cobra: se ve la cesta y la cobra subiendo; Bob se acerca de espaldas para el selfi
    palacio(t) { c.fillStyle = '#e8d8b0'; c.fillRect(0, 0, W, H); for (const x of [90, 990]) { c.fillStyle = '#d0b880'; c.fillRect(x - 50, 300, 100, SUELO - 300); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(x - 50, 300, 100, SUELO - 300); c.fillStyle = '#2a6a8a'; c.fillRect(x - 50, 300, 100, 40); }
      c.fillStyle = '#b89a5a'; c.fillRect(0, SUELO, W, H); c.fillStyle = '#c9a23a'; c.fillRect(640, 900, 260, 520); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(640, 900, 260, 520); },
    bob(t, lt, d, l) { const k = lt / d; ESC.palacio(t); cleo(880, SUELO - 60, 1.5, { cara: k > .5 ? 'miedo' : 'serio', mira: -.7, manoD: k > .5 ? [100, -260] : [40, -120], codoD: -1 });
      cobra(560, SUELO, 1.6, ease(clamp(k / .6)), t); const bx = lerp(140, 320, ease(clamp(k / .7))); bob(bx, SUELO + 30, 2.0, { cara: 'feliz', mira: -.6, manoD: [90, -300], codoD: -1, dir: -1 }); iphone(bx - 90 * 2.0, SUELO + 30 - 300 * 2.0, .3, .1);
      if (k > .5) { etq(560, 700, 'SELFIE!', '#fff', 66, -.06); etq(700, 860, 'COBRA', ROJO, 50); c.strokeStyle = ROJO; c.lineWidth = 12; c.beginPath(); c.moveTo(680, 890); c.lineTo(620, 960); c.stroke(); }
      big('THE QUEEN\'S SNAKE', TX, .9); return [T('BOB', 'SELFIE MODE', ORO), T('SNAKE', 'COBRA', ROJO), T('DISTANCE', k > .6 ? 'TOO CLOSE' : 'CLOSE', ROJO)]; },
    bob2(t, lt, d, l) { if (lt < .05) { sfx('golpe', t, 1.1); sfx('boom', t, .8); } const fl = .35; ESC.palacio(t);
      if (lt < fl) { cobra(560, SUELO, 1.6, 1, t, 1); bob(320, SUELO + 30, 2.0, { cara: 'miedo', mira: -.6, manoD: [90, -300], codoD: -1, dir: -1 }); iphone(120, SUELO + 30 - 600, .3, .1, .9); etq(380, 700, 'CHOMP!', ROJO, 100, -.1);
        return [T('BOB', 'CHOMP', ROJO), T('SNAKE', 'COBRA', ROJO), T('SELFIE', 'TAKEN', VERDE)]; }
      const q = lt - fl; cobra(560, SUELO, 1.6, 1, t); S.dibujar(c, 320, SUELO + 30, 2.0, { ...BOB, t, cuerpo: '#6a4a8a', cara: 'muerto', inclina: .5 * clamp(q / .4), dir: -1 });
      c.save(); c.translate(760, 820); c.rotate(.06); c.fillStyle = '#1a1a1e'; c.beginPath(); c.roundRect(-160, -300, 320, 600, 40); c.fill(); c.fillStyle = '#f4ecd8'; c.fillRect(-140, -270, 280, 540); c.restore();
      c.save(); c.translate(760, 860); c.scale(.55, .55); bob(-80, 200, 1.6, { cara: 'feliz', manoD: [60, -280], codoD: -1 }); cobra(120, 220, .8, 1, 0); c.restore(); etq(760, 500, 'SELFIE ✓', VERDE, 50);
      if (q > .4) { S.fantasma(c, 300, SUELO - 40, 1.6, clamp((q - .4) / 1.2), t); R.sello(c, W / 2, 1660, 'RIP BOB', ROJO, (q - .5) / .35, -.06, 0, 90); }
      big('THE SNAKE GOT BOB', TX, .95, '#ffffff'); return [T('BOB', 'GHOST', '#c9c4ff'), T('SELFIE', 'GREAT', VERDE), T('SNAKE', 'FINE', VERDE)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); const k = lt / d; c.fillStyle = '#20222c'; c.fillRect(0, 0, W, H); linea(1000, 1, t);
      piramide(130, 900, .32); cleo(620, 900, 1.25, { cara: 'pillo' }); iphone(985, 780, .4, 0); const p = 1 + .08 * Math.sin(t * 8); c.save(); c.translate(805, 1260); c.scale(p, p); etq(0, 0, 'CLOSER ✓', VERDE, 70); c.restore();
      big('DO THE MATHS', TX, 1, ORO); caja('WHICH FACT BROKE YOUR BRAIN? ↓');
      return [T('PYRAMID→CLEO', '~2,500 YRS', ROJO), T('CLEO→IPHONE', '~2,000 YRS', VERDE), T('YOUR FACT', '↓', ORO)]; },
  };
  const GOLPES = { gancho: [0], vieja: [.5], mamut: [0, .5], grafiti: [.6], bob: [.5], bob2: [0], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'CLEOPATRA + iPHONE?', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'CLOSER THAN PYRAMIDS', 1, .8, ORO); c.restore();
    c.restore(); c = prev; };

  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => gancho0(tf, 1)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); } gancho0(tf, 1); return ledger0(); }
  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    NOW = t; const L = TL.lineas; let i = 0; for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx) * (1 + .06 * clamp(lt / d)); c.save(); if (z > 1.001) { c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45); }
    const v0 = L[L.length - 1].fin + .3;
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
