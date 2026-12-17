// Short 027 · La máscara del médico de la peste no es de la Peste Negra (reglas 19-21b, voz C3).
// escenas: gancho | tarde | pico | palo | ojos | bob | bob2 | final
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

  // ---------- reparto y decorados (nuevos: el médico de la peste, s. XVII) ----------
  const MEDICO = S.nuevo({ cuerpo: '#1a1a20', cuello: '#2a2a30', cinto: '#3a3a40' });
  const ENFERMO = S.nuevo({ cuerpo: '#d8d0c0', cuello: '#e8e0d0', pelo: 'despeinado', colorPelo: '#5a4a3a' });
  const BOB = { ...S.BOB, cuerpo: '#7a6a5a', cuello: '#e8e2d2' };
  const HEAD = -220, HR = 52;
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  // máscara de pico (cuero claro) + sombrero de ala ancha, sobre la cabeza de un muñeco; dir 1 = mira a la derecha
  function mascara(x, y, s, dir = 1, brillo = 0, sombrero = true) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.scale(dir, 1); c.strokeStyle = INK; c.lineWidth = r * .06;
    c.fillStyle = '#d8c8a0'; c.beginPath(); c.arc(0, 0, r * 1.05, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(r * .6, -r * .2); c.quadraticCurveTo(r * 2.6, r * .2, r * 2.9, r * 1.1); c.quadraticCurveTo(r * 1.8, r * .9, r * .6, r * .6); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(80,60,30,.5)'; c.lineWidth = r * .04; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(r * (.6 + i * .5), r * (-.05 + i * .12)); c.lineTo(r * (.6 + i * .5), r * (.62 + i * .12)); c.stroke(); }
    for (const ex of [-r * .1, r * .45]) { c.fillStyle = '#1a2a3a'; c.strokeStyle = '#8a6a3a'; c.lineWidth = r * .1; c.beginPath(); c.arc(ex, -r * .15, r * .26, 0, 7); c.fill(); c.stroke(); c.fillStyle = `rgba(255,255,255,${.5 + brillo * .5})`; c.beginPath(); c.arc(ex - r * .08, -r * .24, r * .08, 0, 7); c.fill(); }
    if (sombrero) { c.fillStyle = '#121216'; c.strokeStyle = INK; c.lineWidth = r * .06; c.beginPath(); c.ellipse(0, -r * .85, r * 1.7, r * .3, 0, 0, 7); c.fill(); c.stroke(); c.fillRect(-r * .8, -r * 1.75, r * 1.6, r * .95); c.strokeRect(-r * .8, -r * 1.75, r * 1.6, r * .95); }
    c.restore(); }
  const medico = (x, y, s, o = {}) => { S.dibujar(c, x, y, s, { ...MEDICO, t: NOW, ...o }); mascara(x, y, s, o.dir || 1, o.brillo || 0); };
  function vara(x1, y1, x2, y2) { c.strokeStyle = '#5a3a1a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
  function calle(t, oscuro = 0) { c.fillStyle = oscuro ? '#2a2630' : '#5a5260'; c.fillRect(0, 0, W, H); const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#3a3a4a'); g.addColorStop(1, '#7a7a80'); c.fillStyle = g; c.fillRect(0, 0, W, 900);
    for (let i = 0; i < 5; i++) { const x = i * 230 - 20, h = 600 + (i % 2) * 80; c.fillStyle = i % 2 ? '#6a5a4a' : '#5a4a3a'; c.fillRect(x, 1200 - h, 220, h); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(x, 1200 - h, 220, h); c.fillStyle = '#2a2a30'; c.fillRect(x + 70, 1200 - h + 120, 80, 100); if (i === 2) { c.strokeStyle = ROJO; c.lineWidth = 12; c.beginPath(); c.moveTo(x + 60, 1000); c.lineTo(x + 160, 1100); c.moveTo(x + 160, 1000); c.lineTo(x + 60, 1100); c.stroke(); } }
    c.fillStyle = '#4a4248'; c.fillRect(0, 1200, W, H); c.fillStyle = 'rgba(160,200,120,.12)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc((rnd(i) * W + t * 20) % W, 900 + rnd(i + 3) * 500, 160, 0, 7); c.fill(); } }
  function nube(x, y, s, t, col = 'rgba(120,170,80,.55)') { c.fillStyle = col; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(x + Math.cos(i + t) * 60 * s, y + Math.sin(i * 2 + t) * 30 * s, (50 + i * 6) * s, 0, 7); c.fill(); } }
  function flor(x, y, s, tipo) { c.save(); c.translate(x, y); c.scale(s, s); if (tipo === 0) { c.fillStyle = '#c84a6a'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(Math.cos(i * 1.26) * 16, Math.sin(i * 1.26) * 16, 14, 0, 7); c.fill(); } c.fillStyle = '#f2d24a'; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill(); }
    else if (tipo === 1) { c.strokeStyle = '#4a8a3a'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 30); c.lineTo(0, -30); c.stroke(); c.fillStyle = '#8a6ac8'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse((i % 2 ? 6 : -6), -26 + i * 8, 7, 5, 0, 0, 7); c.fill(); } }
    else { c.fillStyle = '#5aaa4a'; c.beginPath(); c.ellipse(0, 0, 14, 26, .5, 0, 7); c.fill(); c.strokeStyle = '#2a6a2a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-8, 14); c.lineTo(8, -14); c.stroke(); } c.restore(); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('palo')) - .1], [ini(esc('palo')) + .15, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: el médico de la peste en una calle con una puerta marcada; sello MYTH ----------
  const ledger0 = () => [T('WHO', 'PLAGUE DOCTOR'), T('MASK FROM', '?', ROJO), T('BLACK DEATH', '1347')];
  const gancho0 = (t, k = 1) => { calle(t); medico(540, SUELO + 120, 2.6, { cara: 'serio', manoD: [150, -120], codoD: 1, brillo: .5 + .5 * Math.sin(t * 3) }); vara(540 + 150 * 2.6, SUELO + 120 - 120 * 2.6, 540 + 150 * 2.6 + 60, SUELO + 140); if (k != null) R.sello(c, 760, 620, 'MYTH', ROJO, k, -.12, 0, 130); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); } gancho0(t, .1 + lt / .5); big('THE PLAGUE DOCTOR', TX, .95, '#ffffff'); return ledger0(); },
    // frase 2: línea del tiempo: la Peste Negra (1347) y la máscara (~1619)
    tarde(t, lt, d, l) { const k = lt / d; c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, W, H); const y = 1100, x0 = 120, x1 = 960, xm = lerp(x0, x1, ease(clamp(k / .6))); c.strokeStyle = INK; c.lineWidth = 12; c.beginPath(); c.moveTo(80, y); c.lineTo(1000, y); c.stroke();
      c.fillStyle = INK; c.beginPath(); c.arc(x0, y, 20, 0, 7); c.fill(); etq(300, y + 80, '1347 · BLACK DEATH', INK, 40); nube(x0 + 60, y - 260, 1.2, t, 'rgba(60,60,60,.6)'); etq(x0 + 60, y - 260, 'PLAGUE', '#fff', 46);
      c.fillStyle = ROJO; c.beginPath(); c.arc(xm, y, 20, 0, 7); c.fill(); if (k > .6) { etq(790, y + 80, '~1619 · THE MASK', ROJO, 40); c.save(); c.translate(x1 - 120, y - 140); mascara(0, 220 * 1.4, 1.4, -1, 0, true); c.restore(); }
      R.rueda(c, W / 2, 1720, 270, clamp(k / .6), { prefijo: '~', etiqueta: 'YEARS LATER', size: 110 }); if (Math.abs(k - .6) < .03) sfx('ding', t, 1.1);
      big('ALMOST 300 YEARS LATER', TX, .85, ROJO); return [T('BLACK DEATH', '1347'), T('MASK', '~1619', ROJO), T('GAP', k > .6 ? '~270 YRS' : '…', ORO)]; },
    // el pico por dentro: flores y hierbas contra el "aire malo"
    pico(t, lt, d, l) { const k = lt / d; c.fillStyle = '#3a3440'; c.fillRect(0, 0, W, H); c.save(); c.translate(180, 1060); c.scale(2.2, 2.2); c.fillStyle = '#d8c8a0'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -60); c.quadraticCurveTo(250, -40, 330, 90); c.quadraticCurveTo(200, 60, 0, 60); c.closePath(); c.fill(); c.stroke(); c.restore();
      const n = Math.floor(clamp(k / .5) * 14); for (let i = 0; i < n; i++) flor(260 + (i % 7) * 70 + (Math.floor(i / 7) * 30), 1000 + Math.floor(i / 7) * 70 + (i % 2) * 20, 1.2, i % 3); if (n > 0 && n < 14 && (t * 8) % 1 < .2) sfx('pop', t, .3);
      nube(920, 1100, 1.3, t); etq(920, 1100, 'BAD AIR', '#fff', 46); if (k > .5) { c.strokeStyle = ROJO; c.lineWidth = 14; c.beginPath(); c.moveTo(820, 1000); c.lineTo(1020, 1200); c.moveTo(1020, 1000); c.lineTo(820, 1200); c.stroke(); }
      etq(540, 1500, 'ROSES · LAVENDER · MINT', ORO, 48); big('THE BEAK', TX, 1.1, '#ffffff'); return [T('BEAK', 'HERBS', VERDE), T('ENEMY', 'BAD AIR', ROJO), T('WORKED?', 'NOPE', ROJO)]; },
    // la vara para tocar sin tocar
    palo(t, lt, d, l) { const k = lt / d; c.fillStyle = '#4a4048'; c.fillRect(0, 0, W, H); c.fillStyle = '#3a3238'; c.fillRect(0, SUELO, W, H); c.fillStyle = '#8a6a4a'; c.fillRect(560, 1240, 460, 120); c.fillStyle = '#e8e0d0'; c.fillRect(560, 1200, 460, 60);
      S.dibujar(c, 800, 1240, 1.3, { ...ENFERMO, t, cara: 'triste', inclina: -1.5 }); const p = Math.sin(t * 6) * 30 * (k > .3 ? 1 : 0); medico(230, SUELO + 40, 2.0, { cara: 'serio', manoD: [160, -160], codoD: 1 }); vara(230 + 160 * 2, SUELO + 40 - 160 * 2, 660 + p, 1170);
      if (k > .3 && (t * 6) % 1 < .1) sfx('tic', t, .5); if (k > .4) { etq(700, 980, 'POKE', '#fff', 70, .1); R.sello(c, W / 2, 640, 'NO TOUCHING', ORO, (k - .4) / .2, -.06, 0, 80); }
      big('THE STICK', TX, 1.1, '#ffffff'); return [T('TOOL', 'STICK', ORO), T('USE', 'POKING'), T('CONTACT', 'NONE', VERDE)]; },
    ojos(t, lt, d, l) { const k = lt / d; c.fillStyle = '#18161c'; c.fillRect(0, 0, W, H); c.save(); c.translate(330, 1820); mascara(0, 0, 4.2, 1, .5 + .5 * Math.sin(t * 6), true); c.restore();
      if (k > .3) { c.strokeStyle = '#fff'; c.lineWidth = 6; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + t; c.beginPath(); c.moveTo(400 + Math.cos(a) * 80, 940 + Math.sin(a) * 80); c.lineTo(400 + Math.cos(a) * 130, 940 + Math.sin(a) * 130); c.stroke(); } if (k < .35) sfx('ding', t, .8); }
      big('GLASS EYES', TX, 1.1, '#ffffff'); return [T('EYES', 'GLASS', ORO), T('WHY', 'BAD AIR'), T('LOOK', 'TERRIFYING', ROJO)]; },
    bob(t, lt, d, l) { const k = lt / d; calle(t); S.dibujar(c, 520, SUELO + 120, 2.4, { ...BOB, t, cara: 'pillo', manoD: [170, -260], codoD: -1 }); mascara(520, SUELO + 120, 2.4, 1, 0, false);
      c.save(); c.translate(850, 650); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 0, 190, 120, 0, 0, 7); c.fill(); c.stroke(); for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-140 + i * 40 - 60, 140 + i * 40, 14 - i * 3, 0, 7); c.fill(); c.stroke(); }
      c.fillStyle = '#f08ab8'; c.beginPath(); c.arc(-60, 0, 36, 0, 7); c.fill(); c.fillStyle = '#8a4a2a'; c.fillRect(0, -30, 90, 60); etq(0, 80, 'SNACKS?', ROJO, 40); c.restore();
      big('BOB WAS HUNGRY', TX, 1, ORO); return [T('BOB', 'HUNGRY', ORO), T('BEAK', 'SNACKS?', ORO), T('IDEA', 'TERRIBLE', ROJO)]; },
    bob2(t, lt, d, l) { const k = lt / d; calle(t, 1); const fuera = k > .2; if (lt < .05) sfx('whoosh', t, .6);
      if (k < .55) { bob(520, SUELO + 120, 2.4, { cara: 'feliz', manoD: [100, -330], codoD: -1, habla: (Math.sin(t * 16) + 1) / 2 }); if (fuera) { c.save(); c.translate(520 + 260, SUELO - 200); c.rotate(.6); mascara(0, 220, 1.2, 1, 0, false); c.restore(); flor(520 + 100 * 2.4, SUELO + 120 - 330 * 2.4, 1.4, 0); etq(860, 760, 'CRUNCH', '#fff', 70, .1); } nube(780 + (1 - k) * 300, 900, 1.6 * clamp(k * 3), t); }
      else { if (k < .58) { sfx('golpe', t, 1.1); sfx('boom', t, .7); } S.dibujar(c, 520, SUELO + 120, 2.4, { ...BOB, t, cuerpo: '#6a8a5a', cara: 'muerto', inclina: .7 * clamp((k - .55) / .1) }); nube(520, 900, 1.6, t); if (k > .62) { S.fantasma(c, 520, SUELO - 160, 1.6, clamp((k - .62) / .3), t); R.sello(c, W / 2, 1720, 'RIP BOB', ROJO, (k - .65) / .1, -.06, 0, 90); } etq(820, 640, 'THANK YOU', VERDE, 64, -.06); }
      big('MASK OFF', TX, 1.1, ROJO); return [T('BOB', k > .55 ? 'GHOST' : 'SNACKING', k > .55 ? '#c9c4ff' : ORO), T('MASK', 'OFF', ROJO), T('PLAGUE', 'GRATEFUL', VERDE)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); c.fillStyle = '#1a1820'; c.fillRect(0, 0, W, H); medico(540, 1450, 2.4, { cara: 'serio', brillo: .5 + .5 * Math.sin(t * 4) });
      big('YOUR DOCTOR TODAY', TX, .95, ORO); caja('WOULD YOU LET HIM TREAT YOU? ↓', 1730, ORO, 980); return [T('MASK', '~1619'), T('BEAK', 'HERBS', VERDE), T('YOU', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], tarde: [.6], pico: [.5], palo: [.4], ojos: [.3], bob: [], bob2: [.55], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'NOT FROM THE', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'BLACK DEATH', 1, 1.0, ROJO); c.restore();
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
