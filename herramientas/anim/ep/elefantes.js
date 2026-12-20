// Short 039 · 21 elefantes cruzan el puente de Brooklyn (1884) · sistema de ganchos 17-12-2026: Bob en medio del desfile en el fotograma 0.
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
  // escenas: gancho | gancho2 | panico | estampida | desfile | jumbo | bob | bob2 (+ final)
  const PIEDRA = '#c8b494', TABLA = '#a07a4a', PASEO = 1380;
  const CIUD = [S.nuevo({ cuerpo: '#3a3a4a', cuello: '#f4f1ea', chistera: true, pelo: 'corto', colorPelo: '#3a2a1a' }), S.nuevo({ cuerpo: '#7a3a4a', cuello: '#f4f1ea', cofia: true, pelo: 'largo', colorPelo: '#8a5a2a' }),
    S.nuevo({ cuerpo: '#4a5a3a', cuello: '#f4f1ea', gorra: '#5a4a3a', pelo: 'corto', colorPelo: '#2a1a10' }), S.nuevo({ cuerpo: '#5a4a7a', cuello: '#f4f1ea', pelo: 'despeinado', colorPelo: '#c89a5a' })];
  const BARNUM = S.nuevo({ cuerpo: '#a82a2a', cuello: '#f4f1ea', franja: '#e8c030', cinto: '#e8c030', chistera: true, pelo: 'corto', colorPelo: '#d8d8d8' });
  const BOB = { ...S.BOB, cuerpo: '#4a6a3a', cuello: '#f4f1ea', cinto: '#8a6a3a' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  function cielo(t) { const g = c.createLinearGradient(0, 0, 0, PASEO); g.addColorStop(0, '#8ab8e0'); g.addColorStop(1, '#e8eef0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = '#9aa4b0'; for (let i = 0; i < 9; i++) { const h = 180 + rnd(i) * 260; c.fillRect(i * 130, PASEO - 300 - h, 100, h + 300); } c.fillStyle = '#3a5a7a'; c.fillRect(0, PASEO + 40, W, H); }
  function puente(x, t, sc = 1) { // torre de piedra con dos arcos góticos + cables
    c.save(); c.translate(x, PASEO); c.scale(sc, sc); c.fillStyle = PIEDRA; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(-170, -1000, 340, 1000); c.strokeRect(-170, -1000, 340, 1000);
    c.fillStyle = '#5a7a9a'; for (const ax of [-85, 85]) { c.beginPath(); c.moveTo(ax - 50, -80); c.lineTo(ax - 50, -560); c.quadraticCurveTo(ax, -700, ax + 50, -560); c.lineTo(ax + 50, -80); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle = '#b8a484'; c.fillRect(-185, -1010, 370, 40); c.strokeRect(-185, -1010, 370, 40); c.restore();
    c.strokeStyle = '#4a4a50'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(x, PASEO - 940 * sc); c.lineTo(x - 140 - i * 110, PASEO - 20); c.stroke(); c.beginPath(); c.moveTo(x, PASEO - 940 * sc); c.lineTo(x + 140 + i * 110, PASEO - 20); c.stroke(); } }
  function paseo() { c.fillStyle = TABLA; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(0, PASEO - 10, W, 50); c.strokeRect(-5, PASEO - 10, W + 10, 50); c.fillStyle = 'rgba(40,20,5,.35)'; for (let x = 0; x < W; x += 40) c.fillRect(x, PASEO - 10, 4, 50);
    c.strokeStyle = '#3a3a40'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, PASEO - 90); c.lineTo(W, PASEO - 90); c.stroke(); for (let x = 20; x < W; x += 60) { c.beginPath(); c.moveTo(x, PASEO - 90); c.lineTo(x, PASEO - 10); c.stroke(); } }
  function elefante(x, y, s, t, o = {}) { const p = Math.sin(t * 6 + (o.fase || 0)); c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s); c.strokeStyle = INK; c.lineWidth = 5; const gris = o.color || '#9a9aa4';
    for (const [lx, f] of [[-70, p], [-30, -p], [40, -p], [80, p]]) { c.fillStyle = '#86868f'; c.fillRect(lx - 16 + f * 8, -110, 32, 110); c.strokeRect(lx - 16 + f * 8, -110, 32, 110); }
    c.fillStyle = gris; c.beginPath(); c.ellipse(0, -170, 130, 90, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(130, -200, 62, 58, 0, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(170, -190); c.quadraticCurveTo(220, -120 + p * 10, 190, -50 + p * 20); c.lineWidth = 22; c.strokeStyle = gris; c.stroke(); c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.moveTo(181, -197); c.quadraticCurveTo(232, -122 + p * 10, 202, -48 + p * 20); c.stroke();
    c.fillStyle = '#8a8a94'; c.beginPath(); c.ellipse(100, -200, 40, 54, -.2 + p * .1, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(150, -215, 6, 0, 7); c.fill();
    c.fillStyle = '#f4f1ea'; c.beginPath(); c.moveTo(165, -165); c.lineTo(200, -150); c.lineTo(168, -150); c.fill(); if (o.manta) { c.fillStyle = o.manta; c.fillRect(-60, -255, 110, 80); c.strokeRect(-60, -255, 110, 80); } c.restore(); }
  function camello(x, y, s, t) { const p = Math.sin(t * 6 + x); c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 5; c.fillStyle = '#c8a060';
    for (const lx of [-50, -20, 30, 60]) { c.fillRect(lx - 8, -120, 16, 120); c.strokeRect(lx - 8, -120, 16, 120); } c.beginPath(); c.ellipse(0, -150, 80, 40, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(-10, -185, 36, Math.PI, 0); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(70, -160); c.lineTo(100, -240 + p * 5); c.lineWidth = 18; c.strokeStyle = '#c8a060'; c.stroke(); c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.ellipse(112, -248, 28, 16, 0, 0, 7); c.fillStyle = '#c8a060'; c.fill(); c.stroke(); c.restore(); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) - .15]]); };

  // ---------- fotograma 0: desfile de elefantes en el puente y Bob en medio, animando ----------
  const ledger0 = () => [T('ELEPHANTS', '21', ORO), T('CAMELS', '17', ORO), T('BOB', 'IN THE WAY', ROJO)];
  const gancho0 = (t, k = 1) => { cielo(t); puente(830, t, .9); paseo(); for (let i = 0; i < 3; i++) elefante(-80 + i * 300 + ((t * 60) % 300), PASEO - 10, .85, t, { fase: i, manta: i === 1 ? '#c82a2a' : null });
    bob(860, PASEO - 10, 1.3, { cara: 'contento', mira: -.6, manoD: [100, -300], codoD: 1, salto: Math.abs(Math.sin(t * 5)) * 12, dir: -1 }); if (k != null) B('WHY ELEPHANTS?', '#ffffff'); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('temblor', 0, .6); } gancho0(t); return ledger0(); },
    // nadie se fiaba del puente
    gancho2(t, lt, d, l) { const k = lt / d; cielo(t); puente(540, t, 1); paseo(); for (let i = 0; i < 4; i++) S.dibujar(c, 120 + i * 90, PASEO - 10, .9, { ...CIUD[i], t: t + i, cara: 'miedo', mira: .8, inclina: -.15 });
      etq(760, 1100, 'SAFE?', ORO, 110, .08); if (k > .5) R.sello(c, 540, 980, '12 DIED HERE', ROJO, (k - .5) / .15, -.08, 0, 84); B('WOULD YOU CROSS?', '#ffffff'); return [T('OPENED', '1883', ORO), T('DEATHS', '12', ROJO), T('TRUST', 'ZERO', ROJO)]; },
    // un grito: ¡se derrumba!
    panico(t, lt, d, l) { const k = lt / d, tb = k > .3 ? Math.sin(t * 50) * 6 : 0; c.save(); c.translate(tb, 0); cielo(t); puente(540, t, 1); paseo();
      for (let i = 0; i < 9; i++) S.dibujar(c, 60 + i * 115, PASEO - 10, .75, { ...CIUD[i % 4], t: t + i, cara: k > .3 ? 'miedo' : 'contento', mira: i % 2 ? .5 : -.5 });
      S.dibujar(c, 540, PASEO - 10, 1.1, { ...CIUD[2], t, cara: 'miedo', manoD: [90, -300], manoT: [-90, -300] }); c.restore(); if (k > .3) { etq(540, 860, "IT'S COLLAPSING!", ROJO, 76, -.05); if (k < .33) sfx('gritos', t, .9); }
      B('ONE SCREAM', ORO); return [T('DAY', '6', ORO), T('RUMOR', 'COLLAPSE', ROJO), T('TRUE?', 'NO', VERDE)]; },
    // estampida; el puente, perfecto
    estampida(t, lt, d, l) { const k = lt / d; cielo(t); puente(540, t, 1); paseo(); for (let i = 0; i < 12; i++) { const x = ((i * 110 + t * 500) % (W + 200)) - 100; S.dibujar(c, x, PASEO - 10, .7, { ...CIUD[i % 4], t: t + i, cara: 'miedo', anda: t * 2 + i, inclina: .25 }); }
      c.fillStyle = 'rgba(200,180,150,.5)'; for (let i = 0; i < 10; i++) { c.beginPath(); c.arc((i * 130 + t * 300) % W, PASEO - 30, 50, 0, 7); c.fill(); } if (k > .5) R.sello(c, 540, 900, 'BRIDGE: FINE', VERDE, (k - .5) / .15, -.08, 0, 96);
      B('NOBODY TRUSTED IT', ROJO); return [T('BRIDGE', 'FINE', VERDE), T('PEOPLE', 'PANIC', ROJO), T('TRUST', 'ZERO', ROJO)]; },
    // el jefe del circo: 21 elefantes y 17 camellos
    desfile(t, lt, d, l) { const k = lt / d; c.fillStyle = '#c8302a'; c.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#e8c030' : '#c8302a'; c.beginPath(); c.moveTo(540, -200); c.lineTo(i * 100 - 60, H); c.lineTo(i * 100 + 40, H); c.fill(); }
      S.dibujar(c, 250, 1350, 1.5, { ...BARNUM, t, cara: 'orgulloso', mira: .5, manoD: [160, -330], codoD: 1 }); const ne = tiempoNum(k / .5, 21), nc = tiempoNum((k - .4) / .4, 17);
      elefante(720, 1020, .9, t); camello(760, 1400, .9, t); etq(800, 700, `${ne}`, '#ffffff', 130, 0); etq(840, 1180, `${nc}`, '#ffffff', 110, 0); if ((t * 9) % 1 < .14 && k < .8) sfx('tic', t, .6);
      B('THE CIRCUS TEST', '#ffffff'); return [T('ELEPHANTS', String(ne), ORO), T('CAMELS', String(nc), ORO), T('BOSS', 'BARNUM', ORO)]; },
    // Jumbo, el último
    jumbo(t, lt, d, l) { const k = lt / d, tb = Math.sin(t * 6) > .9 ? 8 : 0; c.save(); c.translate(0, tb); cielo(t); puente(900, t, .8); paseo(); elefante(lerp(-200, 420, ease(k)), PASEO - 10, 1.7, t, { manta: '#c82a2a', color: '#8a8a96' }); c.restore();
      if (Math.sin(t * 6) > .9) sfx('golpe', t, .5); S.dibujar(c, 900, PASEO - 10, .8, { ...CIUD[0], t, cara: 'sorpresa', mira: -.8, dir: -1 }); etq(700, 760, 'JUMBO', ORO, 100, -.06);
      B('BIGGEST ON EARTH', '#ffffff'); return [T('NAME', 'JUMBO', ORO), T('HEIGHT', '~3.2 M', ORO), T('POSITION', 'LAST', ROJO)]; },
    // Bob en medio animando
    bob(t, lt, d, l) { const k = lt / d; cielo(t); puente(200, t, .8); paseo(); for (let i = 0; i < 2; i++) elefante(lerp(1300 + i * 330, 1500 + i * 330, k) - 900, PASEO - 10, .7, t, { fase: i, dir: 1 });
      bob(700, PASEO - 10, 1.4, { cara: 'feliz', mira: -.6, manoD: [110, -320], codoD: 1, salto: Math.abs(Math.sin(t * 6)) * 16, dir: -1 }); etq(720, 860, 'GO ELEPHANTS!', ORO, 60, .06);
      B('BOB CHEERS', ORO); return [T('BOB', 'IN THE MIDDLE', ROJO), T('ELEPHANTS', 'PASSING', ORO), T('NEXT', 'JUMBO', ROJO)]; },
    // Jumbo no le ve
    bob2(t, lt, d, l) { const k = lt / d; cielo(t); puente(200, t, .8); paseo(); const q = clamp(k / .45);
      if (q < 1) bob(700, PASEO - 10, 1.4, { cara: q > .5 ? 'miedo' : 'feliz', mira: -.8, manoD: [110, -320], dir: -1 }); else S.aplastado(c, 700, PASEO - 10, 1.3, BOB);
      elefante(lerp(-300, 560, ease(q)), PASEO - 10, 1.7, t, { manta: '#c82a2a', color: '#8a8a96' }); if (q > .95 && q < 1) sfx('golpe', t, 1.2);
      if (k > .5) { const r = (k - .5) / .5; if (r < .04) sfx('campana', t, .6); ghost(700, PASEO - 60, r / .6); R.sello(c, 540, 1050, 'RIP BOB', ROJO, r / .15, -.08, 0, 110); }
      cierre(k, 'WOULD YOU HAVE CROSSED? YES / NO ↓', 'TOMORROW: BOB VS. A SECRET ROOM'); B('NOBODY TOLD JUMBO', ROJO);
      return [T('JUMBO', 'DIDN\'T SEE', ORO), T('BOB', k > .5 ? 'GHOST' : 'FLAT', k > .5 ? '#c9c4ff' : ROJO), T('BRIDGE', 'FINE', VERDE)]; },
    final(t, lt, d, l) { return ESC.bob2(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.5], panico: [.3], estampida: [.5], desfile: [], jumbo: [0], bob: [], bob2: [.45] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, '21 ELEPHANTS', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'ON PURPOSE?', 1, 1.0, ORO); c.restore();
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
