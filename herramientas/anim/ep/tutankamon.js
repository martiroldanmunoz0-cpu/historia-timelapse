// Short 021 · La maldición de Tutankamón (reglas 19-21b, voz C3).
// escenas: gancho | canario | jefe | prensa | ciencia | bob | bob2 | final  (+ bucle al fotograma 0)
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
  const CARTER = S.nuevo({ cuerpo: '#e6dcc2', cuello: '#ffffff', cinto: '#6a4a2a', pelo: 'corto', colorPelo: '#3a2a1a' });
  const LORD = S.nuevo({ cuerpo: '#3a3a48', cuello: '#ffffff', cinto: '#1a1a1a', pelo: 'corto', colorPelo: '#7a6a5a' });
  const CIENT = S.nuevo({ cuerpo: '#ffffff', cuello: '#dfe8f0', cinto: '#9ab' });
  const BOB = { ...S.BOB, cuerpo: '#6a8a5a', cuello: '#e8e2d2' };
  const HEAD = -220, HR = 52;
  // salacot de explorador sobre la cabeza
  function salacot(x, y, s) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.fillStyle = '#efe4c4'; c.strokeStyle = INK; c.lineWidth = r * .06;
    c.beginPath(); c.ellipse(0, -r * .55, r * 1.45, r * .32, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(0, -r * .6, r * .95, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#a8884a'; c.fillRect(-r * .95, -r * .78, r * 1.9, r * .16); c.restore(); }
  const carter = (x, y, s, o = {}) => { S.dibujar(c, x, y, s, { ...CARTER, t: NOW, barba: '#3a2a1a', ...o }); salacot(x, y, s); };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  // farol con halo
  function farol(x, y, s, t) { const f = .85 + .15 * Math.sin(t * 13) * Math.sin(t * 7); const g = c.createRadialGradient(x, y, 10, x, y, 420 * s); g.addColorStop(0, `rgba(255,210,120,${.55 * f})`); g.addColorStop(1, 'rgba(255,180,80,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 420 * s, 0, 7); c.fill();
    c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 6; c.fillStyle = '#3a2e22'; c.fillRect(-34, -60, 68, 14); c.fillRect(-30, 46, 60, 14); c.fillStyle = `rgba(255,220,130,${f})`; c.fillRect(-26, -46, 52, 92); c.strokeRect(-26, -46, 52, 92);
    c.beginPath(); c.arc(0, -70, 20, Math.PI, 0); c.stroke(); c.restore(); }
  // máscara de oro de Tutankamón (nemes a rayas oro/azul, cara dorada, barba postiza)
  function mascara(x, y, s, t, ojos = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 6;
    c.fillStyle = '#e2b23a'; c.beginPath(); c.moveTo(-200, 260); c.lineTo(-170, -60); c.quadraticCurveTo(-150, -230, 0, -240); c.quadraticCurveTo(150, -230, 170, -60); c.lineTo(200, 260); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); c.fillStyle = '#2a4a9b'; for (let i = -8; i < 12; i++) { c.fillRect(-220, -240 + i * 34, 440, 16); } c.restore();
    c.fillStyle = '#f0c24a'; c.beginPath(); c.ellipse(0, 10, 112, 140, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#d9a22a'; c.beginPath(); c.moveTo(-26, 150); c.lineTo(26, 150); c.lineTo(20, 260); c.lineTo(-20, 260); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#2a4a9b'; for (let i = 0; i < 4; i++) c.fillRect(-22, 168 + i * 24, 44, 9);
    for (const sx of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(sx * 46, -10, 30, 15, 0, 0, 7); c.fill(); c.lineWidth = 7; c.stroke(); c.fillStyle = ojos > 0 ? `rgb(${200 + 55 * ojos},40,30)` : INK; c.beginPath(); c.arc(sx * 46, -10, 11, 0, 7); c.fill();
      c.strokeStyle = INK; c.lineWidth = 9; c.beginPath(); c.moveTo(sx * 18, -42); c.lineTo(sx * 84, -40); c.lineTo(sx * 100, -24); c.stroke(); c.lineWidth = 6; }
    c.beginPath(); c.moveTo(-6, 0); c.lineTo(-12, 50); c.lineTo(12, 50); c.stroke(); c.fillStyle = '#b8462a'; c.beginPath(); c.ellipse(0, 88, 30, 10, 0, 0, 7); c.fill();
    c.fillStyle = '#e2b23a'; c.beginPath(); c.moveTo(-18, -228); c.quadraticCurveTo(0, -290, 18, -228); c.fill(); c.stroke(); c.restore(); }
  function tumba(t) { c.fillStyle = '#1e1712'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 4;
    for (let f = 0; f < 22; f++) for (let i = 0; i < 6; i++) { const x = ((f % 2) * 90 + i * 180) - 40, y = f * 90; c.fillStyle = `rgba(${90 + rnd(f * 7 + i) * 30},${66 + rnd(f + i) * 20},40,1)`; c.fillRect(x + 3, y + 3, 174, 84); }
    c.fillStyle = '#3a2a1c'; c.fillRect(0, SUELO, W, H); }
  // jaula con canario
  function jaula(x, y, s, t, vacia) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#b8902a'; c.lineWidth = 6; c.beginPath(); c.arc(0, -150, 110, Math.PI, 0); c.stroke();
    for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * 26, -150 - Math.sqrt(Math.max(0, 110 * 110 - (i * 26) ** 2))); c.lineTo(i * 26, 0); c.stroke(); } c.fillStyle = '#8a6a1a'; c.fillRect(-120, 0, 240, 18); c.beginPath(); c.moveTo(-100, -70); c.lineTo(100, -70); c.stroke();
    if (!vacia) { const b = Math.sin(t * 9) * 4; c.fillStyle = '#ffd92a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(0, -100 + b, 34, 26, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(26, -124 + b, 18, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#f08a1a'; c.beginPath(); c.moveTo(42, -126 + b); c.lineTo(58, -120 + b); c.lineTo(42, -116 + b); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(30, -128 + b, 4, 0, 7); c.fill(); }
    else { c.fillStyle = '#ffd92a'; for (let i = 0; i < 5; i++) { c.save(); c.translate(-60 + i * 30, -12 - rnd(i) * 20); c.rotate(rnd(i + 3) * 3); c.beginPath(); c.ellipse(0, 0, 14, 5, 0, 0, 7); c.fill(); c.restore(); } }
    c.restore(); }
  // cobra en el suelo: cuerpo en S, capucha abierta; panza = bulto del canario
  function serpiente(x, y, s, t, sube, panza = 0, abre = 0) { c.save(); c.translate(x, y); c.scale(s, s); const sw = Math.sin(t * 5) * 14, hy = -60 - 280 * sube;
    c.strokeStyle = '#5a4a1a'; c.lineCap = 'round'; c.lineWidth = 40; c.beginPath(); c.moveTo(-220, 0); c.quadraticCurveTo(-120, -30, -40, 0); c.quadraticCurveTo(40, 20, 20, -40); c.bezierCurveTo(-20 + sw, -120, 40 - sw, hy + 120, 0, hy + 40); c.stroke();
    c.strokeStyle = '#c8a84a'; c.lineWidth = 16; c.stroke(); if (panza > 0) { c.fillStyle = '#8a7a2a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(-110, -12, 40 * panza, 30 * panza, 0, 0, 7); c.fill(); c.stroke(); }
    c.fillStyle = '#6a5a22'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(0, hy - 50); c.bezierCurveTo(90, hy - 40, 80, hy + 60, 0, hy + 60); c.bezierCurveTo(-80, hy + 60, -90, hy - 40, 0, hy - 50); c.fill(); c.stroke();
    c.fillStyle = '#e8d07a'; c.beginPath(); c.ellipse(0, hy + 10, 26, 40, 0, 0, 7); c.fill(); c.fillStyle = '#ff4a2a'; for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 18, hy - 18, 8, 0, 7); c.fill(); }
    if (abre > 0) { c.fillStyle = '#7a1a1a'; c.beginPath(); c.ellipse(0, hy - 60, 26, 30 * abre, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * 14, hy - 80); c.lineTo(sx * 9, hy - 56); c.lineTo(sx * 4, hy - 80); c.fill(); } }
    c.restore(); }
  function mosquito(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 4; const a = Math.sin(t * 60) * .6;
    c.fillStyle = 'rgba(200,230,255,.7)'; for (const sx of [-1, 1]) { c.save(); c.rotate(sx * (.5 + a)); c.beginPath(); c.ellipse(0, -40, 16, 44, 0, 0, 7); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle = '#3a3030'; c.beginPath(); c.ellipse(-20, 0, 40, 12, 0, 0, 7); c.fill(); c.beginPath(); c.arc(28, -2, 12, 0, 7); c.fill(); c.beginPath(); c.moveTo(36, 2); c.lineTo(80, 16); c.stroke();
    for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-10 + i * 14, 8); c.lineTo(-24 + i * 14, 40); c.stroke(); } c.restore(); }
  function periodico(x, y, s, rot, tit) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#f2ecd8'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-300, -200, 600, 400); c.strokeRect(-300, -200, 600, 400);
    c.fillStyle = INK; c.font = '900 30px serif'; c.textAlign = 'center'; c.fillText('THE DAILY HERALD', 0, -160); c.fillRect(-280, -146, 560, 4); c.font = '900 64px Inter'; c.fillStyle = '#8a1a1a'; tit.split('|').forEach((l, i) => c.fillText(l, 0, -70 + i * 72));
    c.fillStyle = 'rgba(30,30,40,.25)'; for (let i = 0; i < 5; i++) c.fillRect(-270, 90 + i * 20, 540 - (i % 2) * 120, 9); c.restore(); }
  // sarcófago con tapa; a = ángulo/altura de la tapa (0 = en su sitio arriba colgando, 1 = caída)
  function sarcofago(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#a89878'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(-260, -230, 520, 230); c.strokeRect(-260, -230, 520, 230);
    c.strokeStyle = 'rgba(60,40,20,.5)'; c.lineWidth = 4; for (let i = 0; i < 4; i++) { c.strokeRect(-230 + i * 118, -200, 100, 170); } c.restore(); }
  function tapa(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#8a7a62'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.roundRect(-290, -50, 580, 100, 20); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(40,30,20,.5)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-240 + i * 96, -30); c.lineTo(-240 + i * 96, 30); c.stroke(); } c.restore(); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('jefe')) - .1], [ini(esc('jefe')) + .15, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: Carter con su farol ante la máscara de oro; sello CURSED?! ----------
  const ledger0 = () => [T('TOMB', 'KING TUT'), T('OPENED', '1922'), T('CURSE', '?', ROJO)];
  const gancho0 = (t, k = 1) => { tumba(t); farol(330, 900, 1.1, t); mascara(720, 980, 1.25 + .01 * Math.sin(t * 2), t, k == null ? 0 : clamp(k)); carter(300, SUELO + 60, 2.4, { cara: 'sorpresa', mira: .8, manoD: [80, -250], codoD: -1 }); farol(300 + 80 * 2.4, SUELO + 60 - 250 * 2.4 + 60, .9, t);
    bob(990, SUELO + 40, 1.1, { cara: 'feliz', mira: -.6 }); if (k != null) R.sello(c, 700, 560, 'CURSED?!', ROJO, k, -.1, 0, 110); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); } gancho0(t, .1 + lt / .4); big('KING TUT\'S CURSE', TX, .95, ORO);
      const k = lt / d; if (k > .5) { R.rueda(c, W / 2, 1740, 16, clamp((k - .5) / .3), { prefijo: '+', etiqueta: 'MORE YEARS FOR CARTER', size: 100 }); if (Math.abs(k - .8) < .03) sfx('ding', t, 1.1); }
      return k > .5 ? [T('WHO', 'CARTER'), T('OPENED', '1922'), T('LIVED', '+16 YRS', VERDE)] : ledger0(); },
    // frase 2: plano nuevo. La jaula del canario y la cobra que sube. GULP.
    canario(t, lt, d, l) { const k = lt / d; c.fillStyle = '#efe0c0'; c.fillRect(0, 0, W, H); c.fillStyle = '#d8c49a'; c.fillRect(0, SUELO - 300, W, 300); c.fillStyle = '#8a6a3a'; c.fillRect(0, SUELO, W, H);
      c.fillStyle = '#7a5a2a'; c.fillRect(420, 1060, 560, 30); c.fillRect(450, 1090, 24, SUELO - 1090); c.fillRect(926, 1090, 24, SUELO - 1090);
      const comido = k > .45; jaula(700, 1060, 1.5, t, comido); if (!comido) serpiente(560, SUELO, 1.4, t, ease(clamp(k / .4)), 0, k > .35 ? 1 : 0); else { serpiente(560, SUELO, 1.4, t, .55, 1); etq(560, 820, 'GULP!', ROJO, 90, -.08); if (lt < d * .47) sfx('golpe', t, .8); }
      carter(170, SUELO + 40, 1.6, { cara: comido ? 'miedo' : 'sorpresa', mira: .7 });
      if (k > .6) R.sello(c, W / 2, 1720, 'ALLEGEDLY', ORO, (k - .6) / .2, -.06, 0, 80);
      big('BAD OMEN #1', TX, 1, '#ffffff'); return [T('PET', 'CANARY', ORO), T('EATEN BY', comido ? 'COBRA' : '…', ROJO), T('SOURCE', 'NEWSPAPERS')]; },
    // el jefe rico (Lord Carnarvon) se afeita y se corta la picadura del mosquito
    jefe(t, lt, d, l) { const k = lt / d; c.fillStyle = '#4a3a5a'; c.fillRect(0, 0, W, H); c.fillStyle = '#6a5a7a'; for (let i = 0; i < 6; i++) c.fillRect(i * 190, 0, 90, SUELO); c.fillStyle = '#3a2a2a'; c.fillRect(0, SUELO, W, H);
      c.fillStyle = '#c9a23a'; c.fillRect(640, 560, 340, 460); c.fillStyle = '#bcd8ec'; c.fillRect(664, 584, 292, 412); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(640, 560, 340, 460);
      const cae = clamp((k - .62) / .25), lx = 400; S.dibujar(c, lx, SUELO + 40, 2.2, { ...LORD, t, chistera: true, barba: '#7a6a5a', cara: k > .62 ? 'muerto' : k > .4 ? 'miedo' : 'serio', mira: .8, inclina: -1.3 * ease(cae), manoD: k < .62 ? [90, -330] : undefined, codoD: -1 });
      if (k < .62) { c.save(); c.translate(lx + 90 * 2.2, SUELO + 40 - 330 * 2.2); c.fillStyle = '#d8dde4'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-10, -50, 70, 16); c.strokeRect(-10, -50, 70, 16); c.restore(); }
      if (k < .4) { mosquito(lx + 140 + Math.sin(t * 7) * 90, 800 + Math.cos(t * 5) * 60, 1.5, t); etq(800, 1140, 'MOSQUITO', ROJO, 52); if ((t * 4) % 1 < .1) sfx('tics', t, .3, .1); }
      else if (k < .62) { etq(560, 780, 'NICK!', ROJO, 90, .1); c.fillStyle = ROJO; c.beginPath(); c.arc(lx + 36, SUELO + 40 - 220 * 2.2 + 30, 10, 0, 7); c.fill(); if (lt < d * .42) sfx('golpe', t, .7); }
      else { R.sello(c, W / 2, 1720, '~5 MONTHS LATER', ROJO, (k - .62) / .2, -.05, 0, 70); }
      big('THE RICH BOSS', TX, 1, '#ffffff'); return [T('WHO', 'LORD CARNARVON'), T('ROLE', 'PAID FOR DIG', ORO), T('KILLER', k > .4 ? 'MOSQUITO' : '…', ROJO)]; },
    // la prensa vende la maldición; la "inscripción" es inventada
    prensa(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a1a1a'; c.fillRect(0, 0, W, H);
      const tits = ['MUMMY\'S|CURSE!', 'TUT STRIKES|AGAIN!', 'WHO\'S|NEXT?!']; tits.forEach((tt, i) => { const a = clamp((k - i * .15) / .15); if (a <= 0) return; if (a < .2) sfx('whoosh', t, .4); periodico(540 + (i - 1) * 110, 720 + i * 210, .4 + .75 * ease(a), (1 - ease(a)) * 6 + (i - 1) * .12, tt); });
      if (k > .5) { c.save(); c.translate(540, 1730); c.fillStyle = '#e8d4a0'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-420, -90, 840, 180); c.strokeRect(-420, -90, 840, 180); c.fillStyle = INK; c.font = 'italic 900 44px serif'; c.textAlign = 'center'; c.fillText('"DEATH SHALL COME ON', 0, -14); c.fillText('SWIFT WINGS…"', 0, 44); c.restore(); }
      if (k > .68) R.sello(c, W / 2, 1720, 'MADE UP', ROJO, (k - .68) / .15, -.12, 0, 100);
      big('THE CURSE SOLD PAPERS', TX, .85, ORO); return [T('SOURCE', 'NEWSPAPERS', ROJO), T('IN THE TOMB', 'NO CURSE'), T('SALES', 'HUGE', VERDE)]; },
    // la ciencia: ~25 personas, media ~70 años
    ciencia(t, lt, d, l) { const k = lt / d; c.fillStyle = '#e8f0f6'; c.fillRect(0, 0, W, H); c.fillStyle = '#cfdce8'; c.fillRect(0, SUELO, W, H);
      const n = Math.floor(clamp(k / .5) * 25); for (let i = 0; i < 25; i++) { const x = 170 + (i % 5) * 130, y = 590 + Math.floor(i / 5) * 112; c.globalAlpha = i < n ? 1 : .15; S.dibujar(c, x, y + 60, .42, { ...CARTER, t: t + i, cara: i < n ? 'contento' : 'neutral' }); }
      c.globalAlpha = 1; if (n > 0 && n < 25 && (t * 12) % 1 < .2) sfx('tics', t, .25, .05);
      S.dibujar(c, 930, SUELO + 40, 1.5, { ...CIENT, t, gafas: true, cara: 'listo', prop: 'pergamino', mira: -.6 });
      R.rueda(c, W / 2, 1290, 70, clamp((k - .35) / .35), { prefijo: '~', etiqueta: 'AVERAGE AGE AT DEATH', size: 120 }); if (Math.abs(k - .7) < .03) sfx('ding', t, 1.1);
      if (k > .75) R.sello(c, W / 2, 1740, 'NO CURSE', VERDE, (k - .75) / .15, -.05, 0, 90);
      big('SCIENCE CHECKED', TX, 1, '#1d3a5a'); return [T('STUDY', 'BMJ 2002'), T('PEOPLE', '~25'), T('AVG AGE', k > .7 ? '~70' : '…', VERDE)]; },
    camara(t) { tumba(t); farol(170, 700, 1, t); farol(910, 700, 1, t); c.fillStyle = '#c9a23a'; c.fillRect(0, 300, W, 26); },
    // Bob lee la maldición en voz alta junto al sarcófago; la tapa cuelga de cuerdas sobre él
    bob(t, lt, d, l) { const k = lt / d; ESC.camara(t); sarcofago(700, SUELO, 1.0); const w = k > .55 ? Math.sin(t * 18) * .06 * (k - .4) * 3 : Math.sin(t * 2) * .02;
      c.strokeStyle = '#f0e0a8'; c.lineWidth = 12; c.beginPath(); c.moveTo(560, 330); c.lineTo(560 + 300 * Math.sin(w) - 100, 640); c.moveTo(840, 330); c.lineTo(840 + 300 * Math.sin(w) - 100, 640); c.stroke(); tapa(600 + 300 * Math.sin(w), 660, 1.0, w * 2);
      bob(380, SUELO + 40, 2.1, { cara: 'pillo', prop: 'pergamino', mira: .5, habla: (Math.sin(t * 14) + 1) / 2 });
      c.save(); c.translate(320, 1000); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(-250, -80, 500, 130, 30); c.fill(); c.stroke(); c.fillStyle = INK; c.font = 'italic 900 38px Inter'; c.textAlign = 'center'; c.fillText('"DEATH ON SWIFT', 0, -24); c.fillText('WINGS…" BLAH BLAH', 0, 26); c.restore();
      if (k > .55) { etq(760, 520, 'CREAK…', ORO, 70, .08); if ((t * 3) % 1 < .1) sfx('tics', t, .3, .1); }
      big('TESTING THE CURSE', TX, .95, '#ffffff'); return [T('BOB', 'READING', ORO), T('CURSE', 'FAKE', VERDE), T('ROPE', k > .55 ? 'OLD' : 'FINE', k > .55 ? ROJO : '#fff')]; },
    bob2(t, lt, d, l) { if (lt < .05) { sfx('golpe', t, 1.2); sfx('boom', t, .9); } const fl = .3; ESC.camara(t); sarcofago(700, SUELO, 1.0);
      if (lt < fl) { const a = clamp(lt / fl); tapa(lerp(560, 360, a), lerp(660, SUELO - 50, a * a), 1.0, lerp(.1, 0, a)); bob(380, SUELO + 40, 2.1, { cara: 'miedo', mira: -.2, prop: 'pergamino' }); etq(540, 620, 'BONK!', ROJO, 120, -.1);
        return [T('BOB', 'BONK', ROJO), T('CURSE', 'FAKE', VERDE), T('LID', 'REAL', ROJO)]; }
      const q = lt - fl; S.aplastado(c, 420, SUELO + 10, 1.4, BOB); tapa(360, SUELO - 50, 1.0, 0); c.strokeStyle = INK; c.lineWidth = 8; for (const lx of [170, 210]) { c.beginPath(); c.moveTo(lx, SUELO - 10); c.lineTo(lx - 20, SUELO + 40); c.stroke(); }
      if (q > .3) { S.fantasma(c, 380, SUELO - 160, 1.6, clamp((q - .3) / 1.2), t); R.sello(c, W / 2, 1700, 'RIP BOB', ROJO, (q - .4) / .35, -.06, 0, 90); }
      big('THE LID WAS REAL', TX, 1, '#ffffff'); return [T('BOB', 'GHOST', '#c9c4ff'), T('CURSE', 'FAKE', VERDE), T('LID', '~1 TON', ROJO)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); tumba(t); c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, 0, W, H); farol(540, 950, 1.3, t); mascara(540, 1000, 1.3, t, .5 + .5 * Math.sin(t * 3));
      big('STILL GOING IN?', TX, 1, ORO); caja('WOULD YOU GO IN? ↓');
      return [T('CARTER', '+16 YRS', VERDE), T('CURSE', 'MADE UP', ROJO), T('YOU', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], canario: [.45], jefe: [.4, .62], prensa: [.68], ciencia: [.75], bob: [.55], bob2: [0], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'KING TUT\'S CURSE', 1, 1.0, ORO); C.grande(c, 1080, 480, 'DIDN\'T WORK?', 1, .8, '#ffffff'); c.restore();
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
