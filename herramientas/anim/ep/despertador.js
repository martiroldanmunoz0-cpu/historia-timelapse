// Short 011 v2 (PRUEBA 90 %): los "knocker-uppers" del Londres de los años 30, con BOB DE PROTAGONISTA.
// Bob, obrero sin despertador (si se duerme, le despiden): prueba el palo → sigue dormido → contrata a Mary Smith (guisantes) → se traga uno.
// Planos grandes, cortes cada 1-2 s dentro de cada frase, contadores que ruedan, bucle al fotograma 0 (Bob dormido, reloj a punto de dar las 6).
// escenas: gancho | quiz | palo | duerme | respuesta | bob | bob2 | final
(function () {
  const W = 1080, H = 1920, S = Stickman, C = Capa, R = Recompensas;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', ORO = R.ORO, ROJO = R.ROJO, VERDE = R.VERDE, TX = 430, SUELO = 1440, VX = 760, VY = 800;
  const WX = 810, WY = 730, PIE = [900, 1130], SB = 1.9, BOCA = [PIE[0] - 220 * SB + 40, PIE[1]];

  const MARY = S.nuevo({ cuerpo: '#3d3a48', cuello: '#7a6a58', cinto: '#2a2630', pelo: 'lado', colorPelo: '#9a948c', gorro: '#2c2a34' });
  const PALO = S.nuevo({ cuerpo: '#5a4a3a', cuello: '#3a3a3a', cinto: '#2a2018', pelo: 'corto', colorPelo: '#2a1a10', gorro: '#3a3a40' });
  const BOB = { ...S.BOB };

  let TL = null; const SFX = [], vistos = new Set(); window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  const ini = l => l.inicio - .05, esc = n => TL.lineas.find(l => l.escena === n);
  window.setTimeline = tl => { TL = tl;
    R.musica(sfx, [[0, esc('quiz').fin + .15], [ini(esc('palo')), ini(esc('respuesta')) - .2], [ini(esc('respuesta')) + .15, ini(esc('bob2')) + .1], [ini(esc('final')), tl.total + .2]]);
    sfx('ciudad', 0, .12, tl.total); };
  const T = (k, v, color) => ({ k, v, color });
  const etiqueta = (x, y, txt, col = '#fff', sz = 50, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.font = `900 ${sz}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = sz / 5; c.strokeStyle = INK; c.strokeText(txt, 0, 0); c.fillStyle = col; c.fillText(txt, 0, 0); c.restore(); };
  const zzz = (x, y, t, a = 1, sz = 60) => { c.save(); c.font = `900 ${sz}px Inter`; c.textAlign = 'center'; for (let i = 0; i < 3; i++) { const f = (t * .8 + i / 3) % 1; c.globalAlpha = a * (1 - f); c.fillStyle = '#fff'; c.lineWidth = 8; c.strokeStyle = INK; c.strokeText('Z', x + f * 90, y - f * 170); c.fillText('Z', x + f * 90, y - f * 170); } c.restore(); };
  function reloj(x, y, r, h, m, alarma = 0) { c.save(); c.translate(x, y); if (alarma) c.rotate(Math.sin(alarma * 40) * .08); c.fillStyle = '#7a5030'; c.beginPath(); c.arc(0, 0, r + 14, 0, 7); c.fill();
    c.fillStyle = '#fff6e0'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke();
    c.fillStyle = INK; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.fillRect(Math.cos(a) * r * .82 - 4, Math.sin(a) * r * .82 - 4, 8, 8); }
    c.lineCap = 'round'; const ah = (h % 12 + m / 60) / 12 * 6.283 - Math.PI / 2, am = m / 60 * 6.283 - Math.PI / 2;
    c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(ah) * r * .5, Math.sin(ah) * r * .5); c.stroke(); c.strokeStyle = ROJO; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(am) * r * .78, Math.sin(am) * r * .78); c.stroke(); c.restore(); }
  function guisante(x, y, r = 12) { c.fillStyle = '#7ab648'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(x - r * .3, y - r * .3, r * .3, 0, 7); c.fill(); }

  // ---------- EL CUARTO DE BOB (plano principal) ----------
  function cuarto(t, o = {}) {
    c.fillStyle = '#4e4262'; c.fillRect(0, 0, W, H); c.fillStyle = '#5a4c70'; for (let x = 0; x < W; x += 110) c.fillRect(x, 0, 55, 1380);
    c.fillStyle = 'rgba(255,230,160,.08)'; for (let x = 0; x < W; x += 110) for (let y = 40; y < 1380; y += 120) { c.beginPath(); c.arc(x + 27, y, 9, 0, 7); c.fill(); }
    c.fillStyle = '#6a4a30'; c.fillRect(0, 1380, W, H - 1380); c.fillStyle = 'rgba(0,0,0,.12)'; for (let x = 0; x < W; x += 140) c.fillRect(x, 1380, 4, H - 1380);
    const tb = o.temblor ? Math.sin(t * 60) * 5 * o.temblor : 0; c.save(); c.translate(tb, 0);
    c.fillStyle = o.alba ? '#f0b080' : '#0e1430'; c.fillRect(WX - 170, WY - 210, 340, 420); c.fillStyle = 'rgba(255,255,255,.6)'; if (!o.alba) for (let i = 0; i < 10; i++) c.fillRect(WX - 160 + rnd(i) * 320, WY - 200 + rnd(i + 4) * 200, 3, 3);
    c.strokeStyle = '#e8e0d0'; c.lineWidth = 14;
    if (o.abierta) { c.strokeRect(WX - 170, WY - 210, 340, 420); c.fillStyle = 'rgba(160,200,255,.25)'; c.beginPath(); c.moveTo(WX - 170, WY - 210); c.lineTo(WX - 250, WY - 180); c.lineTo(WX - 250, WY + 240); c.lineTo(WX - 170, WY + 210); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(WX + 170, WY - 210); c.lineTo(WX + 250, WY - 180); c.lineTo(WX + 250, WY + 240); c.lineTo(WX + 170, WY + 210); c.fill(); c.stroke(); }
    else { c.fillStyle = 'rgba(160,200,255,.18)'; c.fillRect(WX - 170, WY - 210, 340, 420); c.strokeRect(WX - 170, WY - 210, 340, 420); c.beginPath(); c.moveTo(WX, WY - 210); c.lineTo(WX, WY + 210); c.moveTo(WX - 170, WY); c.lineTo(WX + 170, WY); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 5; c.beginPath(); c.moveTo(WX - 140, WY - 120); c.lineTo(WX - 90, WY - 170); c.stroke(); }
    c.fillStyle = '#d8d0c0'; c.fillRect(WX - 190, WY + 205, 380, 22);
    if (o.palo) { c.strokeStyle = '#8a6a3a'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(WX + 260, WY + 260); c.lineTo(WX + 60 - o.palo * 14, WY + 40 - o.palo * 10); c.stroke(); }
    (o.tinks || []).forEach(([x, y, k]) => { if (k <= 0 || k > 1) return; c.save(); c.globalAlpha = 1 - k; c.strokeStyle = '#fff'; c.lineWidth = 5; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; c.beginPath(); c.moveTo(x + Math.cos(a) * 20, y + Math.sin(a) * 20); c.lineTo(x + Math.cos(a) * (30 + k * 50), y + Math.sin(a) * (30 + k * 50)); c.stroke(); } c.restore(); guisante(x, y + k * 120); etiqueta(x, y - 70, 'TINK!', '#fff', 46, -.1); });
    c.restore();
    reloj(220, 700, 120, ...(o.hora || [5, 58]), o.alarma || 0);
    c.fillStyle = '#7a5030'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(110, 1000, 40, 380); c.strokeRect(110, 1000, 40, 380); c.fillRect(960, 1080, 40, 300); c.strokeRect(960, 1080, 40, 300); c.fillRect(110, 1180, 890, 70); c.strokeRect(110, 1180, 890, 70);
    c.fillStyle = '#f2ecdc'; c.fillRect(150, 1135, 810, 50); c.strokeRect(150, 1135, 810, 50);
    if (!o.sentado) { c.fillStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.ellipse(BOCA[0] - 70, PIE[1] - 5, 120, 42, 0, 0, 7); c.fill(); c.stroke();
      c.save(); c.translate(...PIE); c.rotate(-Math.PI / 2); S.dibujar(c, 0, 0, SB, { ...BOB, t, cara: 'cansado', habla: o.boca ?? (.35 + .3 * Math.abs(Math.sin(t * 2.2))), ...(o.P || {}) }); c.restore(); }
    else S.dibujar(c, 560, 1250, SB, { ...BOB, t, ...o.P });
    c.fillStyle = '#c8b0e0'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(o.sentado ? 330 : 620, o.sentado ? 1080 : 1060, o.sentado ? 640 : 370, o.sentado ? 150 : 130, 30); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(29,27,38,.25)'; c.lineWidth = 4; for (let i = 0; i < 4; i++) { const x = (o.sentado ? 380 : 670) + i * 80; c.beginPath(); c.moveTo(x, 1080); c.lineTo(x + 20, 1180); c.stroke(); }
    if (o.guisante) guisante(...o.guisante, 16);
  }

  // ---------- LA CALLE (plano exterior) ----------
  function calle(t, o = {}) { const alba = o.alba || 0;
    const g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, alba ? '#f0a070' : '#0e1430'); g.addColorStop(1, alba ? '#ffd9a0' : '#2a3060'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO);
    if (!alba) for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${.3 + .5 * rnd(i) * (.6 + .4 * Math.sin(t * 2 + i))})`; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * 480, 3, 3); }
    c.fillStyle = '#3a2a2a'; c.fillRect(-20, 520, W + 40, 40); for (const x of [120, 470, 860]) { c.fillStyle = '#6a3a2a'; c.fillRect(x, 440, 70, 90); c.fillStyle = '#4a4a50'; c.fillRect(x + 8, 420, 18, 24); c.fillRect(x + 40, 420, 18, 24); }
    c.fillStyle = '#8a4030'; c.fillRect(-20, 560, W + 40, SUELO - 560);
    c.strokeStyle = 'rgba(60,20,10,.35)'; c.lineWidth = 2; for (let y = 580; y < SUELO; y += 26) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (let x = (y / 26 % 2) * 30; x < W; x += 60) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 26); c.stroke(); } }
    const ventana = (x, y, luz, bob) => { c.fillStyle = luz ? '#ffd98a' : (alba ? '#6a8aa8' : '#1a2040'); c.fillRect(x - 70, y - 90, 140, 180);
      if (bob) { c.save(); c.beginPath(); c.rect(x - 70, y - 90, 140, 180); c.clip(); S.dibujar(c, x, y + 140, .55, { ...BOB, t, cara: o.bobCara || 'contento', manoD: [60, -260 + Math.sin(t * 9) * 25], codoD: -1 }); c.restore(); }
      c.strokeStyle = '#e8e0d0'; c.lineWidth = 8; c.strokeRect(x - 70, y - 90, 140, 180); if (!bob) { c.beginPath(); c.moveTo(x, y - 90); c.lineTo(x, y + 90); c.moveTo(x - 70, y); c.lineTo(x + 70, y); c.stroke(); } c.fillStyle = '#d8d0c0'; c.fillRect(x - 84, y + 90, 168, 16); };
    ventana(250, VY, false); ventana(VX, VY, !!o.luz, !!o.bobVentana); ventana(250, 1150, false); c.fillStyle = '#2a1e1a'; c.fillRect(VX - 70, 1180, 140, 260); c.fillStyle = ORO; c.beginPath(); c.arc(VX + 45, 1310, 8, 0, 7); c.fill();
    c.fillStyle = '#d8d0c0'; c.fillRect(VX - 90, 1170, 180, 16); c.fillStyle = '#fff'; c.font = '900 36px Inter'; c.textAlign = 'center'; c.fillText('Nº 7', VX, 1240);
    if (o.marca) { c.strokeStyle = ORO; c.lineWidth = 5; c.setLineDash([14, 10]); c.strokeRect(VX - 86, VY - 106, 172, 212); c.setLineDash([]); etiqueta(VX, VY - 150, "BOB'S ROOM", ORO, 40); }
    c.fillStyle = '#1a1a1a'; c.fillRect(960, 980, 14, SUELO - 980); c.fillRect(940, 960, 54, 20); if (!alba) { const fg = c.createRadialGradient(967, 940, 4, 967, 940, 220); fg.addColorStop(0, 'rgba(255,220,140,.55)'); fg.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = fg; c.fillRect(740, 720, 460, 460); }
    c.fillStyle = '#ffe9a8'; c.fillRect(948, 910, 38, 50); c.strokeStyle = '#1a1a1a'; c.lineWidth = 5; c.strokeRect(948, 910, 38, 50);
    c.fillStyle = '#4a4a52'; c.fillRect(0, SUELO, W, H - SUELO); c.fillStyle = 'rgba(255,255,255,.07)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.ellipse((i * 137) % W, SUELO + 30 + ((i * 71) % (H - SUELO - 40)), 38, 14, 0, 0, 7); c.fill(); }
    if (!alba) { c.fillStyle = 'rgba(10,12,30,.25)'; c.fillRect(0, 0, W, H); } }
  function mary(x, y, s, t, o = {}) { const tx = o.tx ?? VX, ty = o.ty ?? VY, hx = x + 18 * s, hy = y - 205 * s, a = Math.atan2(ty - hy, tx - hx), L = 190 * s;
    if (o.sinTubo) { S.dibujar(c, x, y, s, { ...MARY, t, cara: o.cara || 'serio', mira: .6, ...o.P }); return [hx, hy]; }
    S.dibujar(c, x, y, s, { ...MARY, t, cara: o.cara || 'pillo', mira: .7, manoD: [Math.cos(a) * 120, -205 + Math.sin(a) * 120], manoT: [Math.cos(a) * 60, -205 + Math.sin(a) * 60], codoD: 1, codoT: 1, ...o.P });
    const sopla = o.sopla ? 1 + .15 * o.sopla : 1; c.strokeStyle = '#6a5040'; c.lineWidth = 13 * s * sopla; c.lineCap = 'round'; c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + Math.cos(a) * L, hy + Math.sin(a) * L); c.stroke();
    return [hx + Math.cos(a) * L, hy + Math.sin(a) * L]; }
  function rafaga(t, x0, y0, x1, y1, cada = .4) { for (let i = 0; i < 3; i++) { const f = (t / cada + i / 3) % 1; guisante(lerp(x0, x1, f), lerp(y0, y1, f) - Math.sin(f * Math.PI) * 40); } }
  function palero(x, t, gol) { const s = 1.6; S.dibujar(c, x, SUELO, s, { ...PALO, t, cara: 'esfuerzo', mira: .8, manoD: [70, -300], manoT: [30, -220], codoD: -1, codoT: 1 });
    c.strokeStyle = '#8a6a3a'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 10, SUELO - 260); c.lineTo(VX - 50 + gol * 12, VY + 60 - gol * 12); c.stroke(); }

  const ledger0 = () => [T('YEAR', '1930s'), T('PLACE', 'LONDON'), T('ALARM CLOCK', 'NONE', '#ff9a8a')];
  const gancho0 = t => { cuarto(t, { hora: [5, 58] }); zzz(BOCA[0] + 40, PIE[1] - 120, t); C.grande(c, W, TX - 50, '1930s LONDON', 1, .8, '#ffffff'); C.grande(c, W, TX + 60, 'OVERSLEEP = FIRED', 1, .9 + .03 * Math.sin(t * 6), ROJO); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); }
      const k = lt / d;
      if (k < .62) { const m = Math.min(59.9, 58 + lt * .5); cuarto(t, { hora: [5, m] }); zzz(BOCA[0] + 40, PIE[1] - 120, t);
        C.grande(c, W, TX - 50, '1930s LONDON', 1, .8, '#ffffff'); C.grande(c, W, TX + 60, 'OVERSLEEP = FIRED', 1, .9 + .03 * Math.sin(t * 6), ROJO);
        if (Math.floor(t * 2) !== Math.floor((t - 1 / 30) * 2)) sfx('tic', t, .5);
        if (k > .3) R.sello(c, 330, 1000, 'NO ALARM CLOCK', ROJO, (lt - .3 * d) / .35, -.12, 0, 64); }
      else { calle(t, { marca: true }); const [ex, ey] = mary(-60 + ease(clamp((k - .62) / .3)) * 260, SUELO, 1.7, t, { sinTubo: true, cara: 'pillo', P: { anda: t * 1.4, manoD: [60, -250], codoD: -1 } });
        c.strokeStyle = '#6a5040'; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(ex - 120, ey + 60); c.lineTo(ex + 120, ey - 80); c.stroke();
        etiqueta(330, 600, 'A STRANGER?', ORO, 62); C.grande(c, W, TX, 'PAY SOMEONE', 1, 1, ORO); }
      return ledger0(); },
    quiz(t, lt, d, l) { enCapa(() => gancho0(t)); c.filter = 'blur(7px) brightness(.45)'; c.drawImage(oc, 0, 0); c.filter = 'none';
      C.grande(c, W, TX, 'HOW DID THEY WAKE YOU?', 1, .72, ORO);
      R.quiz(c, W, [['A', 'RANG A BELL'], ['B', 'SHOT PEAS'], ['C', 'THREW WATER']], t - l.inicio, t - (l.fin + .2), (s, v) => sfx(s, t, v));
      return [T('YEAR', '1930s'), T('PLACE', 'LONDON'), T('METHOD', '???', ORO)]; },
    palo(t, lt, d, l) { const k = lt / d, gol = Math.max(0, Math.sin(t * 10)); if (gol > .97) sfx('tic', t, 1);
      if (k < .55) { calle(t, { marca: true }); palero(470, t, gol); if (gol > .7) etiqueta(VX + 60, VY - 160, 'TAP!', '#fff', 64, .15);
        C.grande(c, W, TX, 'THE STICK GUY', 1, 1, ORO); }
      else { cuarto(t, { palo: gol, temblor: gol, hora: [6, 0] }); zzz(BOCA[0] + 40, PIE[1] - 120, t, 1, 72); if (gol > .7) etiqueta(WX + 90, WY - 250, 'TAP TAP!', '#fff', 60, .1);
        C.grande(c, W, TX, 'TAP TAP TAP…', 1, 1, '#ffffff'); }
      return [T('YEAR', '1930s'), T('TRY #1', 'LONG STICK', '#cfc8b0'), T('BOB', 'ASLEEP', '#c9c4ff')]; },
    duerme(t, lt, d, l) { const k = lt / d, gol = Math.max(0, Math.sin(t * 13)); if (gol > .97) sfx('tic', t, 1);
      cuarto(t, { palo: gol, temblor: gol * 1.6, hora: [6, Math.min(59, lt * 9)], boca: .9 + .1 * Math.sin(t * 3) });
      const b = 40 + 30 * Math.abs(Math.sin(t * 2.2)); c.fillStyle = 'rgba(200,230,255,.55)'; c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(BOCA[0] + 10, PIE[1] - 60 - b, b, 0, 7); c.fill(); c.stroke();
      zzz(BOCA[0] + 80, PIE[1] - 200, t, 1, 80);
      const r = clamp(k / .7); if (lt < .05) sfx('tics', t, .5, .7 * d); if (r >= 1 && k < .74) sfx('ding', t, 1);
      R.rueda(c, W / 2, 1640, 120, r, { etiqueta: 'TAPS', desde: (k - .7) * d, size: 110 });
      C.grande(c, W, TX, r >= 1 ? 'STILL ASLEEP' : 'TAP TAP TAP…', 1, 1, r >= 1 ? ROJO : '#fff');
      return [T('YEAR', '1930s'), T('TRY #1', 'FAILED', '#ff9a8a'), T('BOB', 'ASLEEP', '#c9c4ff')]; },
    respuesta(t, lt, d, l) { const k = lt / d; if (lt < .05) { sfx('ding', t, 1.3); sfx('boom', t, .5); }
      const tink = f => Math.abs(((t / .4 + f) % 1) - .92) < .018;
      if (k < .45) { calle(t); const [ex, ey] = mary(230, SUELO, 1.8, t, { sopla: Math.abs(Math.sin(t * 7)) }); rafaga(t, ex, ey, VX - 20, VY + 10, .4);
        for (let i = 0; i < 3; i++) if (tink(i / 3)) sfx('tic', t, .9);
        etiqueta(330, 600, 'MARY SMITH', ORO, 60); R.tarjeta(c, W, 700, 'B', 'SHOT PEAS', clamp(lt / .3), 'ok'); R.chispas(c, W / 2, 700, lt / .9, 30, [VERDE, '#fff', ORO]);
        C.grande(c, W, TX, 'THE PEA LADY', 1, 1, VERDE); }
      else { const tk = [0, 1, 2].map(i => [WX - 90 + i * 80, WY - 60 + (i % 2) * 90, ((t / .4 + i / 3) % 1 - .6) / .4]); for (let i = 0; i < 3; i++) if (tink(i / 3)) sfx('pop', t, .9);
        cuarto(t, { tinks: tk, temblor: .4, hora: [5, 50] });
        const r = clamp((k - .5) / .35); if (Math.abs(k - .5) < .02) sfx('tics', t, .5, .35 * d); if (r >= 1 && k < .88) sfx('ding', t, 1);
        R.rueda(c, W / 2, 1640, 6, r, { prefijo: '~', sufijo: 'd', etiqueta: 'SIXPENCE A WEEK', desde: (k - .85) * d, size: 110 });
        C.grande(c, W, TX, 'B: DRIED PEAS!', 1, 1, VERDE); }
      return [T('YEAR', '1930s'), T('TRY #2', 'MARY SMITH', ORO), T('PRICE', k > .85 ? '~6d / WEEK' : '…', ORO)]; },
    bobDibujo(t, lt, tb, traga) { const tf = lt - tb;
      if (!traga) { const k = lt / (esc('bob2').inicio - esc('bob').inicio), cut = k > .55;
        if (!cut) { cuarto(t, { abierta: true, boca: 1, hora: [5, 55] }); zzz(BOCA[0] + 60, PIE[1] - 160, t, 1, 70); etiqueta(WX, WY, 'OPEN', ORO, 56, -.08);
          if (k > .3) { c.strokeStyle = ORO; c.lineWidth = 8; c.beginPath(); c.arc(BOCA[0], PIE[1] - 10, 70 + 6 * Math.sin(t * 8), 0, 7); c.stroke(); etiqueta(BOCA[0] - 40, PIE[1] - 130, 'ALSO OPEN', ORO, 50, .1); } }
        else { calle(t, { marca: true }); const [ex, ey] = mary(230, SUELO, 1.8, t, { cara: 'pillo' }); c.strokeStyle = 'rgba(255,60,60,.8)'; c.lineWidth = 5; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(ex, ey); c.lineTo(VX, VY); c.stroke(); c.setLineDash([]);
          etiqueta(VX, VY - 170, 'READY…', '#fff', 60); }
        C.grande(c, W, TX, cut ? 'AIM…' : 'MOUTH OPEN', 1, 1, ORO);
        return [T('YEAR', '1930s'), T('WINDOW', 'OPEN', ORO), T('MOUTH', 'OPEN', ORO)]; }
      const f = clamp(tf / .55);
      if (f < 1) { cuarto(t, { abierta: true, boca: 1, hora: [5, 59], guisante: [lerp(WX, BOCA[0], ease(f)), lerp(WY, PIE[1] - 10, ease(f)) - Math.sin(f * Math.PI) * 160] });
        c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 6; for (let i = 1; i < 5; i++) { const g = clamp(f - i * .05); c.beginPath(); c.arc(lerp(WX, BOCA[0], ease(g)), lerp(WY, PIE[1] - 10, ease(g)) - Math.sin(g * Math.PI) * 160, 10 - i * 2, 0, 7); c.stroke(); }
        C.grande(c, W, TX, 'SLOW MOTION…', 1, .9, '#fff'); }
      else { const q = tf - .55, ah = clamp((q - .5) / .5), cae = clamp((q - 1.2) / .35);
        if (cae < 1) { cuarto(t, { abierta: true, sentado: true, hora: [6, 0], alarma: q < 1 ? q : 0, P: q < .5 ? { cara: 'sorpresa', salto: Math.sin(clamp(q / .4) * Math.PI) * 60, manoD: [60, -300], manoT: [-60, -300], codoD: -1, codoT: 1 }
            : { cara: 'miedo', inclina: lerp(0, -.5, cae) + Math.sin(t * 30) * .04 * (1 - cae), manoD: [22, -185], manoT: [-22, -185], codoD: 1, codoT: -1 } });
          // se pone verde
          if (q > .4) { c.save(); c.globalAlpha = .55 * ah; c.fillStyle = '#6ab040'; c.beginPath(); c.arc(560 - 60 * cae, 1250 - 205 * SB, 62 * SB * .6, 0, 7); c.fill(); c.restore(); }
          R.sello(c, 300, 1010, 'GULP!', VERDE, q / .3, -.14); if (q > .5) etiqueta(820, 980, '*COUGH*', '#ff9a8a', 58, .12 + Math.sin(t * 20) * .05); }
        else { cuarto(t, { abierta: true, boca: .2, hora: [6, 1], P: { cara: 'muerto' } }); const g = clamp((q - 1.55) / 1.4);
          if (g > 0) S.fantasma(c, BOCA[0] - 20, PIE[1] - 60, 1.4, g, t);
          R.sello(c, W / 2, 1640, 'REST IN PEAS', ROJO, (q - 1.6) / .35, -.06, 0, 84); }
        C.grande(c, W, TX, cae < 1 ? (q < .5 ? 'GULP!' : 'WRONG PIPE…') : 'BOB, NO…', 1, 1.05, cae < 1 ? VERDE : '#ff9a8a'); }
      const q2 = tf - .55; return [T('YEAR', '1930s'), T('BOB', f < 1 ? 'ASLEEP' : q2 < .5 ? 'AWAKE' : q2 < 1.55 ? 'CHOKING' : 'GHOST', f < 1 ? '#c9c4ff' : q2 < .5 ? VERDE : q2 < 1.55 ? '#ff9a8a' : '#c9c4ff'), T('CAUSE', f < 1 ? '—' : '1 PEA', VERDE)]; },
    bob(t, lt, d, l) { return ESC.bobDibujo(t, lt, 99, false); },
    bob2(t, lt, d, l) { if (Math.abs(lt - .05) < .02) { sfx('whoosh', t, .7); sfx('subida', t, .4); } if (Math.abs(lt - .6) < .02) { sfx('pop', t, 1.3); sfx('golpe', t, .6); } if (Math.abs(lt - 1.8) < .02) { sfx('golpe', t, 1); sfx('boom', t, .7); } if (Math.abs(lt - 2.2) < .02) sfx('rayado', t, .6); return ESC.bobDibujo(t, lt, .05, true); },
    final(t, lt, d, l) { calle(t, { alba: 1, bobVentana: true, luz: true, bobCara: 'contento' });
      S.dibujar(c, 900, SUELO, 1.7, { ...MARY, t, cara: 'cansado', inclina: .12, manoD: [60, -200], codoD: -1, manoT: [-40, -90] }); zzz(940, SUELO - 420, t, 1, 70);
      c.strokeStyle = '#6a5040'; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(760, SUELO - 10); c.lineTo(840, SUELO - 300); c.stroke();
      C.grande(c, W, TX - 50, 'WHO WOKE', 1, .95, '#ffffff'); C.grande(c, W, TX + 70, 'MARY UP?', 1, 1.05 + .03 * Math.sin(t * 6), ORO);
      const p = 1 + .06 * Math.sin(t * 8); c.save(); c.translate(W / 2, 1700); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.88)'; c.beginPath(); c.roundRect(-300, -55, 600, 110, 30); c.fill(); c.strokeStyle = ORO; c.lineWidth = 5; c.stroke();
      c.fillStyle = ORO; c.font = '900 54px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('COMMENT ↓', 0, 4); c.restore();
      return [T('YEAR', '1930s'), T('WHO WOKE MARY?', '???', ORO), T('YOUR GUESS', '↓', VERDE)]; },
  };
  const GOLPES = { gancho: [0, .62], palo: [.55], duerme: [.7], respuesta: [0, .45, .85], bob: [.55], bob2: [-.6], final: [0] };

  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => gancho0(tf)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); } gancho0(tf); return ledger0(); }
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save();
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(0, -560); c.scale(1.2, 1.2); cuarto(1, { abierta: true, boca: 1, guisante: [700, 900] }); c.restore(); } else { c.scale(MW / W, MH / H); cuarto(1, { abierta: true, boca: 1, guisante: [700, 900] }); }
    c.save(); if (v) c.translate(-200, 0); C.grande(c, 1080, v ? 120 : 330, 'HUMAN', 1, v ? 1 : 1.1, '#ffffff'); C.grande(c, 1080, v ? 230 : 460, 'ALARM CLOCK', 1, v ? .8 : .95, ORO); c.restore();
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
    if (['palo', 'duerme'].includes(l.escena)) R.chip(c, W, t, 'A?  B?  C?', false); else if (['bob', 'bob2'].includes(l.escena)) R.chip(c, W, t, 'B ✓ PEAS', true);
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .4); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(\d{4}|…)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, null, { pop: true });
  };
  window.__ready = true;
})();
