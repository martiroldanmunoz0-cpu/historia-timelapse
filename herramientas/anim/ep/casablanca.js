// Short 041 · Los británicos se comen la cena del presidente y queman la Casa Blanca (24-25 ago. 1814) · sistema de ganchos 17-12-2026: Bob en la mesa con la casa ardiendo en el fotograma 0.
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
  // ---------- comunes de los Shorts del sistema de ganchos (17-12-2026) ----------
  const caja2 = (txt, y = 1735, col = ORO, w = 940, sz = 46) => { const p = 1 + .04 * Math.sin(NOW * 8); c.save(); c.translate(W / 2, y); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.92)'; c.beginPath(); c.roundRect(-w / 2, -52, w, 104, 28); c.fill(); c.strokeStyle = col; c.lineWidth = 5; c.stroke(); c.fillStyle = col; c.font = `900 ${sz}px Inter`; const mw = c.measureText(txt).width; if (mw > w - 60) c.font = `900 ${Math.floor(sz * (w - 60) / mw)}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 4); c.restore(); };
  const sig = txt => { c.save(); c.font = '800 34px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(txt).width + 50; c.fillStyle = ROJO; c.beginPath(); c.roundRect(W / 2 - w / 2, 1830 - 30, w, 60, 18); c.fill(); c.fillStyle = '#fff'; c.fillText(txt, W / 2, 1832); c.restore(); };
  const cierre = (k, preg, sg) => { if (k > .45) caja2(preg); if (k > .6 && sg) sig(sg); };
  const ghost = (x, y, k, s = 1.4) => { S.fantasma(c, x, y, s, clamp(k), NOW); };
  const flecha = (x1, y1, x2, y2, col = ROJO) => { c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); const a = Math.atan2(y2 - y1, x2 - x1); c.beginPath(); c.moveTo(x2 + Math.cos(a) * 20, y2 + Math.sin(a) * 20); c.lineTo(x2 + Math.cos(a + 2.5) * 40, y2 + Math.sin(a + 2.5) * 40); c.lineTo(x2 + Math.cos(a - 2.5) * 40, y2 + Math.sin(a - 2.5) * 40); c.fill(); c.restore(); };
  const tiempoNum = (k, n) => Math.round(clamp(k) * n);
  const B = (txt, col = '#ffffff', y = TX) => C.grande(c, W, y, txt, 1, Math.min(1.05, 12.5 / Math.max(1, txt.length)), col);
  // escenas: gancho | gancho2 | huida | retrato | cena | tormenta | bob | bob2 (+ final)
  const CASACA = '#c8282a', BLANCO = '#f2efe6';
  const RC = [S.nuevo({ cuerpo: CASACA, cuello: '#f4f1ea', franja: '#f4f1ea', cinto: '#f4f1ea', gorra: '#1a1a1a', pelo: 'corto', colorPelo: '#3a2a1a' }), S.nuevo({ cuerpo: CASACA, cuello: '#f4f1ea', franja: '#f4f1ea', cinto: '#f4f1ea', chistera: true, pelo: 'corto', colorPelo: '#c8a060' }),
    S.nuevo({ cuerpo: '#a8222a', cuello: '#f4f1ea', cinto: '#f4f1ea', gorra: '#1a1a1a', pelo: 'despeinado', colorPelo: '#6a4a2a' })];
  const DOLLEY = S.nuevo({ cuerpo: '#c8a8d8', cuello: '#f4f1ea', turbante: '#e8d8f0', pelo: 'largo', colorPelo: '#3a2a1a' });
  const CRIADO = [S.nuevo({ cuerpo: '#4a4a5a', cuello: '#f4f1ea', pelo: 'corto', colorPelo: '#1a1a1a' }), S.nuevo({ cuerpo: '#5a4a3a', cuello: '#f4f1ea', pelo: 'corto', colorPelo: '#2a1a10' })];
  const BOB = { ...S.BOB, cuerpo: '#3a4a7a', cuello: '#f4f1ea', cinto: '#c8a030' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  function llamas(x, y, w, h, t, a = 1) { for (let i = 0; i < 10; i++) { const fx = x + (i / 9) * w, fh = h * (.6 + .4 * Math.sin(t * 9 + i * 1.7)); c.fillStyle = `rgba(255,${120 + i * 8},40,${.85 * a})`; c.beginPath(); c.moveTo(fx - w / 12, y); c.quadraticCurveTo(fx, y - fh * 1.2, fx + w / 12, y); c.fill(); c.fillStyle = `rgba(255,230,120,${.8 * a})`; c.beginPath(); c.moveTo(fx - w / 30, y); c.quadraticCurveTo(fx, y - fh * .6, fx + w / 30, y); c.fill(); } }
  function comedor(t, fuego = .6) { c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8b898'; for (let x = 0; x < W; x += 120) c.fillRect(x, 0, 8, 1250); c.fillStyle = '#7a4a2a'; c.fillRect(0, 1250, W, H);
    for (const wx of [140, 640]) { c.fillStyle = '#1a1020'; c.fillRect(wx, 500, 300, 420); c.strokeStyle = '#f4f1ea'; c.lineWidth = 12; c.strokeRect(wx, 500, 300, 420); llamas(wx + 10, 920, 280, 300 * fuego, t + wx); c.beginPath(); c.moveTo(wx + 150, 500); c.lineTo(wx + 150, 920); c.moveTo(wx, 710); c.lineTo(wx + 300, 710); c.stroke(); }
    c.fillStyle = '#5a2a1a'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(60, 1320, 960, 50); c.strokeRect(60, 1320, 960, 50); c.fillStyle = '#f4f1ea'; c.fillRect(60, 1300, 960, 26); }
  function plato(x, y, comida) { c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, 60, 18, 0, 0, 7); c.fill(); c.stroke(); if (comida === 'pavo') { c.fillStyle = '#b86a2a'; c.beginPath(); c.ellipse(x, y - 24, 46, 30, 0, 0, 7); c.fill(); c.stroke(); } if (comida === 'tarta') { c.fillStyle = '#f4d0e0'; c.fillRect(x - 36, y - 56, 72, 46); c.strokeRect(x - 36, y - 56, 72, 46); c.fillStyle = '#c82a4a'; c.beginPath(); c.arc(x, y - 62, 10, 0, 7); c.fill(); } }
  function casa(x, y, s, t, fuego = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = fuego > .5 ? '#c8c0b0' : BLANCO; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(-400, -360, 800, 360); c.strokeRect(-400, -360, 800, 360);
    c.beginPath(); c.moveTo(-170, -360); c.lineTo(0, -470); c.lineTo(170, -360); c.closePath(); c.fill(); c.stroke(); for (let i = 0; i < 6; i++) { c.fillStyle = '#e8e4d8'; c.fillRect(-150 + i * 60, -350, 24, 340); c.strokeRect(-150 + i * 60, -350, 24, 340); }
    for (const wx of [-360, -290, -220, 220, 290, 360]) for (const wy of [-300, -150]) { c.fillStyle = fuego ? '#ff8a2a' : '#3a4a6a'; c.fillRect(wx - 22, wy, 44, 70); c.strokeRect(wx - 22, wy, 44, 70); } c.restore(); if (fuego) llamas(x - 400 * s, y - 300 * s, 800 * s, 400 * s * fuego, t); }
  function noche(t, rayo = 0) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a1020'); g.addColorStop(1, '#5a2a1a'); c.fillStyle = g; c.fillRect(0, 0, W, H); if (rayo) { c.fillStyle = `rgba(255,255,255,${rayo})`; c.fillRect(0, 0, W, H); } c.fillStyle = '#2a3a1a'; c.fillRect(0, 1450, W, H); }
  function tornado(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 14; i++) { const yy = -i * 70, w = 40 + i * 22; c.strokeStyle = `rgba(80,80,90,${.8 - i * .03})`; c.lineWidth = 18; c.beginPath(); c.ellipse(Math.sin(t * 4 + i * .5) * 20, yy, w, 18, 0, 0, 7); c.stroke(); } c.restore(); }
  function lluvia(t) { c.strokeStyle = 'rgba(200,210,230,.5)'; c.lineWidth = 3; for (let i = 0; i < 80; i++) { const x = (i * 97 + t * 900) % W, y = (i * 173 + t * 1600) % H; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 20, y + 50); c.stroke(); } }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) - .15]]); };

  // ---------- fotograma 0: casacas rojas comiéndose la cena; Bob con la tarta y la casa ardiendo por las ventanas ----------
  const ledger0 = () => [T('DINNER', 'EATEN', ROJO), T('HOUSE', 'ON FIRE', ROJO), T('BOB', 'AT TABLE', ORO)];
  const gancho0 = (t, k = 1) => { comedor(t, .8); for (let i = 0; i < 2; i++) S.dibujar(c, 190 + i * 270, 1420, 1.35, { ...RC[i], t: t + i, cara: 'contento', mira: .5, manoD: [80, -120 + Math.sin(t * 8 + i) * 20], codoD: 1 });
    plato(250, 1300, 'pavo'); plato(520, 1300, 'pavo'); bob(860, 1420, 1.4, { cara: 'feliz', mira: -.4, manoD: [-90, -130], codoD: -1, dir: -1 }); plato(800, 1300, 'tarta');
    if (k != null) B('THEY ATE IT FIRST', ROJO); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('fuego', 0, .6); } gancho0(t); return ledger0(); },
    // la casa arde... y el cielo contraataca
    gancho2(t, lt, d, l) { const k = lt / d, ry = k > .55 && (t * 3) % 1 < .12 ? .7 : 0; noche(t, ry); casa(540, 1450, 1.05, t, 1); for (let i = 0; i < 3; i++) S.dibujar(c, 120 + i * 420, 1880, 1.0, { ...RC[i], t: t + i, cara: 'pillo', prop: 'antorcha', manoD: [80, -240], codoD: 1 });
      if (k > .55) { tornado(880, 1450, .9, t); lluvia(t); if (ry && (t * 3) % 1 < .04) sfx('trueno', t, .9); } B(k > .55 ? 'THE SKY ATTACKS' : 'YOUR HOUSE', k > .55 ? ORO : ROJO); return [T('HOUSE', 'BURNING', ROJO), T('SKY', k > .55 ? 'ANGRY' : 'CALM', k > .55 ? ROJO : ORO), T('YEAR', '1814', ORO)]; },
    // el presidente huye
    huida(t, lt, d, l) { const k = lt / d; c.fillStyle = '#e8c890'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8a060'; c.fillRect(0, 1300, W, H); const x = lerp(300, 1200, ease(k));
      c.fillStyle = '#2a1a10'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(x - 160, 1060, 260, 180); c.strokeRect(x - 160, 1060, 260, 180); for (const wx of [-120, 60]) { c.beginPath(); c.arc(x + wx, 1260, 50, 0, 7); c.fillStyle = '#5a3a1a'; c.fill(); c.stroke(); }
      for (let i = 0; i < 2; i++) { const hx = x + 200 + i * 110, p = Math.sin(t * 12 + i) * 10; c.fillStyle = '#6a3a1a'; c.beginPath(); c.ellipse(hx, 1130, 70, 40, 0, 0, 7); c.fill(); c.stroke(); c.fillRect(hx - 50 + p, 1150, 12, 110); c.fillRect(hx + 40 - p, 1150, 12, 110); c.beginPath(); c.ellipse(hx + 70, 1080, 26, 40, .6, 0, 7); c.fill(); c.stroke(); }
      c.fillStyle = 'rgba(200,170,120,.6)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(x - 200 - i * 60, 1250 - i * 10, 40 + i * 6, 0, 7); c.fill(); } if (k < .1) sfx('whoosh', t, .7);
      B('THE PRESIDENT RAN', '#ffffff'); return [T('WAR', 'VS BRITAIN', ROJO), T('PRESIDENT', 'GONE', ROJO), T('CITY', 'WASHINGTON', ORO)]; },
    // Dolley salva el retrato de Washington
    retrato(t, lt, d, l) { const k = lt / d; c.fillStyle = '#d8c8a8'; c.fillRect(0, 0, W, H); c.fillStyle = '#7a4a2a'; c.fillRect(0, 1450, W, H);
      const px = lerp(560, 760, ease(clamp((k - .3) / .6))); c.fillStyle = '#c8a030'; c.strokeStyle = INK; c.lineWidth = 8; c.fillRect(px - 170, 620, 340, 460); c.strokeRect(px - 170, 620, 340, 460); c.fillStyle = '#3a3a4a'; c.fillRect(px - 140, 650, 280, 400);
      S.dibujar(c, px, 1040, .9, { cuerpo: '#1a1a1a', cuello: '#f4f1ea', pelo: 'despeinado', colorPelo: '#f4f4f4', cara: 'serio', t: 0 }); for (let i = 0; i < 2; i++) S.dibujar(c, px - 160 + i * 320, 1460, 1.0, { ...CRIADO[i], t: t + i, cara: 'esfuerzo', manoD: [i ? -60 : 60, -300], manoT: [i ? -90 : 90, -280], dir: i ? -1 : 1 });
      S.dibujar(c, 200, 1460, 1.3, { ...DOLLEY, t, cara: 'serio', mira: .6, manoD: [150, -280], codoD: 1 }); etq(px, 1150, 'GEORGE WASHINGTON', ORO, 40, 0); B('SAVE THE PAINTING', ORO); return [T('SAVED', 'PORTRAIT', VERDE), T('BY ORDER', 'DOLLEY', ORO), T('TIME', 'MINUTES', ROJO)]; },
    // cenan... y prenden fuego
    cena(t, lt, d, l) { const k = lt / d; comedor(t, k > .5 ? .8 : 0); for (let i = 0; i < 3; i++) S.dibujar(c, 200 + i * 340, 1420, 1.3, { ...RC[i], t: t + i, cara: k > .5 ? 'pillo' : 'contento', prop: k > .5 ? 'antorcha' : null, manoD: [80, k > .5 ? -260 : -120 + Math.sin(t * 8 + i) * 20], codoD: 1 });
      if (k < .5) { plato(260, 1300, 'pavo'); plato(560, 1300, 'pavo'); plato(860, 1300, 'pavo'); } else { llamas(60, 1300, 960, 220 * ease((k - .5) / .3), t); if (k < .53) sfx('fuego', t, .9); }
      B(k < .5 ? 'FREE DINNER' : 'THEN: FIRE', k < .5 ? ORO : ROJO); return [T('DINNER', k < .5 ? 'EATING' : 'EATEN', ORO), T('FURNITURE', k < .5 ? 'FINE' : 'BURNING', ROJO), T('MANNERS', 'NONE', ROJO)]; },
    // la tormenta (quizá tornado) apaga el fuego y mata a soldados británicos
    tormenta(t, lt, d, l) { const k = lt / d, ry = (t * 2.5) % 1 < .1 ? .6 : 0; noche(t, ry); casa(540, 1450, .95, t, 1 - ease(k)); tornado(lerp(1200, 700, ease(k)), 1450, 1.1, t); lluvia(t);
      for (let i = 0; i < 3; i++) { const sx = 200 + i * 200 + ease(k) * 300 * (i + 1); S.dibujar(c, sx, 1700 - ease(k) * 300 * i, .8, { ...RC[i], t: t + i, cara: 'miedo', inclina: k * 2 * (i + 1), manoD: [60, -260], manoT: [-60, -260] }); }
      if (ry && (t * 2.5) % 1 < .04) sfx('trueno', t, 1); if (k < .05) sfx('lluvia', t, .8); B('A MONSTER STORM', ORO); return [T('FIRES', k > .5 ? 'OUT' : 'DYING', VERDE), T('SOLDIERS', 'BLOWN', ROJO), T('DAY', 'AUG 25', ORO)]; },
    // Bob se queda al postre
    bob(t, lt, d, l) { const k = lt / d; comedor(t, .5); plato(540, 1300, 'tarta'); bob(540, 1420, 1.5, { cara: 'feliz', mira: 0, manoD: [60, -140 + Math.sin(t * 7) * 20], codoD: 1 }); etq(800, 900, 'YUM', ORO, 70, .1);
      B('BOB STAYED', ORO); return [T('BOB', 'DESSERT', ORO), T('HOUSE', 'BURNING', ROJO), T('STORM', 'COMING', ROJO)]; },
    // el tornado se lleva la tarta... y a Bob
    bob2(t, lt, d, l) { const k = lt / d, q = clamp(k / .5); comedor(t, .4); c.fillStyle = `rgba(40,40,60,${.5 * q})`; c.fillRect(0, 0, W, H); tornado(lerp(1300, 540, ease(q)), 1450, 1.2, t); lluvia(t);
      const by = 1420 - ease(clamp((q - .5) / .5)) * 1100, bx = 540 + Math.sin(t * 10) * 60 * q; if (q < 1) { bob(bx, by, 1.3, { cara: q > .4 ? 'miedo' : 'feliz', manoD: [100, -300], manoT: [-100, -300], inclina: q > .5 ? t * 6 : 0 }); plato(bx + 120, by - 400 * q, 'tarta'); }
      if (q > .4 && q < .45) sfx('trueno', t, 1); if (k > .55) { const r = (k - .55) / .45; if (r < .04) sfx('campana', t, .6); ghost(540, 900, r / .6); R.sello(c, 540, 1050, 'RIP BOB', ROJO, r / .15, -.08, 0, 110); }
      cierre(k, 'WHAT WOULD YOU SAVE FIRST? ↓', 'TOMORROW: BOB VS. HOOVER DAM'); B('DESSERT: GONE', ROJO);
      return [T('DESSERT', 'GONE', ROJO), T('BOB', k > .55 ? 'GHOST' : 'FLYING', k > .55 ? '#c9c4ff' : ROJO), T('STORM', 'WON', ORO)]; },
    final(t, lt, d, l) { return ESC.bob2(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.55], huida: [], retrato: [.3], cena: [.5], tormenta: [0], bob: [], bob2: [.4] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'THEY ATE IT', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'THEN BURNED IT', 1, .9, ROJO); c.restore();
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
