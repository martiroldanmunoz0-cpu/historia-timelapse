// Short 033 · El panadero del Titanic, Charles Joughin (reglas 19-21b, voz C3).
// escenas: gancho | sillas | copa | popa | agua | bob | bob2 | final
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
  // ---------- reparto y decorados (nuevos: Titanic, noche del 14-15 de abril de 1912) ----------
  const JOUGHIN = S.nuevo({ cuerpo: '#f4f1ea', cuello: '#d8d0c0', cinto: '#c8c0b0', pelo: 'corto', colorPelo: '#6a4a2a' });
  const BOB = { ...S.BOB, cuerpo: '#2a3a5a', cuello: '#f4f1ea' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const HEAD = -220, HR = 52, MAR = 1120;
  function gorroChef(x, y, s) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s - r * .8); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = r * .06; c.fillRect(-r * .7, -r * .2, r * 1.4, r * .5); c.strokeRect(-r * .7, -r * .2, r * 1.4, r * .5);
    for (const [bx, by, br] of [[-r * .5, -r * .45, r * .45], [0, -r * .7, r * .55], [r * .5, -r * .45, r * .45]]) { c.beginPath(); c.arc(bx, by, br, 0, 7); c.fill(); c.stroke(); } c.fillRect(-r * .66, -r * .5, r * 1.32, r * .4); c.restore(); }
  function botella(x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#7a4a1a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.roundRect(-18, -40, 36, 70, 8); c.fill(); c.stroke(); c.fillRect(-7, -62, 14, 24); c.strokeRect(-7, -62, 14, 24); c.fillStyle = '#f4e6c0'; c.fillRect(-14, -18, 28, 22); c.restore(); }
  const joughin = (x, y, s, o = {}) => { S.dibujar(c, x, y, s, { ...JOUGHIN, t: NOW, ...o }); gorroChef(x, y, s); };
  function noche(t) { const g = c.createLinearGradient(0, 0, 0, MAR); g.addColorStop(0, '#05070f'); g.addColorStop(1, '#1a2440'); c.fillStyle = g; c.fillRect(0, 0, W, MAR); c.fillStyle = '#fff'; for (let i = 0; i < 50; i++) { c.globalAlpha = .4 + .6 * Math.abs(Math.sin(t + i)); c.fillRect((i * 211) % W, (i * 97) % 900, 3, 3); } c.globalAlpha = 1; }
  function mar(t, y = MAR) { c.fillStyle = '#0e1a30'; c.fillRect(0, y, W, H - y); c.strokeStyle = 'rgba(160,190,230,.25)'; c.lineWidth = 4; for (let i = 0; i < 10; i++) { const yy = y + 20 + i * 80, o = (t * 30 + i * 50) % 160; c.beginPath(); for (let x = -160; x < W + 160; x += 40) c.lineTo(x + o, yy + Math.sin(x * .03 + t * 2) * 6); c.stroke(); } }
  // popa del Titanic: (x,y) = punto en la línea de flotación; ang < 0 levanta la popa (derecha); enCubierta(dibuja) en coordenadas de cubierta
  function popa(x, y, s, ang, t, enCubierta) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 6;
    c.fillStyle = '#d8a04a'; for (const fx of [-520, -260]) { c.fillRect(fx, -560, 90, 300); c.strokeRect(fx, -560, 90, 300); c.fillStyle = '#1a1a1a'; c.fillRect(fx, -560, 90, 60); c.fillStyle = '#d8a04a'; }
    c.fillStyle = '#f4f1ea'; c.fillRect(-700, -330, 620, 70); c.strokeRect(-700, -330, 620, 70);
    c.fillStyle = '#16161a'; c.beginPath(); c.moveTo(-900, -260); c.lineTo(260, -260); c.quadraticCurveTo(360, -150, 300, 60); c.lineTo(-900, 60); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#8a1a1a'; c.fillRect(-900, 60, 1180, 200); c.strokeRect(-900, 60, 1180, 200);
    c.fillStyle = '#f4f1ea'; c.fillRect(-900, -250, 1170, 10); c.fillStyle = '#ffd86a'; for (let wx = -860; wx < 220; wx += 60) { c.beginPath(); c.arc(wx, -170, 8, 0, 7); c.fill(); c.beginPath(); c.arc(wx + 30, -90, 8, 0, 7); c.fill(); }
    c.strokeStyle = '#c8c8c8'; c.lineWidth = 4; c.beginPath(); c.moveTo(-900, -300); c.lineTo(280, -300); for (let px = -880; px < 280; px += 40) { c.moveTo(px, -300); c.lineTo(px, -260); } c.stroke();
    if (enCubierta) enCubierta(); c.restore(); }
  const aMundo = (x, y, s, a, lx, ly) => [x + s * (lx * Math.cos(a) - ly * Math.sin(a)), y + s * (lx * Math.sin(a) + ly * Math.cos(a))];
  // persona de pie sobre un punto de la cubierta (lx, -260)
  function enBarco(x, y, s, a, lx, dib, ps) { const [wx, wy] = aMundo(x, y, s, a, lx, -262); dib(wx, wy + 58 * ps, ps); }
  // tumbona de cubierta (de madera)
  function tumbona(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.strokeStyle = '#8a5a2a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(-60, 30); c.lineTo(40, -40); c.moveTo(-50, -10); c.lineTo(60, 30); c.moveTo(20, -30); c.lineTo(60, -80); c.stroke(); c.restore(); }
  function hielo(x, y, s) { c.fillStyle = '#e8f4fa'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 40 * s, y); c.lineTo(x - 20 * s, y - 30 * s); c.lineTo(x + 25 * s, y - 25 * s); c.lineTo(x + 45 * s, y); c.closePath(); c.fill(); c.stroke(); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: popa del Titanic inclinada de noche, panadero con gorro y botella; sello HE SURVIVED ----------
  const ledger0 = () => [T('WHO', 'THE BAKER'), T('SHIP', 'SINKING', ROJO), T('PLAN', 'A DRINK', ORO)];
  const conBotella = (cara, quien = joughin) => (x, y, ps) => { quien(x, y, ps, { cara, mira: -.3, manoD: [110, -230], codoD: -1 }); botella(x + .78 * 110 * ps, y - .91 * 230 * ps - 20, 1.3, -.3); };
  const bobB = (x, y, s, o) => bob(x, y, s, o);
  const gancho0 = (t, k = 1) => { noche(t); popa(560, MAR + 40, 1.0, -.28, t); enBarco(560, MAR + 40, 1.0, -.28, 120, conBotella('pillo'), 1.35); mar(t); if (k != null) R.sello(c, 540, 1310, 'HE SURVIVED', VERDE, k, -.06, 0, 100); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('rio', 0, .6, 2.5); } gancho0(t, .1 + lt / .5); big('TITANIC, 1912', TX, 1.15, '#ffffff'); return ledger0(); },
    // tira tumbonas por la borda
    sillas(t, lt, d, l) { const k = lt / d; noche(t); mar(t, 1250); c.fillStyle = '#b08850'; c.fillRect(0, 1350, W, H); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 1350); c.lineTo(W, 1350); c.stroke();
      c.strokeStyle = '#c8c8c8'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 1180); c.lineTo(W, 1180); for (let px = 20; px < W; px += 70) { c.moveTo(px, 1180); c.lineTo(px, 1350); } c.stroke();
      for (let i = 0; i < 4; i++) { const q = ((lt * .9 + i / 4) % 1); tumbona(lerp(560, 60 - i * 60, q), 1200 - Math.sin(q * Math.PI) * 600 + q * 150, 1.3, q * 8); }
      if ((t * 1.8) % 1 < .06) sfx('whoosh', t, .5); joughin(720, SUELO + 260, 2.2, { cara: 'esfuerzo', mira: -.7, dir: -1, manoD: [-160, -360], codoD: -1, manoT: [-120, -320], codoT: -1 });
      R.rueda(c, 300, 1730, 50, clamp(k / .7), { prefijo: '~', etiqueta: 'CHAIRS', size: 100 }); etq(300, 760, 'FLOATS!', ORO, 70, -.06);
      big('DECK CHAIRS', TX, 1.15, '#ffffff'); return [T('CHAIRS', 'OVERBOARD', ORO), T('PURPOSE', 'FLOATS'), T('BAKER', 'BUSY', ORO)]; },
    // se toma algo (la escena se inclina)
    copa(t, lt, d, l) { const k = lt / d; c.save(); c.translate(540, 960); c.rotate(-.05 - k * .06); c.translate(-540, -960); c.fillStyle = '#6a4a2a'; c.fillRect(-200, -200, W + 400, H + 400); c.strokeStyle = 'rgba(30,15,5,.4)'; c.lineWidth = 4; for (let yy = -200; yy < H + 200; yy += 60) { c.beginPath(); c.moveTo(-200, yy); c.lineTo(W + 200, yy); c.stroke(); }
      c.fillStyle = '#0e1a30'; c.strokeStyle = '#c8a03a'; c.lineWidth = 16; c.beginPath(); c.arc(800, 760, 120, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#5a3a1a'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(480, 1350, 520, 40); c.strokeRect(480, 1350, 520, 40); c.fillRect(520, 1390, 30, 300); c.fillRect(930, 1390, 30, 300);
      botella(860, 1300, 1.6, 0); joughin(380, SUELO + 260, 2.4, { cara: k > .5 ? 'contento' : 'pillo', mira: .3, manoD: [90, -250 - Math.sin(clamp(k * 2) * Math.PI) * 40], codoD: -1 });
      c.fillStyle = 'rgba(200,150,60,.8)'; c.strokeStyle = INK; c.lineWidth = 4; const gx = 380 + .78 * 90 * 2.4, gy = SUELO + 260 - .91 * (250 + Math.sin(clamp(k * 2) * Math.PI) * 40) * 2.4 - 10; c.beginPath(); c.moveTo(gx - 25, gy - 60); c.lineTo(gx + 25, gy - 60); c.lineTo(gx + 15, gy); c.lineTo(gx - 15, gy); c.closePath(); c.fill(); c.stroke(); c.restore();
      if (lt < .05) sfx('clink', t, 1); etq(540, 600, '"A DROP OF LIQUEUR"', ORO, 60, -.04);
      big('A DRINK', TX, 1.2, ORO); return [T('DRINK', 'HAD ONE', ORO), T('SHIP', 'TILTING', ROJO), T('BAKER', 'CALM', VERDE)]; },
    // baja con la popa como en un ascensor
    popa(t, lt, d, l) { const k = lt / d; noche(t); const py = MAR + 100 + k * 420; popa(380, py, 1.1, -1.3, t); enBarco(380, py, 1.1, -1.3, 290, (x, y, ps) => joughin(x + 40, y, ps, { cara: k > .7 ? 'alivio' : 'serio', mira: -.3, manoD: [-60, -200], codoD: -1 }), 1.6); mar(t);
      if (lt < .05) sfx('derrumbe', t, .6); c.fillStyle = '#ffd24a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(860, 640, 160, 220, 16); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.moveTo(940, 820); c.lineTo(900, 760); c.lineTo(980, 760); c.closePath(); c.fill();
      etq(540, 1300, 'LIKE AN ELEVATOR', '#fff', 66, -.04); big('GOING DOWN', TX, 1.15, '#ffffff'); return [T('STERN', 'VERTICAL', ROJO), T('BAKER', 'ON BOARD'), T('HEAD', k > .7 ? 'BARELY WET' : 'DRY', VERDE)]; },
    // ~2 horas en agua helada
    agua(t, lt, d, l) { const k = lt / d; noche(t); mar(t, 900); for (const [hx, hy, hs] of [[150, 1100, 1.3], [880, 1250, 1.6], [300, 1650, 1.1], [950, 1750, 1.2]]) hielo(hx, hy + Math.sin(t * 2 + hx) * 6, hs);
      const by = 1350 + Math.sin(t * 2) * 10; joughin(540, by + 2.0 * 230, 2.0, { cara: k > .7 ? 'alivio' : 'cansado', mira: 0 }); mar(t, by + 40); c.fillStyle = 'rgba(14,26,48,.6)'; c.fillRect(0, by + 40, W, H);
      if (k > .7) { const bx = lerp(1300, 820, clamp((k - .7) / .25)); c.fillStyle = '#e8e2d2'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(bx - 200, 1180); c.lineTo(bx + 200, 1180); c.lineTo(bx + 150, 1260); c.lineTo(bx - 150, 1260); c.closePath(); c.fill(); c.stroke(); }
      R.rueda(c, 300, 1710, 2, clamp(k / .5), { prefijo: '~', etiqueta: 'HOURS', size: 100 }); etq(800, 1000, '~-2°C', '#9ad8ff', 80, .06); if (Math.abs(k - .7) < .03) sfx('ding', t, 1);
      big('ICE WATER', TX, 1.2, '#9ad8ff'); return [T('WATER', '~-2°C', '#9ad8ff'), T('TIME', '~2 HRS', ORO), T('BAKER', k > .7 ? 'RESCUED' : 'ALIVE', VERDE)]; },
    bob(t, lt, d, l) { const k = lt / d; noche(t); popa(560, MAR + 40, 1.0, -.32, t); enBarco(560, MAR + 40, 1.0, -.32, 120, conBotella('pillo', bobB), 1.35); mar(t);
      etq(780, 1000, 'THE METHOD', ORO, 64, -.05); big('BOB TRIED IT', TX, 1.15, ORO); return [T('BOB', 'CONFIDENT', ORO), T('DRINK', 'READY', ORO), T('SWIMMING', '?', ROJO)]; },
    bob2(t, lt, d, l) { const k = lt / d; noche(t); mar(t, 900);
      const hund = clamp((k - .25) / .3), by = 1350 + hund * 500; bob(540, by + 2.0 * 230, 2.0, { cara: k > .25 ? 'miedo' : 'contento', mira: 0, manoD: [140, -330 - Math.sin(t * 12) * 30], manoT: [-140, -330 + Math.sin(t * 12) * 30] }); mar(t, 1390); c.fillStyle = 'rgba(14,26,48,.6)'; c.fillRect(0, 1390, W, H);
      if (k > .25) { if (lt < d * .25 + .05) sfx('rio', t, 1, 1.2); for (let i = 0; i < 5; i++) { const q = ((t * 1.2 + i / 5) % 1); c.strokeStyle = 'rgba(200,230,255,.8)'; c.lineWidth = 3; c.beginPath(); c.arc(540 + Math.sin(t * 3 + i) * 40, 1390 - q * 80, 10, 0, 7); c.stroke(); } }
      botella(700, 1380 + Math.sin(t * 2) * 8, 1.2, .4 + Math.sin(t) * .2);
      if (k > .6) { S.fantasma(c, 540, SUELO - 200, 1.5, clamp((k - .6) / .3), t); R.sello(c, W / 2, 1730, 'RIP BOB', ROJO, (k - .62) / .12, -.06, 0, 90); }
      big('NOT THE LUCK', TX, 1.1, ROJO); return [T('BOB', k > .6 ? 'GHOST' : 'SINKING', k > .6 ? '#c9c4ff' : ROJO), T('DRINK', 'FLOATING', ORO), T('LUCK', 'NONE', ROJO)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); noche(t); popa(560, MAR + 40, 1.0, -.28, t); enBarco(560, MAR + 40, 1.0, -.28, 120, conBotella('contento'), 1.35); mar(t);
      big('LUCK OR DRINK?', TX, 1.05, ORO); caja('WHAT SAVED HIM? ↓'); return [T('BAKER', 'SURVIVED', VERDE), T('DRINK', '1', ORO), T('YOU', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], sillas: [], copa: [0], popa: [], agua: [.7], bob: [], bob2: [.25], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'TITANIC SANK', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'HE HAD A DRINK', 1, 1.0, ORO); c.restore();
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
