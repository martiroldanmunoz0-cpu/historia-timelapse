// Short 024 · La Guerra de los Emús, Australia 1932 (reglas 19-21b, voz C3).
// escenas: gancho | armas | atasco | camion | marcador | bob | bob2 | final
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

  // ---------- reparto y decorados (nuevos: Australia, 1932) ----------
  const SOLD = S.nuevo({ cuerpo: '#8a7a4a', cuello: '#a8985a', cinto: '#5a4a2a', pelo: 'corto', colorPelo: '#4a3420' });
  const BOB = { ...S.BOB, cuerpo: '#c8a060', cuello: '#e8dcc0' };
  const HEAD = -220, HR = 52;
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  // sombrero de ala ancha con un lado levantado (slouch hat)
  function sombrero(x, y, s, dir = 1) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.scale(dir, 1); c.fillStyle = '#7a6a3a'; c.strokeStyle = INK; c.lineWidth = r * .06;
    c.beginPath(); c.moveTo(-r * 1.5, -r * .45); c.quadraticCurveTo(0, -r * .25, r * .9, -r * .5); c.lineTo(r * 1.05, -r * 1.25); c.quadraticCurveTo(r * 1.15, -r * .55, r * 1.1, -r * .42); c.quadraticCurveTo(0, -r * .1, -r * 1.5, -r * .45); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-r * .8, -r * .45); c.quadraticCurveTo(-r * .8, -r * 1.35, 0, -r * 1.35); c.quadraticCurveTo(r * .8, -r * 1.35, r * .8, -r * .45); c.fill(); c.stroke(); c.fillStyle = '#3a2a1a'; c.fillRect(-r * .8, -r * .68, r * 1.6, r * .16); c.restore(); }
  const soldado = (x, y, s, o = {}) => { S.dibujar(c, x, y, s, { ...SOLD, t: NOW, ...o }); sombrero(x, y, s, o.dir || 1); };
  function outback(t, sol = 1) { const g = c.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, '#5aa8e0'); g.addColorStop(1, '#f4e0b0'); c.fillStyle = g; c.fillRect(0, 0, W, 1150);
    c.fillStyle = `rgba(255,240,180,${sol})`; c.beginPath(); c.arc(860, 380, 90, 0, 7); c.fill(); c.fillStyle = '#e8c060'; c.fillRect(0, 1100, W, 140); c.strokeStyle = '#c89a3a'; c.lineWidth = 4;
    for (let i = 0; i < 60; i++) { const x = (i * 19) % W; c.beginPath(); c.moveTo(x, 1240); c.lineTo(x + 6, 1110 + (i % 3) * 10); c.stroke(); } c.fillStyle = '#b85a2a'; c.fillRect(0, 1240, W, H); c.fillStyle = 'rgba(120,50,20,.25)'; for (let i = 0; i < 20; i++) { c.beginPath(); c.ellipse(rnd(i) * W, 1300 + rnd(i + 7) * 600, 40, 10, 0, 0, 7); c.fill(); } }
  // emú: cuerpo plumoso, cuello largo con piel azul, patas largas; corre si v>0; patada si o.patada (0..1)
  function emu(x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s); const v = o.corre ?? 0, f = t * 14 * (v ? 1 : 0) + (o.fase || 0), bote = v ? Math.abs(Math.sin(f)) * 10 : 0;
    c.strokeStyle = INK; c.lineCap = 'round'; c.lineWidth = 10; const pata = (a, kick) => { c.beginPath(); c.moveTo(0, -170 - bote); const kx = Math.sin(a) * 50 + kick * 120, ky = -90 - Math.max(0, Math.cos(a)) * 20 - kick * 40; c.lineTo(kx, ky - bote); c.lineTo(kx + Math.sin(a) * 30 + kick * 60, -bote * .2 - kick * 60); c.stroke(); c.beginPath(); c.moveTo(kx + Math.sin(a) * 30 + kick * 60 - 18, -bote * .2 - kick * 60); c.lineTo(kx + Math.sin(a) * 30 + kick * 60 + 26, -bote * .2 - kick * 60); c.stroke(); };
    pata(v ? f : -.2, 0); pata(v ? f + Math.PI : .25, o.patada || 0);
    c.fillStyle = '#6a5a4a'; c.lineWidth = 5; c.beginPath(); c.ellipse(-20, -230 - bote, 120, 85, -.1, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(40,30,20,.5)'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-110 + i * 24, -190 - bote); c.quadraticCurveTo(-120 + i * 24, -160 - bote, -130 + i * 24, -150 - bote); c.stroke(); }
    const cab = o.cabeza || 0; c.strokeStyle = '#5a7ab0'; c.lineWidth = 26; c.beginPath(); c.moveTo(70, -270 - bote); c.quadraticCurveTo(110, -340 - bote, 100 + cab * 30, -430 - bote); c.stroke(); c.strokeStyle = INK; c.lineWidth = 4;
    c.fillStyle = '#4a4040'; c.beginPath(); c.ellipse(108 + cab * 30, -440 - bote, 32, 26, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#c8a06a'; c.beginPath(); c.moveTo(134 + cab * 30, -446 - bote); c.lineTo(172 + cab * 30, -436 - bote); c.lineTo(134 + cab * 30, -428 - bote); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ff9a2a'; c.beginPath(); c.arc(116 + cab * 30, -448 - bote, 8, 0, 7); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(118 + cab * 30, -448 - bote, 4, 0, 7); c.fill();
    if (o.enfadado) { c.lineWidth = 5; c.beginPath(); c.moveTo(102 + cab * 30, -466 - bote); c.lineTo(130 + cab * 30, -458 - bote); c.stroke(); } c.restore(); }
  // ametralladora Lewis sobre trípode; dispara si fuego>0; atascada si atasco
  function lewis(x, y, s, t, fuego = 0, rot = -.08) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 0); c.lineTo(-70, 120); c.moveTo(0, 0); c.lineTo(70, 120); c.moveTo(0, 0); c.lineTo(0, 130); c.stroke(); c.rotate(rot);
    c.fillStyle = '#3a3a3a'; c.fillRect(-120, -30, 300, 40); c.fillStyle = '#5a5a5a'; c.fillRect(-40, -44, 200, 60); c.fillStyle = '#2a2a2a'; c.beginPath(); c.ellipse(20, -62, 70, 16, 0, 0, 7); c.fill(); c.fillRect(170, -18, 120, 16); c.fillStyle = '#7a5a3a'; c.fillRect(-200, -26, 90, 34);
    if (fuego > 0 && (t * 20) % 1 < .5) { c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(290, -10); c.lineTo(370, -40); c.lineTo(350, -10); c.lineTo(380, 20); c.closePath(); c.fill(); } c.restore(); }
  function camion(x, y, s, t, bache = 0) { c.save(); c.translate(x, y + Math.sin(t * 22) * 14 * bache); c.rotate(Math.sin(t * 17) * .06 * bache); c.scale(s, s); c.fillStyle = '#4a5a3a'; c.strokeStyle = INK; c.lineWidth = 6;
    c.fillRect(-280, -170, 360, 110); c.strokeRect(-280, -170, 360, 110); c.fillRect(80, -230, 170, 170); c.strokeRect(80, -230, 170, 170); c.fillStyle = '#bcd8ec'; c.fillRect(130, -210, 90, 70); c.strokeRect(130, -210, 90, 70); c.fillStyle = '#3a4a2a'; c.fillRect(250, -130, 50, 70); c.strokeRect(250, -130, 50, 70);
    for (const wx of [-180, 170]) { c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(wx, -50, 60, 0, 7); c.fill(); c.fillStyle = '#8a8a8a'; c.beginPath(); c.arc(wx, -50, 22, 0, 7); c.fill(); } c.restore(); }
  function polvo(x, y, t, n = 6) { c.fillStyle = 'rgba(200,140,90,.45)'; for (let i = 0; i < n; i++) { const q = (t * 2 + i / n) % 1; c.beginPath(); c.arc(x - q * 260, y - q * 60 - rnd(i) * 40, 30 + q * 60, 0, 7); c.fill(); } }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('camion')) - .1], [ini(esc('camion')) + .15, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: el soldado con su ametralladora frente a una fila de emús que le miran; sello LOST?! ----------
  const ledger0 = () => [T('WHERE', 'AUSTRALIA'), T('WHEN', '1932'), T('ENEMY', 'EMUS', ORO)];
  const gancho0 = (t, k = 1) => { outback(t); for (let i = 0; i < 5; i++) emu(620 + i * 110, 1250 + (i % 2) * 40, .7, t, { dir: -1, cabeza: Math.sin(t * 3 + i) * .3 }); emu(820, 1420, 1.1, t, { dir: -1, enfadado: true });
    soldado(230, SUELO + 80, 1.9, { cara: 'miedo', mira: .7 }); lewis(380, SUELO - 120, .9, t, 0); if (k != null) R.sello(c, 620, 800, 'LOST?!', ROJO, k, -.1, 0, 120); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); } gancho0(t, .1 + lt / .4); big('AUSTRALIA · 1932', TX, 1, '#ffffff'); big('ARMY VS BIRDS', TX + 120, .7, ORO); return ledger0(); },
    // frase 2: 2 ametralladoras contra 20.000 emús (un mar de emús)
    armas(t, lt, d, l) { const k = lt / d; outback(t); const n = Math.floor(clamp(k / .6) * 60); for (let i = 0; i < n; i++) emu(380 + (i % 10) * 72 + rnd(i) * 30, 1180 + Math.floor(i / 10) * 70, .32 + Math.floor(i / 10) * .05, t + i, { dir: -1, cabeza: Math.sin(t * 4 + i) * .4 });
      soldado(120, SUELO + 60, 1.3, { cara: 'miedo', mira: .7 }); lewis(250, SUELO - 90, .6, t); if (n > 0 && n < 60 && (t * 10) % 1 < .25) sfx('pop', t, .3);
      etq(260, 900, '2 GUNS', '#fff', 60); R.rueda(c, W / 2, 1740, 20000, clamp(k / .6), { prefijo: '~', etiqueta: 'EMUS', size: 110 }); if (Math.abs(k - .6) < .03) sfx('ding', t, 1);
      big('2 vs 20,000', TX, 1.1, ORO); return [T('SOLDIERS', '3'), T('GUNS', '2 LEWIS'), T('EMUS', k > .6 ? '~20,000' : '…', ROJO)]; },
    // la emboscada en la presa: la Lewis se atasca, los emús se dispersan
    atasco(t, lt, d, l) { const k = lt / d; outback(t); c.fillStyle = '#5a9ac8'; c.beginPath(); c.ellipse(700, 1320, 300, 60, 0, 0, 7); c.fill(); const jam = k > .35;
      for (let i = 0; i < 8; i++) { const ex = 560 + (i % 4) * 110, ey = 1300 + Math.floor(i / 4) * 60; const huye = jam ? ease(clamp((k - .4) / .4)) : 0; emu(ex + huye * (i % 2 ? 700 : -900) * (1 + i * .1), ey, .5, t + i, { corre: huye > 0 ? 1 : 0, dir: i % 2 ? 1 : -1 }); }
      soldado(170, SUELO + 60, 1.6, { cara: jam ? 'enfadado' : 'listo', mira: .7 }); lewis(330, SUELO - 110, .8, t, jam ? 0 : 1); if (!jam && (t * 10) % 1 < .3) sfx('tic', t, .5);
      if (jam) { etq(380, 900, 'CLICK.', '#fff', 80, -.08); R.sello(c, W / 2, 640, 'JAMMED', ROJO, (k - .4) / .2, -.06, 0, 100); if (Math.abs(k - .37) < .03) sfx('golpe', t, .8); }
      big('THE AMBUSH', TX, 1, '#ffffff'); return [T('PLAN', 'AMBUSH'), T('GUN', jam ? 'JAMMED' : 'FIRING', jam ? ROJO : VERDE), T('EMUS', jam ? 'GONE' : 'THERE', jam ? ROJO : '#fff')]; },
    // el camión: demasiado bache para apuntar
    camion(t, lt, d, l) { const k = lt / d; outback(t); const off = (t * 900) % 400; c.fillStyle = 'rgba(120,50,20,.35)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(((i * 220 - off) % 1300) - 100, 1500 + (i % 3) * 120, 60, 14, 0, 0, 7); c.fill(); }
      for (let i = 0; i < 3; i++) emu(760 + i * 120 + Math.sin(t * 2 + i) * 30, 1460 + (i % 2) * 40, .75, t + i, { corre: 1, fase: i }); polvo(420, 1460, t);
      camion(320, 1540, 1.0, t, 1); soldado(260, 1360 + Math.sin(t * 22) * 14, .9, { cara: 'miedo', mira: .7 }); lewis(300, 1180 + Math.sin(t * 22) * 14, .5, t, 0, Math.sin(t * 17) * .4); if ((t * 4) % 1 < .1) sfx('golpe', t, .3);
      if (k > .5) R.sello(c, W / 2, 640, 'TOO BUMPY', ROJO, (k - .5) / .2, -.06, 0, 90);
      big('PLAN B: A TRUCK', TX, 1, '#ffffff'); return [T('PLAN', 'TRUCK', ORO), T('ROAD', 'BUMPY', ROJO), T('HITS', k > .5 ? '0' : '…', ROJO)]; },
    // el marcador final: ~10 balas por emú
    marcador(t, lt, d, l) { const k = lt / d; c.fillStyle = '#1f2a1f'; c.fillRect(0, 0, W, H); c.save(); c.translate(540, 1000); c.fillStyle = '#e8dcc0'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(-400, -380, 800, 640); c.strokeRect(-400, -380, 800, 640);
      c.fillStyle = INK; c.font = '900 50px serif'; c.textAlign = 'center'; c.fillText('OFFICIAL REPORT · 1932', 0, -300); c.restore();
      for (let i = 0; i < 10; i++) { const a = clamp((k - i * .04) / .1); c.save(); c.translate(250 + i * 55, 860); c.globalAlpha = a; c.fillStyle = '#c8a03a'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-12, -40, 24, 70); c.strokeRect(-12, -40, 24, 70); c.beginPath(); c.arc(0, -40, 12, Math.PI, 0); c.fill(); c.stroke(); c.restore(); if (a > 0 && a < .2) sfx('tic', t, .4); }
      etq(540, 960, '=', INK, 80); emu(540, 1270, .8, t, { dir: -1 }); etq(560, 1320, '1 EMU', ROJO, 56);
      R.rueda(c, W / 2, 1740, 10, clamp((k - .3) / .35), { prefijo: '~', etiqueta: 'BULLETS PER DEAD EMU', size: 110 }); if (Math.abs(k - .65) < .03) sfx('ding', t, 1.1);
      big('FINAL SCORE', TX, 1.05, ORO); return [T('ROUNDS', '~10,000'), T('PER EMU', k > .65 ? '~10' : '…', ROJO), T('WINNER', 'EMUS', ORO)]; },
    bob(t, lt, d, l) { const k = lt / d; outback(t); const bx = lerp(120, 430, ease(clamp(k / .7))); emu(760, SUELO + 60, 1.4, t, { dir: -1, cabeza: k > .6 ? -.3 : Math.sin(t * 2) * .2, enfadado: k > .6 });
      bob(bx, SUELO + 60, 2.0, { cara: 'pillo', anda: k < .7 ? t * 1.5 : null, manoD: [120, -200], codoD: -1, mira: .7 }); if (k > .6) etq(760, 900, '?!', ROJO, 110);
      big('BARE HANDS', TX, 1.05, '#ffffff'); return [T('BOB', 'BARE HANDS', ORO), T('EMU', 'ANNOYED', ROJO), T('GUNS', 'NONE')]; },
    bob2(t, lt, d, l) { if (lt < .05) { sfx('golpe', t, 1.2); sfx('boom', t, .8); } const fl = .35; outback(t);
      if (lt < fl) { const a = clamp(lt / fl); emu(760, SUELO + 60, 1.4, t, { dir: -1, patada: a, enfadado: true }); bob(450, SUELO + 60, 2.0, { cara: 'miedo', mira: .7 }); etq(560, 760, 'KICK!', ROJO, 130, -.1);
        return [T('BOB', 'KICKED', ROJO), T('EMU', 'FINE', VERDE), T('SCORE', 'EMUS +1', ORO)]; }
      const q = lt - fl, vx = lerp(450, -300, clamp(q / .5)), vy = SUELO - 600 * Math.sin(clamp(q / .5) * Math.PI); emu(760, SUELO + 60, 1.4, t, { dir: -1, enfadado: true });
      if (q < .5) { c.save(); c.translate(vx, vy); c.rotate(-q * 12); bob(0, 0, 1.6, { cara: 'muerto' }); c.restore(); } else { S.fantasma(c, 300, SUELO - 200, 1.6, clamp((q - .5) / 1.2), t); R.sello(c, W / 2, 680, 'RIP BOB', ROJO, (q - .6) / .35, -.06, 0, 90); }
      big('EMUS KICK', TX, 1.1, ROJO); return [T('BOB', 'GHOST', '#c9c4ff'), T('EMU', 'FINE', VERDE), T('SCORE', 'EMUS +1', ORO)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); c.fillStyle = '#20222c'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a3a2a'; c.fillRect(0, 800, W / 2, 800); c.fillStyle = '#4a3a2a'; c.fillRect(W / 2, 800, W / 2, 800);
      soldado(270, 1420, 1.6, { cara: 'serio' }); lewis(380, 1220, .6, t); emu(800, 1420, 1.0, t, { dir: -1, cabeza: Math.sin(t * 3) * .3 }); etq(540, 1000, 'VS', ORO, 110); etq(270, 760, 'ARMY', '#fff', 64); etq(800, 760, 'EMUS', '#fff', 64);
      big('WHO WINS?', TX, 1.2, ORO); caja('ARMY OR EMUS? ↓');
      return [T('ARMY', '0 WINS', ROJO), T('EMUS', '1 WIN', VERDE), T('YOU', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], armas: [.6], atasco: [.37], camion: [.5], marcador: [.65], bob: [.6], bob2: [0], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'ARMY VS EMUS', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'THE EMUS WON', 1, .9, ORO); c.restore();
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
