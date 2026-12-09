// Short 017 (A, rápido, regla 19) y 018 (B, estilo actual) · PRUEBA A/B · Los vikingos nunca llevaron cuernos.
// escenas A: gancho | cero | pregunta | casco | bronce | bob | bob2 | final            (+ bucle al fotograma 0)
// escenas B: ganchoB | quiz | incursiones | unico | casco | bronce | bob | tormenta | bob2 | wait | finalB
(function () {
  const W = 1080, H = 1920, S = Stickman, C = Capa, R = Recompensas;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', ORO = R.ORO, ROJO = R.ROJO, VERDE = R.VERDE, TX = 430, SUELO = 1420;
  let TL = null, NOW = 0, B = false; const SFX = [], vistos = new Set(); window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  const ini = l => l.inicio - .05, esc = n => TL.lineas.find(l => l.escena === n);
  const T = (k, v, color) => ({ k, v, color });
  const etq = (x, y, txt, col = '#fff', sz = 50, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.font = `900 ${sz}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = sz / 5; c.strokeStyle = INK; c.strokeText(txt, 0, 0); c.fillStyle = col; c.fillText(txt, 0, 0); c.restore(); };
  const big = (txt, y = TX, sc = 1, col = '#ffffff') => C.grande(c, W, y, txt, 1, sc, col);
  const caja = (txt, y = 1700, col = ORO, w = 760) => { const p = 1 + .05 * Math.sin(NOW * 8); c.save(); c.translate(W / 2, y); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.9)'; c.beginPath(); c.roundRect(-w / 2, -55, w, 110, 30); c.fill(); c.strokeStyle = col; c.lineWidth = 5; c.stroke(); c.fillStyle = col; c.font = '900 54px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 4, w - 40); c.restore(); };

  // ---------- reparto (todo nuevo para este Short) ----------
  const VIK = [['#6a5440', '#c9a23a', 'corto'], ['#4a5a6a', '#8a3a1a', 'despeinado'], ['#5a6a3a', '#3a2a1a', 'corto']].map(([cu, ba, pe]) => S.nuevo({ cuerpo: cu, cuello: '#8a6a4a', cinto: '#3a2a1a', barba: ba, pelo: pe, colorPelo: ba }));
  const BOB = { ...S.BOB, cuerpo: '#7a5a3a', cuello: '#a07a4a', cinto: '#3a2a1a' };
  const GRANJERO = S.nuevo({ cuerpo: '#4a5a3a', cuello: '#d8d0b8', pelo: 'calvo', gorra: '#3a3a30' });
  const NINO = S.nuevo({ cuerpo: '#2a6ad0', cuello: '#e0e0e0', pelo: 'despeinado', colorPelo: '#e0b050' });
  const FAN = S.nuevo({ cuerpo: '#7a1a8a', cuello: '#ffd23f', pelo: 'mono', colorPelo: '#c96a2a' });
  const CANTANTE = S.nuevo({ cuerpo: '#c9cdd2', cuello: '#8a8f96', cinto: '#a07a2c', pelo: 'mono', colorPelo: '#e0b050' });
  const HEAD = -220, HR = 52; // cabeza del muñeco (coordenadas sin escalar)

  // ---------- piezas ----------
  function cuerno(sx, r, col) { c.beginPath(); c.moveTo(sx * r * .78, -r * .78); c.quadraticCurveTo(sx * r * 1.55, -r * .95, sx * r * 1.75, -r * 1.85); c.quadraticCurveTo(sx * r * 1.25, -r * .55, sx * r * .98, -r * .3); c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = r * .06; c.strokeStyle = INK; c.stroke(); }
  function metalGrad(r) { const g = c.createLinearGradient(-r * 2, -r * 2, r * 2, 0); g.addColorStop(0, '#f4f7fa'); g.addColorStop(.4, '#9aa4ae'); g.addColorStop(.7, '#e6ecf0'); g.addColorStop(1, '#6a7480'); return g; }
  // casco con cuernos sobre la cabeza de un muñeco dibujado en (x, y) a escala s. tipo: 'cuernos' | 'real' | 'metalBob'
  function cascoEn(x, y, s, tipo, dir = 1) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.scale(dir, 1);
    if (tipo === 'metalBob') { for (const sx of [-1, 1]) cuerno(sx, r * .95, metalGrad(r)); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = r * .05; for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * r * 1.25, -r * .9); c.lineTo(sx * r * 1.5, -r * 1.45); c.stroke(); } c.restore(); return; }
    if (tipo === 'cuernos') for (const sx of [-1, 1]) cuerno(sx, r, '#efe6cf');
    const g = c.createLinearGradient(-r, -r, r, 0); g.addColorStop(0, '#c9ced4'); g.addColorStop(.5, '#7d858e'); g.addColorStop(1, '#4a5058'); c.fillStyle = g;
    c.beginPath(); c.arc(0, -4, r + 4, Math.PI * 1.02, Math.PI * 1.98); c.lineTo(r * .98, -r * .18); c.lineTo(-r * .98, -r * .18); c.closePath(); c.fill(); c.lineWidth = r * .07; c.strokeStyle = INK; c.stroke();
    c.fillStyle = '#5a6068'; c.fillRect(-r, -r * .3, r * 2, r * .16); c.strokeRect(-r, -r * .3, r * 2, r * .16);
    if (tipo === 'real') { c.lineWidth = r * .09; c.strokeStyle = '#4a5058'; for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * r * .36, -r * .02, r * .24, Math.PI * .95, Math.PI * 2.05); c.stroke(); } c.beginPath(); c.moveTo(0, -r * .2); c.lineTo(0, r * .3); c.stroke(); }
    c.restore(); }
  const vik = (i, x, y, s, o = {}, casco = 'cuernos') => { S.dibujar(c, x, y, s, { ...VIK[i % 3], t: NOW, ...o }); cascoEn(x, y - (o.salto || 0) * s, s, casco, o.dir || 1); };
  const bob = (x, y, s, o = {}, cuernos = true) => { S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o }); if (cuernos) cascoEn(x, y - (o.salto || 0) * s, s, 'metalBob', o.dir || 1); };
  // el casco de Gjermundbu como objeto grande (museo)
  function cascoReal(x, y, s, brillo = 0) { c.save(); c.translate(x, y); c.scale(s, s);
    if (brillo > 0) { const h = c.createRadialGradient(0, -60, 20, 0, -60, 320); h.addColorStop(0, `rgba(255,230,160,${.55 * brillo})`); h.addColorStop(1, 'rgba(255,230,160,0)'); c.fillStyle = h; c.fillRect(-340, -380, 680, 640); }
    const g = c.createLinearGradient(-160, -220, 160, 0); g.addColorStop(0, '#9aa0a6'); g.addColorStop(.45, '#6a6258'); g.addColorStop(1, '#3a3430'); c.fillStyle = g; c.strokeStyle = INK; c.lineWidth = 9;
    c.beginPath(); c.arc(0, 0, 170, Math.PI, 0); c.lineTo(170, 20); c.lineTo(-170, 20); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(140,80,40,.35)'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(-120 + rnd(i) * 240, -30 - rnd(i + 5) * 120, 6 + rnd(i + 9) * 14, 0, 7); c.fill(); }
    c.fillStyle = '#5a524a'; c.fillRect(-12, -170, 24, 170); c.strokeRect(-12, -170, 24, 170); c.fillRect(-170, -20, 340, 26); c.strokeRect(-170, -20, 340, 26);
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-80, -100, 22, 60, .5, 0, 7); c.fill();
    c.lineWidth = 22; c.strokeStyle = '#4a443e'; for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 66, 62, 52, Math.PI * .95, Math.PI * 2.05); c.stroke(); } c.beginPath(); c.moveTo(0, 6); c.lineTo(0, 130); c.stroke();
    c.lineWidth = 6; c.strokeStyle = INK; for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 66, 62, 64, Math.PI * .95, Math.PI * 2.05); c.stroke(); }
    c.restore(); }
  // casco con cuernos «de película» como objeto grande
  function cascoFalso(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); for (const sx of [-1, 1]) cuerno(sx, 170, '#efe6cf');
    const g = c.createLinearGradient(-170, -170, 170, 0); g.addColorStop(0, '#d0d4da'); g.addColorStop(1, '#5a6068'); c.fillStyle = g; c.strokeStyle = INK; c.lineWidth = 9;
    c.beginPath(); c.arc(0, 0, 170, Math.PI, 0); c.lineTo(170, 20); c.lineTo(-170, 20); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#c9a23a'; c.fillRect(-170, -24, 340, 34); c.strokeRect(-170, -24, 340, 34); c.restore(); }
  // casco de Veksø (Edad del Bronce): bronce, cuernos enormes y cara de pájaro
  function cascoBronce(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.lineWidth = 8; c.strokeStyle = INK;
    for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * 110, -110); c.bezierCurveTo(sx * 260, -160, sx * 300, -330, sx * 200, -430); c.bezierCurveTo(sx * 250, -320, sx * 210, -190, sx * 140, -70); c.closePath(); c.fillStyle = '#b8862a'; c.fill(); c.stroke(); }
    const g = c.createLinearGradient(-150, -170, 150, 0); g.addColorStop(0, '#e8b85a'); g.addColorStop(1, '#7a5418'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 160, Math.PI, 0); c.lineTo(160, 20); c.lineTo(-160, 20); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#fff4c0'; for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 50, -70, 20, 0, 7); c.fill(); c.stroke(); } c.fillStyle = '#7a5418'; c.beginPath(); c.moveTo(-18, -50); c.lineTo(18, -50); c.lineTo(0, 0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function pedestal(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e8e2d6'; c.strokeStyle = INK; c.lineWidth = 7; c.fillRect(-190, 0, 380, 420); c.strokeRect(-190, 0, 380, 420); c.fillStyle = '#d0c8b8'; c.fillRect(-220, -24, 440, 30); c.strokeRect(-220, -24, 440, 30); c.restore(); }
  function museo(t) { c.fillStyle = '#20222c'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(W / 2, 700, 40, W / 2, 900, 800); g.addColorStop(0, 'rgba(255,240,210,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(255,245,220,.07)'; c.beginPath(); c.moveTo(W / 2 - 60, 0); c.lineTo(W / 2 + 60, 0); c.lineTo(W / 2 + 360, 1200); c.lineTo(W / 2 - 360, 1200); c.closePath(); c.fill(); c.fillStyle = '#2c2a30'; c.fillRect(0, SUELO, W, H - SUELO); }
  // cielo + montañas del fiordo + mar. o.tormenta: noche, lluvia, olas grandes
  function fiordo(t, o = {}) { const tor = o.tormenta || 0, g = c.createLinearGradient(0, 0, 0, 1150);
    g.addColorStop(0, tor ? '#141826' : '#7fb0d8'); g.addColorStop(1, tor ? '#3a4254' : '#e4eef2'); c.fillStyle = g; c.fillRect(0, 0, W, 1150);
    if (tor) for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(20,22,32,.8)'; c.beginPath(); c.ellipse(rnd(i) * W, 300 + rnd(i + 3) * 300, 300, 110, 0, 0, 7); c.fill(); }
    c.fillStyle = tor ? '#1e2430' : '#5a6e7a'; c.beginPath(); c.moveTo(0, 1150); c.lineTo(0, 760); c.lineTo(180, 640); c.lineTo(330, 820); c.lineTo(520, 620); c.lineTo(700, 840); c.lineTo(860, 680); c.lineTo(W, 760); c.lineTo(W, 1150); c.fill();
    if (!tor) { c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(180, 640); c.lineTo(140, 668); c.lineTo(222, 672); c.fill(); c.beginPath(); c.moveTo(520, 620); c.lineTo(478, 660); c.lineTo(566, 664); c.fill(); }
    const m = c.createLinearGradient(0, 1100, 0, H); m.addColorStop(0, tor ? '#1e3040' : '#3a7a9a'); m.addColorStop(1, tor ? '#0a1018' : '#1e4a62'); c.fillStyle = m; c.fillRect(0, 1100, W, H - 1100);
    c.strokeStyle = tor ? 'rgba(200,220,240,.35)' : 'rgba(255,255,255,.35)'; c.lineWidth = 5; for (let r = 0; r < 9; r++) { const y = 1150 + r * 90, a = tor ? 24 : 8; c.beginPath(); for (let x = 0; x <= W; x += 30) c.lineTo(x, y + Math.sin(x * .02 + t * (tor ? 4 : 1.5) + r) * a); c.stroke(); }
    if (tor) { c.strokeStyle = 'rgba(200,210,230,.35)'; c.lineWidth = 3; for (let i = 0; i < 70; i++) { const x = (rnd(i) * W + t * 300) % W, y = (rnd(i + 7) * H + t * 1600) % H; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 16, y + 48); c.stroke(); } } }
  function rayo(x0, y0, x1, y1, seed, a = 1) { c.save(); c.globalAlpha = a; c.strokeStyle = '#ffffff'; c.shadowColor = '#bfe0ff'; c.shadowBlur = 40; c.lineWidth = 14; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x0, y0);
    for (let i = 1; i <= 8; i++) { const k = i / 8; c.lineTo(lerp(x0, x1, k) + (i < 8 ? (rnd(seed + i) - .5) * 140 : 0), lerp(y0, y1, k)); } c.stroke(); c.lineWidth = 5; c.strokeStyle = '#e8f4ff'; c.stroke(); c.restore(); }
  // barco vikingo: casco con tablas, cabeza de dragón, escudos y vela a rayas. y = línea de flotación
  function drakkar(x, y, s, t, o = {}) { c.save(); c.translate(x, y + Math.sin(t * (o.tormenta ? 3 : 1.4)) * 10 * s); c.rotate(Math.sin(t * (o.tormenta ? 2.2 : 1)) * (o.tormenta ? .07 : .02)); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 7;
    if (o.vela !== false) { c.fillStyle = '#6b4a2b'; c.fillRect(-8, -560, 16, 520); c.strokeRect(-8, -560, 16, 520); const ondea = Math.sin(t * 3) * 14;
      c.save(); c.beginPath(); c.moveTo(-230, -520); c.lineTo(230, -520); c.quadraticCurveTo(250 + ondea, -330, 230, -170); c.lineTo(-230, -170); c.quadraticCurveTo(-210 + ondea, -330, -230, -520); c.closePath(); c.fillStyle = '#f2ece0'; c.fill(); c.clip();
      c.fillStyle = '#b8282a'; for (let i = 0; i < 6; i += 2) c.fillRect(-260 + i * 80, -540, 80, 400); c.restore(); c.beginPath(); c.moveTo(-230, -520); c.lineTo(230, -520); c.quadraticCurveTo(250 + ondea, -330, 230, -170); c.lineTo(-230, -170); c.quadraticCurveTo(-210 + ondea, -330, -230, -520); c.stroke(); }
    c.fillStyle = '#7a4a24'; c.beginPath(); c.moveTo(-420, -110); c.quadraticCurveTo(-300, 40, 0, 50); c.quadraticCurveTo(300, 40, 420, -110); c.lineTo(380, -60); c.lineTo(-380, -60); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(40,20,10,.55)'; c.lineWidth = 4; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(-390, -78 + k * 30); c.quadraticCurveTo(0, 20 + k * 12, 390, -78 + k * 30); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 7; c.fillStyle = '#7a4a24'; c.beginPath(); c.moveTo(-420, -110); c.quadraticCurveTo(-480, -220, -430, -300); c.quadraticCurveTo(-400, -330, -370, -300); c.quadraticCurveTo(-420, -240, -380, -120); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#c9a23a'; c.beginPath(); c.moveTo(-430, -300); c.lineTo(-500, -280); c.lineTo(-440, -262); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-418, -292, 7, 0, 7); c.fill();
    c.beginPath(); c.moveTo(420, -110); c.quadraticCurveTo(480, -220, 430, -280); c.quadraticCurveTo(400, -250, 440, -220); c.stroke();
    for (let i = 0; i < 7; i++) { const sx = -300 + i * 100; c.fillStyle = ['#c9a23a', '#b8282a', '#2a5a8a'][i % 3]; c.beginPath(); c.arc(sx, -86, 34, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#d0d4da'; c.beginPath(); c.arc(sx, -86, 9, 0, 7); c.fill(); }
    c.restore(); }
  // escenario de ópera (1876)
  function opera(t, k) { c.fillStyle = '#1a0e14'; c.fillRect(0, 0, W, H); c.fillStyle = '#6a4a2a'; c.fillRect(0, SUELO - 60, W, H); c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 3; for (let x = 0; x < W; x += 90) { c.beginPath(); c.moveTo(x, SUELO - 60); c.lineTo(x - 60, H); c.stroke(); }
    const ab = ease(clamp(k)); for (const sx of [-1, 1]) { c.fillStyle = '#9a1a22'; c.beginPath(); const bx = sx < 0 ? 0 : W, ex = bx + sx * -lerp(540, 200, ab); c.moveTo(bx, 0); c.lineTo(ex, 0); c.quadraticCurveTo(ex + sx * 60, 700, bx + sx * -120, SUELO); c.lineTo(bx, SUELO); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 8; for (let i = 1; i < 5; i++) { const xx = lerp(bx, ex, i / 5); c.beginPath(); c.moveTo(xx, 0); c.quadraticCurveTo(xx + sx * 20, 700, lerp(bx, bx + sx * -120, i / 5), SUELO); c.stroke(); } }
    c.fillStyle = '#7a1018'; c.fillRect(0, 0, W, 90); c.fillStyle = '#c9a23a'; c.fillRect(0, 86, W, 12);
    c.fillStyle = 'rgba(255,240,190,.13)'; c.beginPath(); c.moveTo(W / 2 - 40, 98); c.lineTo(W / 2 + 40, 98); c.lineTo(W / 2 + 330, SUELO); c.lineTo(W / 2 - 330, SUELO); c.closePath(); c.fill();
    for (let i = 0; i < 5; i++) { const f = (t * .5 + i / 5) % 1; etq(W / 2 + 150 + Math.sin(i * 2 + t) * 120, lerp(1000, 520, f), i % 2 ? '♪' : '♫', ORO, 70); } }
  const cantante = (t, x = W / 2, y = SUELO + 20, s = 2.1) => { S.dibujar(c, x, y, s, { ...CANTANTE, t, cara: 'feliz', habla: .6 + .4 * Math.sin(t * 12), manoD: [110, -290], manoT: [-90, -250], codoD: -1, codoT: 1, cabeza: -.15 }); cascoEn(x, y, s, 'cuernos'); };
  // flecha roja que señala algo
  function flecha(x0, y0, x1, y1) { c.strokeStyle = ROJO; c.fillStyle = ROJO; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); const a = Math.atan2(y1 - y0, x1 - x0); c.save(); c.translate(x1, y1); c.rotate(a); c.beginPath(); c.moveTo(26, 0); c.lineTo(-24, -34); c.lineTo(-24, 34); c.closePath(); c.fill(); c.restore(); }

  window.setTimeline = tl => { TL = tl; B = !!tl.lineas.find(l => l.escena === 'quiz');
    if (B) R.musica(sfx, [[0, ini(esc('quiz')) - .1], [ini(esc('incursiones')) + .1, ini(esc('bob2')) - .1], [ini(esc('wait')) + .9, tl.total + .2]]);
    else R.musica(sfx, [[0, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0 (gancho y bucle) ----------
  const ledger0 = () => [T('WHO', 'VIKINGS'), T('WHEN', '~793-1066'), T('HORNS', '?', ORO)];
  const gancho0 = (t, k = 1) => { fiordo(t); drakkar(820, 1250, .7, t); vik(0, 400, 1560, 3.1, { cara: 'orgulloso', manoD: [120, -170], mira: .3 }, 'cuernos');
    if (k != null) R.sello(c, 400, 540, 'FAKE', ROJO, k, -.12, 0, 130); };
  // ---------- escenas ----------
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); } gancho0(t, .05 + lt / .4); big('REAL VIKING HELMET?', TX, .95);
      return ledger0(); },
    cero(t, lt, d, l) { const k = lt / d; museo(t); pedestal(W / 2, 1160, .9); cascoReal(W / 2, 1110, 1.05, 1); if (lt < .05) sfx('ding', t, 1.1);
      const r = clamp(k / .5); if (lt < .05) sfx('tics', t, .5, .5 * d); R.rueda(c, W / 2, 700, 0, r, { etiqueta: 'HORNS', size: 170 }); if (r >= 1) R.chispas(c, W / 2, 700, (k - .5) / .5);
      return [T('REAL HELMET', 'NORWAY'), T('WHEN', '~970'), T('HORNS', '0', ROJO)]; },
    pregunta(t, lt, d, l) { const k = lt / d; fiordo(t); const P = [[NINO, 230, 'COSTUMES'], [FAN, 540, 'SPORTS'], [VIK[1], 850, 'MOVIES']];
      P.forEach(([p, x, txt], i) => { const e = ease(clamp((k - i * .12) / .25)); if (e <= 0) return; if (e < .2 && i) sfx('pop', t, .6); c.save(); c.translate(x, 1500); c.scale(e, e); c.translate(-x, -1500);
        S.dibujar(c, x, 1500, 1.7, { ...p, t, cara: 'contento', manoD: [80, -230], codoD: -1, salto: Math.abs(Math.sin(t * 5 + i)) * 10 }); cascoEn(x, 1500 - Math.abs(Math.sin(t * 5 + i)) * 10 * 1.7, 1.7, 'cuernos'); etq(x, 1080, txt, ORO, 46); c.restore(); });
      big('ALL HAVE 2 HORNS', TX, .9); if (k > .55) R.sello(c, W / 2, 640, 'WHY?', ROJO, (k - .55) / .2, -.08, 0, 120);
      return [T('REAL HELMET', '0 HORNS', ROJO), T('EVERY VIKING', '2 HORNS', ORO), T('WHY', '?', ORO)]; },
    casco(t, lt, d, l) { const k = lt / d; fiordo(t); c.fillStyle = '#4a6a2a'; c.fillRect(0, 1150, W, H); c.fillStyle = '#3a5a22'; c.beginPath(); c.ellipse(560, 1260, 360, 130, 0, Math.PI, 0); c.fill();
      c.fillStyle = '#5a3e26'; c.beginPath(); c.ellipse(600, 1250, 170, 46, 0, 0, 7); c.fill(); const sale = ease(clamp((k - .2) / .35)); cascoReal(600, lerp(1290, 1080, sale), .55, sale);
      if (Math.abs(k - .55) < .03) sfx('ding', t, 1.2); if (sale >= 1) R.chispas(c, 600, 1060, (k - .55) / .45, 30);
      S.dibujar(c, 300, 1430, 1.6, { ...GRANJERO, t, cara: k > .5 ? 'sorpresa' : 'esfuerzo', manoD: [90, -130], manoT: [50, -110], prop: 'martillo', propAng: 1.3 + Math.sin(t * 8) * .3 * (k < .5) });
      R.rueda(c, W / 2, 700, 1943, clamp(k / .45), { año: true, etiqueta: 'NORWAY', size: 120 }); if (lt < .05) sfx('tics', t, .5, .45 * d);
      big(B ? 'NO HORNS' : 'THE ONLY ONE', TX, .9, B ? ROJO : '#ffffff');
      return [T('FOUND', '1943'), T('WHERE', 'NORWAY'), T('COMPLETE ONES', '~1', ORO)]; },
    bronce(t, lt, d, l) { const k = lt / d; museo(t); pedestal(W / 2, 1180, .9); cascoBronce(W / 2, 1150, 1, 0); if (lt < .05) sfx('ding', t, 1);
      const y = 1720, x0 = 120, x1 = 960, kk = ease(clamp(k / .6)); c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); c.moveTo(x0, y); c.lineTo(lerp(x0, x1, kk), y); c.stroke();
      etq(x0 + 40, y - 70, '~900 BC', ORO, 50); if (kk > .95) etq(x1 - 60, y - 70, '793 AD', '#fff', 50); if (kk > .95) R.sello(c, W / 2, y + 80, '~1,700 YEARS', ROJO, (k - .6) / .2, -.04, 0, 62);
      big('BRONZE AGE HORNS', TX, .85, ORO); return [T('HORNED HELMETS', 'BRONZE AGE'), T('WHEN', '~900 BC'), T('GAP', k > .6 ? '~1,700 YRS' : '…', ORO)]; },
    // Bob en la fragua: se hace cuernos de METAL. En la versión A la misma frase sigue en el barco (2.ª mitad).
    fragua(t, lt, k) { c.fillStyle = '#2a1e18'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(780, 1250, 30, 780, 1250, 600); g.addColorStop(0, `rgba(255,140,40,${.55 + .1 * Math.sin(t * 13)})`); g.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = '#3a2a22'; c.fillRect(0, SUELO, W, H); c.fillStyle = '#3a3a40'; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(460, 1260); c.lineTo(700, 1260); c.lineTo(660, 1310); c.lineTo(620, 1310); c.lineTo(620, 1420); c.lineTo(540, 1420); c.lineTo(540, 1310); c.lineTo(500, 1310); c.closePath(); c.fill(); c.stroke();
      c.save(); c.translate(590, 1250); c.rotate(-.3); cuerno(1, 60, metalGrad(60)); c.restore(); R.chispas(c, 600, 1240, (t * 1.6) % 1, 14, [ORO, '#fff', '#ff8a3a']);
      const p = S.ACCIONES.martillar(t, { d: 100, h: -150 }); if (p.golpe) sfx('clink', t, .8); bob(380, SUELO + 30, 1.9, { ...p, cara: 'pillo', propT: null }, k > .3);
      big('METAL HORNS', TX, .95, '#dfe6ec'); return [T('BOB', 'MAKING HORNS', ORO), T('MATERIAL', 'METAL', '#dfe6ec'), T('WHEN', '~900 AD')]; },
    barco(t, lt, k, frase) { fiordo(t, { tormenta: 1 }); if (Math.floor(t * 1.3) % 3 === 0 && (t * 1.3) % 1 < .08) { c.fillStyle = 'rgba(220,230,255,.25)'; c.fillRect(0, 0, W, H); rayo(900, 0, 960, 900, Math.floor(t * 1.3)); sfx('trueno', t, .5); }
      drakkar(560, 1340, 1.15, t, { tormenta: true }); bob(560, 1260, 2.1, { cara: 'feliz', manoD: [80, -280], manoT: [-80, -280], codoD: -1, codoT: 1, salto: 0 });
      etq(330, 760, 'I AM THOR!', '#fff', 60, -.08); flecha(900, 600, 700, 640); etq(900, 550, 'STORM', '#bfe0ff', 50);
      big(frase || 'ON A BOAT. IN A STORM.', TX, .85); return [T('BOB', 'AT SEA', ORO), T('HORNS', 'METAL', '#dfe6ec'), T('WEATHER', 'STORM', ROJO)]; },
    bob(t, lt, d, l) { const k = lt / d; if (lt < .05) sfx('clink', t, .9); if (B) return ESC.fragua(t, lt, k);
      if (k < .45) return ESC.fragua(t, lt, k / .45); if (k < .48) sfx('whoosh', t, .5); return ESC.barco(t, lt, (k - .45) / .55); },
    tormenta(t, lt, d, l) { if (lt < .05) sfx('trueno', t, .6); return ESC.barco(t, lt, lt / d, 'INTO A STORM'); },
    // el rayo cae en los cuernos de Bob
    bob2(t, lt, d, l) { const fl = .45; if (lt < .05) { sfx('trueno', t, 1.3); sfx('chispazo', t, 1); sfx('boom', t, 1); }
      if (lt < fl) { c.fillStyle = lt % .1 < .05 ? '#ffffff' : '#bfe0ff'; c.fillRect(0, 0, W, H); fiordo(t, { tormenta: 1 }); c.fillStyle = `rgba(255,255,255,${.7 * (1 - lt / fl)})`; c.fillRect(0, 0, W, H);
        drakkar(560, 1340, 1.15, t, { tormenta: true }); rayo(520, 0, 590, 620, 77); S.dibujar(c, 560, 1260, 2.1, { ...BOB, t, cuerpo: '#ffffff', cara: 'sorpresa', manoD: [80, -280], manoT: [-80, -280], codoD: -1, codoT: 1 }); cascoEn(560, 1260, 2.1, 'metalBob');
        return [T('BOB', 'ZAP', ROJO), T('HORNS', 'METAL', '#dfe6ec'), T('WEATHER', 'STORM', ROJO)]; }
      const q = lt - fl; fiordo(t, { tormenta: 1 }); drakkar(560, 1340, 1.15, t, { tormenta: true });
      S.dibujar(c, 560, 1260, 2.1, { ...BOB, t, cuerpo: '#2a2a2a', cuello: '#2a2a2a', cara: 'muerto', manoD: [80, -280], manoT: [-80, -280], codoD: -1, codoT: 1 });
      for (let i = 0; i < 4; i++) { const f = (t * .7 + i / 4) % 1; c.fillStyle = `rgba(90,90,90,${.5 * (1 - f)})`; c.beginPath(); c.arc(560 + Math.sin(i * 2) * 30, 900 - f * 300, 30 + f * 70, 0, 7); c.fill(); }
      S.fantasma(c, 560, 1200, 1.7, clamp(q / 1.2), t); R.sello(c, W / 2, 1700, 'RIP BOB', ROJO, (q - .2) / .35, -.06, 0, 90);
      big('THANKS, BOB.', TX, 1.05, '#ffffff'); return [T('BOB', 'GHOST', '#c9c4ff'), T('LIGHTNING', '1', ORO), T('HORNS', 'BAD IDEA', ROJO)]; },
    final(t, lt, d, l) { const k = lt / d; if (lt < .05) { sfx('ding', t, 1.3); sfx('boom', t, .5); } opera(t, k / .3 + 1); cantante(t);
      etq(W / 2, 640, '1876 · AN OPERA', ORO, 72); R.sello(c, W / 2, 1290, 'HORNS ADDED', ROJO, (lt - .3) / .4, -.1, 0, 90);
      big('THE ANSWER', TX, .9, VERDE); caja('HORNS OR NO HORNS? ↓', 1730, ORO, 900);
      return [T('HORNS FROM', 'AN OPERA', ORO), T('WHEN', '1876'), T('VIKINGS', 'NO HORNS', VERDE)]; },
    // ---------- solo versión B (estilo actual) ----------
    ganchoB(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); } const k = lt / d; gancho0(t, k > .45 ? (lt - .45 * d) / .4 : null);
      big(k < .45 ? 'VIKINGS WORE HORNS?' : 'THEY DIDN\'T', TX, .95, k < .45 ? '#ffffff' : ROJO); if (Math.abs(k - .45) < .02) sfx('golpe', t, .9); return ledger0(); },
    quiz(t, lt, d, l) { enCapa(() => gancho0(t, 1)); c.filter = 'blur(6px) brightness(.5) grayscale(1)'; c.drawImage(oc, 0, 0); c.filter = 'none';
      big('WHO ADDED THE HORNS?', TX, .8, ORO); R.quiz(c, W, [['A', 'A HOLLYWOOD MOVIE'], ['B', 'AN OPERA'], ['C', 'A CARTOON']], t - l.inicio, t - (l.fin + .2), (s, v) => sfx(s, t, v));
      return [T('WHO', 'VIKINGS'), T('HORNS', '?', ORO), T('ANSWER', 'A? B? C?', ORO)]; },
    incursiones(t, lt, d, l) { const k = lt / d; fiordo(t); for (let i = 0; i < 3; i++) drakkar(lerp(1300, 260, ease(clamp(k * 1.2 - i * .15))) + i * 330, 1250 + i * 120, .55 + i * .12, t + i);
      R.rueda(c, W / 2, 700, 793, clamp(k / .5), { año: true, etiqueta: 'FIRST BIG RAID', size: 130 }); if (lt < .05) sfx('tics', t, .5, .5 * d); if (k > .55) etq(W / 2, 900, '→ ~300 YEARS OF RAIDS', '#fff', 52);
      R.chip(c, W, t, 'A? B? C?'); big('VIKING RAIDS', TX, .95); return [T('FIRST RAID', '793'), T('RAIDS FOR', '~300 YRS', ORO), T('ANSWER', 'A? B? C?', ORO)]; },
    unico(t, lt, d, l) { const k = lt / d; museo(t); [190, 540, 890].forEach((x, i) => { pedestal(x, 1250, .55); if (i === 1) cascoReal(x, 1220, .55, ease(clamp(k / .4))); else etq(x, 1150, 'EMPTY', 'rgba(255,255,255,.5)', 40); });
      R.rueda(c, W / 2, 760, 1, clamp(k / .4), { etiqueta: 'COMPLETE HELMET FOUND', size: 170 }); R.chip(c, W, t, 'A? B? C?'); big('ONLY ONE', TX, 1, ORO);
      return [T('COMPLETE HELMETS', '~1', ORO), T('VIKING AGE', '~793-1066'), T('ANSWER', 'A? B? C?', ORO)]; },
    wait(t, lt, d, l) { const fz = .9; if (lt < fz) { enCapa(() => ESC.bob2(t, 9, d, l)); if (lt < .05) sfx('rayado', t, .7); R.wait(c, W, H, oc, lt); return [T('ANSWER', '…', ORO), T('WHEN', '?'), T('HORNS', '?')]; }
      const q = lt - fz; if (q < .05) { sfx('ding', t, 1.3); sfx('boom', t, .5); } opera(t, q / .5 + .2); cantante(t, 540, SUELO + 20, 1.9);
      R.tarjeta(c, W, 700, 'B', 'AN OPERA', clamp(q / .3), 'ok'); etq(W / 2, 880, '1876', ORO, 90); R.chip(c, W, t, 'ANSWER: B', true);
      return [T('ANSWER', 'B: OPERA', VERDE), T('WHEN', '1876'), T('VIKINGS', 'NO HORNS', VERDE)]; },
    finalB(t, lt, d, l) { opera(t, 1.2); cantante(t, 540, SUELO + 20, 1.9); big('HORNS OR NO HORNS?', TX, .85, ORO); caja('COMMENT ↓', 1730);
      return [T('HORNS FROM', 'AN OPERA', ORO), T('WHEN', '1876'), T('YOUR VOTE', '↓', VERDE)]; },
  };
  const GOLPES = { gancho: [0], cero: [.5], pregunta: [.55], casco: [.55], bronce: [.6], bob: [0], bob2: [0], final: [0], ganchoB: [0, .45], incursiones: [.5], unico: [.4], wait: [-.9], finalB: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { fiordo(t, { tormenta: 1 }); rayo(700, 0, 560, 700, 5); drakkar(560, 1450, 1, t, { tormenta: true }); vik(0, 560, 1880, 3.6, { cara: 'sorpresa', manoD: [130, -260], manoT: [-110, -280], codoD: -1, codoT: 1 }, 'cuernos');
      c.strokeStyle = ROJO; c.lineWidth = 40; c.lineCap = 'round'; c.beginPath(); c.moveTo(170, 640); c.lineTo(950, 1260); c.moveTo(950, 640); c.lineTo(170, 1260); c.stroke(); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'NO HORNS?!', 1, 1.2, '#ffffff'); C.grande(c, 1080, 480, 'VIKINGS LIED', 1, .8, ORO); c.restore();
    const vg = c.createRadialGradient(MW / 2, MH * .55, Math.min(MW, MH) * .3, MW / 2, MH * .55, Math.max(MW, MH) * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = vg; c.fillRect(0, 0, MW, MH);
    c.restore(); c = prev; };

  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5); const fin = B ? ESC.finalB : ESC.final;
    if (kk < 1) { enCapa(() => gancho0(tf, 1)); fin(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); } gancho0(tf, 1); return ledger0(); }
  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    NOW = t; const L = TL.lineas; let i = 0; for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx) * (1 + .06 * clamp(lt / d)); c.save(); if (z > 1.001) { c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45); }
    const v0 = L[L.length - 1].fin + .3;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.gancho)(t, lt, d, l);
    c.restore();
    if (!B && i >= 2 && i < L.length - 1 && L[i].escena !== 'bob2') R.chip(c, W, t, 'WHY 2 HORNS?');
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .4); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(\d[\d,]*|…)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, null, { pop: true });
  };
  window.__ready = true;
})();
