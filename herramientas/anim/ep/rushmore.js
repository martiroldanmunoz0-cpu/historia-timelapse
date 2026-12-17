// Short 040 · La sala secreta detrás de la cabeza de Lincoln (Hall of Records, 1938-1998) · sistema de ganchos 17-12-2026: Bob con dinamita junto a la sala en el fotograma 0.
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
  // escenas: gancho | gancho2 | idea | tunel | vacio | dentro | bob | bob2 (+ final)
  const GRANITO = '#a8a49c', GRAN2 = '#8a867e', PINO = '#2a5a3a';
  const ESCULTOR = S.nuevo({ cuerpo: '#5a4a3a', cuello: '#f4f1ea', gorra: '#6a5a4a', pelo: 'corto', colorPelo: '#a8a8a8', barba: '#a8a8a8' });
  const MINERO = [S.nuevo({ cuerpo: '#4a5a7a', cuello: '#e8e2d2', gorra: '#c8a020', pelo: 'corto', colorPelo: '#3a2a1a', pantalon: true }), S.nuevo({ cuerpo: '#6a4a3a', cuello: '#e8e2d2', gorra: '#c8a020', pelo: 'despeinado', colorPelo: '#1a1a1a', pantalon: true })];
  const GUARDA = S.nuevo({ cuerpo: '#5a6a3a', cuello: '#e8e2d2', gorra: '#7a6a3a', pelo: 'corto', colorPelo: '#3a2a1a' });
  const BOB = { ...S.BOB, cuerpo: '#4a4a5a', cuello: '#e8e2d2', pantalon: true };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  function cielo(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#6aa8e0'); g.addColorStop(1, '#d8e8f0'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  function monte(y0) { c.fillStyle = GRANITO; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-20, H); c.lineTo(-20, y0 + 200); c.lineTo(200, y0); c.lineTo(600, y0 - 60); c.lineTo(900, y0 + 40); c.lineTo(1100, y0 + 160); c.lineTo(1100, H); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = PINO; for (let i = 0; i < 14; i++) { const x = i * 80, y = 1700 + rnd(i) * 60; c.beginPath(); c.moveTo(x, y - 140); c.lineTo(x - 40, y); c.lineTo(x + 40, y); c.fill(); } }
  function cabeza(x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = GRANITO; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 0, 90, 120, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = GRAN2; c.beginPath(); c.ellipse(0, -95, 85, 35, 0, Math.PI, 0); c.fill(); for (const ex of [-34, 34]) { c.fillStyle = 'rgba(40,36,30,.5)'; c.beginPath(); c.ellipse(ex, -20, 18, 12, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(ex - 22, -38); c.lineTo(ex + 22, -38); c.stroke(); }
    c.beginPath(); c.moveTo(0, -20); c.lineTo(-12, 30); c.lineTo(8, 34); c.stroke(); c.beginPath(); c.moveTo(-26, 62); c.lineTo(26, 62); c.stroke(); if (o.barba) { c.fillStyle = GRAN2; c.beginPath(); c.ellipse(0, 92, 70, 34, 0, 0, Math.PI); c.fill(); c.stroke(); } c.restore(); }
  function cuatro(x, y, s) { cabeza(x - 330 * s, y + 30 * s, s * .95); cabeza(x - 110 * s, y - 10 * s, s); cabeza(x + 70 * s, y + 60 * s, s * .85); cabeza(x + 270 * s, y + 20 * s, s * .95, { barba: true }); }
  function sala(x, y, w, h, brillo = 0, paneles = 0) { c.fillStyle = '#3a3630'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(x, y, w, h); c.strokeRect(x, y, w, h);
    if (brillo) { const g = c.createRadialGradient(x + w / 2, y + h / 2, 10, x + w / 2, y + h / 2, w); g.addColorStop(0, `rgba(255,220,120,${.8 * brillo})`); g.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = g; c.fillRect(x, y, w, h); }
    for (let i = 0; i < paneles; i++) { const px = x + 20 + (i % 8) * (w - 40) / 8, py = y + h - 130 + Math.floor(i / 8) * 60; c.fillStyle = '#f4ecd8'; c.fillRect(px, py, (w - 40) / 8 - 8, 50); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(px, py, (w - 40) / 8 - 8, 50); } }
  function dinamita(x, y, s, t, mecha = 1) { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 3; i++) { c.fillStyle = '#c8281e'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-36 + i * 24, -80, 22, 80); c.strokeRect(-36 + i * 24, -80, 22, 80); }
    c.fillStyle = '#e8d8a8'; c.fillRect(-40, -50, 76, 16); c.strokeStyle = INK; c.beginPath(); c.moveTo(0, -80); c.quadraticCurveTo(20, -110, 10, -80 - 50 * mecha); c.stroke(); if (mecha > 0) { for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#ffd24a' : '#ff7a2a'; c.beginPath(); c.arc(10 + Math.cos(t * 20 + i) * 14, -80 - 50 * mecha + Math.sin(t * 20 + i) * 14, 5, 0, 7); c.fill(); } } c.restore(); }
  function corte(t) { cielo(t); monte(600); cuatro(380, 860, 1.05); c.save(); c.globalAlpha = .9; sala(790, 1000, 250, 300, .5 + .3 * Math.sin(t * 3)); c.restore(); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) - .15]]); };

  // ---------- fotograma 0: corte del monte con la sala que brilla detrás de Lincoln; Bob con dinamita encendida ----------
  const ledger0 = () => [T('ROOM', 'SEALED', ROJO), T('INSIDE', '?', ORO), T('BOB', 'DYNAMITE', ROJO)];
  const gancho0 = (t, k = 1) => { corte(t); flecha(990, 880, 930, 990, ORO); etq(870, 1360, 'SECRET ROOM', ORO, 50, 0);
    bob(260, 1640, 1.3, { cara: 'pillo', mira: .6, manoD: [130, -230], codoD: 1 }); dinamita(260 + 130 * 1.3 * .85, 1640 - 230 * 1.3 + 30, .9, t);
    if (k != null) B("WHAT'S IN HERE?", '#ffffff'); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('chispazo', 0, .5); } gancho0(t); return ledger0(); },
    // puerta sellada, prohibido entrar
    gancho2(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a2824'; c.fillRect(0, 0, W, H); c.fillStyle = GRAN2; c.fillRect(140, 600, 800, 1000); c.strokeStyle = INK; c.lineWidth = 8; c.strokeRect(140, 600, 800, 1000);
      c.fillStyle = '#6a665e'; c.fillRect(240, 1300, 600, 120); c.strokeRect(240, 1300, 600, 120); S.dibujar(c, 220, 1640, 1.2, { ...GUARDA, t, cara: 'serio', mira: .5, manoD: [130, -150], codoD: 1 }); etq(540, 900, 'NO ENTRY', ROJO, 110, -.04);
      if (k > .45) { const n = tiempoNum((k - .45) / .4, 16); etq(700, 1150, `${n} INSIDE`, ORO, 80, 0); if ((t * 9) % 1 < .14 && k < .85) sfx('tic', t, .6); } B('YOU NEVER GET IN', ROJO); return [T('PUBLIC', 'NO', ROJO), T('INSIDE', '16 ?', ORO), T('OPEN', 'NEVER', ROJO)]; },
    // el escultor y su idea
    idea(t, lt, d, l) { const k = lt / d; cielo(t); monte(900); cuatro(540, 1100, .7); c.fillStyle = '#2a4a8a'; c.strokeStyle = '#fff'; c.lineWidth = 4; c.fillRect(540, 560, 440, 300); c.strokeRect(540, 560, 440, 300);
      c.strokeStyle = '#e8f0ff'; c.lineWidth = 3; c.strokeRect(600, 640, 320, 160); c.font = '800 30px Inter'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText('HALL OF RECORDS', 760, 610); for (let i = 0; i < 6; i++) c.strokeRect(620 + i * 50, 700, 40, 60);
      S.dibujar(c, 280, 1500, 1.5, { ...ESCULTOR, t, cara: 'orgulloso', mira: .6, manoD: [170, -380], codoD: 1 }); B('A SECRET VAULT', ORO); return [T('IDEA', 'VAULT', ORO), T('FOR', 'AMERICA', ORO), T('WHERE', 'BEHIND LINCOLN', ORO)]; },
    // el túnel: 70 pies a dinamita
    tunel(t, lt, d, l) { const k = lt / d; c.fillStyle = GRANITO; c.fillRect(0, 0, W, H); const p = ease(clamp(k / .7)); c.fillStyle = '#2a2622'; c.fillRect(0, 900, 120 + p * 860, 360); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(-5, 900, 125 + p * 860, 360);
      S.dibujar(c, 60 + p * 860, 1255, .9, { ...MINERO[0], t, cara: 'esfuerzo', prop: 'martillo', manoD: [100, -150 + Math.sin(t * 14) * 30], codoD: 1 }); if ((t * 2) % 1 < .08) { sfx('boom', t, .5); } if ((t * 2) % 1 < .15) { c.fillStyle = 'rgba(255,200,80,.6)'; c.beginPath(); c.arc(140 + p * 860, 1080, 140, 0, 7); c.fill(); }
      const ft = Math.round(p * 70); etq(540, 1720, `${ft} FT`, ORO, 120, 0); if (k > .75) R.sello(c, 540, 700, 'MONEY: $0', ROJO, (k - .75) / .12, -.06, 0, 100);
      B('INTO THE ROCK', '#ffffff'); return [T('DEPTH', `${ft} FT`, ORO), T('YEAR', '~1938', ORO), T('MONEY', k > .75 ? 'GONE' : 'LOW', ROJO)]; },
    // 60 años vacía
    vacio(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a2622'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(220,220,220,.4)'; c.lineWidth = 2; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(1080, 300); c.lineTo(1080 - 300 * Math.cos(i * .2), 300 + 300 * Math.sin(i * .2)); c.stroke(); }
      for (let i = 0; i < 30; i++) { c.fillStyle = 'rgba(200,190,170,.3)'; c.beginPath(); c.arc((i * 137 + t * 20) % W, (i * 271 + t * 40) % H, 4, 0, 7); c.fill(); } const y = Math.round(lerp(1939, 1998, clamp(k / .85))); etq(540, 1000, String(y), ORO, 160, 0); if ((t * 10) % 1 < .12 && k < .85) sfx('tic', t, .5);
      B('NOTHING INSIDE', '#ffffff'); return [T('YEAR', String(y), ORO), T('INSIDE', 'NOTHING', ROJO), T('VISITORS', '0', ROJO)]; },
    // 1998: 16 paneles y la losa de granito
    dentro(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a2622'; c.fillRect(0, 0, W, H); const n = tiempoNum(k / .55, 16); sala(140, 700, 800, 700, .8, n); if ((t * 9) % 1 < .14 && k < .55) sfx('pop', t, .5);
      if (k > .6) { const q = ease((k - .6) / .25); c.fillStyle = '#7a766e'; c.strokeStyle = INK; c.lineWidth = 8; c.fillRect(120, lerp(200, 650, q), 840, 90); c.strokeRect(120, lerp(200, 650, q), 840, 90); etq(540, lerp(245, 695, q), '1,200 LB GRANITE', '#ffffff', 50, 0); if (q > .97 && q < 1) sfx('golpe', t, 1); }
      etq(540, 1680, 'CONSTITUTION · PRESIDENTS · HOW IT WAS CARVED', ORO, 30, 0); B('THE TIME CAPSULE', ORO); return [T('YEAR', '1998', ORO), T('PANELS', String(n), ORO), T('LID', k > .85 ? 'SEALED' : 'OPEN', k > .85 ? ROJO : VERDE)]; },
    // Bob y la dinamita
    bob(t, lt, d, l) { const k = lt / d; cielo(t); monte(900); cuatro(540, 1100, .7); etq(540, 760, '~90% CARVED WITH DYNAMITE', ORO, 46, 0);
      bob(540, 1700, 1.5, { cara: 'pillo', mira: .2, manoD: [130, -260], codoD: 1, salto: k > .5 ? Math.abs(Math.sin(t * 6)) * 10 : 0 }); if (k > .4) dinamita(540 + 130 * 1.5 * .85, 1700 - 260 * 1.5 + 30, 1.0, t); if (Math.abs(k - .4) < .02) sfx('chispazo', t, .7);
      B('BOB HAS SOME', ROJO); return [T('BOB', 'ARMED', ROJO), T('PLAN', 'BOOM', ROJO), T('PERMIT', 'NONE', ROJO)]; },
    // la puerta sigue sellada; Bob sale volando
    bob2(t, lt, d, l) { const k = lt / d; cielo(t); monte(900); cuatro(540, 1100, .7); const q = clamp(k / .25);
      if (q < 1) { bob(540, 1700, 1.5, { cara: 'miedo', manoD: [130, -260], codoD: 1 }); dinamita(540 + 130 * 1.5 * .85, 1700 - 260 * 1.5 + 30, 1.0, t, 1 - q); }
      else { const r = clamp((k - .25) / .3); if (r < .05) { sfx('boom', t, 1.3); sfx('derrumbe', t, .7); } c.fillStyle = `rgba(255,200,80,${.8 * (1 - r)})`; c.beginPath(); c.arc(540, 1500, 300 + r * 300, 0, 7); c.fill();
        if (r < 1) bob(lerp(540, 1000, r), 1700 - Math.sin(r * Math.PI) * 1300, 1.2, { cara: 'muerto', inclina: r * 6 }); etq(320, 1200, 'DOOR: STILL SEALED', VERDE, 50, -.06); }
      if (k > .55) { const r2 = (k - .55) / .45; if (r2 < .04) sfx('campana', t, .6); ghost(900, 1500, r2 / .6); R.sello(c, 540, 1000, 'RIP BOB', ROJO, r2 / .15, -.08, 0, 110); }
      cierre(k, 'WHAT WOULD YOU PUT INSIDE? ↓', 'TOMORROW: BOB VS. THE WHITE HOUSE'); B("IT DIDN'T WORK", ROJO);
      return [T('DOOR', 'SEALED', VERDE), T('BOB', k > .55 ? 'GHOST' : 'FLYING', k > .55 ? '#c9c4ff' : ROJO), T('LINCOLN', 'FINE', VERDE)]; },
    final(t, lt, d, l) { return ESC.bob2(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.45], idea: [], tunel: [.75], vacio: [], dentro: [.85], bob: [.4], bob2: [.25] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'SECRET ROOM', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'NEVER OPENED', 1, 1.0, ORO); c.restore();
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
