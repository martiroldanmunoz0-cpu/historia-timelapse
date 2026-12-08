// Short 012: Edad de Hielo, hace ~20.000 años: sin cuevas ni árboles, casas de huesos de mamut (Mezhyrich, Kostenki 11).
// Bob protagonista y muere (aplastado por un mamut, acaba en la pared). Sin juegos de palabras. Bucle al fotograma 0.
// escenas: gancho | quiz | cueva | respuesta | anillo | bob | bob2 | final
(function () {
  const W = 1080, H = 1920, S = Stickman, C = Capa, R = Recompensas;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', ORO = R.ORO, ROJO = R.ROJO, VERDE = R.VERDE, HIELO = '#9ad8ff', TX = 430, SUELO = 1420, HUESO = '#efe6cf';

  const BOB = { ...S.BOB, cuerpo: '#9a7a52', cuello: '#7a5a3a' };
  const GENTE = [0, 1, 2].map(i => S.nuevo({ cuerpo: ['#8a6a4a', '#7a5a3a', '#a07a50'][i], cuello: '#5a3a24', pelo: ['despeinado', 'lado', 'despeinado'][i], colorPelo: ['#3a2414', '#5a3a20', '#2a1a10'][i], barba: i !== 1 ? '#3a2414' : undefined }));

  let TL = null; const SFX = [], vistos = new Set(); window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  const ini = l => l.inicio - .05, esc = n => TL.lineas.find(l => l.escena === n);
  window.setTimeline = tl => { TL = tl;
    R.musica(sfx, [[0, esc('quiz').fin + .15], [ini(esc('cueva')), ini(esc('respuesta')) - .2], [ini(esc('respuesta')) + .15, ini(esc('bob2'))], [ini(esc('final')), tl.total + .2]]);
    sfx('lluvia', 0, .12, tl.total); };
  const T = (k, v, color) => ({ k, v, color });
  const etiqueta = (x, y, txt, col = '#fff', sz = 50, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.font = `900 ${sz}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = sz / 5; c.strokeStyle = INK; c.strokeText(txt, 0, 0); c.fillStyle = col; c.fillText(txt, 0, 0); c.restore(); };

  // ---------- paisaje: tundra helada ----------
  function tundra(t, o = {}) { const noche = o.noche || 0;
    const g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, noche ? '#0c1430' : '#b8cfe0'); g.addColorStop(1, noche ? '#2a3a5a' : '#e8f0f4'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO);
    if (noche) { for (let i = 0; i < 50; i++) { c.fillStyle = `rgba(255,255,255,${.4 + .5 * rnd(i)})`; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * 700, 3, 3); }
      c.save(); c.globalAlpha = .35; for (let i = 0; i < 3; i++) { c.strokeStyle = ['#5effa0', '#5ec8ff', '#a05eff'][i]; c.lineWidth = 40; c.beginPath(); for (let x = 0; x <= W; x += 40) { const y = 560 + i * 50 + Math.sin(x / 140 + t * .8 + i) * 40; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.restore(); }
    // montañas y glaciar
    c.fillStyle = noche ? '#3a4a6a' : '#9ab0c4'; c.beginPath(); c.moveTo(0, 1050); [[140, 880], [300, 990], [470, 820], [650, 980], [820, 860], [1080, 1000]].forEach(p => c.lineTo(...p)); c.lineTo(W, 1100); c.lineTo(0, 1100); c.fill();
    c.fillStyle = noche ? '#5a6a8a' : '#f4f8fb'; [[140, 880], [470, 820], [820, 860]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x - 50, y + 50); c.lineTo(x, y); c.lineTo(x + 50, y + 50); c.fill(); });
    c.fillStyle = noche ? '#cfd8e8' : '#f6fafc'; c.fillRect(0, 1080, W, SUELO - 1080); c.fillStyle = noche ? '#dfe6f0' : '#ffffff'; c.fillRect(0, SUELO, W, H - SUELO);
    c.fillStyle = 'rgba(150,170,190,.25)'; for (let i = 0; i < 30; i++) { c.beginPath(); c.ellipse((i * 157) % W, SUELO + 40 + ((i * 89) % (H - SUELO - 60)), 70, 12, 0, 0, 7); c.fill(); }
    // matas de hierba seca
    c.strokeStyle = '#a89060'; c.lineWidth = 4; for (let i = 0; i < 14; i++) { const x = rnd(i + 9) * W, y = 1120 + rnd(i + 3) * 280; for (let j = -2; j <= 2; j++) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + j * 8 + Math.sin(t * 2 + i) * 4, y - 30); c.stroke(); } }
    if (o.nieve !== 0) nieve(t, o.nieve || .7); }
  function nieve(t, a = .7) { c.fillStyle = `rgba(255,255,255,${a})`; for (let i = 0; i < 90; i++) { const x = (rnd(i) * W + t * (40 + rnd(i + 5) * 60) + Math.sin(t + i) * 20) % W, y = (rnd(i + 2) * H + t * (120 + rnd(i + 7) * 120)) % H; c.beginPath(); c.arc(x, y, 3 + rnd(i + 1) * 4, 0, 7); c.fill(); } }

  // ---------- el mamut ----------
  function mamut(x, y, s, t, o = {}) { const d = o.dir || 1, an = o.anda || 0, col = o.col || '#6b4a2e', osc = '#4a321e';
    c.save(); c.translate(x, y - (o.alza || 0) * s); c.scale(s * d, s); if (o.rot) c.rotate(o.rot); c.lineJoin = 'round';
    const pata = (px, fase, delante) => { const sw = Math.sin(an * 6 + fase) * 18 * (an ? 1 : 0); c.fillStyle = delante ? col : osc; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(px - 30 + sw, -190, 62, 190, 16); c.fill(); c.stroke(); };
    pata(-150, Math.PI, false); pata(120, 0, false);
    c.strokeStyle = INK; c.lineWidth = 6; c.fillStyle = osc; c.beginPath(); c.moveTo(-235, -300); c.quadraticCurveTo(-290, -250 + Math.sin(t * 4) * 10, -270, -200); c.stroke(); // cola
    c.fillStyle = col; c.beginPath(); c.ellipse(0, -300, 240, 175, 0, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = osc; c.lineWidth = 5; for (let i = 0; i < 16; i++) { const hx = -210 + i * 28; c.beginPath(); c.moveTo(hx, -170 - Math.abs(Math.sin(i)) * 30); c.lineTo(hx + 4 + Math.sin(t * 3 + i) * 4, -130 + (i % 3) * 8); c.stroke(); }
    pata(-90, 0, true); pata(170, Math.PI, true);
    // cabeza y joroba
    c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(215, -390, 125, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(185, -490, 72, Math.PI, 0); c.fill(); c.stroke();
    c.fillStyle = osc; c.beginPath(); c.ellipse(130, -380, 45, 70, -.2, 0, 7); c.fill(); c.stroke(); // oreja
    // trompa
    const sw = o.trompa ?? Math.sin(t * 1.6) * 30; c.strokeStyle = INK; c.lineWidth = 58; c.lineCap = 'round'; c.beginPath(); c.moveTo(300, -360); c.quadraticCurveTo(360, -200, 320 + sw, -70 + (o.trompaArriba || 0)); c.stroke();
    c.strokeStyle = col; c.lineWidth = 46; c.stroke();
    // colmillos
    if (!o.sinColmillo) { c.strokeStyle = INK; c.lineWidth = 28; c.beginPath(); c.moveTo(280, -300); c.quadraticCurveTo(440, -160, 450, -330); c.stroke(); c.strokeStyle = HUESO; c.lineWidth = 18; c.stroke(); }
    // ojo
    const ojo = o.ojo || 'normal'; c.fillStyle = INK;
    if (ojo === 'cerrado') { c.lineWidth = 6; c.strokeStyle = INK; c.lineCap = 'round'; c.beginPath(); c.arc(250, -415, 14, .2, Math.PI - .2); c.stroke(); }
    else { c.fillStyle = '#fff'; c.beginPath(); c.arc(250, -415, ojo === 'enfadado' ? 20 : 15, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(255, -413, ojo === 'enfadado' ? 9 : 8, 0, 7); c.fill();
      if (ojo === 'enfadado') { c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(215, -460); c.lineTo(285, -432); c.stroke(); } }
    c.restore(); }

  // ---------- la choza de huesos (k 0..1 = cuánto está construida) ----------
  function craneo(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = HUESO; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(0, -40, 58, 46, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#3a3028'; c.beginPath(); c.ellipse(-20, -48, 11, 14, 0, 0, 7); c.ellipse(20, -48, 11, 14, 0, 0, 7); c.fill(); c.fillStyle = HUESO; c.beginPath(); c.roundRect(-16, -12, 32, 26, 8); c.fill(); c.stroke(); c.restore(); }
  function mandibula(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(-30, -22); c.lineTo(0, 18); c.lineTo(30, -22); c.stroke(); c.strokeStyle = HUESO; c.lineWidth = 9; c.stroke(); c.restore(); }
  function choza(x, y, s, k, t, o = {}) { c.save(); c.translate(x, y); c.scale(s, s);
    const R0 = 230, Hc = 300, f = n => clamp((k - n[0]) / (n[1] - n[0]));
    // techo de pieles (al final)
    const kt = f([.78, .95]); if (kt > 0) { c.save(); c.globalAlpha = kt; c.fillStyle = '#8a6040'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.ellipse(0, -Hc + 20, R0 + 10, 190, 0, Math.PI, 0); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(40,20,10,.35)'; c.lineWidth = 4; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 60, -Hc + 20); c.quadraticCurveTo(i * 40, -Hc - 80, 0, -Hc - 160); c.stroke(); } c.restore(); }
    // muro: filas de mandíbulas en espiga
    const filas = Math.floor(f([.18, .78]) * 6); for (let r = 0; r < filas; r++) { const yy = -80 - r * 42, ww = R0 - r * 10; for (let xx = -ww + 30; xx <= ww - 30; xx += 52) mandibula(xx, yy, .9, (r % 2 ? .35 : -.35)); }
    if (o.bobPared) { S.aplastado(c, 60, -215, 1.5, BOB); }
    // cráneos en la base
    const kc = f([.02, .2]); for (let i = 0; i < 7; i++) if (kc > i / 7) craneo(-R0 + 10 + i * ((R0 * 2 - 20) / 6), 0, .95);
    // arco de colmillos en la puerta
    const ka = f([.6, .8]); if (ka > 0) { c.save(); c.globalAlpha = ka; c.fillStyle = o.fuego ? '#ffb050' : '#2a1e16'; c.beginPath(); c.ellipse(0, -10, 70, 120, 0, Math.PI, 0); c.fill();
      c.strokeStyle = INK; c.lineWidth = 30; c.lineCap = 'round'; c.beginPath(); c.moveTo(-80, 0); c.quadraticCurveTo(-90, -210, 10, -170); c.moveTo(80, 0); c.quadraticCurveTo(90, -210, -10, -170); c.stroke();
      c.strokeStyle = HUESO; c.lineWidth = 19; c.stroke(); c.restore(); }
    if (kt >= 1) for (let i = 0; i < 4; i++) { const ff = (t * .35 + i / 4) % 1; c.fillStyle = `rgba(200,200,210,${.55 * (1 - ff)})`; c.beginPath(); c.arc(Math.sin(i + t) * 20, -Hc - 170 - ff * 260, 26 + ff * 40, 0, 7); c.fill(); }
    c.restore(); }
  function tiritar(x, y, s, t, extra = {}) { S.dibujar(c, x + Math.sin(t * 45) * 4, y, s, { ...BOB, t, cara: 'miedo', manoD: [18, -175], manoT: [-18, -175], codoD: 1, codoT: -1, ...extra });
    for (let i = 0; i < 2; i++) { const f = (t * .9 + i / 2) % 1; c.fillStyle = `rgba(255,255,255,${.7 * (1 - f)})`; c.beginPath(); c.arc(x + 50 * s + f * 60, y - 200 * s - f * 30, 14 + f * 26, 0, 7); c.fill(); } }

  const ledger0 = () => [T('WHEN', '~20,000 YRS AGO'), T('WHERE', 'E. EUROPE'), T('HOME', '???', ORO)];
  const gancho0 = (t) => { tundra(t, { nieve: .85 }); mamut(820 - ((t * 25) % 300), 1160, .34, t, { dir: -1, anda: t }); mamut(1000 - ((t * 25) % 300), 1190, .28, t + 2, { dir: -1, anda: t + 1 });
    tiritar(430, SUELO, 1.6, t); c.strokeStyle = ORO; c.lineWidth = 6; c.setLineDash([18, 12]); c.beginPath(); c.moveTo(640, SUELO); c.lineTo(640, 1180); c.lineTo(790, 1060); c.lineTo(940, 1180); c.lineTo(940, SUELO); c.stroke(); c.setLineDash([]); etiqueta(790, 1240, '?', ORO, 120 + 8 * Math.sin(t * 6));
    C.grande(c, W, TX - 50, 'ICE AGE', 1, .9, '#ffffff'); C.grande(c, W, TX + 60, 'NO CAVE. NO WOOD.', 1, .9 + .03 * Math.sin(t * 6), HIELO); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); } gancho0(t);
      if (lt > d * .45) R.sello(c, 540, 1650, 'BUILD A HOUSE?', ORO, (lt - d * .45) / .35, -.08, 0, 70); return ledger0(); },
    quiz(t, lt, d, l) { enCapa(() => gancho0(t)); c.filter = 'blur(7px) brightness(.45)'; c.drawImage(oc, 0, 0); c.filter = 'none';
      C.grande(c, W, TX, 'BUILD IT FROM…?', 1, .85, ORO);
      R.quiz(c, W, [['A', 'ICE BLOCKS'], ['B', 'MAMMOTH BONES'], ['C', 'SEASHELLS']], t - l.inicio, t - (l.fin + .2), (s, v) => sfx(s, t, v));
      return [T('WHEN', '~20,000 YRS AGO'), T('WHERE', 'E. EUROPE'), T('BUILT FROM', '???', ORO)]; },
    cueva(t, lt, d, l) { const k = lt / d;
      if (k < .45) { c.fillStyle = '#7a7a84'; c.fillRect(0, 0, W, H); c.fillStyle = '#6a6a74'; for (let i = 0; i < 14; i++) { c.beginPath(); c.ellipse(rnd(i) * W, rnd(i + 3) * 1400, 160, 90, rnd(i + 1) * 3, 0, 7); c.fill(); }
        c.fillStyle = '#0c0c12'; c.beginPath(); c.moveTo(220, SUELO); c.quadraticCurveTo(200, 700, 540, 640); c.quadraticCurveTo(880, 700, 860, SUELO); c.fill();
        for (let i = 0; i < 5; i++) { const f = (t * .8 + i / 5) % 1; c.fillStyle = HIELO; c.beginPath(); c.arc(320 + i * 110, 700 + f * 600, 7, 0, 7); c.fill(); }
        c.fillStyle = '#e8eef2'; c.fillRect(0, SUELO, W, H - SUELO); S.dibujar(c, 230, SUELO, 1.5, { ...BOB, t, cara: 'miedo', inclina: .2, mira: .8, manoD: [70, -150] });
        const bx = 600 + Math.sin(t * 5) * 120, by = 900 + Math.sin(t * 9) * 40; c.fillStyle = INK; c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(bx - 40, by - 40 * Math.abs(Math.sin(t * 20)), bx - 80, by); c.quadraticCurveTo(bx - 40, by + 10, bx, by + 14); c.quadraticCurveTo(bx + 40, by + 10, bx + 80, by); c.quadraticCurveTo(bx + 40, by - 40 * Math.abs(Math.sin(t * 20)), bx, by); c.fill();
        etiqueta(540, 1000, 'DARK. WET.', '#fff', 64); R.sello(c, 540, 1640, 'RARE', ROJO, lt / .4, -.1);
        C.grande(c, W, TX, 'CAVES?', 1, 1, '#ffffff'); }
      else { tundra(t, { nieve: .9 }); c.strokeStyle = '#5a4030'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(720, 1300); c.lineTo(720, 1160); c.moveTo(720, 1210); c.lineTo(680, 1170); c.moveTo(720, 1190); c.lineTo(760, 1150); c.stroke();
        S.dibujar(c, 380, SUELO, 1.5, { ...BOB, t, cara: 'triste', manoD: [90, -190], manoT: [-90, -190], codoD: -1, codoT: 1 }); etiqueta(720, 1080, '1 TREE…', '#fff', 54);
        R.sello(c, 540, 1640, 'FROZEN GRASS', HIELO, (lt - .45 * d) / .4, .08, 0, 72);
        C.grande(c, W, TX, 'TREES? NOPE', 1, 1, '#ffffff'); }
      return [T('WHEN', '~20,000 YRS AGO'), T('CAVES', 'RARE', '#ff9a8a'), T('TREES', 'ALMOST NONE', '#ff9a8a')]; },
    respuesta(t, lt, d, l) { const k = lt / d; if (lt < .05) { sfx('ding', t, 1.3); sfx('boom', t, .5); }
      tundra(t, { nieve: .6 }); const kb = clamp((k - .05) / .85); choza(560, SUELO - 40, 1.35, kb, t);
      if (Math.floor(kb * 14) !== Math.floor(clamp((k - .05 - 1 / 30 / d) / .85) * 14)) sfx('clink', t, .6);
      // gente trayendo huesos
      [0, 1].forEach(i => { const ph = (t * .35 + i * .5) % 1, x = i ? lerp(1180, 900, ph) : lerp(-100, 200, ph); S.dibujar(c, x, SUELO + 40, 1.1, { ...GENTE[i], t, anda: t * 1.5, cara: 'esfuerzo', manoD: [50, -250], manoT: [-20, -250], codoD: -1, codoT: 1 });
        c.save(); c.translate(x + 15, SUELO + 40 - 290); c.rotate(.2); c.strokeStyle = INK; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(-70, 0); c.lineTo(70, 0); c.stroke(); c.strokeStyle = HUESO; c.lineWidth = 14; c.stroke(); c.restore(); });
      if (k < .35) { R.tarjeta(c, W, 640, 'B', 'MAMMOTH BONES', clamp(lt / .3), 'ok'); R.chispas(c, W / 2, 640, lt / .9, 30, [VERDE, '#fff', ORO]); }
      const lab = (kk, x, y, txt) => { if (kb > kk) { const a = clamp((kb - kk) / .08); c.save(); c.globalAlpha = a; etiqueta(x, y, txt, ORO, 46); c.restore(); if (kb - kk < .03) sfx('pop', t, .8); } };
      lab(.2, 300, 1290, 'SKULLS'); lab(.5, 880, 1180, 'JAWS'); lab(.8, 560, 1180, 'TUSKS');
      C.grande(c, W, TX, k < .35 ? 'THE ANSWER: B' : 'MAMMOTH BONES!', 1, 1, VERDE);
      return [T('WHEN', '~20,000 YRS AGO'), T('BUILT FROM', 'MAMMOTH BONES', VERDE), T('ROOF', kb > .8 ? 'ANIMAL HIDES' : '…', ORO)]; },
    anillo(t, lt, d, l) { const k = lt / d; c.fillStyle = '#eef3f6'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(150,170,190,.25)'; for (let i = 0; i < 40; i++) { c.beginPath(); c.ellipse((i * 157) % W, (i * 97) % H, 70, 14, 0, 0, 7); c.fill(); }
      const cx = W / 2, cy = 1020, rr = 330, n = Math.floor(clamp(k / .7) * 60);
      for (let i = 0; i < 60; i++) { if (i >= n) break; const a = i / 60 * 6.283, x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * .9; if (i % 3 === 0) craneo(x, y + 30, .75);
        else { c.save(); c.translate(x, y); c.rotate(a + 1.57 + rnd(i) * .5); c.strokeStyle = INK; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(-40, 0); c.lineTo(40, 0); c.stroke(); c.strokeStyle = HUESO; c.lineWidth = 11; c.stroke(); c.restore(); } }
      S.dibujar(c, cx, cy + 120, .8, { ...BOB, t, cara: 'sorpresa', manoD: [60, -270], manoT: [-60, -270], codoD: -1, codoT: 1 }); etiqueta(cx, cy - 210, '~12 m WIDE', '#fff', 44);
      const r = clamp(k / .7); if (lt < .05) sfx('tics', t, .5, .7 * d); if (r >= 1 && k < .74) sfx('ding', t, 1.2);
      R.rueda(c, W / 2, 1640, 60, r, { prefijo: '~', etiqueta: 'MAMMOTHS', desde: (k - .7) * d, size: 120 });
      C.grande(c, W, TX - 50, 'ONE RING', 1, .9, '#ffffff'); C.grande(c, W, TX + 50, 'RUSSIA, ~25,000 YRS AGO', 1, .55, HIELO);
      return [T('WHERE', 'KOSTENKI, RUSSIA'), T('MAMMOTHS', r >= 1 ? '~60' : '…', ORO), T('WHEN', '~25,000 YRS AGO')]; },
    bobDibujo(t, lt, tb, muerto) { const tf = lt - tb;
      if (!muerto) { const k = lt / (esc('bob2').inicio - esc('bob').inicio); tundra(t, { nieve: .5 }); const desp = k > .6;
        mamut(400, SUELO, .95, t, { ojo: desp ? 'enfadado' : 'cerrado', trompa: desp ? -40 : undefined });
        const tira = Math.sin(t * 14) * 8; c.strokeStyle = '#a08050'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(827, 1107); c.quadraticCurveTo(850, 1150, 872 + tira * .3, 1168 + tira); c.stroke(); S.dibujar(c, 925 + tira * .3, SUELO, 1.2, { ...BOB, dir: -1, t, cara: desp ? 'miedo' : 'esfuerzo', inclina: -.3, manoD: [118, -262 + tira], manoT: [98, -250 + tira], codoD: 1, codoT: 1 });
        if (!desp) etiqueta(800, 960, 'PULL!', '#fff', 56, .1); else { etiqueta(660, 760, '!', ROJO, 140 + 10 * Math.sin(t * 12)); if (k < .64) sfx('rayado', t, .7); }
        C.grande(c, W, TX, desp ? "IT'S AWAKE" : 'ONE MORE BONE…', 1, 1, desp ? '#ff9a8a' : ORO);
        return [T('BOB', 'GREEDY', ORO), T('MAMMOTH', desp ? 'AWAKE' : 'ASLEEP', desp ? '#ff9a8a' : '#c9c4ff'), T('HOME', 'BONE HUT')]; }
      if (tf < .55) { const q = clamp(tf / .55); const sh = q > .7 ? Math.sin(t * 90) * 15 : 0; c.save(); c.translate(sh, sh); tundra(t, { nieve: .5 });
        S.dibujar(c, 860, SUELO, 1.2, { ...BOB, dir: -1, t, cara: 'miedo', manoD: [60, -300], manoT: [-60, -300], codoD: -1, codoT: 1 });
        mamut(460 + q * 120, SUELO, .95, t, { ojo: 'enfadado', alza: Math.sin(q * Math.PI) * 220, rot: -Math.sin(q * Math.PI) * .25, trompaArriba: -200 }); c.restore();
        C.grande(c, W, TX, 'STOMP', 1, 1.1, '#ff9a8a'); }
      else { const q = tf - .55; tundra(t, { nieve: .5 }); choza(540, SUELO - 40, 1.35, 1, t, { bobPared: true });
        S.dibujar(c, 160, SUELO + 40, 1.1, { ...GENTE[0], t, cara: 'contento', manoD: [80, -190], codoD: -1 }); S.dibujar(c, 930, SUELO + 40, 1.1, { ...GENTE[2], t, dir: -1, cara: 'pillo', manoD: [70, -120] });
        const g = clamp((q - .3) / 1.6); if (g > 0) S.fantasma(c, 580, SUELO - 300, 1.2, g, t);
        R.sello(c, 540, 1660, 'NEW WALL', ROJO, (q - .35) / .35, -.08, 0, 84); if (q < .1) { c.fillStyle = `rgba(255,255,255,${1 - q / .1})`; c.fillRect(0, 0, W, H); }
        etiqueta(820, 1060, '← BOB', '#ff9a8a', 54); C.grande(c, W, TX, 'PART OF THE WALL', 1, .9, '#ff9a8a'); }
      return [T('BOB', tf < .55 ? 'RUN!' : 'WALL', '#ff9a8a'), T('MAMMOTH', 'ANGRY', '#ff9a8a'), T('HOME', 'BONE HUT')]; },
    bob(t, lt, d, l) { return ESC.bobDibujo(t, lt, 99, false); },
    bob2(t, lt, d, l) { if (Math.abs(lt - .05) < .02) sfx('subida', t, .5); if (Math.abs(lt - .45) < .02) { sfx('boom', t, 1); sfx('golpe', t, 1); sfx('temblor', t, .6, 1); } if (Math.abs(lt - .9) < .02) sfx('rayado', t, .5); return ESC.bobDibujo(t, lt, .05, true); },
    final(t, lt, d, l) { tundra(t, { noche: 1, nieve: .35 }); choza(540, SUELO - 40, 1.35, 1, t, { fuego: true });
      const fg = c.createRadialGradient(540, SUELO - 80, 10, 540, SUELO - 80, 360); fg.addColorStop(0, 'rgba(255,170,80,.35)'); fg.addColorStop(1, 'rgba(255,170,80,0)'); c.fillStyle = fg; c.fillRect(0, 900, W, 900);
      S.dibujar(c, 170, SUELO + 40, 1.1, { ...GENTE[1], t, cara: 'contento', manoD: [60, -100] }); S.dibujar(c, 920, SUELO + 40, 1.1, { ...GENTE[0], t, dir: -1, cara: 'contento' });
      C.grande(c, W, TX - 50, 'WOULD YOU', 1, .95, '#ffffff'); C.grande(c, W, TX + 70, 'LIVE HERE?', 1, 1.05 + .03 * Math.sin(t * 6), ORO);
      const p = 1 + .06 * Math.sin(t * 8); c.save(); c.translate(W / 2, 1700); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.88)'; c.beginPath(); c.roundRect(-300, -55, 600, 110, 30); c.fill(); c.strokeStyle = ORO; c.lineWidth = 5; c.stroke();
      c.fillStyle = ORO; c.font = '900 54px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('YES / NO ↓', 0, 4); c.restore();
      return [T('WHEN', '~20,000 YRS AGO'), T('HOME', 'BONE HUT', ORO), T('YOUR VOTE', '↓', VERDE)]; },
  };
  const GOLPES = { gancho: [0], cueva: [.45], respuesta: [0, .5], anillo: [.7], bob: [.6], bob2: [-.45, -.6], final: [0] };

  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => gancho0(tf)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); } gancho0(tf); return ledger0(); }
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save();
    const dib = () => { tundra(1, { nieve: .6 }); choza(540, SUELO - 40, 1.35, 1, 1); mamut(880, SUELO + 60, .45, 1, { dir: -1 }); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(0, -700); c.scale(1.2, 1.2); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-200, 0); C.grande(c, 1080, v ? 120 : 330, 'A HOUSE MADE OF', 1, v ? .8 : .85, '#ffffff'); C.grande(c, 1080, v ? 230 : 460, 'MAMMOTH BONES', 1, v ? .9 : 1, ORO); c.restore();
    c.restore(); c = prev; };

  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    const L = TL.lineas; let i = 0; for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx) * (1 + .06 * clamp(lt / d)); c.save(); if (z > 1.001) { c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45); }
    const v0 = L[L.length - 1].fin + .35;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.gancho)(t, lt, d, l);
    c.restore();
    if (l.escena === 'cueva') R.chip(c, W, t, 'A?  B?  C?', false); else if (['anillo', 'bob', 'bob2'].includes(l.escena)) R.chip(c, W, t, 'B ✓ BONES', true);
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .4); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(\d{4}|…)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, null, { pop: true });
  };
  window.__ready = true;
})();
