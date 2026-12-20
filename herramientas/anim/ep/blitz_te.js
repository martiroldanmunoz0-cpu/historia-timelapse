// Short 023 · Bob vuelve a casa a por té en pleno Blitz (momento viral del L02, escenas propias 9:16).
// escenas: gancho | racion | fuego | vecina | tetera | bob2 | final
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

  // ---------- reparto y decorados (nuevos, Londres 1940 en 9:16) ----------
  const BOB = { ...S.BOB, cuerpo: '#6a7a8a', cuello: '#e8e2d2' };
  const VECINA = S.nuevo({ cuerpo: '#8a4a5a', cuello: '#f0e6d6', cinto: '#5a2a3a', cofia: '#c9a26a' });
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const HEAD = -220, HR = 52;
  function cielo(a, b, h = 1300) { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, h); }
  // fila de casas adosadas de ladrillo, con chimeneas y cinta en X en los cristales
  function casas(y, alto, luz = 0, col = '#8a4a3a') { for (let i = 0; i < 6; i++) { const x = i * 190 - 20; c.fillStyle = i % 2 ? col : '#7a4232'; c.fillRect(x, y - alto, 190, alto); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(x, y - alto, 190, alto);
      c.fillStyle = '#5a3a2a'; c.fillRect(x + 130, y - alto - 50, 36, 50); c.strokeRect(x + 130, y - alto - 50, 36, 50);
      for (const wy of [y - alto + 50, y - alto / 2 + 20]) { c.fillStyle = luz ? `rgba(255,170,70,${luz})` : '#1e2230'; c.fillRect(x + 50, wy, 90, 90); c.strokeStyle = '#e8e0d0'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 50, wy); c.lineTo(x + 140, wy + 90); c.moveTo(x + 140, wy); c.lineTo(x + 50, wy + 90); c.stroke(); c.strokeStyle = INK; c.strokeRect(x + 50, wy, 90, 90); } } }
  function grua(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#1a1a22'; c.lineWidth = 14; c.beginPath(); c.moveTo(-60, 0); c.lineTo(0, -380); c.lineTo(60, 0); c.moveTo(0, -380); c.lineTo(-260, -340); c.moveTo(0, -380); c.lineTo(80, -360); c.moveTo(-240, -342); c.lineTo(-240, -200); c.stroke(); c.restore(); }
  function avion(x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#2a2a32'; c.strokeStyle = '#111'; c.lineWidth = 3;
    c.beginPath(); c.ellipse(0, 0, 18, 90, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-150, -10); c.lineTo(150, -10); c.lineTo(150, 12); c.lineTo(-150, 12); c.fill(); c.beginPath(); c.moveTo(-50, 70); c.lineTo(50, 70); c.lineTo(50, 82); c.lineTo(-50, 82); c.fill();
    for (const ex of [-70, 70]) { c.beginPath(); c.ellipse(ex, -14, 12, 30, 0, 0, 7); c.fill(); } c.restore(); }
  function globo(x, y, s, t) { c.save(); c.translate(x, y + Math.sin(t + x) * 8); c.scale(s, s); c.strokeStyle = '#555'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 30); c.lineTo(0, 900); c.stroke();
    c.fillStyle = '#c8ccd4'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 0, 90, 40, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-70, -10); c.lineTo(-120, -40); c.lineTo(-110, 0); c.lineTo(-120, 36); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function sirena(x, y, s, t, on) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#4a4a52'; c.fillRect(-14, -500, 28, 500); c.fillStyle = '#7a7a84'; c.strokeStyle = INK; c.lineWidth = 6;
    c.beginPath(); c.ellipse(0, -540, 90, 70, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#2a2a30'; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * 60, -540, 24, 50, 0, 0, 7); c.fill(); }
    if (on) { c.strokeStyle = `rgba(255,80,60,.8)`; c.lineWidth = 10; for (let i = 0; i < 4; i++) { const r = 120 + ((t * 300 + i * 90) % 360); c.globalAlpha = 1 - r / 480; for (const sx of [-1, 1]) { c.beginPath(); c.arc(0, -540, r, sx > 0 ? -.6 : Math.PI - .6, sx > 0 ? .6 : Math.PI + .6); c.stroke(); } } c.globalAlpha = 1; } c.restore(); }
  function reloj(x, y, r, h, m, col = '#f4ecd8') { c.save(); c.translate(x, y); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = r * .08; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.lineWidth = r * .05; c.beginPath(); c.moveTo(Math.sin(a) * r * .8, -Math.cos(a) * r * .8); c.lineTo(Math.sin(a) * r * .92, -Math.cos(a) * r * .92); c.stroke(); }
    const ah = ((h % 12) + m / 60) / 12 * Math.PI * 2, am = m / 60 * Math.PI * 2; c.lineCap = 'round'; c.lineWidth = r * .09; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ah) * r * .5, -Math.cos(ah) * r * .5); c.stroke();
    c.lineWidth = r * .06; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(am) * r * .78, -Math.cos(am) * r * .78); c.stroke(); c.restore(); }
  function tetera(x, y, s, t, vapor = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#c0c4cc'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-90, 0); c.quadraticCurveTo(-110, -130, 0, -140); c.quadraticCurveTo(110, -130, 90, 0); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(80, -60); c.quadraticCurveTo(150, -70, 160, -130); c.lineTo(140, -130); c.quadraticCurveTo(130, -90, 80, -90); c.fill(); c.stroke(); c.beginPath(); c.arc(0, -150, 60, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(0, -146, 12, 0, 7); c.fill();
    if (vapor > 0) { c.strokeStyle = `rgba(255,255,255,${.8 * vapor})`; c.lineWidth = 14; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); for (let k = 0; k < 10; k++) { const yy = -140 - k * 22 - ((t * 120) % 22); c.lineTo(160 + Math.sin(k * .8 + t * 6 + i) * 16 + i * 14, yy); } c.stroke(); } } c.restore(); }
  function taza(x, y, s, t, vapor = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#f4f0e8'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-60, -80); c.lineTo(60, -80); c.quadraticCurveTo(60, 0, 0, 0); c.quadraticCurveTo(-60, 0, -60, -80); c.fill(); c.stroke();
    c.beginPath(); c.arc(70, -48, 22, -1.4, 1.4); c.stroke(); c.fillStyle = '#7a4a22'; c.beginPath(); c.ellipse(0, -80, 58, 12, 0, 0, 7); c.fill(); c.fillStyle = '#f4f0e8'; c.beginPath(); c.ellipse(0, 6, 90, 14, 0, 0, 7); c.fill(); c.stroke();
    if (vapor) { c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 8; for (let i = -1; i <= 1; i++) { c.beginPath(); for (let k = 0; k < 6; k++) c.lineTo(i * 24 + Math.sin(k + t * 5 + i) * 8, -100 - k * 18); c.stroke(); } } c.restore(); }
  function llamas(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 5; i++) { const h = 160 + 60 * Math.sin(t * 9 + i * 2), w = 60; c.fillStyle = i % 2 ? '#ff9a2a' : '#ff5a1a'; c.beginPath(); c.moveTo(-120 + i * 60 - w / 2, 0); c.quadraticCurveTo(-120 + i * 60 - w, -h * .5, -120 + i * 60 + Math.sin(t * 7 + i) * 15, -h); c.quadraticCurveTo(-120 + i * 60 + w, -h * .5, -120 + i * 60 + w / 2, 0); c.fill(); }
    c.fillStyle = '#ffe07a'; for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(-60 + i * 60, -30, 18, 50 + 14 * Math.sin(t * 11 + i), 0, 0, 7); c.fill(); } c.restore(); }
  function humo(t, col = 'rgba(40,30,30,.5)') { c.fillStyle = col; for (let i = 0; i < 9; i++) { const x = (rnd(i) * W + t * 30 * (1 + rnd(i + 2))) % (W + 300) - 150, y = 200 + rnd(i + 4) * 600 - (t * 20) % 100; c.beginPath(); c.arc(x, y, 120 + rnd(i + 9) * 90, 0, 7); c.fill(); } }
  function bomba(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#2a2a2e'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 0, 22, 54, 0, 0, 7); c.fill(); c.stroke(); c.fillRect(-26, -70, 52, 14); c.restore(); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('vecina')) - .1], [ini(esc('vecina')) + .15, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };
  // ---------- fotograma 0: noche, bombas cayendo, Bob corre a casa con su tetera ----------
  const ledger0 = () => [T('WHERE', 'LONDON'), T('WHEN', '1940'), T('BOB\'S PLAN', 'TEA', ORO)];
  const calleNoche = (t, fuego = 1) => { cielo('#2a1a2a', '#c8502a', 1300); humo(t); for (let i = 0; i < 5; i++) { const bx = 120 + i * 220, by = (t * 500 + i * 230) % 1100; bomba(bx, by, .8); }
    casas(1380, 440, .5); for (const x of [150, 760]) llamas(x, 960, .9 * fuego, t); c.fillStyle = '#26222a'; c.fillRect(0, 1380, W, H); };
  const gancho0 = (t, k = 1) => { calleNoche(t); const ax = 540 + Math.sin(t * 2) * 30; bob(ax, SUELO + 140, 2.3, { cara: 'feliz', anda: t * 1.6, mira: .6, manoD: [100, -150], codoD: 1 }); tetera(ax + 230, SUELO + 140 - 300, .8, t);
    if (k != null) R.sello(c, 540, 640, 'FOR TEA?!', ROJO, k, -.08, 0, 110); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .7); } gancho0(t, .1 + lt / .4); big('LONDON · 1940', TX, 1, '#ffffff'); if ((t * 1.3) % 1 < .04) sfx('boom', t, .4); return ledger0(); },
    // frase 2: la cartilla de racionamiento: 2 onzas de té a la semana
    racion(t, lt, d, l) { const k = lt / d; c.fillStyle = '#c9b48a'; c.fillRect(0, 0, W, H); c.save(); c.translate(540, 1000); c.rotate(-.04); c.fillStyle = '#e8d8a8'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(-380, -420, 760, 760); c.strokeRect(-380, -420, 760, 760);
      c.fillStyle = INK; c.font = '900 52px serif'; c.textAlign = 'center'; c.fillText('RATION BOOK', 0, -340); c.font = '700 30px serif'; c.fillText('MINISTRY OF FOOD · 1940', 0, -290);
      for (let i = 0; i < 12; i++) { const x = -300 + (i % 4) * 200, y = -220 + Math.floor(i / 4) * 130; c.strokeStyle = 'rgba(30,30,40,.5)'; c.lineWidth = 3; c.strokeRect(x - 70, y - 50, 140, 100); c.fillStyle = 'rgba(30,30,40,.6)'; c.font = '700 26px serif'; c.fillText(['TEA', 'SUGAR', 'BACON', 'BUTTER'][i % 4], x, y + 8); }
      c.restore(); c.fillStyle = '#2a4a3a'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(380, 1240, 320, 300); c.strokeRect(380, 1240, 320, 300); etq(540, 1390, 'TEA', ORO, 80);
      R.rueda(c, W / 2, 1720, 2, clamp(k / .5), { prefijo: '', etiqueta: 'OUNCES OF TEA A WEEK', size: 120 }); if (Math.abs(k - .5) < .03) sfx('ding', t, 1.1);
      big('TEA WAS RATIONED', TX, 1, '#ffffff'); return [T('TEA', '2 OZ/WEEK', ROJO), T('SINCE', 'JULY 1940'), T('BOB', 'FURIOUS', ROJO)]; },
    fuego(t, lt, d, l) { const k = lt / d; if (lt < .05) sfx('fuego', t, .8, d); cielo('#3a1a1a', '#ff7a2a', 1500); humo(t, 'rgba(30,20,20,.45)'); for (const [x, s] of [[150, .8], [520, 1], [900, .75]]) grua(x, 1460, s);
      c.fillStyle = '#3a2a22'; for (let i = 0; i < 5; i++) { c.fillRect(i * 230 - 20, 1180, 200, 300); } for (let i = 0; i < 5; i++) llamas(i * 230 + 80, 1200, 1.1, t + i); c.fillStyle = '#1a2a3a'; c.fillRect(0, 1480, W, H);
      R.rueda(c, W / 2, 1720, 1000, clamp(k / .5), { prefijo: '>', etiqueta: 'FIRES IN THE DOCKS', size: 110 }); if (Math.abs(k - .5) < .03) sfx('ding', t, 1);
      big('THE DOCKS BURNED', TX, 1, ORO); return [T('FIRES', k > .5 ? '>1,000' : '…', ROJO), T('WHERE', 'DOCKS'), T('BOB', 'THIRSTY', ORO)]; },
    // la vecina, dentro del refugio Anderson, le suplica que no salga
    vecina(t, lt, d, l) { cielo('#1e1626', '#7a3a2a', 1300); humo(t, 'rgba(40,30,30,.4)'); c.fillStyle = '#3a4a2a'; c.fillRect(0, 1300, W, H);
      c.fillStyle = '#7a8a8a'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(500, 1360); c.quadraticCurveTo(500, 900, 760, 880); c.quadraticCurveTo(1020, 900, 1020, 1360); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(40,50,50,.5)'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(540 + i * 60, 1360); c.lineTo(540 + i * 60, 920 + Math.abs(3.5 - i) * 20); c.stroke(); } c.fillStyle = '#1a1a1e'; c.fillRect(640, 1080, 220, 280);
      S.dibujar(c, 760, 1360, 1.3, { ...VECINA, t, cara: 'enfadado', mira: -.8, manoD: [-120, -200], codoD: -1, dir: -1 }); bob(260, SUELO + 140, 2.2, { cara: 'pillo', mira: .7, manoD: [100, -150], codoD: 1 }); tetera(260 + 230, SUELO + 140 - 300, .8, t);
      c.save(); c.translate(720, 720); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(-300, -80, 600, 140, 30); c.fill(); c.stroke(); c.fillStyle = ROJO; c.font = '900 56px Inter'; c.textAlign = 'center'; c.fillText('DON\'T YOU DARE.', 0, 14); c.restore();
      big('THE NEIGHBOUR', TX, 1, '#ffffff'); return [T('SHELTER', 'ANDERSON'), T('NEIGHBOUR', 'ANGRY', ROJO), T('BOB', 'LEAVING', ROJO)]; },
    cocina(t, f = 1) { c.fillStyle = '#d8c8a0'; c.fillRect(0, 0, W, H); c.fillStyle = '#5a4030'; c.fillRect(0, SUELO, W, H); c.save(); c.beginPath(); c.rect(120, 420, 360, 420); c.clip(); cielo('#5a1a1a', '#ff8a3a', 900); llamas(300, 860, 1.2 * f, t); c.restore();
      c.strokeStyle = '#f0e8d8'; c.lineWidth = 6; c.beginPath(); c.moveTo(120, 420); c.lineTo(480, 840); c.moveTo(480, 420); c.lineTo(120, 840); c.stroke(); c.strokeStyle = INK; c.lineWidth = 12; c.strokeRect(120, 420, 360, 420);
      c.fillStyle = '#2a2a30'; c.fillRect(560, 1100, 440, 320); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(560, 1100, 440, 320); c.fillStyle = '#ff6a2a'; c.beginPath(); c.ellipse(780, 1104, 110, 14, 0, 0, 7); c.fill(); },
    tetera(t, lt, d, l) { const k = lt / d; ESC.cocina(t); tetera(780, 1095, 1.2, t, clamp(k * 1.5)); bob(380, SUELO + 40, 2.1, { cara: 'feliz', mira: .7, manoD: [140, -120], codoD: 1 }); if ((t * 1.2) % 1 < .04) sfx('boom', t, .3);
      big('KETTLE ON', TX, 1.05, '#ffffff'); return [T('BOB', 'HOME', ORO), T('KETTLE', 'ON', VERDE), T('BOMBS', 'STILL FALLING', ROJO)]; },
    bob2(t, lt, d, l) { const fl = .5; ESC.cocina(t); if (lt < fl) { tetera(780, 1095, 1.2, t, 1); bob(380, SUELO + 40, 2.1, { cara: 'contento', mira: .7 }); etq(780, 760, 'WHEEEE!', '#fff', 90, -.06); if (lt < .05) sfx('pop', t, .6);
        bomba(700, lerp(-100, 300, lt / fl), 1.2); return [T('KETTLE', 'WHISTLING', VERDE), T('SKY', 'WHISTLING', ROJO), T('BOB', 'HAPPY', ORO)]; }
      const q = lt - fl; if (q < .05) { sfx('boom', t, 1.2); sfx('derrumbe', t, .8); } c.fillStyle = `rgba(255,240,200,${clamp(1 - q / .5)})`; c.fillRect(0, 0, W, H);
      S.dibujar(c, 380, SUELO + 40, 2.1, { ...BOB, t, cuerpo: '#3a3a3a', cara: 'muerto', inclina: .6 * clamp(q / .4) }); taza(560, SUELO + 10, .8, t); if (q > .3) { S.fantasma(c, 380, SUELO - 160, 1.6, clamp((q - .3) / 1.2), t); R.sello(c, W / 2, 1700, 'RIP BOB', ROJO, (q - .4) / .35, -.06, 0, 90); }
      big('THE OTHER WHISTLE', TX, 1, ROJO); return [T('KETTLE', 'FINE', VERDE), T('TEA', 'UNDRUNK', ORO), T('BOB', 'GHOST', '#c9c4ff')]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); c.fillStyle = '#1a1820'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(540, 1050, 40, 540, 1050, 600); g.addColorStop(0, 'rgba(255,200,120,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      taza(540, 1180, 2.2, t); big('WORTH IT?', TX, 1.2, ORO); caja('WOULD YOU RISK IT FOR TEA? ↓');
      return [T('TEA', '2 OZ/WEEK', ORO), T('BOB', 'GHOST', '#c9c4ff'), T('YOU', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], racion: [.5], fuego: [.5], vecina: [], tetera: [], bob2: [.25], final: [0] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'BOMBS FALLING', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'BOB WANTS TEA', 1, .9, ORO); c.restore();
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
