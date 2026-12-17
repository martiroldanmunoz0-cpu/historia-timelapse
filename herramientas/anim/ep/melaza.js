// Short 029 · La ola de melaza de Boston, 1919 (reglas 19-21b, voz C3).
// escenas: gancho | tanque | ola | fugas | puerto | bob | bob2 | final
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
  // ---------- reparto y decorados (nuevos: Boston, North End, 1919) ----------
  const VECINO = S.nuevo({ cuerpo: '#5a4a3a', cuello: '#e8e2d2', pelo: 'corto', colorPelo: '#3a2a1a' });
  const VECINA = S.nuevo({ cuerpo: '#6a3a5a', cuello: '#f4f1ea', pelo: 'despeinado', colorPelo: '#8a4a2a' });
  const PINTOR = S.nuevo({ cuerpo: '#e8e0d0', cuello: '#7a5a3a', cinto: '#7a5a3a', pelo: 'corto', colorPelo: '#6a4a2a' });
  const BOB = { ...S.BOB, cuerpo: '#4a5a3a', cuello: '#e8e2d2' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const MEL = '#5a2e0e', MEL2 = '#8a4a1a';
  function cielo() { const g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, '#9ab4c8'); g.addColorStop(1, '#e6ecef'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO); }
  function edificio(x, w, h, col) { c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(x, SUELO - h, w, h); c.strokeRect(x, SUELO - h, w, h);
    c.fillStyle = '#f4e6b0'; for (let yy = SUELO - h + 70; yy < SUELO - 140; yy += 130) for (let xx = x + 30; xx < x + w - 60; xx += 90) { c.fillRect(xx, yy, 50, 70); c.strokeRect(xx, yy, 50, 70); } }
  function suelo() { c.fillStyle = '#7a7470'; c.fillRect(0, SUELO, W, H - SUELO); c.strokeStyle = 'rgba(0,0,0,.15)'; c.lineWidth = 3; for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(0, SUELO + i * 55); c.lineTo(W, SUELO + i * 55); c.stroke(); } }
  // calle del North End con el tren elevado (sacudida opcional)
  function calle(t, tren = true) { cielo(); edificio(-20, 300, 700, '#9a4a32'); edificio(720, 380, 780, '#8a3e2a');
    if (tren) { c.fillStyle = '#3a3e44'; c.fillRect(0, 820, W, 36); for (let x = 60; x < W; x += 260) c.fillRect(x, 856, 22, SUELO - 856); c.strokeStyle = '#3a3e44'; c.lineWidth = 6; for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x, 820); c.lineTo(x + 30, 856); c.stroke(); } }
    suelo(); }
  // tanque de melaza: roto 0..1 abre las dos mitades; col = color de la chapa
  function tanque(x, base, s, roto = 0, col = '#7a5a3a', rotulo = true) { const w = 360 * s, h = 440 * s; c.save(); c.translate(x, base); c.strokeStyle = INK; c.lineWidth = 6;
    const parte = sx => { c.save(); c.translate(sx * w * .35 * roto, 0); c.rotate(sx * .5 * roto); const x0 = sx < 0 ? -w / 2 : 0; c.fillStyle = col; c.fillRect(x0, -h, w / 2, h); c.strokeRect(x0, -h, w / 2, h);
      c.fillStyle = '#2a1e14'; for (let yy = -h + 30; yy < 0; yy += 60) for (let xx = x0 + 20; xx < x0 + w / 2; xx += 50) { c.beginPath(); c.arc(xx, yy, 5 * s, 0, 7); c.fill(); } c.restore(); };
    parte(-1); parte(1);
    if (roto < .05) { c.fillStyle = '#5a4026'; c.beginPath(); c.ellipse(0, -h, w / 2, 36 * s, 0, 0, 7); c.fill(); c.stroke(); if (rotulo) { c.fillStyle = '#f4e6c0'; c.font = `900 ${46 * s}px Inter`; c.textAlign = 'center'; c.fillText('MOLASSES', 0, -h * .45); } }
    c.restore(); }
  // ola de melaza: frente en xf, altura h
  function ola(xf, h, t, y0 = SUELO + 60) { c.save(); c.strokeStyle = INK; c.lineWidth = 6;
    const camino = () => { c.beginPath(); c.moveTo(-60, H); c.lineTo(-60, y0 - h * .5);
      for (let x = -60; x < xf - 220; x += 40) c.lineTo(x, y0 - lerp(.5, .85, clamp((x + 60) / (xf + 160))) * h - Math.sin(x * .02 + t * 3) * 15);
      c.quadraticCurveTo(xf - 100, y0 - h * 1.02, xf + 20, y0 - h * .98); c.quadraticCurveTo(xf + 130, y0 - h * .9, xf + 95, y0 - h * .66); c.quadraticCurveTo(xf + 45, y0 - h * .6, xf + 25, y0 - h * .72);
      c.quadraticCurveTo(xf - 20, y0 - h * .4, xf + 60, y0 - h * .15); c.quadraticCurveTo(xf + 110, y0, xf + 170, y0 + 40); c.lineTo(xf + 170, H); c.closePath(); };
    const g = c.createLinearGradient(0, y0 - h, 0, y0); g.addColorStop(0, MEL2); g.addColorStop(1, MEL); c.fillStyle = g; camino(); c.fill(); c.stroke();
    c.save(); camino(); c.clip(); c.strokeStyle = 'rgba(255,215,160,.45)'; c.lineWidth = 10; for (let i = 0; i < 4; i++) { const yy = y0 - h * (.55 - i * .14); c.beginPath(); c.moveTo(-60, yy + h * .1); c.quadraticCurveTo(xf * .5, yy - 20 + Math.sin(t * 2 + i) * 15, xf + 40, yy - h * .2); c.stroke(); } c.restore();
    c.fillStyle = MEL2; for (let i = 0; i < 6; i++) { const q = ((t * 1.5 + i / 6) % 1); c.beginPath(); c.arc(xf + 100 + i * 14 + q * 60, y0 - h * .7 + q * q * h * .6, 12 - i, 0, 7); c.fill(); c.stroke(); }
    c.restore(); }
  function gorro(x, y, s, t) { c.save(); c.translate(x, y + Math.sin(t * 3) * 6); c.rotate(Math.sin(t * 2) * .2); c.fillStyle = '#d8282d'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 50 * s, Math.PI, 0); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -52 * s, 14 * s, 0, 7); c.fill(); c.stroke(); c.restore(); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('puerto')) - .1], [ini(esc('bob')) + .15, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: ola marrón gigante en la calle, vecinos huyendo; sello ~35 MPH ----------
  const ledger0 = () => [T('WHERE', 'BOSTON'), T('YEAR', '1919'), T('WAVE', 'SYRUP', ROJO)];
  const gancho0 = (t, k = 1) => { calle(t); ola(Math.min(430, 360 + t * 30), 760, t);
    S.dibujar(c, 700, SUELO + 140, 1.9, { ...VECINO, t, cara: 'miedo', mira: -.7, anda: t * 9, inclina: .15 }); S.dibujar(c, 920, SUELO + 140, 1.8, { ...VECINA, t: t + 1, cara: 'miedo', mira: -.6, anda: t * 9 + 1, inclina: .15 });
    if (k != null) R.sello(c, 770, 650, '~35 MPH', ROJO, k, -.1, 0, 100); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('rio', 0, .9, 2.5); sfx('gritos', 0, .5); } gancho0(t, .1 + lt / .5); big('BOSTON, 1919', TX, 1.15, '#ffffff'); return ledger0(); },
    // frase 2: el tanque revienta
    tanque(t, lt, d, l) { const k = lt / d, r = clamp((k - .35) / .2); cielo(); suelo(); c.save(); if (k < .35) c.translate(Math.sin(t * 60) * 4 * k / .35, 0);
      if (r > 0) { c.fillStyle = MEL; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(540, SUELO + 80, 200 + r * 700, 60 + r * 220, 0, 0, 7); c.fill(); c.stroke(); }
      tanque(540, SUELO + 60, 1.5, r); c.restore();
      if (r > 0 && r < 1) { c.fillStyle = INK; for (let i = 0; i < 10; i++) { const a = i * .63, q = r * 600; c.beginPath(); c.arc(540 + Math.cos(a) * q, 1000 - Math.abs(Math.sin(a)) * q, 9, 0, 7); c.fill(); } }
      if (Math.abs(k - .35) < .03) { sfx('boom', t, 1); sfx('derrumbe', t, .8); }
      if (k > .5) etq(540, 1730, '~2.3 MILLION GALLONS', ORO, 72, -.04);
      big(k < .35 ? 'ONE GIANT TANK' : 'IT BURST', TX, 1.1, k < .35 ? '#ffffff' : ROJO); return [T('TANK', k < .35 ? 'FULL' : 'BURST', ROJO), T('SYRUP', '~2.3M GAL', ORO), T('DATE', 'JAN 15')]; },
    // ~25 pies de ola; aplasta el tren elevado
    ola(t, lt, d, l) { const k = lt / d; c.save(); if (k > .6 && k < .8) c.translate(rnd(-6, 6), rnd(-6, 6)); calle(t, k < .62);
      if (k >= .62) { c.save(); c.translate(500, 840); c.rotate(.25); c.fillStyle = '#3a3e44'; c.fillRect(-500, -20, 1100, 36); c.restore(); }
      ola(lerp(-200, 760, ease(clamp(k / .7))), 720, t); c.restore();
      S.dibujar(c, 900, SUELO + 140, 1.6, { ...VECINO, t, cara: 'miedo', mira: -.7, anda: t * 9, inclina: .15 });
      c.strokeStyle = '#fff'; c.lineWidth = 8; c.beginPath(); c.moveTo(1000, SUELO + 60); c.lineTo(1000, SUELO + 60 - 720); c.stroke(); for (const yy of [SUELO + 60, SUELO + 60 - 720]) { c.beginPath(); c.moveTo(970, yy); c.lineTo(1030, yy); c.stroke(); }
      if (Math.abs(k - .62) < .03) sfx('derrumbe', t, 1); if (k > .62) etq(560, 700, 'CRUNCH', ROJO, 90, -.08);
      R.rueda(c, 800, 1730, 25, clamp(k / .5), { prefijo: '~', etiqueta: 'FEET TALL', size: 100 });
      big('A WAVE OF SYRUP', TX, 1.05, ORO); return [T('HEIGHT', '~25 FT', ROJO), T('SPEED', '~35 MPH', ROJO), T('TRAIN', k > .62 ? 'CRUSHED' : 'OK', ROJO)]; },
    // goteaba durante años: lo pintaron de marrón
    fugas(t, lt, d, l) { const k = lt / d, p = clamp((k - .45) / .35), x = 660, base = SUELO + 60, s = 1.2, w = 360 * s, h = 440 * s; cielo(); suelo();
      tanque(x, base, s, 0, '#a4a8ac', false); c.fillStyle = MEL; for (let i = 0; i < 6; i++) { const dx = x - w / 2 + 40 + i * 65, dl = 80 + (i * 53 % 120); c.fillRect(dx, base - h + 40 + i * 30, 14, dl); c.beginPath(); c.arc(dx + 7, base - h + 40 + i * 30 + dl, 10, 0, 7); c.fill(); }
      if (p > 0) { c.fillStyle = '#7a5a3a'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(x - w / 2, base - h * p, w, h * p); c.strokeRect(x - w / 2, base - h * p, w, h * p); }
      const hy = base - h * Math.max(p, .15); S.dibujar(c, 230, SUELO + 140, 2.0, { ...PINTOR, t, cara: p > 0 ? 'contento' : 'pillo', mira: .6, manoD: [130, -230 + Math.sin(t * 6) * 20], codoD: -1 });
      c.strokeStyle = '#6a4a2a'; c.lineWidth = 10; c.beginPath(); c.moveTo(230 + 260, SUELO + 140 - 460 + Math.sin(t * 6) * 40); c.lineTo(x - w / 2, hy); c.stroke(); c.fillStyle = '#7a5a3a'; c.fillRect(x - w / 2 - 14, hy - 40, 28, 80);
      if (k < .45) etq(x, 820, 'LEAKING', ROJO, 70, .05); if (k > .8) R.sello(c, W / 2, 1730, 'FIXED?', ROJO, (k - .8) / .12, -.06, 0, 100); if (Math.abs(k - .8) < .03) sfx('rayado', t, .8);
      big('THE FIX?', TX, 1.15, ORO); return [T('LEAKS', 'YEARS', ROJO), T('FIX', p > 0 ? 'BROWN PAINT' : '…', ORO), T('REPAIRS', 'NONE', ROJO)]; },
    // 21 muertos; el puerto marrón durante meses (sin música)
    puerto(t, lt, d, l) { const k = lt / d; cielo(); c.fillStyle = MEL2; c.fillRect(0, 1080, W, H); c.strokeStyle = 'rgba(40,20,5,.35)'; c.lineWidth = 5; for (let i = 0; i < 12; i++) { const y = 1110 + i * 70, o = (t * 30 + i * 40) % 160; c.beginPath(); for (let x = -160; x < W + 160; x += 40) c.lineTo(x + o, y + Math.sin(x * .03 + t) * 6); c.stroke(); }
      c.fillStyle = '#5a3e26'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(0, 1200, 560, 50); c.strokeRect(0, 1200, 560, 50); for (let x = 40; x < 560; x += 120) c.fillRect(x, 1250, 24, 300);
      S.dibujar(c, 240, 1200, 1.4, { ...VECINO, t, cara: 'triste', mira: .5 }); S.dibujar(c, 400, 1200, 1.3, { ...VECINA, t: t + 1, cara: 'triste', mira: .5 });
      R.rueda(c, 800, 1730, 21, clamp(k / .4), { etiqueta: 'DEAD', size: 100 }); if (k > .5) etq(600, 1280, 'BROWN FOR MONTHS', '#fff', 64, -.04);
      big('THE HARBOR', TX, 1.15, '#ffffff'); return [T('DEAD', '21', ROJO), T('INJURED', '~150', ROJO), T('HARBOR', 'BROWN', ORO)]; },
    bob(t, lt, d, l) { const k = lt / d; calle(t); bob(600, SUELO + 140, 2.4, { cara: 'orgulloso', mira: -.3 });
      c.save(); c.translate(560, 820); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(-330, -70, 660, 130, 30); c.fill(); c.stroke(); c.fillStyle = INK; c.font = '900 52px Inter'; c.textAlign = 'center'; c.fillText('"SLOW AS MOLASSES"', 0, 16); c.restore();
      if (k > .6) { ola(lerp(-260, -120, (k - .6) / .4), 700, t); etq(220, 1050, '?', ROJO, 120); }
      big('BOB KNEW THE SAYING', TX, .95, ORO); return [T('BOB', 'RELAXED', ORO), T('SAYING', 'SLOW AS…'), T('WAVE', 'COMING', ROJO)]; },
    bob2(t, lt, d, l) { const k = lt / d; calle(t);
      if (k < .5) { bob(lerp(560, 640, k * 2), SUELO + 140, 2.4, { cara: 'contento', mira: .3, anda: t * 2.5 }); ola(lerp(-120, 520, k / .5), 720, t); etq(800, 1000, 'WALKING', ORO, 70, .06); return [T('BOB', 'WALKING', ORO), T('SPEED', 'SLOW'), T('WAVE', '~35 MPH', ROJO)]; }
      if (lt < d * .5 + .05) { sfx('rio', t, 1, 1.5); sfx('golpe', t, 1); } ola(W + 200, 720, t, SUELO + 60); gorro(640, SUELO - 440, 1.2, t);
      if (k > .62) { S.fantasma(c, 640, SUELO - 200, 1.5, clamp((k - .62) / .3), t); R.sello(c, W / 2, 1730, 'RIP BOB', ROJO, (k - .64) / .12, -.06, 0, 90); }
      big('BAD IDEA', TX, 1.15, ROJO); return [T('BOB', k > .62 ? 'GHOST' : 'STUCK', k > .62 ? '#c9c4ff' : ROJO), T('SAYING', 'WRONG', ROJO), T('SYRUP', 'EVERYWHERE', ORO)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); calle(t); ola(400, 760, t); S.dibujar(c, 760, SUELO + 140, 1.9, { ...VECINO, t, cara: 'miedo', mira: -.7, anda: t * 9, inclina: .15 });
      big('OUTRUN IT?', TX, 1.2, ORO); caja('COULD YOU OUTRUN IT? ↓'); return [T('WAVE', '~35 MPH', ROJO), T('YOU', 'RUNNING'), T('ODDS', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], tanque: [.35], ola: [.62], fugas: [.8], puerto: [], bob: [], bob2: [.5], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'A WAVE OF SYRUP', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'HIT BOSTON', 1, 1.0, ROJO); c.restore();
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
