// Short 011 (PRUEBA 90 %): los "knocker-uppers" del Londres de los años 30. Mary Smith despertaba a los obreros con una cerbatana de guisantes.
// ~28 s, respuesta al ~70 %, pregunta final abierta para comentarios, bucle al fotograma 0. Bob NO muere (variedad).
// escenas: gancho | quiz | trabajo | palo | respuesta | bob | bob2 | final
(function () {
  const W = 1080, H = 1920, S = Stickman, C = Capa, R = Recompensas;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', ORO = R.ORO, ROJO = R.ROJO, VERDE = R.VERDE, TX = 430, SUELO = 1440, VX = 760, VY = 800;

  const MARY = S.nuevo({ cuerpo: '#3d3a48', cuello: '#7a6a58', cinto: '#2a2630', pelo: 'lado', colorPelo: '#9a948c', gorro: '#2c2a34' });
  const PALO = S.nuevo({ cuerpo: '#5a4a3a', cuello: '#3a3a3a', cinto: '#2a2018', pelo: 'corto', colorPelo: '#2a1a10', gorro: '#3a3a40' });
  const OBRERO = S.nuevo({ cuerpo: '#e8e2d2', cuello: '#d0c8b4', pelo: 'despeinado', colorPelo: '#5a3a20' });
  const BOB = { ...S.BOB };

  let TL = null; const SFX = [], vistos = new Set(); window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  const ini = l => l.inicio - .05, esc = n => TL.lineas.find(l => l.escena === n);
  window.setTimeline = tl => { TL = tl;
    R.musica(sfx, [[0, esc('quiz').fin + .15], [ini(esc('trabajo')), ini(esc('respuesta')) - .25], [ini(esc('respuesta')) + .2, ini(esc('bob2'))], [ini(esc('final')), tl.total + .2]]);
    sfx('ciudad', 0, .15, tl.total); };
  const T = (k, v, color) => ({ k, v, color });

  // ---------- la calle de noche (casas adosadas de ladrillo) ----------
  function calle(t, o = {}) { const alba = o.alba || 0;
    const g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, alba ? '#f0a070' : '#0e1430'); g.addColorStop(1, alba ? '#ffd9a0' : '#2a3060'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO);
    if (!alba) for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${.3 + .5 * rnd(i) * (.6 + .4 * Math.sin(t * 2 + i))})`; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * 480, 3, 3); }
    // chimeneas y tejado
    c.fillStyle = '#3a2a2a'; c.fillRect(-20, 520, W + 40, 40); for (const x of [120, 470, 860]) { c.fillStyle = '#6a3a2a'; c.fillRect(x, 440, 70, 90); c.fillStyle = '#4a4a50'; c.fillRect(x + 8, 420, 18, 24); c.fillRect(x + 40, 420, 18, 24); }
    c.fillStyle = '#8a4030'; c.fillRect(-20, 560, W + 40, SUELO - 560);
    c.strokeStyle = 'rgba(60,20,10,.35)'; c.lineWidth = 2; for (let y = 580; y < SUELO; y += 26) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (let x = (y / 26 % 2) * 30; x < W; x += 60) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 26); c.stroke(); } }
    // ventanas: fila de arriba y de abajo, y puertas
    const ventana = (x, y, luz, objetivo) => { c.fillStyle = luz ? '#ffd98a' : (alba ? '#6a8aa8' : '#1a2040'); c.fillRect(x - 70, y - 90, 140, 180); c.strokeStyle = '#e8e0d0'; c.lineWidth = 8; c.strokeRect(x - 70, y - 90, 140, 180);
      c.beginPath(); c.moveTo(x, y - 90); c.lineTo(x, y + 90); c.moveTo(x - 70, y); c.lineTo(x + 70, y); c.stroke(); c.fillStyle = '#d8d0c0'; c.fillRect(x - 84, y + 90, 168, 16);
      if (objetivo && o.marca) { c.strokeStyle = ORO; c.lineWidth = 5; c.setLineDash([14, 10]); c.strokeRect(x - 86, y - 106, 172, 212); c.setLineDash([]); } };
    ventana(250, VY, false); ventana(VX, VY, !!o.luz, true); ventana(250, 1150, false); c.fillStyle = '#2a1e1a'; c.fillRect(VX - 70, 1180, 140, 260); c.fillStyle = ORO; c.beginPath(); c.arc(VX + 45, 1310, 8, 0, 7); c.fill();
    c.fillStyle = '#d8d0c0'; c.fillRect(VX - 90, 1170, 180, 16);
    // farola de gas
    c.fillStyle = '#1a1a1a'; c.fillRect(960, 980, 14, SUELO - 980); c.fillRect(940, 960, 54, 20); if (!alba) { const fg = c.createRadialGradient(967, 940, 4, 967, 940, 220); fg.addColorStop(0, 'rgba(255,220,140,.55)'); fg.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = fg; c.fillRect(740, 720, 460, 460); }
    c.fillStyle = '#ffe9a8'; c.fillRect(948, 910, 38, 50); c.strokeStyle = '#1a1a1a'; c.lineWidth = 5; c.strokeRect(948, 910, 38, 50);
    // adoquines
    c.fillStyle = '#4a4a52'; c.fillRect(0, SUELO, W, H - SUELO); c.fillStyle = 'rgba(255,255,255,.07)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.ellipse((i * 137) % W, SUELO + 30 + ((i * 71) % (H - SUELO - 40)), 38, 14, 0, 0, 7); c.fill(); }
    if (!alba) { c.fillStyle = 'rgba(10,12,30,.28)'; c.fillRect(0, 0, W, H); } }
  // Mary apuntando con la cerbatana hacia (tx, ty)
  function mary(x, y, s, t, tx = VX, ty = VY, o = {}) { const hx = x + 18 * s, hy = y - 205 * s, a = Math.atan2(ty - hy, tx - hx), L = 330 * s;
    S.dibujar(c, x, y, s, { ...MARY, t, cara: o.cara || 'serio', mira: .6, manoD: [Math.cos(a) * 150, -205 + Math.sin(a) * 150], manoT: [Math.cos(a) * 70, -205 + Math.sin(a) * 70], codoD: 1, codoT: 1, ...o.P });
    if (o.sinTubo) return [hx, hy]; c.strokeStyle = '#6a5040'; c.lineWidth = 12 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + Math.cos(a) * L, hy + Math.sin(a) * L); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); return [hx + Math.cos(a) * L, hy + Math.sin(a) * L]; }
  // guisantes: salen cada 'cada' s desde (x0,y0) hasta (x1,y1)
  function guisantes(t, x0, y0, x1, y1, cada = .55, tink = true) { for (let i = 0; i < 3; i++) { const f = ((t / cada + i / 3) % 1); const x = lerp(x0, x1, f), y = lerp(y0, y1, f) - Math.sin(f * Math.PI) * 30;
      c.fillStyle = '#7ab648'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 11, 0, 7); c.fill(); c.stroke();
      if (tink && f > .88) { c.save(); c.globalAlpha = (1 - f) / .12; c.fillStyle = '#fff'; c.font = '900 46px Inter'; c.textAlign = 'center'; c.lineWidth = 8; c.strokeStyle = INK; c.strokeText('TINK!', x1 + 40, y1 - 60); c.fillText('TINK!', x1 + 40, y1 - 60); c.restore(); } } }
  function zzz(x, y, t, a = 1) { c.save(); c.globalAlpha = a; c.fillStyle = '#fff'; c.font = '900 52px Inter'; c.textAlign = 'center'; for (let i = 0; i < 3; i++) { const f = (t * .7 + i / 3) % 1; c.globalAlpha = a * (1 - f); c.fillText('Z', x + f * 60 + i * 6, y - f * 120); } c.restore(); }
  function etiqueta(x, y, txt, col = '#fff', sz = 50) { c.save(); c.font = `900 ${sz}px Inter`; c.textAlign = 'center'; c.lineWidth = 10; c.strokeStyle = INK; c.strokeText(txt, x, y); c.fillStyle = col; c.fillText(txt, x, y); c.restore(); }
  function reloj(x, y, r, h, m) { c.fillStyle = '#fff6e0'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke();
    c.lineCap = 'round'; c.lineWidth = 8; const ah = (h % 12 + m / 60) / 12 * 6.283 - Math.PI / 2, am = m / 60 * 6.283 - Math.PI / 2;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(ah) * r * .5, y + Math.sin(ah) * r * .5); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(am) * r * .8, y + Math.sin(am) * r * .8); c.stroke(); }
  // un durmiente tumbado en la cama (cuarto por dentro)
  function cuarto(t, quien, o = {}) { c.fillStyle = '#5a4a6a'; c.fillRect(0, 0, W, H); c.fillStyle = '#4a3a58'; for (let x = 0; x < W; x += 120) c.fillRect(x, 0, 60, 1300); c.fillStyle = '#6a4a30'; c.fillRect(0, 1300, W, H - 1300);
    // ventana abierta con la noche y Mary fuera
    c.fillStyle = '#0e1430'; c.fillRect(640, 420, 340, 420); c.strokeStyle = '#e8e0d0'; c.lineWidth = 12; c.strokeRect(640, 420, 340, 420); c.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 8; i++) c.fillRect(660 + rnd(i) * 300, 440 + rnd(i + 4) * 200, 3, 3);
    if (o.tubo) { c.strokeStyle = '#6a5040'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(990, 860); c.lineTo(900, 760); c.stroke(); }
    // cama
    c.fillStyle = '#7a5030'; c.fillRect(80, 1080, 700, 60); c.fillRect(80, 960, 30, 340); c.fillRect(750, 1020, 30, 280); c.fillStyle = '#f2ecdc'; c.fillRect(110, 1030, 640, 54);
    c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.ellipse(440, 1020, 80, 32, 0, 0, 7); c.fill(); c.stroke(); // la almohada
    c.save(); c.translate(760, 1030); c.rotate(-Math.PI / 2); S.dibujar(c, 0, 0, 1.15, { ...quien, ...o.P, t }); c.restore();
    c.fillStyle = '#c8b0e0'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.roundRect(580, 980, 190, 90, 24); c.fill(); c.stroke(); } // la manta
  const BOCA = [530, 1030]; // dónde queda la boca del durmiente (aprox.)

  const ledger0 = () => [T('YEAR', '1930s'), T('PLACE', 'LONDON'), T('TIME', '5 A.M.', ORO)];
  function frame0(t) { calle(t, { marca: true }); const [ex, ey] = mary(330, SUELO, 1.35, t); guisantes(t, ex, ey, VX - 20, VY + 10, .6); }
  const gancho0 = t => { frame0(t); C.grande(c, W, TX - 50, '1930s LONDON', 1, .8, '#ffffff'); C.grande(c, W, TX + 60, 'NO ALARM CLOCK', 1, .92 + .03 * Math.sin(t * 6), ORO); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); } gancho0(t);
      if (lt > d * .55) etiqueta(VX, VY - 160, 'WHY?!', '#ff9a8a', 70 + 6 * Math.sin(t * 10)); for (let i = 0; i < 3; i++) if (Math.abs(((t / .6 + i / 3) % 1) - .9) < .02) sfx('tic', t, .7); return ledger0(); },
    quiz(t, lt, d, l) { enCapa(() => frame0(t)); c.filter = 'blur(6px) brightness(.5)'; c.drawImage(oc, 0, 0); c.filter = 'none';
      C.grande(c, W, TX, 'WITH WHAT?', 1, 1, ORO);
      R.quiz(c, W, [['A', 'A SLINGSHOT'], ['B', 'A PEASHOOTER'], ['C', 'A WATER PISTOL']], t - l.inicio, t - (l.fin + .2), (s, v) => sfx(s, t, v));
      return [T('YEAR', '1930s'), T('PLACE', 'LONDON'), T('AMMO', '???', ORO)]; },
    trabajo(t, lt, d, l) { const k = clamp(lt / d); calle(t, { luz: k > .55 });
      mary(330, SUELO, 1.35, t, VX, VY, { sinTubo: k > .55, cara: k > .55 ? 'contento' : 'serio', P: k > .55 ? { manoD: [80, -120 + Math.sin(t * 8) * 10], manoT: [-40, -90] } : {} });
      if (k < .55) zzz(VX + 20, VY - 40, t); else { S.dibujar(c, VX, VY + 120, .7, { ...OBRERO, t, cara: 'cansado', manoD: [60, -260 + Math.sin(t * 9) * 20], codoD: -1 });
        const f = clamp((k - .6) / .3); if (f > 0 && f < 1) { c.fillStyle = '#c9a24a'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(lerp(VX - 40, 460, f), lerp(VY + 60, 1150, f) - Math.sin(f * Math.PI) * 200, 20, 0, 7); c.fill(); c.stroke(); }
        if (Math.abs(k - .9) < .02) sfx('clink', t, .8); }
      reloj(160, 400, 80, 5, Math.min(59, lt * 4));
      R.sello(c, W / 2, 1620, 'KNOCKER-UPPER', ORO, (lt - .3) / .4, -.08, 0, 76);
      C.grande(c, W, TX, k < .55 ? 'A HUMAN ALARM' : 'PAID TO WAKE YOU', 1, .95, ORO); return [T('YEAR', '1930s'), T('JOB', 'KNOCKER-UPPER', ORO), T('AMMO', '???', ORO)]; },
    palo(t, lt, d, l) { const k = clamp(lt / d); calle(t);
      // el de la pértiga: golpea la ventana (tap tap)
      const px = 470, gol = Math.max(0, Math.sin(t * 9)), ang = -1.05 + gol * .08, hx = px + 40, hy = SUELO - 330; S.dibujar(c, px, SUELO, 1.35, { ...PALO, t, cara: 'serio', mira: .8, manoD: [80, -300], manoT: [40, -230], codoD: -1, codoT: 1 });
      c.strokeStyle = '#8a6a3a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(hx - 30, hy + 100); c.lineTo(VX - 60 + gol * 10, VY + 80 - gol * 10); c.stroke();
      if (gol > .95) { sfx('tic', t, .9); etiqueta(VX + 40, VY - 130, 'TAP TAP', '#fff', 56); }
      if (k > .55) { c.fillStyle = 'rgba(16,15,22,.55)'; c.fillRect(0, 0, W, H); mary(180, SUELO, 1.2, t, 400, 600, { sinTubo: true, cara: 'pillo', P: { manoD: [90, -200 + Math.sin(t * 12) * 20], codoD: -1 } }); etiqueta(330, 1000, 'MARY SMITH', ORO, 56);
        R.sello(c, 620, 1180, 'NOPE', ROJO, (k - .6) * d / .4, .12); }
      C.grande(c, W, TX, k < .55 ? 'A LONG STICK' : 'NOT MARY', 1, 1, ORO); return [T('YEAR', '1930s'), T('MOST USED', 'A STICK', '#cfc8b0'), T('MARY USED', '???', ORO)]; },
    respuesta(t, lt, d, l) { const k = clamp(lt / d); calle(t, { luz: true }); const [ex, ey] = mary(330, SUELO, 1.35, t); guisantes(t, ex, ey, VX - 20, VY + 10, .45);
      for (let i = 0; i < 3; i++) if (Math.abs(((t / .45 + i / 3) % 1) - .9) < .02) sfx('tic', t, .8);
      const kc = clamp(lt / .3); if (lt < .05) { sfx('ding', t, 1.2); } R.tarjeta(c, W, 640, 'B', 'A PEASHOOTER', kc, 'ok'); R.chispas(c, W / 2, 640, lt / .9, 30, [VERDE, '#fff', ORO]);
      const r = clamp((k - .45) / .35); if (Math.abs(k - .45) < .02) sfx('tics', t, .5, .35 * d); if (r >= 1 && k < .83) sfx('ding', t, 1);
      if (k > .45) R.rueda(c, W / 2, 1650, 6, r, { prefijo: '~', sufijo: 'd', etiqueta: 'SIXPENCE A WEEK', desde: (k - .8) * d, size: 110 });
      C.grande(c, W, TX, 'DRIED PEAS!', 1, 1, VERDE); return [T('YEAR', '1930s'), T('AMMO', 'DRIED PEAS', VERDE), T('PRICE', r >= 1 ? '~6d / WEEK' : '…', ORO)]; },
    bobDibujo(t, lt, tb, traga) { const tf = lt - tb; const P = tf < 0 ? { cara: 'cansado', habla: .9 + .1 * Math.sin(t * 3) } : { cara: tf < .5 ? 'sorpresa' : 'enfadado', habla: 0 };
      cuarto(t, BOB, { tubo: true, P });
      if (tf < 0) { zzz(BOCA[0] + 60, BOCA[1] - 60, t); if (lt < .05) sfx('whoosh', t, .3); }
      else { const f = clamp(tf / .35); if (f < 1) { c.fillStyle = '#7ab648'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(lerp(900, BOCA[0] + 20, f), lerp(760, BOCA[1], f) - Math.sin(f * Math.PI) * 120, 13, 0, 7); c.fill(); c.stroke(); }
        else { R.sello(c, 470, 760, 'GULP!', VERDE, (tf - .35) / .3, -.12); c.fillStyle = `rgba(120,200,90,${.35 * clamp((tf - .4) / .4)})`; c.beginPath(); c.arc(BOCA[0] + 20, BOCA[1], 80, 0, 7); c.fill(); } }
      C.grande(c, W, TX, traga ? 'BREAKFAST IS SERVED' : 'MOUTH OPEN…', 1, traga ? .82 : 1, traga ? VERDE : ORO);
      return [T('YEAR', '1930s'), T('BOB', tf < 0 ? 'ASLEEP' : tf < .35 ? '…' : 'AWAKE', tf < .35 ? '#c9c4ff' : VERDE), T('BREAKFAST', tf < .35 ? '—' : '1 PEA', VERDE)]; },
    bob(t, lt, d, l) { return ESC.bobDibujo(t, lt, 99, false); },
    bob2(t, lt, d, l) { if (Math.abs(lt - .1) < .02) sfx('whoosh', t, .6); if (Math.abs(lt - .45) < .02) { sfx('pop', t, 1.2); sfx('golpe', t, .5); } return ESC.bobDibujo(t, lt, .1, true); },
    final(t, lt, d, l) { const k = clamp(lt / d); calle(t, { alba: 1 }); mary(330, SUELO, 1.35, t, VX, VY, { sinTubo: true, cara: 'cansado', P: { manoD: [30, -250], codoD: -1, manoT: [-50, -100] } });
      zzz(420, SUELO - 380, t, .9); etiqueta(330, SUELO - 470, '?', ORO, 120 + 8 * Math.sin(t * 6));
      C.grande(c, W, TX - 50, 'WHO WOKE', 1, .95, '#ffffff'); C.grande(c, W, TX + 70, 'HER UP?', 1, 1.05 + .03 * Math.sin(t * 6), ORO);
      const p = 1 + .06 * Math.sin(t * 8); c.save(); c.translate(W / 2, 1700); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.88)'; c.beginPath(); c.roundRect(-300, -55, 600, 110, 30); c.fill(); c.strokeStyle = ORO; c.lineWidth = 5; c.stroke();
      c.fillStyle = ORO; c.font = '900 54px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('COMMENT ↓', 0, 4); c.restore();
      return [T('YEAR', '1930s'), T('WHO WOKE HER?', '???', ORO), T('YOUR GUESS', '↓', VERDE)]; },
  };
  const GOLPES = { gancho: [0], trabajo: [.55], palo: [.55], respuesta: [0, .8], bob2: [-.45], final: [0] };

  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => gancho0(tf)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); } gancho0(tf); return ledger0(); }
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save();
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(0, -700); c.scale(1.2, 1.2); frame0(1); c.restore(); } else { c.scale(MW / W, MH / H); frame0(1); }
    c.save(); if (v) c.translate(-200, 0); C.grande(c, 1080, v ? 120 : 330, 'HUMAN', 1, v ? 1 : 1.1, '#ffffff'); C.grande(c, 1080, v ? 230 : 460, 'ALARM CLOCK', 1, v ? .8 : .95, ORO); c.restore();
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
    if (['trabajo', 'palo'].includes(l.escena)) R.chip(c, W, t, 'A?  B?  C?', false); else if (['bob', 'bob2'].includes(l.escena)) R.chip(c, W, t, 'B ✓ PEAS', true);
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .4); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(\d{4}|…)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, null, { pop: true });
  };
  window.__ready = true;
})();
