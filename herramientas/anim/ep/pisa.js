// Short 038 · La Torre de Pisa y la guerra que la salvó (1173-1372) · sistema de ganchos 17-12-2026: Bob empujando la torre en el fotograma 0.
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
  // escenas: gancho | gancho2 | barro | guerra | aprieta | curva | bob | bob2 (+ final)
  const MARMOL = '#f2ecdc', BARRO = '#7a5a3a', SUELO2 = 1500;
  const ALBANIL = [S.nuevo({ cuerpo: '#8a6a4a', cuello: '#e8dcc0', capucha: '#6a4a2a', pelo: 'corto', colorPelo: '#3a2a1a' }), S.nuevo({ cuerpo: '#5a6a4a', cuello: '#e8dcc0', pelo: 'despeinado', colorPelo: '#6a4a2a', barba: '#6a4a2a' })];
  const SOLDADO = [S.nuevo({ cuerpo: '#b8262a', cuello: '#e8e2d2', casco: true, prop: 'espada', propT: 'escudo' }), S.nuevo({ cuerpo: '#2a4a9a', cuello: '#e8e2d2', casco: true, prop: 'espada', propT: 'escudo' })];
  const BOB = { ...S.BOB, cuerpo: '#7a3a5a', cuello: '#e8dcc0', cinto: '#c8a030' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  function fondo(t, tarde = 0) { const g = c.createLinearGradient(0, 0, 0, SUELO2); g.addColorStop(0, tarde ? '#e89a5a' : '#7ab8e8'); g.addColorStop(1, tarde ? '#f4d8a8' : '#eaf2f4'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO2);
    c.fillStyle = '#8aa86a'; c.fillRect(0, SUELO2 - 60, W, 60); c.fillStyle = '#6a8a4a'; c.fillRect(0, SUELO2, W, H - SUELO2); }
  // torre: n plantas (0-8), inclinación ang, curva = las de arriba se corrigen
  function torre(x, y, s, n, ang, curva = 0) { c.save(); c.translate(x, y); c.scale(s, s); let px = 0, py = 0, a = ang;
    for (let i = 0; i < n; i++) { const h = i === 0 ? 150 : i === 7 ? 90 : 110, w = i === 7 ? 120 : 170; c.save(); c.translate(px, py); c.rotate(a);
      c.fillStyle = MARMOL; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-w / 2, -h, w, h); c.strokeRect(-w / 2, -h, w, h);
      c.fillStyle = 'rgba(60,50,40,.55)'; for (let j = 0; j < 5; j++) { const ax = -w / 2 + 14 + j * (w - 28) / 4; c.beginPath(); c.roundRect(ax - 9, -h + 22, 18, h - 40, [9, 9, 0, 0]); c.fill(); }
      c.fillStyle = '#d8d0bc'; c.fillRect(-w / 2 - 8, -h - 8, w + 16, 12); c.strokeRect(-w / 2 - 8, -h - 8, w + 16, 12); c.restore();
      px += Math.sin(a) * h; py -= Math.cos(a) * h; if (curva && i >= 3) a -= curva; }
    c.restore(); }
  function hundido(x, y, w, k) { c.fillStyle = BARRO; c.beginPath(); c.ellipse(x, y, w, 40 + k * 30, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(40,25,10,.6)'; c.lineWidth = 4; c.stroke(); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) - .15]]); };

  // ---------- fotograma 0: torre inclinada y Bob empujando con todas sus fuerzas ----------
  const ledger0 = () => [T('LEAN', '~4°', ORO), T('AGE', '~850 YRS', ORO), T('BOB', 'PUSHING', ROJO)];
  const gancho0 = (t, k = 1) => { fondo(t); hundido(560, SUELO2 + 10, 260, .3); torre(560, SUELO2 + 20, 1.15, 8, .07 + Math.sin(t * 3) * .005, .012);
    bob(760, SUELO2 + 30, 1.45, { cara: 'esfuerzo', inclina: .45, manoD: [150, -250], manoT: [120, -200], codoD: 1, codoT: 1, dir: -1 });
    for (let i = 0; i < 3; i++) { c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 5; c.beginPath(); c.moveTo(900 + i * 20, 1180 + i * 40); c.lineTo(960 + i * 20, 1180 + i * 40); c.stroke(); }
    if (k != null) B('WHY IS IT STILL UP?', '#ffffff'); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('derrumbe', 0, .5); } gancho0(t); return ledger0(); },
    // amago de caída: se tambalea y no cae
    gancho2(t, lt, d, l) { const k = lt / d; fondo(t); hundido(540, SUELO2 + 10, 260, .3); const w = Math.sin(k * Math.PI * 3) * .05 * (1 - k); torre(540, SUELO2 + 20, 1.15, 8, .07 + w, .012); if (k < .1) sfx('temblor', t, .5);
      flecha(820, 700, 760, 900, ROJO); etq(860, 640, 'SHOULD FALL', ROJO, 54, .05); if (k > .5) R.sello(c, 540, 1000, 'STILL UP', VERDE, (k - .5) / .15, -.08, 0, 100);
      B('800 YEARS LATE?', ORO); return [T('SHOULD', 'FALL', ROJO), T('DID IT', 'NO', VERDE), T('WHY', '?', ORO)]; },
    // solo 3 plantas y ya se hunde
    barro(t, lt, d, l) { const k = lt / d; fondo(t); c.fillStyle = BARRO; c.fillRect(0, SUELO2 - 20, W, H); for (let i = 0; i < 20; i++) { c.fillStyle = 'rgba(40,25,10,.3)'; c.beginPath(); c.arc(rnd(i) * W, SUELO2 + 40 + rnd(i + 3) * 300, 10 + rnd(i + 7) * 20, 0, 7); c.fill(); }
      const a = lerp(0, .06, ease(k)); torre(540, SUELO2 + 40 + k * 30, 1.5, 3, a); S.dibujar(c, 220, SUELO2 + 20, 1.2, { ...ALBANIL[0], t, cara: k > .4 ? 'miedo' : 'contento', mira: .6, prop: 'martillo', manoD: [110, -150] });
      S.dibujar(c, 880, SUELO2 + 20, 1.2, { ...ALBANIL[1], t, cara: k > .4 ? 'sorpresa' : 'neutral', mira: -.6, dir: -1 }); etq(540, 1700, 'SOFT MUD', ORO, 70, 0); if (k > .4 && k < .45) sfx('temblor', t, .7);
      B('3 FLOORS IN', '#ffffff'); return [T('YEAR', '~1178', ORO), T('FLOORS', '3', ORO), T('GROUND', 'MUD', ROJO)]; },
    // la ciudad se va a la guerra: obras paradas casi 100 años
    guerra(t, lt, d, l) { const k = lt / d; fondo(t, 1); torre(800, SUELO2 + 20, 1.0, 3, .06); const yrs = Math.round(lerp(1178, 1272, clamp(k / .8)));
      for (let i = 0; i < 2; i++) { const x = i ? 560 + Math.sin(t * 8) * 30 : 300 - Math.sin(t * 8) * 30; S.dibujar(c, x, SUELO2 + 40, 1.3, { ...SOLDADO[i], t: t + i, cara: 'enfadado', dir: i ? -1 : 1, manoD: [100, -200 + Math.sin(t * 12) * 40], codoD: 1 }); }
      if ((t * 4) % 1 < .1) sfx('clink', t, .6); etq(540, 1720, `${yrs}`, ORO, 110, 0); if (k < .8 && (t * 10) % 1 < .12) sfx('tic', t, .5);
      B('WAR. WORK STOPS.', ROJO); return [T('YEAR', String(yrs), ORO), T('BUILDING', 'STOPPED', ROJO), T('PAUSE', '~100 YRS', ORO)]; },
    // el peso aprieta el barro: la pausa la salvó
    aprieta(t, lt, d, l) { const k = lt / d; c.fillStyle = '#3a2a1a'; c.fillRect(0, 0, W, H); c.fillStyle = BARRO; c.fillRect(0, 1100, W, 820);
      const prieto = ease(k); for (let i = 0; i < 60; i++) { const x = (i % 10) * 108 + 54, y = 1180 + Math.floor(i / 10) * 110 * (1 - .35 * prieto); c.fillStyle = `rgba(${140 - prieto * 50},${100 - prieto * 40},60,.9)`; c.beginPath(); c.arc(x, y, 40, 0, 7); c.fill(); }
      torre(540, 1110, 1.2, 3, .06); for (let i = 0; i < 3; i++) flecha(300 + i * 240, 700, 300 + i * 240, 980, ORO); if (k > .55) R.sello(c, 540, 1300, 'SAVED BY WAR', VERDE, (k - .55) / .15, -.06, 0, 96);
      B('SQUEEZED HARD', '#ffffff'); return [T('MUD', prieto > .5 ? 'HARD' : 'SOFT', prieto > .5 ? VERDE : ROJO), T('TOWER', 'SAFE', VERDE), T('THANKS', 'WAR', ORO)]; },
    // las plantas de arriba se hicieron torcidas: la torre es curva
    curva(t, lt, d, l) { const k = lt / d; fondo(t); torre(540, SUELO2 + 20, 1.15, 8, .07, .012 * ease(k / .5) * 1.6);
      c.strokeStyle = ROJO; c.lineWidth = 8; c.setLineDash([20, 14]); c.beginPath(); c.moveTo(560, SUELO2); c.quadraticCurveTo(700, 1000, 640, 560); c.stroke(); c.setLineDash([]);
      if (k > .5) etq(830, 760, 'CURVED!', ORO, 80, .1); if (Math.abs(k - .5) < .02) sfx('ding', t, .8); B('IT\'S A BANANA', ORO); return [T('TOP', 'BENT BACK', ORO), T('SHAPE', 'CURVED', ORO), T('DONE', '~1372', ORO)]; },
    // Bob decide enderezarla
    bob(t, lt, d, l) { const k = lt / d; fondo(t); hundido(470, SUELO2 + 10, 260, .3); torre(470, SUELO2 + 20, 1.1, 8, .07, .012);
      bob(800, SUELO2 + 30, 1.6, { cara: k < .4 ? 'pillo' : 'esfuerzo', inclina: k < .4 ? 0 : .5, manoD: k < .4 ? [120, -300] : [150, -260], manoT: [120, -200], codoD: 1, codoT: 1, dir: -1 });
      if (k < .4) etq(820, 900, 'EASY.', ORO, 70, .08); else if ((t * 3) % 1 < .1) sfx('golpe', t, .4); B('BOB VS. TOWER', ROJO); return [T('BOB', 'PUSHING', ROJO), T('TOWER', 'SAME', ORO), T('PLAN', 'BAD', ROJO)]; },
    // la torre no se mueve: Bob se hunde en el barro
    bob2(t, lt, d, l) { const k = lt / d; fondo(t); torre(470, SUELO2 + 20, 1.1, 8, .07, .012); const h = clamp(k / .5);
      c.save(); c.beginPath(); c.rect(0, 0, W, SUELO2 + 20); c.clip(); bob(800, SUELO2 + 30 + h * 560, 1.6, { cara: h < .3 ? 'esfuerzo' : 'miedo', inclina: .5 * (1 - h), manoD: [150, -260], manoT: [40, -360], dir: -1 }); c.restore();
      hundido(800, SUELO2 + 20, 200, h); if (h < 1 && (t * 4) % 1 < .1) sfx('temblor', t, .4);
      if (k > .5) { const q = (k - .5) / .5; if (q < .04) sfx('campana', t, .6); ghost(800, SUELO2, q / .6); R.sello(c, 540, 1100, 'RIP BOB', ROJO, q / .15, -.08, 0, 110); }
      cierre(k, 'PUSH IT OR HOLD IT? ↓', 'TOMORROW: BOB VS. 21 ELEPHANTS'); B('BOB SANK', ROJO);
      return [T('TOWER', 'DIDN\'T MOVE', ORO), T('BOB', k > .5 ? 'GHOST' : 'SINKING', k > .5 ? '#c9c4ff' : ROJO), T('MUD', 'WINS', ROJO)]; },
    final(t, lt, d, l) { return ESC.bob2(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.5], barro: [.4], guerra: [0], aprieta: [.55], curva: [.5], bob: [.4], bob2: [.5] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'SHOULD HAVE', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'FALLEN', 1, 1.1, ROJO); c.restore();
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
