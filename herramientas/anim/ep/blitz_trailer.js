// Short 022 · Tráiler de la serie: Londres 1940, 10 horas (reglas 19-21b, voz C3). Lleva al largo L02.
// escenas: gancho | te | sirenas | bombarderos | objetivo | bob | final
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

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('sirenas')) - .1], [ini(esc('sirenas')) + .15, ini(esc('final')) - .1], [ini(esc('final')) + .1, tl.total + .2]]); };
  const cuenta = s => { s = Math.max(0, s); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, q = Math.floor(s) % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(q).padStart(2, '0')}`; };
  function marcador(x, y, txt, col = ROJO, sz = 110) { c.save(); c.translate(x, y); c.fillStyle = 'rgba(10,10,14,.9)'; c.beginPath(); c.roundRect(-sz * 2.6, -sz * .7, sz * 5.2, sz * 1.4, 24); c.fill(); c.strokeStyle = col; c.lineWidth = 6; c.stroke(); c.font = `900 ${sz}px "JetBrains Mono", monospace`; c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 4); c.restore(); }
  // ---------- fotograma 0: Bob despierta; por la ventana, Londres tranquilo con globos; cuenta atrás de 10 h ----------
  const ledger0 = () => [T('WHERE', 'LONDON'), T('WHEN', '7 SEP 1940'), T('TIME LEFT', '10 HRS', ROJO)];
  const dormitorio = t => { c.fillStyle = '#d8c8a8'; c.fillRect(0, 0, W, H); c.fillStyle = '#c4b08a'; for (let i = 0; i < 8; i++) c.fillRect(i * 140, 0, 60, SUELO); c.fillStyle = '#6a4a32'; c.fillRect(0, SUELO, W, H);
    c.save(); c.beginPath(); c.rect(560, 520, 420, 480); c.clip(); cielo('#8ac0e8', '#dfeef8', 1000); globo(660, 640, .5, t); globo(880, 600, .4, t); c.save(); c.translate(560, 1000); c.scale(.5, .5); casas(0, 300); c.restore(); c.restore();
    c.strokeStyle = '#f0e8d8'; c.lineWidth = 6; c.beginPath(); c.moveTo(560, 520); c.lineTo(980, 1000); c.moveTo(980, 520); c.lineTo(560, 1000); c.stroke(); c.strokeStyle = INK; c.lineWidth = 12; c.strokeRect(560, 520, 420, 480);
    c.fillStyle = '#7a5a3a'; c.fillRect(60, 1160, 600, 260); c.fillStyle = '#e8e0f0'; c.fillRect(60, 1120, 600, 90); c.fillStyle = '#4a6a9a'; c.fillRect(260, 1130, 400, 130); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(60, 1120, 600, 300); };
  const gancho0 = (t, k = 1, seg = 36000) => { dormitorio(t); bob(240, 1240, 1.7, { cara: 'sorpresa', mira: .6, inclina: -.05 }); marcador(W / 2, 1700, cuenta(seg)); if (k != null) R.sello(c, 760, 400, '10 HOURS', ROJO, k, -.08, 0, 96); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('tic', 0, .6); } gancho0(t, .1 + lt / .4, 36000 - lt * 900); if ((lt * 2) % 1 < .05) sfx('tic', t, .4);
      return ledger0(); },
    // frase 2: Bob haciendo té, feliz; la cuenta atrás sigue abajo
    te(t, lt, d, l) { const k = lt / d; c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, W, H); c.fillStyle = '#5a4a3a'; c.fillRect(0, SUELO, W, H); c.fillStyle = '#3a3a40'; c.fillRect(520, 1080, 460, 340); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(520, 1080, 460, 340);
      tetera(740, 1080, 1.2, t, clamp(k * 2)); bob(330, SUELO + 40, 2.1, { cara: 'feliz', mira: .6, manoD: [120, -150], codoD: 1 }); reloj(860, 650, 110, 7, 0); marcador(W / 2, 1720, cuenta(31000 - lt * 900), ROJO, 80);
      big('BOB HAS NO IDEA', TX, 1, '#ffffff'); return [T('TIME', '7:00 AM'), T('BOB', 'MAKING TEA', VERDE), T('TIME LEFT', '~9 HRS', ROJO)]; },
    sirenas(t, lt, d, l) { const k = lt / d; if (lt < .05) { sfx('sirena', t, 1, d + .6); sfx('golpe', t, 1); } const p = .5 + .5 * Math.sin(t * 9); cielo(`rgb(${150 + 80 * p},60,50)`, '#f0b080', 1300); casas(1400, 420); c.fillStyle = '#3a3030'; c.fillRect(0, 1400, W, H);
      sirena(540, 1400, 1.3, t, true); reloj(880, 620, 110, 4, 43); marcador(W / 2, 1720, '00:00:00', ROJO, 90);
      big('4:43 P.M.', TX, 1.2, '#ffffff'); return [T('TIME', '4:43 PM', ROJO), T('SOUND', 'SIRENS', ROJO), T('TIME LEFT', '0', ROJO)]; },
    bombarderos(t, lt, d, l) { const k = lt / d; cielo('#e8743a', '#ffc070', 1400); humo(t, 'rgba(60,40,40,.25)'); c.fillStyle = '#4a7a9a'; c.beginPath(); c.moveTo(0, 1500); c.quadraticCurveTo(540, 1300, W, 1520); c.lineTo(W, 1640); c.quadraticCurveTo(540, 1420, 0, 1620); c.fill();
      c.fillStyle = '#2a2a30'; c.fillRect(0, 1640, W, H); for (let i = 0; i < 14; i++) { const fx = 120 + (i % 5) * 200 + (Math.floor(i / 5) % 2) * 90, fy = 1300 - Math.floor(i / 5) * 200 - lt * 260; avion(fx, fy, .7 - Math.floor(i / 5) * .1, Math.PI); }
      if (lt < .05) sfx('temblor', t, .8, d); R.rueda(c, W / 2, 1720, 350, clamp(k / .6), { prefijo: '~', etiqueta: 'GERMAN BOMBERS', size: 110 }); if (Math.abs(k - .6) < .03) sfx('ding', t, 1);
      big('UP THE THAMES', TX, 1, '#ffffff'); return [T('BOMBERS', '~350', ROJO), T('ROUTE', 'THAMES'), T('ESCORT', 'FIGHTERS')]; },
    // mapa: la curva del Támesis; la mira baja hasta la calle de Bob
    objetivo(t, lt, d, l) { const k = lt / d; c.fillStyle = '#e8dcb8'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(120,100,70,.3)'; c.lineWidth = 3; for (let i = 0; i < 20; i++) { c.beginPath(); c.moveTo(0, i * 100); c.lineTo(W, i * 100 + 40); c.stroke(); }
      c.strokeStyle = '#4a8ac0'; c.lineWidth = 90; c.lineCap = 'round'; c.beginPath(); c.moveTo(-50, 760); c.bezierCurveTo(500, 700, 760, 820, 700, 1100); c.bezierCurveTo(640, 1420, 300, 1320, 360, 1120); c.bezierCurveTo(400, 950, 800, 1500, 1150, 1400); c.stroke();
      etq(520, 1180, 'ISLE OF DOGS', '#1d3a5a', 36); c.fillStyle = '#6a5a4a'; for (let i = 0; i < 8; i++) { c.fillRect(760 + (i % 4) * 50, 1180 + Math.floor(i / 4) * 60, 36, 40); } etq(860, 1100, 'DOCKS', '#1d1b26', 44);
      const z = ease(clamp(k / .6)), cx = lerp(540, 830, z), cy = lerp(900, 1230, z), r = lerp(360, 120, z); c.strokeStyle = ROJO; c.lineWidth = 10; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.moveTo(cx - r - 40, cy); c.lineTo(cx + r + 40, cy); c.moveTo(cx, cy - r - 40); c.lineTo(cx, cy + r + 40); c.stroke();
      if (k > .6) { etq(640, 1040, 'BOB\'S STREET', ROJO, 56); R.sello(c, W / 2, 1720, 'TARGET', ROJO, (k - .6) / .2, -.06, 0, 100); if (Math.abs(k - .62) < .03) sfx('golpe', t, .9); }
      big('THE TARGET', TX, 1.05, '#1d1b26'); return [T('TARGET', 'DOCKS', ROJO), T('ALSO', 'BOB\'S STREET', ROJO), T('BOB', 'UNAWARE')]; },
    bob(t, lt, d, l) { const k = lt / d; cielo('#d8603a', '#ffb070', 1400); humo(t); casas(1420, 460, .6); c.fillStyle = '#2a2628'; c.fillRect(0, 1420, W, H);
      for (let i = 0; i < 4; i++) avion(((t * 260 + i * 320) % 1500) - 200, 600 + i * 70, .5, Math.PI / 2); if ((t * 2) % 1 < .04) sfx('whoosh', t, .3);
      bob(540, SUELO + 140, 2.3, { cara: k > .5 ? 'pillo' : 'neutral', mira: -.2, cabeza: -.3, manoD: [110, -170], codoD: 1 }); taza(540 + 110 * 2.3, SUELO + 140 - 170 * 2.3 + 30, .9, t); if (k > .5) etq(820, 1000, 'SIP', '#fff', 70, .1);
      big('STILL HOLDING HIS TEA', TX, .9, ORO); return [T('BOB', 'SIPPING', ORO), T('BOMBERS', 'OVERHEAD', ROJO), T('PLAN', 'NONE', ROJO)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); c.fillStyle = '#18161c'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(540, 1000, 50, 540, 1000, 700); g.addColorStop(0, 'rgba(255,120,60,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      bob(540, 1300, 2.0, { cara: 'neutral' }); taza(700, 1060, .6, t); const p = 1 + .08 * Math.sin(t * 7); c.save(); c.translate(540, 760); c.scale(p, p); etq(0, 0, 'HOW?', ROJO, 150); c.restore();
      big('BOB DIES TONIGHT', TX, 1, ROJO); caja('▶ FULL DAY: RELATED VIDEO');
      return [T('BOB', 'DOOMED', ROJO), T('CAUSE', '???', ORO), T('FULL DAY', 'LINKED', VERDE)]; },
  };
  const GOLPES = { gancho: [0], te: [], sirenas: [0], bombarderos: [.6], objetivo: [.62], bob: [], final: [0] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'LONDON 1940', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, '10 HOURS LEFT', 1, .9, ROJO); c.restore();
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
