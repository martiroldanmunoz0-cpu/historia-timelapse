// Short 042 · Presa Hoover: la primera y la última muerte, el mismo día (1922 / 1935) · sistema de ganchos 17-12-2026: Bob colgado de la pared sin casco en el fotograma 0.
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
  // escenas: gancho | gancho2 | padre | hijo | medio | colgados | cascos | bob | bob2 (+ final)
  const ROCA = '#b86a3a', ROCA2 = '#8a4a2a', RIO = '#3a7a8a', HORM = '#d8d4c8';
  const PADRE = S.nuevo({ cuerpo: '#6a5a3a', cuello: '#e8e2d2', gorra: '#5a4a2a', pelo: 'corto', colorPelo: '#6a6a6a', barba: '#7a7a7a' });
  const HIJO = S.nuevo({ cuerpo: '#3a5a7a', cuello: '#e8e2d2', gorra: '#2a2a2a', pelo: 'corto', colorPelo: '#3a2a1a' });
  const ESCALADOR = [S.nuevo({ cuerpo: '#5a6a8a', cuello: '#e8e2d2', gorra: '#1a1a1a', pelo: 'corto', colorPelo: '#2a1a10', pantalon: true }), S.nuevo({ cuerpo: '#8a6a4a', cuello: '#e8e2d2', gorra: '#1a1a1a', pelo: 'despeinado', colorPelo: '#6a4a2a', pantalon: true })];
  const BOB = { ...S.BOB, cuerpo: '#7a6a4a', cuello: '#e8e2d2', pantalon: true };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  function canon(t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f0b87a'); g.addColorStop(1, '#e8d8b0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = ROCA; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(420, 0); c.lineTo(380, 500); c.lineTo(440, 1000); c.lineTo(360, 1600); c.lineTo(0, H); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(W, 0); c.lineTo(760, 0); c.lineTo(800, 600); c.lineTo(720, 1200); c.lineTo(800, 1600); c.lineTo(W, H); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = ROCA2; c.lineWidth = 5; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(rnd(i) * 360, i * 160); c.lineTo(rnd(i) * 360 + 80, i * 160 + 40); c.stroke(); c.beginPath(); c.moveTo(800 + rnd(i + 9) * 260, i * 160 + 70); c.lineTo(860 + rnd(i + 9) * 260, i * 160 + 110); c.stroke(); } }
  function cuerda(x, y0, y1) { c.strokeStyle = '#c8a870'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke(); }
  function piedra(x, y, r) { c.fillStyle = '#7a5a4a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, rr = r * (.8 + .3 * rnd(i + r)); c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fill(); c.stroke(); }
  function hoja(x, y, s, dia, anio, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#f8f4ea'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-120, -150, 240, 300); c.strokeRect(-120, -150, 240, 300); c.fillStyle = ROJO; c.fillRect(-120, -150, 240, 70); c.strokeRect(-120, -150, 240, 70);
    c.fillStyle = '#fff'; c.font = '900 44px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('DEC', 0, -114); c.fillStyle = INK; c.font = '900 120px Inter'; c.fillText(String(dia), 0, 10); if (anio) { c.font = '800 40px Inter'; c.fillText(anio, 0, 110); } c.restore(); }
  function presa(t, k = .6) { c.fillStyle = HORM; c.strokeStyle = INK; c.lineWidth = 6; const top = lerp(1700, 900, k); c.beginPath(); c.moveTo(380, H); c.lineTo(440, top); c.lineTo(740, top); c.lineTo(800, H); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(0,0,0,.2)'; c.lineWidth = 3; for (let y = top + 60; y < H; y += 60) { c.beginPath(); c.moveTo(400, y); c.lineTo(780, y); c.stroke(); } }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) - .15]]); };

  // ---------- fotograma 0: Bob colgado de la pared del cañón sin casco, piedra cayendo; hoja DEC 20 ----------
  const ledger0 = () => [T('DATE', 'DEC 20', ROJO), T('DEATHS', 'FIRST+LAST', ORO), T('BOB', 'NO HAT', ROJO)];
  const gancho0 = (t, k = 1) => { canon(t); presa(t); hoja(880, 760, .9, 20, null, .08); cuerda(330, 0, 1080); bob(330, 1280, 1.2, { cara: 'contento', mira: .6, manoD: [30, -380], manoT: [-20, -380], codoD: 1 });
    const py = 560 + ((t * 260) % 380); piedra(345, py, 46); flecha(470, py - 40, 380, py + 40, ROJO); if (k != null) B('SAME DATE. WHY?', '#ffffff'); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('derrumbe', 0, .5); } gancho0(t); return ledger0(); },
    // padre e hijo, mismo día
    gancho2(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a2a34'; c.fillRect(0, 0, W, H); hoja(300, 900, 1.15, 20, '1922', -.06); if (k > .35) { hoja(780, 900, 1.15, 20, '1935', .06); if (k < .38) sfx('golpe', t, 1); }
      S.dibujar(c, 300, 1450, 1.0, { ...PADRE, t, cara: 'serio' }); if (k > .35) S.dibujar(c, 780, 1450, 1.0, { ...HIJO, t, cara: 'serio', dir: -1 }); etq(540, 1650, '13 YEARS APART', ORO, 64, 0);
      B('FATHER & SON', '#ffffff'); return [T('FIRST', '1922', ORO), T('LAST', k > .35 ? '1935' : '?', ORO), T('DATE', 'SAME', ROJO)]; },
    // 1922: el padre, explorando el río
    padre(t, lt, d, l) { const k = lt / d; canon(t); c.fillStyle = RIO; c.fillRect(0, 1250, W, H); for (let i = 0; i < 10; i++) { c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; const x = (i * 130 + t * 200) % W; c.beginPath(); c.moveTo(x, 1300 + i * 30); c.lineTo(x + 60, 1300 + i * 30); c.stroke(); }
      const inc = k > .55 ? Math.min(1.2, (k - .55) * 5) : Math.sin(t * 3) * .06; c.save(); c.translate(560, 1300); c.rotate(inc); c.fillStyle = '#8a5a2a'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-160, 0); c.lineTo(160, 0); c.lineTo(120, 60); c.lineTo(-120, 60); c.closePath(); c.fill(); c.stroke();
      S.dibujar(c, 0, 0, 1.1, { ...PADRE, t, cara: k > .55 ? 'miedo' : 'serio', mira: .5, manoD: [120, -240], codoD: 1 }); c.restore(); if (Math.abs(k - .55) < .02) sfx('rio', t, 1); etq(540, 1680, '1922', ORO, 100, 0);
      B('THE FIRST', '#ffffff'); return [T('DATE', 'DEC 20', ROJO), T('YEAR', '1922', ORO), T('JOB', 'SURVEYOR', ORO)]; },
    // 1935: el hijo, desde la torre
    hijo(t, lt, d, l) { const k = lt / d; canon(t); presa(t, 1); c.fillStyle = HORM; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(800, 760, 160, 1100); c.strokeRect(800, 760, 160, 1100); for (let y = 820; y < 1800; y += 90) { c.strokeRect(820, y, 120, 40); }
      if (k > .5) { const q = ease((k - .5) / .5); c.save(); c.translate(880, lerp(740, 1500, q)); c.rotate(q * 8); c.fillStyle = '#2a2a2a'; c.beginPath(); c.ellipse(0, 0, 40, 16, 0, 0, 7); c.fill(); c.restore(); if (k < .53) sfx('whoosh', t, .6); } else S.dibujar(c, 880, 760, .8, { ...HIJO, t, cara: 'neutral', mira: -.5 });
      etq(400, 1680, '1935', ORO, 100, 0); B('THE LAST', '#ffffff'); return [T('DATE', 'DEC 20', ROJO), T('YEAR', '1935', ORO), T('PLACE', 'TOWER', ORO)]; },
    // en medio: ~100
    medio(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a2a34'; c.fillRect(0, 0, W, H); const n = tiempoNum(k / .7, 96);
      for (let i = 0; i < n; i++) { const x = 110 + (i % 12) * 78, y = 760 + Math.floor(i / 12) * 72; c.fillStyle = '#e8c020'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, 34, 22, 0, Math.PI, 0); c.fill(); c.stroke(); c.fillRect(x - 42, y - 2, 84, 8); }
      if ((t * 9) % 1 < .14 && k < .7) sfx('tic', t, .5); etq(540, 600, `~${n}`, ORO, 110, 0); etq(540, 1650, 'BURIED IN CONCRETE: 0 (MYTH)', VERDE, 46, 0);
      B('IN BETWEEN', '#ffffff'); return [T('OFFICIAL', '96', ORO), T('YEARS', '1931-35', ORO), T('IN CONCRETE', '0', VERDE)]; },
    // los high scalers colgados
    colgados(t, lt, d, l) { const k = lt / d; canon(t); for (let i = 0; i < 3; i++) { const x = [250, 330, 870][i], y = 700 + i * 300 + Math.sin(t * 2 + i) * 20; cuerda(x, 0, y - 320); S.dibujar(c, x, y, .9, { ...ESCALADOR[i % 2], t: t + i, cara: 'esfuerzo', manoD: [i === 2 ? -80 : 80, -150], prop: 'martillo', codoD: 1, dir: i === 2 ? -1 : 1 }); }
      for (let i = 0; i < 4; i++) piedra(300 + i * 160, (t * 600 + i * 400) % H, 22); if ((t * 2) % 1 < .07) sfx('boom', t, .4); B('THE DEADLIEST JOB', ROJO); return [T('JOB', 'HIGH SCALER', ORO), T('ROCKS', 'FALLING', ROJO), T('DEAD 1931-35', '~96', ROJO)]; },
    // la gorra en alquitrán = casco
    cascos(t, lt, d, l) { const k = lt / d; c.fillStyle = '#e8d8b0'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2a2a'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(620, 1150, 260, 260); c.strokeRect(620, 1150, 260, 260); etq(750, 1300, 'TAR', '#ffffff', 70, 0);
      const dentro = k > .2 && k < .5; S.dibujar(c, 360, 1460, 1.4, { ...ESCALADOR[0], gorra: k > .5 ? '#1a1a1a' : '#c8b898', t, cara: 'serio', mira: .6, manoD: dentro ? [230, -100] : [120, -320], codoD: 1 });
      if (k > .6) { const q = clamp((k - .6) / .2); piedra(360, lerp(300, 950, q), 40); if (q > .95) { etq(560, 900, 'BONK!', ORO, 90, -.1); if (q < 1) sfx('golpe', t, 1); } }
      B('THE FIRST HARD HATS', ORO); return [T('HAT', k > .5 ? 'HARD' : 'CLOTH', k > .5 ? VERDE : ROJO), T('RECIPE', 'TAR', ORO), T('HEAD', 'SAFE', VERDE)]; },
    // Bob se niega
    bob(t, lt, d, l) { const k = lt / d; canon(t); cuerda(330, 0, 1000); cuerda(820, 0, 1000); bob(330, 1300, 1.3, { cara: 'pillo', mira: .6, manoD: [-120, -200], codoD: -1 });
      S.dibujar(c, 820, 1300, 1.2, { ...ESCALADOR[1], t, cara: 'serio', mira: -.6, dir: -1, manoD: [140, -260], codoD: 1 }); c.fillStyle = '#1a1a1a'; c.beginPath(); c.ellipse(820 - 140 * 1.2 * .8, 1300 - 260 * 1.2 - 10, 40, 22, 0, Math.PI, 0); c.fill();
      etq(330, 820, 'LOOKS STUPID', ROJO, 56, -.06); B('BOB SAID NO', ROJO); return [T('BOB', 'NO HAT', ROJO), T('STYLE', 'GREAT', ORO), T('ROCKS', 'FALLING', ROJO)]; },
    // tenía razón... y le cae una piedra
    bob2(t, lt, d, l) { const k = lt / d; canon(t); cuerda(330, 0, 1000); const q = clamp(k / .4); bob(330, 1300, 1.3, { cara: q < .7 ? 'orgulloso' : 'muerto', mira: .3, inclina: q > .95 ? .4 : 0 });
      if (q < .3) etq(600, 900, 'RIGHT?', ORO, 70, .06); piedra(345, lerp(-80, 900, ease(q)), 56); if (q > .95 && q < 1) sfx('golpe', t, 1.3);
      if (k > .45) { const r = (k - .45) / .55; if (r < .04) sfx('campana', t, .6); ghost(330, 1200, r / .6); R.sello(c, 600, 1050, 'RIP BOB', ROJO, r / .15, -.08, 0, 110); }
      cierre(k, 'WOULD YOU TAKE THIS JOB? YES / NO ↓', 'SUNDAY: BOB WAKES UP ON THE TITANIC'); B('BOB WAS RIGHT', ORO);
      return [T('HATS', 'STUPID', ORO), T('BOB', k > .45 ? 'GHOST' : 'RIGHT', k > .45 ? '#c9c4ff' : ORO), T('ROCK', 'WON', ROJO)]; },
    final(t, lt, d, l) { return ESC.bob2(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.35], padre: [.55], hijo: [.5], medio: [], colgados: [], cascos: [.75], bob: [], bob2: [.4] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'FATHER & SON', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'SAME DATE', 1, 1.1, ROJO); c.restore();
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
