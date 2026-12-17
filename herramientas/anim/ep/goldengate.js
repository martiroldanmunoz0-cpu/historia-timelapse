// Short 037 · La red del Golden Gate (1933-1937) · sistema de ganchos 17-12-2026: Bob cayendo en el fotograma 0.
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
  // escenas: gancho | gancho2 | regla | red | club | bob | bob2 (+ final = estado final de bob2)
  const NARANJA = '#c0442c', AGUA = '#2a5a7a';
  const OBRERO = [S.nuevo({ cuerpo: '#4a5a7a', cuello: '#e8e2d2', gorra: '#e8c020', pelo: 'corto', colorPelo: '#3a2a1a', pantalon: true }),
    S.nuevo({ cuerpo: '#7a5a3a', cuello: '#e8e2d2', gorra: '#e8c020', pelo: 'corto', colorPelo: '#8a6a3a', pantalon: true }),
    S.nuevo({ cuerpo: '#3a6a5a', cuello: '#e8e2d2', gorra: '#e8c020', pelo: 'despeinado', colorPelo: '#1a1a1a', pantalon: true })];
  const INGENIERO = S.nuevo({ cuerpo: '#2a2a34', cuello: '#f4f1ea', cinto: '#8a2a2a', pelo: 'corto', colorPelo: '#d8d8d8' });
  const BOB = { ...S.BOB, cuerpo: '#3a5a9a', cuello: '#e8e2d2', pantalon: true };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  function cielo(t, niebla = .5) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9cc8e8'); g.addColorStop(.6, '#dfeaf0'); g.addColorStop(1, '#9cc0d0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 5; i++) { const x = ((i * 300 + t * 18) % (W + 400)) - 200, y = 300 + i * 160; c.fillStyle = `rgba(255,255,255,${niebla * .55})`; c.beginPath(); c.ellipse(x, y, 260, 50, 0, 0, 7); c.fill(); } }
  function agua(y0, t) { c.fillStyle = AGUA; c.fillRect(0, y0, W, H - y0); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 4; for (let i = 0; i < 14; i++) { const y = y0 + 20 + i * 40, x = ((i * 173 + t * 40) % (W + 200)) - 100; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 30, y - 10, x + 60, y); c.stroke(); } }
  function torre(x, y0, h, s = 1) { c.fillStyle = NARANJA; c.strokeStyle = INK; c.lineWidth = 6; for (const dx of [-60, 60]) { c.fillRect(x + dx * s - 22 * s, y0 - h, 44 * s, h); c.strokeRect(x + dx * s - 22 * s, y0 - h, 44 * s, h); }
    for (let i = 1; i < 5; i++) { const yy = y0 - h + i * h / 5; c.fillRect(x - 60 * s, yy - 14 * s, 120 * s, 28 * s); c.strokeRect(x - 60 * s, yy - 14 * s, 120 * s, 28 * s); } }
  function tablero(y, x0 = 0, x1 = W, hueco = null) { c.fillStyle = NARANJA; c.strokeStyle = INK; c.lineWidth = 5; const seg = (a, b) => { c.fillRect(a, y, b - a, 46); c.strokeRect(a, y, b - a, 46); c.strokeStyle = 'rgba(30,10,5,.5)'; c.lineWidth = 3; for (let x = a + 30; x < b; x += 60) { c.beginPath(); c.moveTo(x, y + 4); c.lineTo(x + 30, y + 42); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 5; };
    if (hueco) { seg(x0, hueco[0]); seg(hueco[1], x1); } else seg(x0, x1); }
  function cable(x0, y0, x1, y1, comba) { c.strokeStyle = '#8a2a1a'; c.lineWidth = 9; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + comba, x1, y1); c.stroke(); }
  function red(y, x0, x1, t, hund = 0, hx = W / 2) { c.save(); c.strokeStyle = 'rgba(40,40,40,.85)'; c.lineWidth = 3; const yy = x => y + hund * Math.exp(-Math.pow((x - hx) / 160, 2));
    for (let i = 0; i <= 14; i++) { c.beginPath(); for (let x = x0; x <= x1; x += 20) { const yv = yy(x) + i * 9 - 60; x === x0 ? c.moveTo(x, yv) : c.lineTo(x, yv); } c.stroke(); }
    for (let x = x0; x <= x1; x += 26) { c.beginPath(); c.moveTo(x, yy(x) - 60); c.lineTo(x + 8, yy(x) + 66); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); for (let x = x0; x <= x1; x += 20) { x === x0 ? c.moveTo(x, yy(x) + 66) : c.lineTo(x, yy(x) + 66); } c.stroke(); c.restore(); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) - .15]]); };

  // ---------- fotograma 0: Bob cayendo entre el tablero y la red; texto 19 FELL. 0 DIED? ----------
  const ledger0 = () => [T('FELL', '19', ORO), T('DIED', '0', VERDE), T('BOB', 'FALLING', ROJO)];
  const gancho0 = (t, k = 1) => { cielo(t); agua(1560, t); torre(170, 1560, 1300, 1.1); cable(-50, 260, 1130, 200, 380); for (let x = 0; x < W; x += 60) { c.strokeStyle = '#8a2a1a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 300 + 300 * Math.sin(Math.PI * x / W) * .9); c.lineTo(x, 760); c.stroke(); }
    tablero(760, 0, W, [560, 840]); red(1060, 0, W, t, 40 * Math.sin(t * 3) ** 2, 700); S.dibujar(c, 300, 760, 1.0, { ...OBRERO[0], t, cara: 'miedo', mira: .8, manoD: [120, -200], codoD: 1 });
    const fy = 900 + Math.sin(t * 2.2) * 22; bob(700, fy + 220, 1.35, { cara: 'miedo', manoD: [90, -260], manoT: [-90, -260], codoD: 1, codoT: -1, inclina: Math.sin(t * 3) * .2 });
    for (let i = 0; i < 4; i++) { c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 5; c.beginPath(); c.moveTo(640 + i * 40, fy - 120 - i * 10); c.lineTo(640 + i * 40, fy - 220 - i * 10); c.stroke(); }
    if (k != null) B('19 FELL. 0 DIED?'); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('whoosh', 0, .8); } gancho0(t, 1); return ledger0(); },
    // 220 pies: la caída de verdad y el obrero que rebota en la red
    gancho2(t, lt, d, l) { const k = lt / d; cielo(t, .3); agua(1500, t); tablero(560, 0, W); red(800, 0, W, t, k > .4 ? 60 * Math.exp(-(lt - .4 * d) * 3) * Math.abs(Math.cos((lt - .4 * d) * 9)) : 0, 540);
      const fy = k < .4 ? lerp(560, 800, ease(k / .4)) : 800 - 120 * Math.exp(-(lt - .4 * d) * 2.5) * Math.abs(Math.sin((lt - .4 * d) * 6));
      S.dibujar(c, 540, fy, 1.1, { ...OBRERO[1], t, cara: k < .4 ? 'miedo' : 'alivio', manoD: [80, -240], manoT: [-80, -240] }); if (Math.abs(k - .4) < .02) sfx('pop', t, 1);
      c.strokeStyle = '#fff'; c.lineWidth = 6; c.setLineDash([18, 14]); c.beginPath(); c.moveTo(980, 620); c.lineTo(980, 1490); c.stroke(); c.setLineDash([]); etq(860, 1050, '220 FT', ORO, 86, -.1);
      if (k > .55) R.sello(c, 540, 1050, 'ALIVE', VERDE, (k - .55) / .15, -.1, 0, 110); B('YOU\'D DIE', ROJO); return [T('HEIGHT', '~220 FT', ORO), T('NET', 'BELOW', VERDE), T('FELL', '19', ORO)]; },
    // la regla de los años 30: un muerto por millón
    regla(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a2a36'; c.fillRect(0, 0, W, H); const n = tiempoNum(k / .7, 35);
      for (let i = 0; i < n; i++) { const x = 150 + (i % 7) * 130, y = 800 + Math.floor(i / 7) * 150; c.fillStyle = '#4a8a4a'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(x - 50, y - 30, 100, 60); c.strokeRect(x - 50, y - 30, 100, 60); c.fillStyle = '#e8f0d8'; c.font = '900 30px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$1M', x, y + 2); }
      if (n > 0 && (t * 8) % 1 < .12 && k < .7) sfx('tic', t, .6); etq(540, 1620, `$${n}M = ~${n} LIVES`, ROJO, 70, 0);
      B('THE 1930s RULE', '#ffffff'); return [T('COST', `$${n}M`, ORO), T('RULE', '1 PER $1M', ROJO), T('EXPECTED', `~${n}`, ROJO)]; },
    // el ingeniero cuelga la red
    red(t, lt, d, l) { const k = lt / d; cielo(t, .4); agua(1560, t); torre(900, 1560, 1250, 1); tablero(700, 0, W); const ancho = lerp(0, W, ease(clamp(k / .6)));
      red(980, 0, ancho, t, 0); if (k < .6 && (t * 5) % 1 < .1) sfx('pop', t, .3); S.dibujar(c, 260, 700, 1.25, { ...INGENIERO, t, cara: 'orgulloso', chistera: true, gafas: true, mira: .5, manoD: [150, -120], codoD: 1 });
      S.dibujar(c, 560, 700, .9, { ...OBRERO[2], t, cara: 'esfuerzo', manoD: [70, 60], manoT: [-60, 60], agacha: .5 }); etq(760, 1230, 'SAFETY NET', ORO, 70, -.05);
      B('$35 MILLION BRIDGE', '#ffffff'); return [T('COST', '~$35M', ORO), T('NET', '~$130K', VERDE), T('IDEA', 'ENGINEER', ORO)]; },
    // el Halfway to Hell Club: 19 caídas con contador tragaperras
    club(t, lt, d, l) { const k = lt / d; cielo(t, .2); agua(1600, t); tablero(420, 0, W); red(900, 0, W, t, 30 * Math.abs(Math.sin(t * 7)), 540); const n = tiempoNum(k / .75, 19);
      for (let i = 0; i < Math.min(n, 19); i++) { const x = 90 + (i % 10) * 100, y = 880 + Math.floor(i / 10) * 70; S.dibujar(c, x, y, .45, { ...OBRERO[i % 3], t: t + i, cara: 'alivio', manoD: [40, -160] }); }
      if (n > 0 && (t * 9) % 1 < .14 && k < .75) sfx('tic', t, .7); etq(540, 1300, `${n} / 19`, ORO, 120, 0);
      if (k > .5) R.sello(c, 540, 650, 'HALFWAY TO HELL CLUB', ROJO, (k - .5) / .15, -.06, 0, 64); B('THE CLUB', ORO); return [T('MEMBERS', String(n), ORO), T('DIED', '0', VERDE), T('CLUB', 'OPEN', ORO)]; },
    // Bob quiere entrar y salta
    bob(t, lt, d, l) { const k = lt / d; cielo(t, .3); agua(1560, t); tablero(1000, 0, W); red(1300, 0, W, t, 0);
      if (k < .55) { bob(540, 1000, 1.4, { cara: 'pillo', mira: 0, manoD: [120, -280], codoD: 1, salto: Math.abs(Math.sin(t * 6)) * 10 }); etq(820, 700, 'ME NEXT!', ORO, 60, .08); }
      else { const q = (k - .55) / .45; bob(540, lerp(1000, 1300, ease(q)) - Math.sin(q * Math.PI) * 160, 1.4, { cara: 'contento', manoD: [100, -280], manoT: [-100, -280], inclina: q * .6 }); if (q < .05) sfx('whoosh', t, .8); }
      B('ON PURPOSE', ROJO); return [T('BOB', k < .55 ? 'READY' : 'JUMPING', ROJO), T('CLUB', 'WANTS IN', ORO), T('PLAN', 'BAD', ROJO)]; },
    // rebota cada vez más alto y se sale de la red
    bob2(t, lt, d, l) { const k = lt / d; cielo(t, .3); agua(1560, t); tablero(640, 0, W); const b = clamp(k / .55), fase = b * 3, n = Math.floor(fase), q = fase - n;
      red(1060, 0, W, t, q < .15 && n < 3 ? 60 : 0, 540); let x = 540, y;
      if (b < 1) { const alto = [260, 420, 640][Math.min(2, n)]; y = 1060 - Math.sin(q * Math.PI) * alto; if (n === 2) x = 540 + q * 520; if (q < .05) sfx('pop', t, .8 + n * .2); }
      if (b < 1) { bob(x, y, 1.3, { cara: n < 2 ? 'contento' : 'miedo', manoD: [100, -280], manoT: [-100, -280], inclina: n === 2 ? q * 1.2 : 0 }); etq(220, 820, ['HIGHER', 'HIGHER!', 'UH-OH'][Math.min(2, n)], ORO, 64, -.1); }
      else { const q2 = (k - .55) / .45; if (q2 < .03) sfx('golpe', t, 1); c.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(1000 + Math.cos(i) * 60 * clamp(q2 * 4), 1560 - Math.abs(Math.sin(i)) * 120 * clamp(q2 * 4), 18, 0, 7); c.fill(); }
        ghost(980, 1560, q2 / .6); if (q2 < .03) sfx('campana', t, .6); R.sello(c, 540, 1000, 'RIP BOB', ROJO, q2 / .15, -.08, 0, 110); }
      cierre(k, 'WOULD YOU WORK UP THERE? YES / NO ↓', 'TOMORROW: BOB VS. A LEANING TOWER');
      B('MISSED THE NET', ROJO); return [T('BOB', b < 1 ? 'BOUNCING' : 'GHOST', b < 1 ? ORO : '#c9c4ff'), T('NET', b < 1 ? 'HOLDING' : 'MISSED', ROJO), T('CLUB', 'DENIED', ROJO)]; },
    final(t, lt, d, l) { return ESC.bob2(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.4], regla: [], red: [], club: [.5], bob: [.55], bob2: [.55] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, '19 FELL.', 1, 1.1, '#ffffff'); C.grande(c, 1080, 480, '0 DIED?', 1, 1.1, ORO); c.restore();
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
