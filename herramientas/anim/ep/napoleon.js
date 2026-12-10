// Short 019 · PRUEBA con todo lo nuevo (reglas 19-21b) · Napoleón no era bajito.
// escenas: gancho | bebe | medir | pulgadas | guardia | bob | bob2 | final  (+ bucle al fotograma 0)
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

  // ---------- reparto (nuevo) ----------
  const NAPO = S.nuevo({ cuerpo: '#1e2a5a', cuello: '#f4f1ea', cinto: '#f4f1ea', pelo: 'corto', colorPelo: '#3a2a1a' });
  const CARIC = S.nuevo({ cuerpo: '#3a5a3a', cuello: '#f4f1ea', pelo: 'lado', colorPelo: '#c9c4b8', gafas: true });
  const FRANCES = S.nuevo({ cuerpo: '#6a5a4a', cuello: '#e0d8c8', pelo: 'despeinado', colorPelo: '#5a3a1a' });
  const GRANADERO = S.nuevo({ cuerpo: '#1e2a5a', cuello: '#f4f1ea', cinto: '#f4f1ea', barba: '#2a1a10' });
  const ARTILLERO = S.nuevo({ cuerpo: '#2a3a6a', cuello: '#c8282d', pelo: 'corto', colorPelo: '#6a4a2a' });
  const BOB = { ...S.BOB, cuerpo: '#4a5a7a', cuello: '#e8e2d2' };
  const HEAD = -220, HR = 52;
  // bicornio de lado (el sombrero de Napoleón) sobre la cabeza de un muñeco dibujado en (x, y) a escala s
  function bicornio(x, y, s) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.fillStyle = '#16151c'; c.strokeStyle = INK; c.lineWidth = r * .06;
    c.beginPath(); c.moveTo(-r * 1.55, -r * .45); c.quadraticCurveTo(0, -r * 1.75, r * 1.55, -r * .45); c.quadraticCurveTo(0, -r * .85, -r * 1.55, -r * .45); c.closePath(); c.fill(); c.stroke();
    for (const [rr, col] of [[r * .2, '#2a4a9b'], [r * .14, '#f4f1ea'], [r * .08, '#c8282d']]) { c.fillStyle = col; c.beginPath(); c.arc(r * .5, -r * .95, rr, 0, 7); c.fill(); }
    c.strokeStyle = '#d9b44a'; c.lineWidth = r * .05; c.beginPath(); c.moveTo(-r * 1.4, -r * .5); c.quadraticCurveTo(0, -r * .95, r * 1.4, -r * .5); c.stroke(); c.restore(); }
  // gorro de piel de oso de los granaderos (muy alto)
  function piel(x, y, s) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.fillStyle = '#121118'; c.strokeStyle = INK; c.lineWidth = r * .06;
    c.beginPath(); c.moveTo(-r * .95, -r * .3); c.quadraticCurveTo(-r * 1.05, -r * 2.6, 0, -r * 2.75); c.quadraticCurveTo(r * 1.05, -r * 2.6, r * .95, -r * .3); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#c8282d'; c.fillRect(r * .5, -r * 2.5, r * .14, r * .9); c.fillStyle = '#d9b44a'; c.beginPath(); c.arc(0, -r * .6, r * .2, 0, 7); c.fill(); c.restore(); }
  const napo = (x, y, s, o = {}) => { S.dibujar(c, x, y, s, { ...NAPO, t: NOW, manoD: [14, -150], codoD: 1, ...o }); bicornio(x, y - (o.salto || 0) * s, s); };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  // la caricatura: papel con un Napoleón diminuto con rabieta (piernas pataleando, sombrero enorme)
  function caricatura(x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || -.04); c.scale(s, s);
    c.fillStyle = '#f1e6c8'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(-260, -330, 520, 660); c.strokeRect(-260, -330, 520, 660);
    c.strokeStyle = 'rgba(120,90,40,.25)'; c.lineWidth = 2; for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(-250, -300 + i * 46); c.lineTo(250, -296 + i * 46); c.stroke(); }
    c.fillStyle = INK; c.font = 'italic 900 40px Inter'; c.textAlign = 'center'; c.fillText('LITTLE BONEY', 0, -270);
    const p = Math.sin(t * 18); S.dibujar(c, 0, 230, 1.35, { ...NAPO, t, cara: 'enfadado', habla: 1, manoD: [110, -230 + p * 30], manoT: [-110, -220 - p * 30], codoD: -1, codoT: 1, inclina: .1 * p, salto: Math.abs(p) * 20 });
    c.save(); c.translate(0, 230 - Math.abs(p) * 20 * 1.35); c.scale(1.25, 1.25); c.translate(0, -230); bicornio(0, 230, 1.35); c.restore();
    etq(-150, -150, 'WAAH!', ROJO, 54, -.2); etq(160, -60, '!!', ROJO, 70, .2); c.restore(); }
  // pared de medir con marcas en pies
  function pared(t) { c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, W, H); c.fillStyle = '#d8ccb0'; for (let x = 0; x < W; x += 100) c.fillRect(x, 0, 50, SUELO); c.fillStyle = '#6a4a30'; c.fillRect(0, SUELO, W, H - SUELO);
    const pie = 128; for (let i = 0; i <= 7; i++) { const y = SUELO - i * pie; c.fillStyle = INK; c.fillRect(0, y - 3, 120, 6); if (i) etq(70, y - 30, i + ' FT', INK, 34); c.fillRect(0, y - pie / 2 - 2, 60, 4); } }
  function cañon(x, y, s, t, mecha) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 7;
    for (const sx of [-1, 1]) { c.fillStyle = '#6b4a2b'; c.beginPath(); c.arc(sx * 110, -60, 60, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#3a2a1a'; c.beginPath(); c.arc(sx * 110, -60, 14, 0, 7); c.fill(); }
    c.fillStyle = '#5a5e66'; c.save(); c.rotate(-.35); c.beginPath(); c.roundRect(-180, -150, 420, 96, 40); c.fill(); c.stroke(); c.fillStyle = '#2a2c30'; c.beginPath(); c.ellipse(240, -102, 18, 44, 0, 0, 7); c.fill(); c.stroke(); c.restore();
    if (mecha != null && mecha < 1) { const mx = -170 + 30 * mecha, my = -110 - 40 * (1 - mecha); c.strokeStyle = '#3a2a1a'; c.lineWidth = 5; c.beginPath(); c.moveTo(-170, -70); c.quadraticCurveTo(-200, -120, mx, my); c.stroke(); R.chispas(c, mx, my, (t * 3) % 1, 10, [ORO, '#fff', '#ff8a3a']); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(mx, my, 10 + 4 * Math.sin(t * 30), 0, 7); c.fill(); }
    c.restore(); }
  function campo(t) { const g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, '#8fb8e0'); g.addColorStop(1, '#e8f0f4'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO);
    c.fillStyle = '#7a9a5a'; c.beginPath(); c.moveTo(0, 1000); c.quadraticCurveTo(300, 900, 600, 1000); c.quadraticCurveTo(850, 1080, W, 960); c.lineTo(W, SUELO); c.lineTo(0, SUELO); c.fill();
    for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.ellipse((i * 330 + t * 20) % (W + 300) - 150, 620 + i * 40, 120, 40, 0, 0, 7); c.fill(); }
    c.fillStyle = '#5a7a3a'; c.fillRect(0, SUELO, W, H - SUELO); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('pulgadas')) - .1], [ini(esc('pulgadas')) + .15, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0 ----------
  const ledger0 = () => [T('WHO', 'NAPOLEON'), T('MYTH', 'SHORT', ROJO), T('REAL HEIGHT', '?', ORO)];
  const gancho0 = (t, k = 1) => { pared(t); caricatura(300, 900, .9, t); napo(790, SUELO, 2.6, { cara: 'serio', mira: -.6 });
    const y = SUELO - 1.69 * 128 / .3048 * .1; // 1,69 m en la pared (1 ft = 128 px)
    c.strokeStyle = VERDE; c.lineWidth = 8; c.setLineDash([24, 14]); c.beginPath(); c.moveTo(560, SUELO - 5.55 * 128); c.lineTo(1040, SUELO - 5.55 * 128); c.stroke(); c.setLineDash([]); etq(900, SUELO - 5.55 * 128 - 40, '~5\'7"', VERDE, 56);
    if (k != null) R.sello(c, 300, 1260, 'LIE', ROJO, k, -.14, 0, 110); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); } gancho0(t, .1 + lt / .4); big('NAPOLEON WASN\'T SHORT', TX, .95); return ledger0(); },
    // frase 2: plano nuevo, el caricaturista dibuja y las copias salen volando
    bebe(t, lt, d, l) { const k = lt / d; c.fillStyle = '#3a2a22'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(560, 900, 40, 560, 900, 700); g.addColorStop(0, 'rgba(255,220,150,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = '#6a4a2a'; c.fillRect(0, 1260, W, 60); c.fillStyle = '#4a3020'; c.fillRect(0, 1320, W, H);
      caricatura(600, 930, lerp(.6, 1.05, ease(clamp(k / .5))), t, { rot: .03 }); for (let i = 0; i < 5; i++) { const f = clamp((k - .4 - i * .1) * 3); if (f <= 0) continue; if (f < .1) sfx('whoosh', t, .3); c.save(); c.translate(lerp(600, 100 + i * 220, f), lerp(930, 560 - (i % 2) * 120, f)); c.rotate(f * (i % 2 ? 1 : -1)); c.scale(.3, .3); caricatura(0, 0, 1, t + i); c.restore(); }
      S.dibujar(c, 170, 1300, 1.6, { ...CARIC, t, cara: 'pillo', prop: 'pergamino', manoD: [120, -150 + Math.sin(t * 16) * 12], mira: .8 });
      if (k > .55) R.sello(c, W / 2, 1600, 'x1,000s OF COPIES', ORO, (k - .55) / .2, .05, 0, 60);
      big('THE BRITISH CARTOON', TX, .9, ORO); return [T('WHO DREW', 'A BRITISH ARTIST'), T('NAPOLEON', 'TINY BABY', ROJO), T('REAL HEIGHT', '?', ORO)]; },
    medir(t, lt, d, l) { const k = lt / d; pared(t); if (lt < .05) sfx('tics', t, .5, .5 * d);
      const hN = lerp(4.2, 5.55, ease(clamp(k / .5))); napo(480, SUELO, 2.6 * hN / 5.55, { cara: k > .5 ? 'orgulloso' : 'serio' }); S.dibujar(c, 760, SUELO, 2.6 * 5.42 / 5.55, { ...FRANCES, t, cara: 'sorpresa', mira: -.7 });
      c.strokeStyle = VERDE; c.lineWidth = 7; c.setLineDash([22, 12]); c.beginPath(); c.moveTo(130, SUELO - hN * 128); c.lineTo(620, SUELO - hN * 128); c.stroke(); c.setLineDash([]);
      etq(760, SUELO - 5.42 * 128 - 230, 'AVERAGE', '#fff', 40); etq(760, SUELO - 5.42 * 128 - 185, 'FRENCHMAN', '#fff', 40);
      // Bob se cuela de puntillas (se anuncia: luego intentará ser alto)
      const bx = lerp(1180, 920, ease(clamp((k - .35) / .4))); bob(bx, SUELO, 2.1, { cara: 'pillo', salto: 12 + 6 * Math.sin(t * 8), manoD: [30, -300], codoD: -1, mira: -.6 });
      R.rueda(c, W / 2, 640, 69, clamp(k / .5), { prefijo: '~1.', sufijo: ' M', etiqueta: '≈ 5 FT 7', size: 110 }); if (Math.abs(k - .5) < .03) sfx('ding', t, 1.1);
      return [T('NAPOLEON', '~1.69 M', VERDE), T('AVERAGE MAN', '~1.65 M'), T('SHORT?', k > .55 ? 'NO' : '…', VERDE)]; },
    pulgadas(t, lt, d, l) { const k = lt / d; if (lt < .05) { sfx('ding', t, 1.2); sfx('boom', t, .4); } c.fillStyle = '#20222c'; c.fillRect(0, 0, W, H);
      const regla = (y, n, paso, col, lab) => { c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(80, y, paso * n + 20, 120); c.strokeRect(80, y, paso * n + 20, 120);
        for (let i = 0; i <= n; i++) { c.fillStyle = INK; c.fillRect(90 + i * paso - 3, y, 6, i % 1 === 0 ? 70 : 40); } etq(90 + paso * n / 2, y - 50, lab, '#fff', 46); };
      const e = ease(clamp(k / .35)); regla(820, 5, 135.4 * 1.067 * e + .01, '#e8c66a', '5 FRENCH INCHES'); regla(1140, 5, 135.4 * e + .01, '#c9d4dc', '5 ENGLISH INCHES');
      if (k > .4) { c.strokeStyle = ROJO; c.lineWidth = 10; const xf = 90 + 5 * 135.4 * 1.067, xe = 90 + 5 * 135.4; c.beginPath(); c.moveTo(xe, 1110); c.lineTo(xf, 1110); c.stroke(); etq((xe + xf) / 2 + 40, 1060, 'LONGER', ROJO, 44); }
      big('5\'2" FRENCH = 5\'7" ENGLISH', TX, .75, ORO); if (k > .55) R.sello(c, W / 2, 640, 'MATH ERROR', ROJO, (k - .55) / .2, -.06, 0, 90);
      return [T('FRENCH INCH', '~2.71 CM', ORO), T('ENGLISH INCH', '2.54 CM'), T('5\'2" FR', '~5\'7" EN', VERDE)]; },
    guardia(t, lt, d, l) { const k = lt / d; campo(t); const z = lerp(1.25, .8, ease(clamp(k / .6))); c.save(); c.translate(W / 2, SUELO); c.scale(z, z); c.translate(-W / 2, -SUELO);
      [[150, 3.0], [330, 3.1], [750, 3.05], [930, 2.95]].forEach(([x, s], i) => { S.dibujar(c, x, SUELO, s, { ...GRANADERO, t, cara: 'serio', mira: i < 2 ? .5 : -.5, prop: 'espada', propAng: -.1 }); piel(x, SUELO, s); });
      napo(540, SUELO, 2.6, { cara: k > .5 ? 'triste' : 'serio' }); c.restore(); if (k > .5) { etq(540, 760, 'TINY?', ROJO, 80, -.06); if (k < .53) sfx('golpe', t, .7); }
      big('HIS GIANT GUARDS', TX, .95); return [T('GUARDS', 'PICKED TALL', ORO), T('NAPOLEON', '~1.69 M', VERDE), T('LOOKED', k > .5 ? 'TINY' : '…', ROJO)]; },
    bob(t, lt, d, l) { const k = lt / d; campo(t); cañon(560, SUELO, 1.5, t, null); const sube = ease(clamp(k / .45));
      bob(lerp(260, 520, sube), lerp(SUELO, SUELO - 250, sube), 2.0, { cara: 'feliz', manoD: [60, -300], manoT: [-60, -300], codoD: -1, codoT: 1, salto: k > .45 ? 10 * Math.abs(Math.sin(t * 6)) : 0 });
      if (k > .45) etq(520, 640, 'TALLEST!', '#fff', 70, -.05);
      S.dibujar(c, 900, SUELO, 2.0, { ...ARTILLERO, t, dir: -1, cara: 'pillo', manoD: [120, -150], mira: .6 }); if (k > .55) { R.chispas(c, 690, SUELO - 140, (t * 3) % 1, 10); if (k < .58) sfx('chispazo', t, .4); etq(780, 1080, 'FUSE', ORO, 46); c.strokeStyle = ROJO; c.lineWidth = 14; c.beginPath(); c.moveTo(780, 1110); c.lineTo(700, 1230); c.stroke(); }
      big('BOB WANTS TO BE TALL', TX, .9); return [T('BOB', 'ON A CANNON', ORO), T('HEIGHT', 'TALL-ISH'), T('FUSE', k > .55 ? 'LIT' : '…', ROJO)]; },
    bob2(t, lt, d, l) { if (lt < .05) { sfx('boom', t, 1.4); sfx('golpe', t, 1); sfx('trueno', t, .6); } const fl = .25;
      if (lt < fl) { c.fillStyle = '#fff4d0'; c.fillRect(0, 0, W, H); return [T('BOB', 'BOOM', ROJO), T('HEIGHT', '↑↑↑', ORO), T('FUSE', 'DONE', ROJO)]; }
      const q = lt - fl, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3a8a'); g.addColorStop(1, '#8fb8e0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(rnd(i) * W, ((rnd(i + 3) * H) + q * 1400) % (H + 200) - 100, 140, 46, 0, 0, 7); c.fill(); }
      const by = 1000 - Math.sin(q * 3) * 40; c.save(); c.translate(540, by); c.rotate(q * 7); c.translate(-540, -by); bob(540, by + 250, 2.2, { cara: 'sorpresa', manoD: [110, -230], manoT: [-110, -230], codoD: -1, codoT: 1 }); c.restore();
      c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 10; for (const sx of [-60, 0, 60]) { c.beginPath(); c.moveTo(540 + sx, by + 320); c.lineTo(540 + sx, by + 620); c.stroke(); }
      if (q > .8) { S.fantasma(c, 540, 900, 1.6, clamp((q - .8) / 1.2), t); R.sello(c, W / 2, 1660, 'RIP BOB', ROJO, (q - .9) / .35, -.06, 0, 90); }
      big('TALLEST MAN IN FRANCE', TX, .9, ORO); return [T('BOB', q > .8 ? 'GHOST' : 'FLYING', '#c9c4ff'), T('HEIGHT', 'VERY', ORO), T('FOR', '~1 SECOND', ROJO)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); c.fillStyle = '#e8e2d6'; c.fillRect(0, 0, W, H); c.fillStyle = '#c9c0ae'; c.fillRect(0, SUELO, W, H);
      c.save(); c.translate(540, 980); c.fillStyle = '#16151c'; c.beginPath(); c.roundRect(-250, -440, 500, 880, 60); c.fill(); c.fillStyle = '#f1e6c8'; c.fillRect(-220, -380, 440, 740); c.restore();
      caricatura(540, 960, .7, t, { rot: 0 }); etq(540, 500, 'TODAY', '#fff', 50); for (let i = 0; i < 6; i++) { const f = (t * .8 + i / 6) % 1; etq(320 + i * 90, lerp(1300, 900, f), ['HA', '♥', 'LOL'][i % 3], i % 3 === 1 ? ROJO : ORO, 50); }
      big('THE CARTOON IS WINNING', TX, .85, ORO); caja('NAME ANOTHER HISTORY MYTH ↓');
      return [T('NAPOLEON', '~1.69 M', VERDE), T('MYTH', 'STILL ALIVE', ROJO), T('YOUR MYTH', '↓', ORO)]; },
  };
  const GOLPES = { gancho: [0], bebe: [.55], medir: [.5], pulgadas: [0, .55], guardia: [.5], bob: [.55], bob2: [0], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { pared(t); caricatura(290, 1050, 1.0, t); napo(800, 1700, 3.2, { cara: 'enfadado', mira: -.6 }); c.strokeStyle = VERDE; c.lineWidth = 10; c.setLineDash([26, 14]); c.beginPath(); c.moveTo(560, 1700 - 5.55 * 128 * 3.2 / 2.75 * .93); c.lineTo(1060, 1700 - 5.55 * 128 * 3.2 / 2.75 * .93); c.stroke(); c.setLineDash([]); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'NOT SHORT?!', 1, 1.2, '#ffffff'); C.grande(c, 1080, 480, 'A CARTOON LIED', 1, .8, ORO); c.restore();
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
