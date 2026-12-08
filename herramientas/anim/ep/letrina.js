// Short 010: un baño público en la antigua Roma (forica): banco corrido, ~20 desconocidos, sin puertas, la esponja en un palo (tersorium).
// Regla 17: contexto claro en 5 s (qué, dónde, cuándo). Estilo de recompensas (Recompensas).
// escenas: gancho | quiz | banco | charla | agua | wait | compartida | ratas | bob | bob2 | final  (+ bucle al fotograma 0)
(function () {
  const W = 1080, H = 1920, S = Stickman, C = Capa, R = Recompensas;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', ORO = R.ORO, ROJO = R.ROJO, VERDE = R.VERDE, TX = 430;
  const SEAT = 1130, FRENTE = 1400, PASO = 170;

  // ---------- personajes (nuevos: romanos de a pie, s. I-II) ----------
  const TUN = ['#c96a3a', '#e8dcc0', '#6a8ab0', '#8a5a8a', '#d9b44a', '#7a9a5a', '#b04a3a', '#5a6a7a'];
  const ROMANOS = TUN.map((col, i) => S.nuevo({ cuerpo: col, cuello: '#f4efe2', cinto: ['#5a3a20', '#8a6a3a', '#3a2a1a'][i % 3], pelo: ['corto', 'calvo', 'corto', 'lado', 'corto', 'despeinado', 'corto', 'calvo'][i],
    colorPelo: ['#3b2414', '#1a1a1a', '#6b3e1f'][i % 3], barba: i % 3 === 1 ? '#5a3a20' : i === 6 ? '#8a8a8a' : undefined, laurel: i === 4 }));
  const BOB = { ...S.BOB, cuerpo: '#c9a46a', cuello: '#f4efe2', cinto: '#5a3a20' };

  // ---------- sonido ----------
  let TL = null; const SFX = [], vistos = new Set(); window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  const ini = l => l.inicio - .05;
  const esc = n => TL.lineas.find(l => l.escena === n);
  window.setTimeline = tl => { TL = tl;
    R.musica(sfx, [[0, esc('quiz').fin + .15], [ini(esc('banco')), ini(esc('wait'))], [ini(esc('compartida')), ini(esc('bob2'))], [ini(esc('final')), tl.total + .2]]);
    sfx('rio', 0, .3, tl.total); sfx('publico', 0, .25, esc('quiz').fin); };
  const T = (k, v, color) => ({ k, v, color });

  // ---------- la letrina ----------
  function sala(t, o = {}) { // pared con frescos, columnas y la ventana alta
    c.fillStyle = '#e9d9b6'; c.fillRect(0, 0, W, SEAT); c.fillStyle = '#a8442e'; c.fillRect(0, 640, W, SEAT - 640); c.fillStyle = '#2a2a2a'; c.fillRect(0, 630, W, 14);
    c.strokeStyle = '#e9d9b6'; c.lineWidth = 5; for (let x = 40; x < W; x += 260) c.strokeRect(x, 690, 200, 320);
    c.fillStyle = '#5f8a4a'; for (let x = 140; x < W; x += 260) { c.beginPath(); c.arc(x, 850, 30, 0, 7); c.fill(); }
    for (const x of [0, W]) { c.fillStyle = '#efe6d2'; c.fillRect(x - 60, 0, 120, SEAT); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x - 60, 0, 120, SEAT); }
    c.fillStyle = '#9ad0ff'; c.fillRect(W / 2 - 120, 300, 240, 160); c.strokeStyle = '#5a4a3a'; c.lineWidth = 10; c.strokeRect(W / 2 - 120, 300, 240, 160); c.beginPath(); c.moveTo(W / 2, 300); c.lineTo(W / 2, 460); c.stroke();
    const g = c.createLinearGradient(W / 2, 460, W / 2, 1100); g.addColorStop(0, 'rgba(255,240,200,.25)'); g.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(W / 2 - 120, 460); c.lineTo(W / 2 + 120, 460); c.lineTo(W / 2 + 320, 1100); c.lineTo(W / 2 - 320, 1100); c.fill(); }
  // el banco con la gente sentada. gente: [{x, P, o}] (o: opciones de la pose). o.corte: se ve el canal por debajo
  function banco(t, gente, o = {}) {
    const x0 = o.x0 ?? -40, x1 = o.x1 ?? W + 40;
    gente.forEach(g => S.dibujar(c, g.x, SEAT + 92 * g.s, g.s, { ...g.P, t: t + g.x * .01, ...g.o })); // las piernas quedan detrás del frente del banco
    c.fillStyle = '#d8cdb6'; c.fillRect(x0, SEAT - 12, x1 - x0, 26); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(x0, SEAT - 12, x1 - x0, 26); // el asiento
    c.fillStyle = '#c9bc9e'; c.fillRect(x0, SEAT + 14, x1 - x0, FRENTE - SEAT - 14); c.strokeRect(x0, SEAT + 14, x1 - x0, FRENTE - SEAT - 14); // el frente
    const ox = o.off || 0; for (let x = ((ox % PASO) + PASO) % PASO - PASO; x < W + PASO; x += PASO) { c.fillStyle = '#2a2018'; c.beginPath(); c.moveTo(x - 16, SEAT + 14); c.lineTo(x + 16, SEAT + 14); c.lineTo(x + 16, SEAT + 110); c.arc(x, SEAT + 110, 16, 0, Math.PI); c.closePath(); c.fill(); }
    if (o.corte) { const a = o.corte; c.save(); c.globalAlpha = a; c.fillStyle = '#3a2a20'; c.fillRect(x0, SEAT + 150, x1 - x0, FRENTE - SEAT - 150); c.fillStyle = '#4a7a8a'; c.fillRect(x0, FRENTE - 90, x1 - x0, 80);
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 4; for (let i = 0; i < 16; i++) { const x = ((i * 120 + t * 260) % (W + 200)) - 100; c.beginPath(); c.moveTo(x, FRENTE - 60 + (i % 3) * 18); c.lineTo(x + 50, FRENTE - 60 + (i % 3) * 18); c.stroke(); }
      c.restore(); }
    gente.forEach(g => { if (g.o && g.o.sinPiernas) return; for (const sx of [-1, 1]) { const px = g.x + sx * 14 * g.s, sw = Math.sin(t * 3 + g.x) * 4 * (g.balancea || 0);
      c.strokeStyle = INK; c.lineWidth = 5.5 * g.s; c.lineCap = 'round'; c.beginPath(); c.moveTo(px, SEAT + 12); c.lineTo(px + sx * 4 + sw, SEAT + 12 + 100 * g.s); c.stroke();
      c.fillStyle = '#5b3a1e'; c.beginPath(); c.ellipse(px + sx * 4 + sw + 6, SEAT + 16 + 100 * g.s, 12 * g.s, 6 * g.s, 0, 0, 7); c.fill(); c.lineWidth = 2.5; c.stroke(); } }); // las espinillas colgando por delante
    // el canalillo de agua delante del banco (para enjuagar la esponja) y el suelo de mosaico
    c.fillStyle = '#b9ab90'; c.fillRect(0, FRENTE, W, H - FRENTE); c.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < 40; i++) c.fillRect((i * 97) % W, FRENTE + 120 + (i * 53) % (H - FRENTE - 120), 40, 40);
    c.fillStyle = '#4a8aa0'; c.fillRect(0, FRENTE + 30, W, 46); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-5, FRENTE + 30, W + 10, 46);
    c.strokeStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 10; i++) { const x = ((i * 140 + t * 180) % (W + 100)) - 50; c.beginPath(); c.moveTo(x, FRENTE + 50); c.lineTo(x + 40, FRENTE + 50); c.stroke(); } }
  const fila = (n, s, off = 0, extra = {}) => Array.from({ length: n }, (_, i) => ({ x: 120 + i * PASO + off, s, P: ROMANOS[(i + 2) % ROMANOS.length], o: { cara: ['neutral', 'contento', 'serio', 'pillo', 'cansado', 'contento'][i % 6], mira: i % 2 ? -.5 : .5, manoD: [40, -100], manoT: [-40, -100], ...(extra[i] || {}) } }));
  function bocadillo(x, y, txt, a = 1, col = '#fff') { if (a <= 0) return; c.save(); c.globalAlpha = a; c.font = '900 38px Inter'; const w = c.measureText(txt).width + 40; c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 4;
    c.beginPath(); c.roundRect(x - w / 2, y - 36, w, 72, 24); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x - 12, y + 34); c.lineTo(x, y + 60); c.lineTo(x + 14, y + 34); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y + 2); c.restore(); }
  function tersorium(x, y, s, ang, sucia = 0) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); c.fillStyle = '#9a7a4a'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-7, -10, 14, 230); c.strokeRect(-7, -10, 14, 230);
    c.fillStyle = sucia ? '#b8a04a' : '#e8c86a'; c.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, r = 46 + (i % 2) * 10; i ? c.lineTo(Math.cos(a) * r, -40 + Math.sin(a) * r) : c.moveTo(Math.cos(a) * r, -40 + Math.sin(a) * r); } c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(120,90,30,.5)'; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(-24 + rnd(i) * 48, -64 + rnd(i + 3) * 48, 5, 0, 7); c.fill(); } c.restore(); }
  function rata(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#6a6066'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 40, 22, -.3, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(34, -20, 18, 13, -.5, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#e8a0a0'; c.beginPath(); c.arc(30, -36, 8, 0, 7); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(42, -24, 3, 0, 7); c.fill();
    c.strokeStyle = '#c98a8a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-38, 6); c.quadraticCurveTo(-80, 20 + Math.sin(t * 9) * 10, -100, -6); c.stroke(); c.restore(); }
  function llama(x, y, h, t) { for (let i = 0; i < 3; i++) { const w = [70, 46, 24][i], hh = h * [1, .75, .5][i]; c.fillStyle = ['#ff5a1e', '#ffa63a', '#fff2a0'][i];
    c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w * .8, y - hh * .5, x + Math.sin(t * 20 + i) * 14, y - hh); c.quadraticCurveTo(x + w * .8, y - hh * .5, x + w, y); c.closePath(); c.fill(); } }

  // ---------- escenas ----------
  const ledger0 = () => [T('YEAR', '~AD 100'), T('PLACE', 'ROME'), T('SEATS', '~20', ORO)];
  function frame0(t) { sala(t); banco(t, fila(6, 1.15, 0, { 1: { prop: 'pergamino' }, 3: { manoD: [70, -220] } }));
    bocadillo(290, 860 + Math.sin(t * 3) * 4, 'NICE DAY!'); bocadillo(800, 880 + Math.sin(t * 3 + 1) * 4, 'BUSY TODAY');
    c.fillStyle = 'rgba(16,15,22,.85)'; c.beginPath(); c.roundRect(W / 2 - 300, 1680, 600, 90, 20); c.fill(); c.fillStyle = ORO; c.font = '900 52px Inter'; c.textAlign = 'center'; c.fillText('NO DOORS. NO WALLS.', W / 2, 1742); }
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); }
      frame0(t); C.grande(c, W, TX - 60, 'ANCIENT ROME:', 1, .7, '#ffffff'); C.grande(c, W, TX + 60, 'PUBLIC TOILET', 1, .95 + .03 * Math.sin(t * 6), ORO); return ledger0(); },
    quiz(t, lt, d, l) { enCapa(() => frame0(t)); c.filter = 'blur(6px) brightness(.5)'; c.drawImage(oc, 0, 0); c.filter = 'none';
      C.grande(c, W, TX, 'HOW DID YOU WIPE?', 1, .85, ORO);
      R.quiz(c, W, [['A', 'LEAVES'], ['B', 'SPONGE ON A STICK'], ['C', 'YOUR HAND']], t - l.inicio, t - (l.fin + .2), (s, v) => sfx(s, t, v));
      return [T('YEAR', '~AD 100'), T('PLACE', 'ROME'), T('WIPE', '???', ORO)]; },
    banco(t, lt, d, l) { const k = clamp(lt / d), off = -ease(k) * PASO * 3; sala(t); banco(t, fila(10, 1, off), { off });
      const r = clamp(k / .55); if (lt < .05) sfx('tics', t, .5, .55 * d); if (r >= 1 && k < .58) sfx('ding', t, 1);
      R.rueda(c, W / 2, 700, 20, r, { prefijo: '~', etiqueta: 'SEATS IN A ROW', desde: (k - .55) * d });
      if (k > .6) { const x = W / 2, y = 1640; c.fillStyle = '#8a5a3a'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(x - 70, y - 130, 140, 220); c.strokeRect(x - 70, y - 130, 140, 220);
        c.strokeStyle = ROJO; c.lineWidth = 16; c.beginPath(); c.moveTo(x - 110, y - 160); c.lineTo(x + 110, y + 120); c.moveTo(x + 110, y - 160); c.lineTo(x - 110, y + 120); c.stroke(); }
      C.grande(c, W, TX, k > .6 ? 'NO DOORS' : 'ONE LONG BENCH', 1, 1, ORO); return [T('YEAR', '~AD 100'), T('SEATS', r >= 1 ? '~20' : '…', ORO), T('DOORS', '0', '#ff9a8a')]; },
    charla(t, lt, d, l) { const k = clamp(lt / d); c.save(); c.translate(W / 2, 1000); c.scale(1.7, 1.7); c.translate(-W / 2 + 60, -1000); sala(t);
      banco(t, fila(6, 1.15, 0, { 2: { cara: 'contento', habla: Math.abs(Math.sin(t * 9)), manoD: [90, -200] }, 3: { cara: 'contento', habla: Math.abs(Math.sin(t * 9 + 1.5)), mira: -.8 } })); c.restore();
      bocadillo(330, 640, k < .5 ? 'DINNER LATER?' : 'SURE!', 1); bocadillo(760, 760, k < .5 ? '🍇 GRAPES?' : 'HA HA!', 1, '#fff6d0');
      C.grande(c, W, TX - 40, k < .5 ? 'HIP TO HIP' : 'CHATTING', 1, 1, ORO); return [T('YEAR', '~AD 100'), T('PRIVACY', 'NONE', '#ff9a8a'), T('CHAT', 'NORMAL', VERDE)]; },
    agua(t, lt, d, l) { const k = clamp(lt / d); sala(t); banco(t, fila(6, 1.15), { corte: ease(clamp(k * 3)) });
      c.strokeStyle = '#9ad0ff'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(200, FRENTE - 50); c.lineTo(900, FRENTE - 50); c.stroke(); c.fillStyle = '#9ad0ff'; c.beginPath(); c.moveTo(930, FRENTE - 50); c.lineTo(880, FRENTE - 85); c.lineTo(880, FRENTE - 15); c.fill();
      c.fillStyle = '#fff'; c.font = '900 50px Inter'; c.textAlign = 'center'; c.lineWidth = 10; c.strokeStyle = INK; c.strokeText('TO THE SEWER →', W / 2, 1600); c.fillText('TO THE SEWER →', W / 2, 1600);
      C.grande(c, W, TX, 'WATER BELOW', 1, 1, '#9ad0ff'); return [T('YEAR', '~AD 100'), T('BELOW', 'RUNNING WATER', '#9ad0ff'), T('TO', 'SEWER', ORO)]; },
    wait(t, lt, d, l) { const k = clamp(lt / d); if (lt < .05) sfx('rayado', t, 1);
      if (k < .25) { enCapa(() => { sala(t); banco(t, fila(6, 1.15)); }); R.wait(c, W, H, oc, lt); return [T('YEAR', '~AD 100'), T('PLACE', 'ROME'), T('WIPE', '???', ORO)]; }
      sala(t); banco(t, fila(6, 1.15)); c.fillStyle = 'rgba(16,15,22,.55)'; c.fillRect(0, 0, W, H);
      const a = ease(clamp((k - .25) / .2)); tersorium(W / 2, lerp(1500, 1100, a), 1.6 * a + .01, -.25 + Math.sin(t * 3) * .08);
      const kc = clamp((k - .5) / .1); if (kc > 0 && kc < .2) sfx('ding', t, 1);
      R.tarjeta(c, W, 640, 'B', 'SPONGE ON A STICK', kc, 'ok'); R.chispas(c, W / 2, 640, (k - .52) * d / .9, 30, [VERDE, '#fff', ORO]);
      c.fillStyle = '#fff'; c.font = '900 44px Inter'; c.textAlign = 'center'; if (k > .55) c.fillText('"TERSORIUM"', W / 2, 1640);
      C.grande(c, W, TX, k < .5 ? 'HOLD ON' : 'THE ANSWER: B', 1, 1, k < .5 ? '#fff' : VERDE); return [T('YEAR', '~AD 100'), T('WIPE', kc > 0 ? 'SPONGE' : '???', ORO), T('ON A', 'STICK', ORO)]; },
    compartida(t, lt, d, l) { const k = clamp(lt / d); sala(t);
      const g = fila(6, 1.15, 0, { 2: { manoD: [80, 40], cara: 'neutral', inclina: .25 }, 3: { cara: k > .55 ? 'miedo' : 'neutral', mira: -.8, manoD: k > .55 ? [60, -120] : [40, -100] } }); banco(t, g);
      const x2 = 120 + 2 * PASO, x3 = 120 + 3 * PASO; // enjuaga en el canalillo y se la pasa al de al lado
      if (k < .55) tersorium(x2 + 110, FRENTE + 40 + Math.sin(t * 12) * 10, .9, -.3 + Math.sin(t * 12) * .15, 1);
      else tersorium(lerp(x2 + 110, x3 - 10, ease((k - .55) / .2)), lerp(FRENTE + 40, 980, ease((k - .55) / .2)), .9, -.2, 1);
      if (k > .7) bocadillo(x3 + 30, 700, 'EW…', 1, '#ffd0d0');
      R.sello(c, W / 2, 1650, 'SHARED', ROJO, (k - .6) * d / .4, -.1);
      C.grande(c, W, TX, k > .55 ? 'NEXT, PLEASE' : 'RINSE…', 1, 1, ORO); return [T('YEAR', '~AD 100'), T('SPONGE', 'SHARED', '#ff9a8a'), T('RINSED', 'IN WATER', '#9ad0ff')]; },
    ratas(t, lt, d, l) { const k = clamp(lt / d); sala(t);
      const asust = (i, kk) => kk > 0 ? { cara: 'miedo', salto: Math.abs(Math.sin(t * 14 + i)) * 26 * clamp(kk * 3), manoD: [60, -320], manoT: [-60, -320], codoD: -1, codoT: 1 } : {};
      const ka = clamp((k - .2) / .2), kf = clamp((k - .6) / .15); banco(t, fila(6, 1.15, 0, { 1: asust(1, ka), 4: asust(4, kf), 0: asust(0, kf * .5), 2: asust(2, ka * .5) }), { corte: .9 });
      if (k > .1 && k < .55) rata(120 + PASO + 10, lerp(FRENTE - 40, SEAT + 30, ease(clamp((k - .1) / .2))), 1.9, t);
      if (Math.abs(k - .2) < .02) sfx('gritos', t, .6, 1.5); if (Math.abs(k - .6) < .02) { sfx('fuego', t, .8, 1.5); sfx('boom', t, .6); }
      if (k > .6) llama(120 + 4 * PASO, SEAT + 20, 260 * Math.sin(clamp((k - .6) / .3) * Math.PI) + 1, t);
      C.grande(c, W, TX, k > .6 ? '…AND FIRE?!' : 'RATS!', 1, 1, k > .6 ? '#ff9a8a' : ORO); return [T('YEAR', '~AD 100'), T('FROM BELOW', k > .6 ? 'FLAMES' : 'RATS', '#ff9a8a'), T('CAUSE', k > .6 ? 'SEWER GAS' : 'SEWER', ORO)]; },
    bobDibujo(t, lt, tb, insulto) { const tf = lt - tb, bx = 120 + 3 * PASO; sala(t);
      banco(t, fila(6, 1.15).filter((_, i) => i !== 3), { corte: .9 });
      // Bob, de pie, se asoma por el agujero del asiento (le sale luz de abajo)
      const gl = c.createRadialGradient(bx, SEAT, 4, bx, SEAT, 120); gl.addColorStop(0, `rgba(255,160,60,${.3 + .2 * Math.sin(t * 7)})`); gl.addColorStop(1, 'rgba(255,160,60,0)'); c.fillStyle = gl; c.fillRect(bx - 130, SEAT - 130, 260, 260);
      if (tf < 0) S.dibujar(c, bx - 120, SEAT - 10, 1.15, { ...BOB, inclina: .75, cara: 'sorpresa', mira: .8, t, manoD: [70, 40], manoT: [30, 50], codoD: 1, codoT: 1 });
      else { const q = clamp(tf / .35); llama(bx, SEAT + 10, 900 * Math.sin(clamp(tf / .9) * Math.PI) + 1, t);
        enCapa(() => { S.dibujar(c, bx - 120 - q * 60, SEAT - 10 - Math.sin(q * Math.PI) * 120, 1.15, { ...BOB, inclina: lerp(.75, -.4, q), cara: 'muerto', t, manoD: [60, -300], manoT: [-60, -300], codoD: -1, codoT: 1 }); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(25,18,12,.8)'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; });
        c.drawImage(oc, 0, 0); for (let i = 0; i < 4; i++) { const f = (tf * .8 + i / 4) % 1; c.fillStyle = `rgba(120,120,130,${.5 * (1 - f)})`; c.beginPath(); c.arc(bx - 160 + Math.sin(i + tf * 3) * 30, SEAT - 330 - f * 260, 30 + f * 40, 0, 7); c.fill(); }
        const g = clamp((tf - .7) / 1.3); if (g > 0) S.fantasma(c, bx - 180, SEAT - 40, 1.15, g, t);
        if (tf < .12) { c.fillStyle = `rgba(255,220,160,${1 - tf / .12})`; c.fillRect(0, 0, W, H); } }
      C.grande(c, W, TX, insulto ? 'BOB, YOU IDIOT.' : 'WHERE DOES IT GO?', 1, .95, insulto ? '#ff9a8a' : ORO);
      return [T('YEAR', '~AD 100'), T('BOB', tf < 0 ? 'CURIOUS' : tf < .7 ? 'TOAST' : 'GHOST', tf < .7 ? ORO : '#c9c4ff'), T('BELOW', 'SEWER GAS', '#ff9a8a')]; },
    bob(t, lt, d, l) { return ESC.bobDibujo(t, lt, 99, false); },
    bob2(t, lt, d, l) { if (Math.abs(lt - .25) < .02) { sfx('fuego', t, 1, 1.5); sfx('boom', t, .9); sfx('golpe', t, .6); } return ESC.bobDibujo(t, lt, .25, true); },
    final(t, lt, d, l) { const k = clamp(lt / d); c.fillStyle = '#e8eef2'; c.fillRect(0, 0, W, H); c.fillStyle = '#cfd8de'; for (let x = 0; x < W; x += 90) c.fillRect(x, 0, 4, H); c.fillStyle = '#9aa6ae'; c.fillRect(0, 1500, W, H - 1500);
      const cierra = ease(clamp(k / .4)); c.fillStyle = '#4a6a8a'; c.strokeStyle = INK; c.lineWidth = 6; c.save(); c.translate(240, 600); c.scale(lerp(.15, 1, cierra), 1); c.fillRect(0, 0, 600, 900); c.strokeRect(0, 0, 600, 900);
      c.fillStyle = cierra >= 1 ? '#d4342a' : '#5ee87a'; c.fillRect(480, 420, 60, 30); c.restore(); if (Math.abs(k - .4) < .02) sfx('golpe', t, .6);
      if (cierra >= 1) { c.fillStyle = '#fff'; c.font = '900 44px Inter'; c.textAlign = 'center'; c.fillText('OCCUPIED', W / 2, 1060); }
      C.grande(c, W, TX, 'ENJOY YOUR DOOR', 1, 1, ORO); return [T('YEAR', 'TODAY'), T('DOORS', '1', VERDE), T('SPONGES', '0', VERDE)]; },
  };
  const GOLPES = { gancho: [0], banco: [.55], wait: [0, .5], compartida: [.6], ratas: [.2, .6], bob2: [-.25], final: [.4] };
  const CHIP_NO = new Set(['banco', 'charla', 'agua']), CHIP_OK = new Set(['compartida', 'ratas']);

  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5);
    const f0 = () => { frame0(tf); C.grande(c, W, TX - 60, 'ANCIENT ROME:', 1, .7, '#ffffff'); C.grande(c, W, TX + 60, 'PUBLIC TOILET', 1, .95 + .03 * Math.sin(tf * 6), ORO); };
    if (kk < 1) { enCapa(f0); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); } f0(); return ledger0(); }
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save();
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(0, -620); c.scale(1.18, 1.18); frame0(1); c.restore(); } else { c.scale(MW / W, MH / H); frame0(1); }
    tersorium(v ? 1100 : 880, v ? 520 : 1250, v ? 1.1 : 1.6, -.3); c.save(); if (v) c.translate(-200, 0); C.grande(c, 1080, v ? 120 : 330, '20 STRANGERS', 1, v ? 1 : 1.1, ORO); C.grande(c, 1080, v ? 230 : 460, '1 SPONGE', 1, v ? .8 : .9, '#ffffff'); c.restore();
    c.restore(); c = prev; };

  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    const L = TL.lineas; let i = 0; for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx); c.save(); if (z > 1.001) { c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45); }
    const v0 = L[L.length - 1].fin + .35;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.gancho)(t, lt, d, l);
    c.restore();
    if (CHIP_NO.has(l.escena)) R.chip(c, W, t, 'A?  B?  C?', false); else if (CHIP_OK.has(l.escena)) R.chip(c, W, t, 'B ✓ SPONGE', true);
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .4); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(\d{4}|…)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, null, { pop: true });
  };
  window.__ready = true;
})();
