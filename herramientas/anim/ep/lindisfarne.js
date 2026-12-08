// Short 007: Lindisfarne, junio de 793. Formato POV: eres un monje en el scriptorium; ves tus manos, el libro y la ventana al mar.
// v2 (8-12): estilo de recompensas del 008 (quiz, números que ruedan, WAIT, música, golpes de zoom, subtítulos que saltan).
// escenas: gancho | quiz | escribir | altar | dragones | velas | monje | bob | bob2 | saqueo | libro | final  (+ bucle a los barcos en la ventana)
(function () {
  const W = 1080, H = 1920, S = Stickman, C = Capa, R = Recompensas;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26';

  const MONJE = S.nuevo({ cuerpo: '#6b4a2b', cuello: '#5a3d22', cinto: '#c9b48e', pelo: 'calvo' });
  const PJ = { MONK: { nombre: 'BROTHER AT THE DOOR', color: '#ffd23f', ropa: MONJE } };
  const BOB = { ...S.BOB, cuerpo: '#6b4a2b', cuello: '#5a3d22', cinto: '#c9b48e' };
  const VIK = ['#5a6a7a', '#7a4a3a', '#4a5a3a'].map((col, i) => S.nuevo({ cuerpo: col, cuello: '#8a6a4a', cinto: '#3a2a1a', casco: true, barba: ['#c9a23a', '#8a3a1a', '#3a2a1a'][i], prop: 'espada', propT: 'escudo' }));

  // ---------- la habitación (POV) ----------
  const WX = 540, WY0 = 330, WY1 = 1200, WW = 860, HOR = 860, MESA = 1400, DY = 150;
  function vista(t, o = {}) { // lo que se ve por la ventana: cielo, mar y, si toca, barcos
    c.save(); c.beginPath(); c.moveTo(WX - WW / 2, WY1); c.lineTo(WX - WW / 2, WY0 + WW / 2); c.arc(WX, WY0 + WW / 2, WW / 2, Math.PI, 0); c.lineTo(WX + WW / 2, WY1); c.closePath(); c.clip();
    const n = o.noche || 0, g = c.createLinearGradient(0, WY0, 0, HOR); g.addColorStop(0, n ? '#1a1830' : '#4a8ad0'); g.addColorStop(1, n ? '#8a3a2a' : '#f6c88a'); c.fillStyle = g; c.fillRect(0, WY0, W, HOR - WY0);
    if (o.dragones) for (let d = 0; d < 2; d++) { const k = (t * .25 + d * .5) % 1, x0 = lerp(WX - 420, WX + 420, k), y0 = 480 + d * 120;
      for (let i = 14; i >= 0; i--) { const x = x0 - i * 22, y = y0 + Math.sin(t * 4 + i * .6 + d) * 22, r = 18 - i;
        const gg = c.createRadialGradient(x, y, 1, x, y, r * 2.6); gg.addColorStop(0, 'rgba(255,230,120,.95)'); gg.addColorStop(.5, 'rgba(255,120,40,.7)'); gg.addColorStop(1, 'rgba(255,60,20,0)'); c.fillStyle = gg; c.beginPath(); c.arc(x, y, r * 2.6, 0, 7); c.fill(); } }
    c.fillStyle = n ? '#1e3a5a' : '#2a6aa8'; c.fillRect(0, HOR, W, WY1 - HOR); c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 14; i++) { const y = HOR + 10 + (i * 17) % (WY1 - HOR - 10), x = (rnd(i) * W + t * 30 * (i % 2 ? 1 : -1)) % W; c.fillRect(x, y, 50, 3); }
    const b = o.barcos || 0;
    if (b > 0) for (let i = 0; i < 3; i++) { const s = lerp(.15, 1.05, b) * (1 - i * .18), x = WX + (i - 1) * lerp(120, 260, b), y = lerp(HOR + 8, WY1 - 60, b) - i * 30 * b; barco(x, y + Math.sin(t * 2 + i) * 4 * s, s, t); }
    if (o.playa) { c.fillStyle = '#d9c49a'; c.beginPath(); c.moveTo(WX - WW / 2, WY1); c.quadraticCurveTo(WX, WY1 - 120, WX + WW / 2, WY1 - 40); c.lineTo(WX + WW / 2, WY1); c.fill(); }
    c.restore();
    c.strokeStyle = '#6a5a4a'; c.lineWidth = 34; c.beginPath(); c.moveTo(WX - WW / 2, WY1); c.lineTo(WX - WW / 2, WY0 + WW / 2); c.arc(WX, WY0 + WW / 2, WW / 2, Math.PI, 0); c.lineTo(WX + WW / 2, WY1); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.fillStyle = '#7a6a58'; c.fillRect(WX - WW / 2 - 30, WY1, WW + 60, 30);
  }
  function barco(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#d4342a'; c.fillRect(-90, -230, 180, 170); c.fillStyle = '#f4efe2'; for (let i = 0; i < 4; i++) c.fillRect(-90 + i * 45, -230, 22, 170); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-90, -230, 180, 170);
    c.fillStyle = '#5a3a22'; c.fillRect(-4, -250, 8, 200);
    c.fillStyle = '#4a2e1a'; c.beginPath(); c.moveTo(-200, -40); c.quadraticCurveTo(0, 30, 200, -40); c.lineTo(170, 0); c.quadraticCurveTo(0, 50, -170, 0); c.closePath(); c.fill(); c.stroke();
    for (let i = 0; i < 6; i++) { c.fillStyle = ['#d9b44a', '#c94a3a'][i % 2]; c.beginPath(); c.arc(-130 + i * 52, -22, 14, 0, 7); c.fill(); c.stroke(); } // escudos
    c.strokeStyle = '#4a2e1a'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(195, -40); c.quadraticCurveTo(240, -110, 205, -150); c.stroke(); // la cabeza de dragón
    c.fillStyle = '#4a2e1a'; c.beginPath(); c.moveTo(205, -150); c.lineTo(250, -140); c.lineTo(210, -125); c.fill(); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(210, -146, 5, 0, 7); c.fill();
    c.restore(); }
  function cuarto(t, o = {}) {
    c.fillStyle = '#a89a84'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(29,27,38,.25)'; c.lineWidth = 3;
    for (let r = 0, y = 0; y < MESA; r++, y += 70) for (let x = -(r % 2) * 70; x < W; x += 140) c.strokeRect(x, y, 140, 70);
    vista(t, o);
    if (o.altar !== false) { c.save(); c.translate(-40, -60); c.scale(1.5, 1.5); c.fillStyle = '#5a3d22'; c.fillRect(30, 980, 170, 18); // repisa con el oro del altar
      if (!o.sinOro) { c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(100, 860, 16, 120); c.fillRect(72, 890, 72, 16); c.strokeRect(100, 860, 16, 120);
        c.beginPath(); c.moveTo(150, 930); c.lineTo(190, 930); c.lineTo(180, 980); c.lineTo(160, 980); c.closePath(); c.fill(); c.stroke();
        const gg = c.createRadialGradient(120, 920, 4, 120, 920, 110); gg.addColorStop(0, `rgba(255,220,90,${.35 + .15 * Math.sin(t * 4)})`); gg.addColorStop(1, 'rgba(255,220,90,0)'); c.fillStyle = gg; c.fillRect(0, 800, 260, 240); } c.restore(); }
    c.fillStyle = '#6b4a2b'; c.fillRect(0, MESA, W, H - MESA); c.fillStyle = '#5a3d22'; c.fillRect(0, MESA, W, 26); c.strokeStyle = 'rgba(0,0,0,.2)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, MESA + 80 + i * 100); c.lineTo(W, MESA + 60 + i * 100); c.stroke(); }
  }
  function libro(t, k = 1, cerrado = 0) { // el libro iluminado abierto sobre la mesa
    const x = 540, y = 1520 + DY; c.save(); c.translate(x, y); c.scale(1.2, 1.2);
    if (cerrado > .5) { c.fillStyle = '#7a1e1a'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-180, -230, 360, 300); c.strokeRect(-180, -230, 360, 300); c.fillStyle = '#ffd23f'; c.fillRect(-20, -200, 40, 240); c.fillRect(-110, -110, 220, 40); c.restore(); return; }
    for (const s of [-1, 1]) { c.fillStyle = '#f2e6c8'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -200); c.quadraticCurveTo(s * 170, -230, s * 340, -200); c.lineTo(s * 340, 90); c.quadraticCurveTo(s * 170, 60, 0, 90); c.closePath(); c.fill(); c.stroke(); }
    // página izquierda: la gran letra iluminada; derecha: líneas que se van escribiendo
    c.fillStyle = '#c9282d'; c.beginPath(); c.roundRect(-300, -170, 120, 140, 10); c.fill(); c.fillStyle = '#ffd23f'; c.font = '900 110px Georgia'; c.textAlign = 'center'; c.fillText('L', -240, -55);
    c.strokeStyle = '#2a8a5a'; c.lineWidth = 5; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-240, -100, 80 + i * 12, -.6, .9); c.stroke(); }
    c.fillStyle = '#3a2a20'; for (let i = 0; i < 4; i++) c.fillRect(-160, -150 + i * 34, 130, 6); for (let i = 0; i < 6; i++) c.fillRect(-300, 0 + i * 14, 270, 4);
    const nl = Math.floor(k * 8); for (let i = 0; i < 8; i++) { const w = i < nl ? 270 : i === nl ? 270 * ((k * 8) % 1) : 0; c.fillRect(40, -170 + i * 30, w, 6); }
    c.restore(); }
  function manos(t, o = {}) { // tus manos (mangas marrones desde abajo)
    const px = o.px ?? (540 + 40 + Math.sin(t * 2.5) * 110 * (o.escribe ? 1 : 0)), py = DY + (o.py ?? (1380 + Math.abs(Math.sin(t * 9)) * 8 * (o.escribe ? 1 : 0)));
    const temb = o.miedo ? Math.sin(t * 40) * 6 : 0;
    for (const [hx, hy, bx] of [[o.ix ?? 280, DY + (o.iy ?? 1560), 140], [px + temb, py + temb, 860]]) {
      c.fillStyle = '#3a3048'; c.strokeStyle = INK; c.lineWidth = 5; const an = Math.atan2(hy - (H + 80), hx - bx); c.save(); c.translate(bx, H + 80); c.rotate(an);
      const L = Math.hypot(hx - bx, hy - H - 80); c.beginPath(); c.moveTo(0, -90); c.lineTo(L - 40, -55); c.lineTo(L - 40, 55); c.lineTo(0, 90); c.closePath(); c.fill(); c.stroke(); c.restore();
      c.fillStyle = '#f0c8a0'; c.beginPath(); c.ellipse(hx, hy, 58, 46, an, 0, 7); c.fill(); c.stroke(); }
    if (!o.sinPluma) { c.strokeStyle = '#f4efe2'; c.lineWidth = 7; c.beginPath(); c.moveTo(px + temb - 10, py + temb - 10); c.lineTo(px + temb + 70, py + temb - 160); c.stroke(); c.fillStyle = '#f4efe2'; c.beginPath(); c.ellipse(px + temb + 60, py + temb - 140, 14, 46, .5, 0, 7); c.fill(); }
  }
  const T = (k, v, color) => ({ k, v, color });
  const L793 = (oro, barcos, colB) => [T('DATE', '~JUN 793'), T('ALTAR GOLD', oro || 'SAFE', oro === 'GONE' ? '#ff9a8a' : '#ffd23f'), T('SHIPS', barcos || 'NONE', colB)];

  function climax(t, lt, sinTexto) { const z = 1 + .03 * clamp(lt / 5); c.save(); c.translate(W / 2, 800); c.scale(z, z); c.translate(-W / 2, -800);
    cuarto(t, { barcos: .85 + .02 * Math.sin(t) }); libro(t, .5); manos(t, { miedo: true, px: 700, py: 1400 }); c.restore();
    if (sinTexto) return; C.grande(c, W, 400, 'DAY 1 OF THE', 1, .8, '#ffffff'); C.grande(c, W, 520, 'VIKING AGE', 1, .95 + .03 * Math.sin(t * 6), '#ffd23f'); }

  let TL = null; const SFX = [], vistos = new Set(); window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  const esc = n => TL.lineas.find(l => l.escena === n);
  window.setTimeline = tl => { TL = tl; // música: calla en la cuenta atrás, antes de las velas, en el WAIT de Bob
    R.musica(sfx, [[0, esc('quiz').fin + .15], [ini(esc('escribir')), ini(esc('velas')) - .2], [ini(esc('velas')) + .05, ini(esc('bob2'))], [ini(esc('saqueo')), tl.total + .2]]); };
  const hablaDe = (l, t) => { if (!l || !l.env || t < l.inicio || t > l.fin) return 0; const j = Math.floor((t - l.inicio) * 30); return l.env[Math.min(j, l.env.length - 1)] || 0; };
  const ini = l => l.inicio - .05; // las pausas son de la escena de antes (cuenta atrás del quiz, fantasma de Bob)

  const ESC = {
    gancho(t, lt, d, l) {
      if (t < .05) { sfx('golpe', 0, .9); sfx('whoosh', 0, .6); sfx('rio', 0, .4, d + 1); }
      climax(t, lt);
      if (lt > d * .7) C.grande(c, W, 1150, 'WHY HERE?', clamp((lt - d * .7) * 5), .9, '#ff9a8a');
      return L793(null, 'LANDING', '#ff9a8a');
    },
    rebobina(t, lt, d, l) { const k = clamp(lt / Math.min(d * .6, 1.6));
      if (lt < .05) sfx('rebobina', ini(l), .6, 1.6);
      if (k < 1) { enCapa(() => { cuarto(t); libro(t, .2); manos(t, { escribe: true }); }); climax(t, 0); c.globalAlpha = ease(k); c.drawImage(oc, 0, 0); c.globalAlpha = 1;
        c.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2); C.grande(c, W, 420, '◀◀ 793', 1, 1.2, '#ffffff'); }
      else { cuarto(t); libro(t, .2); manos(t, { escribe: true }); C.grande(c, W, 420, 'LINDISFARNE', clamp((lt - d * .6) * 5), .95, '#ffd23f'); }
      return L793();
    },
    escribir(t, lt, d, l) { const k = clamp(lt / d), r = clamp(k / .5); if (lt < .05) { sfx('escribe', t, .35, d); sfx('tics', t, .5, .5 * d); } if (r >= 1 && k < .53) sfx('ding', t, 1);
      cuarto(t); libro(t, .1 + .2 * k); manos(t, { escribe: true });
      if (r < 1) { c.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2); }
      R.rueda(c, W / 2, 720, 793, r, { año: true, prefijo: r < 1 ? '◀◀ ' : 'AD ', etiqueta: r >= 1 ? 'LINDISFARNE, ENGLAND' : '', desde: (k - .5) * d });
      C.grande(c, W, 420, r >= 1 ? 'YOU: A MONK' : 'REWIND…', 1, .95, '#ffd23f');
      return L793(); },
    altar(t, lt, d, l) { const k = clamp(lt / d);
      cuarto(t); libro(t, .2 + .6 * k); manos(t, { escribe: true });
      if (k < .55) { c.strokeStyle = '#ff3b30'; c.lineWidth = 10; c.beginPath(); c.ellipse(130, 1320, 150, 150, 0, 0, 7); c.stroke(); }
      C.grande(c, W, 420, k > .55 ? 'NO WALLS' : 'GOLD ON THE ALTAR', 1, k > .55 ? 1 : .85, k > .55 ? '#ff9a8a' : '#ffd23f');
      return L793();
    },
    dragones(t, lt, d, l) { const k = clamp(lt / d); if (lt < .05) sfx('fuego', ini(l), .3, d);
      cuarto(t, { noche: 1, dragones: true }); libro(t, .8); manos(t, { sinPluma: false, px: 640, py: 1440, miedo: k > .6 });
      C.grande(c, W, 420, k > .6 ? 'NOBODY PACKED' : 'FIERY DRAGONS?', 1, 1, k > .6 ? '#ffffff' : '#ff9a8a');
      return [T('DATE', '793'), T('SKY', 'DRAGONS?!', '#ff9a8a'), T('SHIPS', 'NONE')];
    },
    velas(t, lt, d, l) { const k = clamp(lt / d);
      cuarto(t, { barcos: lerp(.05, .45, ease(k)) }); libro(t, .85); manos(t, { px: 650, py: 1420 });
      if (k > .3) { c.strokeStyle = '#ff3b30'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(1000, 1300); c.lineTo(740, 930); c.stroke(); c.fillStyle = '#ff3b30'; c.beginPath(); c.moveTo(720, 900); c.lineTo(785, 930); c.lineTo(740, 975); c.fill(); }
      C.grande(c, W, 420, k > .5 ? 'DRAGON HEADS' : 'SAILS', 1, 1.1, '#ffd23f');
      return L793(null, 'SIGHTED', '#ffd23f');
    },
    monje(t, lt, d, l) { const hb = hablaDe(l, t);
      cuarto(t, { barcos: .55 }); libro(t, .85);
      S.dibujar(c, 900, 1640, 1.6, { ...MONJE, cara: 'contento', habla: hb, mira: -.4, t, manoD: [90, -280], manoT: [-40, -110], codoD: -1, dir: -1 });
      manos(t, { px: 650, py: 1420 });
      const kc = clamp((lt - .25) / .25); if (kc > 0 && kc < .15) sfx('ding', t, 1);
      R.tarjeta(c, W, 720, 'C', 'OFFER THEM BREAD', kc, 'ok'); R.chispas(c, W / 2, 720, (lt - .3) / .9, 30, [R.VERDE, '#fff', R.ORO]);
      C.grande(c, W, 420, 'THEY PICKED C', 1, 1, R.VERDE);
      return L793(null, 'LANDING', '#ff9a8a');
    },
    bobDibujo(t, lt, d, l, tb, insulto) { const tf = lt - tb; // Bob toca la campana; los vikingos van hacia el ruido y la campana se le cae encima
      if (lt < .05 && !insulto) sfx('campana', t, .8, 2);
      if (Math.abs(tf) < .02) { sfx('golpe', t, .9); sfx('campana', t, .9, 1.5); sfx('gritos', t, .4, 2); }
      cuarto(t, { barcos: .8, playa: true }); libro(t, .85);
      for (let i = 0; i < 3; i++) { const x = lerp(WX - 200 + i * 120, WX - 60 + i * 60, clamp(lt / d)); c.save(); c.beginPath(); c.rect(WX - WW / 2, WY0, WW, WY1 - WY0); c.clip(); S.dibujar(c, x, WY1 - 30, .35, { ...VIK[i], anda: t * 2 + i, t, cara: 'enfadado' }); c.restore(); }
      const bx = 880, by = 1640, cuerdaY = by - 1.5 * 230;
      if (tf < 0) { const tira = Math.sin(t * 7); c.strokeStyle = '#b39a6a'; c.lineWidth = 6; c.beginPath(); c.moveTo(bx + 40, 300); c.lineTo(bx + 40, cuerdaY - 40 + tira * 20); c.stroke();
        campana(bx + 40, 300 + tira * 10, tira * .3);
        S.dibujar(c, bx, by, 1.5, { ...BOB, cara: 'feliz', t, manoD: [40, -300 + tira * 20], manoT: [30, -260 + tira * 20], codoD: -1, codoT: -1, salto: Math.max(0, -tira) * 10 }); }
      else { const cae = ease(clamp(tf / .3)); const yb = lerp(300, by - 70, cae);
        if (cae < 1) S.dibujar(c, bx, by, 1.5, { ...BOB, cara: 'sorpresa', t, manoD: [60, -280], manoT: [-60, -280], codoD: -1, codoT: 1 });
        else S.aplastado(c, bx, by + 10, 1.5, BOB);
        campana(bx + 10, yb, cae < 1 ? .2 : 0);
        if (tf > .4) S.fantasma(c, bx, by - 160, 1.4, clamp((tf - .4) / 1.6), t);
        if (tf < .15) { c.fillStyle = `rgba(255,255,255,${1 - tf / .15})`; c.fillRect(0, 0, W, H); } }
      manos(t, { px: 600, py: 1430, miedo: true, sinPluma: true });
      C.grande(c, W, 420, insulto ? 'BOB, YOU IDIOT.' : tf > -9 && tb < 9 ? 'THEY HEARD IT' : 'RING THE BELL!', 1, 1, insulto ? '#ff9a8a' : '#ffd23f');
      return [T('DATE', '~JUN 793'), T('SHIPS', 'LANDED', '#ff9a8a'), T('BOB', tf > .6 ? 'GHOST' : tf > 0 ? 'BONG' : 'RINGING', tf > .6 ? '#c9c4ff' : tf > 0 ? '#ff9a8a' : '#fff')];
    },
    bob(t, lt, d, l) { return ESC.bobDibujo(t, lt, d, l, 99, false); },
    bob2(t, lt, d, l) { if (lt < .9) { if (lt < .05) sfx('rayado', t, 1); enCapa(() => ESC.bobDibujo(t, 2, d, l, 99, false)); R.wait(c, W, H, oc, lt); return [T('DATE', '~JUN 793'), T('SHIPS', 'LANDED', '#ff9a8a'), T('BOB', 'RINGING')]; }
      return ESC.bobDibujo(t, lt, d, l, 2.2, lt > 2.45); },
    quiz(t, lt, d, l) { enCapa(() => climax(t, 0, true)); c.filter = 'blur(6px) brightness(.5)'; c.drawImage(oc, 0, 0); c.filter = 'none';
      C.grande(c, W, 420, 'WHAT DO YOU DO?', 1, .9, '#ffd23f');
      R.quiz(c, W, [['A', 'RUN'], ['B', 'HIDE THE GOLD'], ['C', 'OFFER THEM BREAD']], t - l.inicio, t - (l.fin + .2), (s, v) => sfx(s, t, v));
      return L793(null, 'COMING', '#ff9a8a'); },
    saqueo(t, lt, d, l) { const k = clamp(lt / d); if (lt < .05) sfx('gritos', ini(l), .5, 2);
      cuarto(t, { barcos: .8, playa: true, sinOro: k > .25 }); libro(t, .85);
      const x = lerp(-150, 380, ease(clamp(k * 1.6))); S.dibujar(c, x, 1400, 1.4, { ...VIK[0], prop: null, anda: t * 1.5, cara: 'pillo', t, carga: k > .25 ? 'bloque' : null, manoD: [74, -150], manoT: [20, -146], codoD: 1, codoT: 1 });
      if (k > .25) { c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(x + 20, 1400 - 1.4 * 190, 16, 90); c.fillRect(x - 2, 1400 - 1.4 * 175, 60, 14); }
      manos(t, { px: 640, py: 1500, miedo: true, sinPluma: true });
      C.grande(c, W, 420, k > .5 ? 'NEVER SUCH TERROR' : 'THE GOLD', 1, k > .5 ? .85 : 1.1, k > .5 ? '#ff9a8a' : '#ffd23f');
      return L793('GONE', 'LANDED', '#ff9a8a');
    },
    libro(t, lt, d, l) { const k = clamp(lt / d); // tus manos cierran el libro y lo abrazan: sobrevivió
      cuarto(t, { barcos: .8, playa: true, sinOro: true }); libro(t, .85, k > .3 ? 1 : 0);
      manos(t, { ix: 360, iy: 1440, px: 720, py: 1440, sinPluma: true });
      if (k > .1) { c.fillStyle = 'rgba(29,27,38,.85)'; c.beginPath(); c.roundRect(240, 1290, 600, 80, 16); c.fill(); c.fillStyle = '#9dff9d'; c.font = '900 40px Inter'; c.textAlign = 'center'; c.fillText('TODAY: BRITISH LIBRARY', 540, 1344); }
      const r = clamp((k - .35) / .45); if (Math.abs(k - .35) < .02) sfx('tics', t, .5, .45 * d); if (r >= 1 && k < .83) sfx('ding', t, 1);
      if (k > .3) R.rueda(c, W / 2, 720, 1300, r, { prefijo: '~', etiqueta: 'YEARS OLD', desde: (k - .8) * d });
      C.grande(c, W, 420, 'THE BOOK SURVIVED', 1, .9, '#9dff9d');
      return [T('DATE', '~JUN 793'), T('GOSPELS', 'SAFE', '#9dff9d'), T('TODAY', 'LONDON', '#ffd23f')];
    },
    final(t, lt, d, l) { cuarto(t, { barcos: .85 }); libro(t, .5); manos(t, { miedo: true, px: 700, py: 1400 });
      C.grande(c, W, 360, 'IT STARTS', 1, .9, '#ffffff'); C.grande(c, W, 480, 'RIGHT HERE', 1, 1.1, '#ffd23f');
      return L793(null, 'LANDING', '#ff9a8a'); },
  };
  function campana(x, y, a) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#b8862a'; c.strokeStyle = INK; c.lineWidth = 5;
    c.beginPath(); c.moveTo(-40, -70); c.quadraticCurveTo(-46, 20, -90, 60); c.lineTo(90, 60); c.quadraticCurveTo(46, 20, 40, -70); c.quadraticCurveTo(0, -100, -40, -70); c.fill(); c.stroke();
    c.fillStyle = '#6a4a1a'; c.beginPath(); c.arc(0, 66, 16, 0, 7); c.fill(); c.stroke(); c.restore(); }

  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8);
    if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => climax(tf, 0)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return L793(null, 'LANDING', '#ff9a8a'); }
    climax(tf, 0); return L793(null, 'LANDING', '#ff9a8a');
  }

  window.miniatura = function (cx, MW, MH) { // Bob aterrado delante de la ventana con los barcos dragón llegando
    const prev = c; c = cx; c.save(); const v = MW > MH;
    if (v) { c.scale(MW / 1280, MH / 720); c.translate(640 - 540 * .62, -120); c.scale(.62, .62); } else c.scale(MW / W, MH / H);
    cuarto(1, { barcos: .8 }); S.dibujar(c, 780, 1860, 2.4, { ...BOB, cara: 'miedo', mira: -1, t: 1, manoD: [70, -300], manoT: [-70, -300], codoD: -1, codoT: 1 });
    C.grande(c, W, 420, 'THEY\'RE HERE', 1, 1.2, '#ffd23f');
    c.strokeStyle = '#ff3b30'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(180, 1250); c.lineTo(420, 960); c.stroke(); c.fillStyle = '#ff3b30'; c.beginPath(); c.moveTo(440, 935); c.lineTo(380, 950); c.lineTo(425, 1000); c.fill();
    c.restore(); c = prev;
  };

  const GOLPES = { gancho: [0], escribir: [.5], altar: [.55], velas: [.3], monje: [-.3], bob2: [-.9, -2.2], saqueo: [.25], libro: [.8] };
  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    const L = TL.lineas; let i = 0;
    for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx); c.save(); if (z > 1.001) { c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45); }
    const v0 = L[L.length - 1].fin + .35;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.gancho)(t, lt, d, l);
    c.restore();
    if (['escribir', 'altar', 'dragones', 'velas'].includes(l.escena)) R.chip(c, W, t, 'A?  B?  C?', false); else if (l.escena === 'bob') R.chip(c, W, t, 'C ✓ BREAD', true);
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .5); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(~?[A-Z]{3} \d{3}|\d{3,4})$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    const q = PJ[l.quien];
    if (q) C.etiqueta(c, W, H, q.nombre, q.color, clamp((t - l.inicio + .1) * 5) * clamp((l.fin + .2 - t) * 5));
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, q ? q.color : null, { pop: true });
  };
  window.__ready = true;
})();
