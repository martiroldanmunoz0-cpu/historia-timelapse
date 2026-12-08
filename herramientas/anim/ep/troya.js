// Short 006: Troya y la zanja de Schliemann (1871-1873). Formato CAPAS BAJO TUS PIES: un corte de la colina de Hisarlik
// con 9 ciudades apiladas; la cámara baja capa a capa y la zanja las atraviesa.
// v2 (8-12): estilo de recompensas del 008 (quiz, números que ruedan, WAIT, música, golpes de zoom, subtítulos que saltan).
// escenas: gancho | quiz | schliemann | capas | oro | wait | troya | bob | bob2 | moscu | final  (+ bucle al corte con la zanja)
(function () {
  const W = 1080, H = 1920, S = Stickman, C = Capa, R = Recompensas;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26';

  const SCHL = S.nuevo({ cuerpo: '#6a4a32', cuello: '#f4efe2', gorro: '#d9cdb0', pelo: 'corto', colorPelo: '#3a2a20', barba: '#3a2a20', gafas: true });
  const PJ = { SCHLIEMANN: { nombre: 'HEINRICH SCHLIEMANN · 1873', color: '#ffd23f', ropa: SCHL } };
  const OBREROS = ['#b07a45', '#8a6a4a', '#6d7a5a', '#a05a3a'].map((col, i) => S.nuevo({ cuerpo: col, cuello: '#e8dcc0', gorro: ['#c2412d', '#f4efe2', '#3a3a3a', '#c9a23a'][i], pelo: 'corto', barba: i % 2 ? '#2a1a10' : undefined }));
  const BOB = { ...S.BOB, cuerpo: '#b07a45', cuello: '#e8dcc0' };

  // ---------- el corte de la colina: 9 ciudades (arriba la IX romana, abajo la I) ----------
  const SUP = 660; // la superficie
  const CAPAS = [ // [nombre, alto, color, etiqueta]
    ['IX', 110, '#b89a72', 'TROY IX · ROMAN'], ['VIII', 110, '#a8865e', 'TROY VIII · GREEK'], ['VII', 120, '#8e6a4a', 'TROY VII · ~1200 BC'],
    ['VI', 160, '#a37a52', 'TROY VI · BIG WALLS'], ['V', 100, '#8a7056', 'TROY V'], ['IV', 100, '#9a7e60', 'TROY IV'], ['III', 100, '#86684c', 'TROY III'],
    ['II', 150, '#a07450', 'TROY II · ~2500 BC'], ['I', 130, '#7a5c42', 'TROY I · ~3000 BC']];
  let y0 = SUP; const Y = {}; for (const [n, h] of CAPAS) { Y[n] = [y0, y0 + h]; y0 += h; } const FONDO = y0; // 1740
  const ZX0 = 420, ZX1 = 660, FONDO_ZANJA = Y.II[0] + 100; // la zanja llega a Troya II

  function cielo(t) { const g = c.createLinearGradient(0, 0, 0, SUP); g.addColorStop(0, '#3a6ab0'); g.addColorStop(1, '#f2c27a'); c.fillStyle = g; c.fillRect(0, 0, W, SUP + 40);
    c.fillStyle = 'rgba(255,240,200,.9)'; c.beginPath(); c.arc(860, 470, 60, 0, 7); c.fill();
    c.fillStyle = '#6a8a5a'; c.beginPath(); c.moveTo(0, SUP + 20); c.quadraticCurveTo(300, SUP - 70, 620, SUP - 30); c.quadraticCurveTo(880, SUP - 80, W, SUP - 10); c.lineTo(W, SUP + 40); c.lineTo(0, SUP + 40); c.fill(); }
  function muro(x, y, w, h, col) { // muro de piedras
    c.fillStyle = col; c.fillRect(x, y, w, h); c.strokeStyle = 'rgba(29,27,38,.55)'; c.lineWidth = 2;
    for (let r = 0, yy = y; yy < y + h; r++, yy += 22) for (let xx = x - (r % 2) * 20; xx < x + w; xx += 40) c.strokeRect(Math.max(x, xx), yy, Math.min(40, x + w - Math.max(x, xx)), Math.min(22, y + h - yy)); }
  function ruinas(n, y, h, i) {
    if (n === 'IX') { for (const x of [120, 260, 820, 950]) { c.fillStyle = '#e8e0cf'; c.fillRect(x, y + 10, 30, h - 30); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(x, y + 10, 30, h - 30); c.fillRect(x - 8, y + 6, 46, 10); } }
    else if (n === 'VI') { c.save(); c.beginPath(); c.moveTo(60, y + h - 10); c.lineTo(110, y + 20); c.lineTo(300, y + 20); c.lineTo(330, y + h - 10); c.closePath(); c.clip(); muro(40, y, 300, h, '#c9b48e'); c.restore();
      muro(780, y + 30, 220, h - 40, '#c9b48e'); }
    else if (n === 'II') { muro(80, y + 40, 200, h - 60, '#c4a27a'); muro(800, y + 50, 180, h - 70, '#c4a27a'); }
    else { for (let k = 0; k < 2; k++) muro(90 + k * 720 + rnd(i) * 60, y + 25, 140, h - 40, ['#b49a78', '#a88c6a', '#bca282'][i % 3]); }
    // ceniza de los incendios entre capas y trozos de cerámica
    c.fillStyle = 'rgba(29,27,38,.35)'; c.fillRect(0, y + h - 6, W, 6);
    for (let k = 0; k < 7; k++) { c.fillStyle = k % 2 ? '#c96a3a' : '#e8d8b8'; c.beginPath(); c.ellipse(rnd(i * 9 + k) * W, y + 15 + rnd(i * 5 + k) * (h - 30), 10, 5, rnd(k + i), 0, 7); c.fill(); }
  }
  // corte completo. o.zanja: profundidad (0 = sin cavar, 1 = hasta Troya II); o.oro: el tesoro brilla; o.marca: capa resaltada
  function corte(t, o = {}) {
    cielo(t);
    c.save(); c.beginPath(); c.moveTo(0, SUP + 30); c.quadraticCurveTo(540, SUP - 40, W, SUP + 30); c.lineTo(W, H + 2000); c.lineTo(0, H + 2000); c.clip();
    CAPAS.forEach(([n, h, col], i) => { const [a] = Y[n]; c.fillStyle = col; c.fillRect(0, a - (i ? 0 : 60), W, h + (i ? 0 : 60)); ruinas(n, a, h, i); });
    c.fillStyle = '#5a4a3a'; c.fillRect(0, FONDO, W, 3000); c.fillStyle = 'rgba(0,0,0,.2)'; for (let k = 0; k < 30; k++) c.fillRect(rnd(k) * W, FONDO + rnd(k + 3) * 160, 30, 12);
    c.fillStyle = '#6a8a5a'; c.fillRect(0, SUP - 60, W, 26); // hierba sobre el corte
    if (o.oro !== false) { const g = c.createRadialGradient(540, FONDO_ZANJA - 20, 4, 540, FONDO_ZANJA - 20, 70); g.addColorStop(0, `rgba(255,220,80,${.7 + .3 * Math.sin(t * 5)})`); g.addColorStop(1, 'rgba(255,200,60,0)'); if ((o.zanja || 0) < .98) { c.fillStyle = g; c.fillRect(470, FONDO_ZANJA - 90, 140, 140); } }
    const z = o.zanja || 0;
    if (z > 0) { const fz = lerp(SUP - 60, FONDO_ZANJA, z); c.fillStyle = 'rgba(20,14,10,.5)'; c.fillRect(ZX0, SUP - 60, ZX1 - ZX0, fz - SUP + 60);
      c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(ZX0, SUP - 60); c.lineTo(ZX0, fz); c.lineTo(ZX1, fz); c.lineTo(ZX1, SUP - 60); c.stroke();
      c.fillStyle = 'rgba(0,0,0,.25)'; for (let yy = SUP; yy < fz; yy += 26) c.fillRect(ZX0, yy, 18, 3); }
    if (o.marca) { const [a, b] = Y[o.marca]; c.strokeStyle = '#ff3b30'; c.lineWidth = 8; c.setLineDash([22, 14]); c.strokeRect(8, a + 4, W - 16, b - a - 8); c.setLineDash([]); }
    c.restore();
    if (o.etiquetas) CAPAS.forEach(([n, h, , et], i) => { const [a] = Y[n], al = typeof o.etiquetas === 'number' ? clamp((o.etiquetas - i) * 2) : 1; if (al <= 0) return;
      c.globalAlpha = al; c.font = '900 30px Inter'; c.textAlign = 'right'; const w = c.measureText(et).width + 24; c.fillStyle = 'rgba(29,27,38,.82)'; c.beginPath(); c.roundRect(W - 20 - w, a + h / 2 - 22, w, 44, 10); c.fill();
      c.fillStyle = n === o.marca ? '#ff9a8a' : '#ffd23f'; c.fillText(et, W - 32, a + h / 2 + 11); c.globalAlpha = 1; });
    if (o.monton) { const m = o.monton; c.fillStyle = '#9a7a5a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(700, SUP - 40); c.quadraticCurveTo(900, SUP - 40 - 220 * m, W + 40, SUP - 40); c.fill(); c.stroke();
      for (let k = 0; k < 9 * m; k++) { c.fillStyle = k % 2 ? '#c9b48e' : '#c96a3a'; c.fillRect(760 + rnd(k) * 260, SUP - 70 - rnd(k + 2) * 150 * m, 26, 16); } }
  }
  function camara(fn, cy, z) { c.save(); c.translate(W / 2, 960); c.scale(z, z); c.translate(-W / 2, -cy); fn(); c.restore(); }
  function oroEnMano(x, y, t, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-30, -10); c.lineTo(30, -10); c.lineTo(22, 26); c.lineTo(-22, 26); c.closePath(); c.fill(); c.stroke(); // copa
    for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(-30 + k * 15, -18 - (k % 2) * 6, 8, 0, 7); c.fill(); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.9)'; for (let k = 0; k < 3; k++) { const a = t * 3 + k * 2.1; c.beginPath(); c.arc(Math.cos(a) * 44, Math.sin(a) * 30 - 10, 4 + 2 * Math.sin(t * 9 + k), 0, 7); c.fill(); } c.restore(); }
  function flecha(ax, ay, ex, ey, col = '#ff3b30', w = 14) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(ax, ay); c.lineTo(ex, ey); c.stroke();
    const an = Math.atan2(ey - ay, ex - ax); c.fillStyle = col; c.beginPath(); c.moveTo(ex + Math.cos(an) * 20, ey + Math.sin(an) * 20); c.lineTo(ex + Math.cos(an + 2.5) * 46, ey + Math.sin(an + 2.5) * 46); c.lineTo(ex + Math.cos(an - 2.5) * 46, ey + Math.sin(an - 2.5) * 46); c.fill(); }

  function climax(t, lt, sinTexto) { const z = 1 + .03 * clamp(lt / 5);
    camara(() => { corte(t, { zanja: 1, marca: 'VII', oro: false, monton: 1 });
      S.dibujar(c, 540, FONDO_ZANJA, 1, { ...SCHL, cara: 'contento', manoD: [110, -200], manoT: [-60, -120], codoD: -1, t, salto: Math.abs(Math.sin(t * 5)) * 8 });
      oroEnMano(650, FONDO_ZANJA - 230 - Math.abs(Math.sin(t * 5)) * 8, t, 1.1);
      c.fillStyle = '#ff9a8a'; c.font = '900 40px Inter'; c.textAlign = 'left'; c.fillText("HOMER'S TROY", 170, Y.VII[0] + 75); }, 1180, 1.35 * z);
    flecha(170, 1330, 400, 1180);
    if (sinTexto) return; C.grande(c, W, 400, 'HE FOUND TROY…', 1, .85, '#ffffff'); C.grande(c, W, 520, 'AND DUMPED IT', 1, .93 + .03 * Math.sin(t * 6), '#ffd23f'); }
  const T = (k, v, color) => ({ k, v, color });
  const L1873 = (cap, col) => [T('YEAR', '1873'), T('TRENCH', cap || 'TROY II', col || '#ffd23f'), T('CITIES', '~9')];

  let TL = null; const SFX = [], vistos = new Set(); window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  const esc = n => TL.lineas.find(l => l.escena === n);
  window.setTimeline = tl => { TL = tl; // música: calla en la cuenta atrás, antes del WAIT y en el derrumbe de Bob
    R.musica(sfx, [[0, esc('quiz').fin + .15], [ini(esc('schliemann')), ini(esc('wait'))], [ini(esc('troya')) + .1, ini(esc('bob2'))], [ini(esc('moscu')), tl.total + .2]]); };
  const hablaDe = (l, t) => { if (!l || !l.env || t < l.inicio || t > l.fin) return 0; const j = Math.floor((t - l.inicio) * 30); return l.env[Math.min(j, l.env.length - 1)] || 0; };
  const ini = l => l.inicio - .05; // las pausas son de la escena de antes (cuenta atrás del quiz, fantasma de Bob)

  const pico = (x, y, s, t, i, ropa) => { const g = Math.sin(t * 6 + i * 1.7); S.dibujar(c, x, y, s, { ...ropa, manoD: [lerp(30, 90, (g + 1) / 2), lerp(-220, -60, (g + 1) / 2)], manoT: [lerp(20, 70, (g + 1) / 2), lerp(-200, -70, (g + 1) / 2)], codoD: 1, codoT: 1, inclina: .2 + .15 * g, cara: 'esfuerzo', t, prop: 'martillo', propAng: 1.6 + g * .4 }); };

  const ESC = {
    gancho(t, lt, d, l) {
      if (t < .05) { sfx('golpe', 0, .9); sfx('whoosh', 0, .6); sfx('pajaros', 0, .3, d + 1); }
      climax(t, lt);
      if (lt > d * .7) C.grande(c, W, 620, 'HOW?', clamp((lt - d * .7) * 5), 1, '#ff9a8a');
      return L1873('GOLD!', '#ffd23f');
    },
    rebobina(t, lt, d, l) { const k = clamp(lt / Math.min(d * .6, 1.6));
      if (lt < .05) sfx('rebobina', ini(l), .6, 1.6);
      if (k < 1) { enCapa(() => corte(t, {})); climax(t, 0); c.globalAlpha = ease(k); c.drawImage(oc, 0, 0); c.globalAlpha = 1;
        c.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2); C.grande(c, W, 420, '◀◀ 1871', 1, 1.2, '#ffffff'); }
      else { corte(t, {}); C.grande(c, W, 420, 'A HILL IN TURKEY', clamp((lt - d * .6) * 5), .9, '#ffd23f'); }
      return [T('YEAR', '1871'), T('PLACE', 'HISARLIK'), T('TRENCH', 'NONE')];
    },
    schliemann(t, lt, d, l) { const k = clamp(lt / d); // arriba de la colina: él señala abajo y empiezan a cavar
      camara(() => { corte(t, { zanja: .12 * k, oro: false });
        S.dibujar(c, lerp(200, 360, ease(clamp(k * 2))), SUP - 50, .8, { ...SCHL, anda: k < .5 ? t : null, manoD: k > .5 ? [60, -40] : [40, -90], cara: k > .5 ? 'contento' : 'orgulloso', mira: .4, t, prop: 'libro' });
        for (let i = 0; i < 3; i++) pico(470 + i * 70, SUP - 50 + i * 4, .6, t, i, OBREROS[i]); }, 560, 1.9);
      c.fillStyle = '#ffd23f'; c.font = '900 40px Inter'; c.textAlign = 'center'; c.fillText('HEINRICH SCHLIEMANN', 380, 1160);
      C.grande(c, W, 420, k > .55 ? 'DIG STRAIGHT DOWN' : 'HOMER WAS RIGHT?', 1, k > .55 ? 1 : .9, '#ffd23f');
      return [T('YEAR', '1871'), T('PLACE', 'HISARLIK'), T('TRENCH', 'STARTED', '#ffd23f')];
    },
    capas(t, lt, d, l) { const k = clamp(lt / d), cy = lerp(780, 1600, ease(k)); // la cámara baja por las 9 capas
      if (lt < .05) sfx('temblor', ini(l), .3, 2);
      camara(() => { corte(t, { zanja: lerp(.15, .85, k), etiquetas: k * 11, oro: false });
        for (let i = 0; i < 2; i++) pico(470 + i * 110, lerp(SUP - 60, FONDO_ZANJA, lerp(.15, .85, k)), .55, t, i, OBREROS[i]); }, cy, 1.45);
      const nc = Math.min(9, 1 + Math.floor(k * 9.5)), r1 = clamp(k / .45), r2 = clamp((k - .55) / .38);
      if (lt < .05) sfx('tics', t, .5, .45 * d); if (Math.abs(k - .55) < .02) sfx('tics', t, .5, .38 * d); if (r1 >= 1 && k < .48) sfx('ding', t, 1); if (r2 >= 1 && k < .96) sfx('ding', t, .8);
      if (k < .55) R.rueda(c, W / 2, 760, 9, r1, { etiqueta: r1 >= 1 ? 'CITIES · ANSWER: C' : 'CITIES', desde: (k - .45) * d }); else R.rueda(c, W / 2, 760, 4000, r2, { prefijo: '~', etiqueta: 'YEARS', desde: (k - .93) * d });
      R.chispas(c, W / 2, 760, (k - .45) * d / .9, 30, [R.VERDE, '#fff', R.ORO]);
      C.grande(c, W, 420, k > .55 ? '~4,000 YEARS' : 'CITY ON CITY', 1, 1, '#ffd23f');
      return [T('YEAR', '1872'), T('TRENCH', 'TROY ' + CAPAS[nc - 1][0], '#ffd23f'), T('CITIES', String(nc))];
    },
    oro(t, lt, d, l) { const hb = hablaDe(l, t); if (lt < .05) sfx('clink', ini(l), .7);
      camara(() => { corte(t, { zanja: 1, oro: false, etiquetas: true });
        S.dibujar(c, 540, FONDO_ZANJA, .8, { ...SCHL, cara: 'sorpresa', habla: hb, manoD: [110, -200], manoT: [-60, -130], codoD: -1, t, salto: Math.abs(Math.sin(t * 6)) * 10 });
        oroEnMano(628, FONDO_ZANJA - 180 - Math.abs(Math.sin(t * 6)) * 8, t, .9); }, 1420, 2.2);
      C.grande(c, W, 420, "PRIAM'S GOLD?", 1, 1, '#ffd23f');
      return L1873('GOLD!', '#ffd23f');
    },
    error(t, lt, d, l) { const k = clamp(lt / d); // la llave: la capa del oro y la de la guerra, separadas ~1.000 años
      camara(() => { corte(t, { zanja: 1, oro: false, etiquetas: true, marca: k > .35 ? 'VII' : 'II' });
        S.dibujar(c, 540, FONDO_ZANJA, .75, { ...SCHL, cara: k > .35 ? 'miedo' : 'contento', manoD: [110, -190], manoT: [-60, -120], codoD: -1, t }); oroEnMano(622, FONDO_ZANJA - 150, t, .8);
        if (k > .35) { const a = clamp((k - .35) * 4); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 10; c.beginPath(); c.moveTo(180, Y.VII[0] + 60); c.lineTo(180, Y.II[0] + 75); c.stroke();
          for (const yy of [Y.VII[0] + 60, Y.II[0] + 75]) { c.beginPath(); c.moveTo(150, yy); c.lineTo(210, yy); c.stroke(); }
          c.save(); c.translate(225, (Y.VII[0] + Y.II[0]) / 2 + 60); c.fillStyle = 'rgba(29,27,38,.85)'; c.beginPath(); c.roundRect(0, -36, 250, 72, 12); c.fill(); c.fillStyle = '#ff9a8a'; c.font = '900 38px Inter'; c.textAlign = 'left'; c.fillText('~1,000 YRS', 18, 14); c.restore(); c.globalAlpha = 1; } }, 1250, 1.05);
      C.grande(c, W, 420, k > .35 ? '~1,000 YEARS OFF' : 'WRONG KING', 1, 1, '#ff9a8a');
      return [T('YEAR', '1873'), T('GOLD', '~2500 BC', '#ffd23f'), T('TROJAN WAR', '~1200 BC', '#ff9a8a')];
    },
    troya(t, lt, d, l) { const k = clamp(lt / d); // la Troya de Homero, cortada por la zanja; los muros acaban en el montón
      if (Math.abs(k - .3) < .02) sfx('derrumbe', t, .4);
      camara(() => { corte(t, { zanja: 1, oro: false, marca: 'VII', etiquetas: true, monton: .5 + .5 * k });
        for (let i = 0; i < 4; i++) { const f = ((lt * .7 + i * .25) % 1); c.save(); c.translate(lerp(ZX1 - 30, 880 + i * 30, f), lerp(Y.VII[0] + 40, SUP - 120 - 90 * Math.sin(f * Math.PI), f)); c.rotate(f * 6); muro(-22, -14, 44, 28, '#c9b48e'); c.restore(); } }, 1000, 1.6);
      flecha(200, 1250, ZX0 - 10, 1000);
      C.grande(c, W, 420, k > .5 ? 'CUT RIGHT THROUGH' : "HOMER'S TROY", 1, 1, k > .5 ? '#ff9a8a' : '#ffd23f');
      return [T('YEAR', '1873'), T("HOMER'S TROY", k > .5 ? 'IN THE DUMP' : 'TROY VII', '#ff9a8a'), T('CITIES', '~9')];
    },
    bobDibujo(t, lt, d, l, tb, insulto) { const tf = lt - tb; // Bob socava la pared de la zanja... y la pared se le cae encima
      if (Math.abs(tf) < .02) { sfx('derrumbe', t, .9); sfx('golpe', t, .9); sfx('temblor', t, .5); }
      const fz = Y.V[1]; // Bob cava a la altura de Troya V
      camara(() => { corte(t, { zanja: (fz - SUP + 60) / (FONDO_ZANJA - SUP + 60), oro: false });
        c.fillStyle = '#1a120c'; const hueco = clamp(lt / tb) * 110; c.fillRect(ZX0 - hueco, fz - 120, hueco, 120); // el hueco bajo la pared
        const cae = tf > 0 ? ease(clamp(tf / .35)) : 0; c.save(); c.translate(0, cae * 140); c.fillStyle = '#9a7e60'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(ZX0 - 110, fz - 300, 110, 180); c.strokeRect(ZX0 - 110, fz - 300, 110, 180); c.restore();
        if (tf < 0) S.dibujar(c, ZX0 + 40, fz, .8, { ...BOB, cara: 'feliz', dir: -1, t, manoD: [lerp(40, 110, (Math.sin(t * 8) + 1) / 2), -70], manoT: [30, -80], codoD: 1, inclina: .35, agacha: .4, prop: 'martillo', propAng: 1.6 });
        else { c.save(); c.beginPath(); c.rect(ZX0 - 120, fz - 400, 400, 400); c.clip(); S.aplastado(c, ZX0 + 20, fz, .8, BOB); c.restore();
          c.fillStyle = '#9a7e60'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(ZX0 - 110, fz); c.quadraticCurveTo(ZX0 + 40, fz - 120 * cae, ZX0 + 160, fz); c.fill(); c.stroke();
          if (tf > .45) S.fantasma(c, ZX0 + 40, fz - 40, .8, clamp((tf - .45) / 1.5), t); } }, fz - 160, 2.4);
      if (tf > 0 && tf < .15) { c.fillStyle = `rgba(255,255,255,${1 - tf / .15})`; c.fillRect(0, 0, W, H); }
      C.grande(c, W, 420, insulto ? 'BOB, YOU IDIOT.' : 'SHORTCUT', 1, 1, insulto ? '#ff9a8a' : '#ffd23f');
      return [T('YEAR', '1873'), T('TRENCH', 'TROY V'), T('BOB', tf > .6 ? 'GHOST' : tf > 0 ? 'BURIED' : 'DIGGING', tf > 1 ? '#c9c4ff' : tf > 0 ? '#ff9a8a' : '#fff')];
    },
    bob(t, lt, d, l) { return ESC.bobDibujo(t, lt, d, l, d + .1, false); },
    bob2(t, lt, d, l) { return ESC.bobDibujo(t, lt + 30, d, l, 30.12, true); },
    quiz(t, lt, d, l) { enCapa(() => climax(t, 0, true)); c.filter = 'blur(6px) brightness(.5)'; c.drawImage(oc, 0, 0); c.filter = 'none';
      C.grande(c, W, 420, 'HOW MANY CITIES?', 1, .9, '#ffd23f');
      R.quiz(c, W, [['A', '1 CITY'], ['B', '3 CITIES'], ['C', '9 CITIES']], t - l.inicio, t - (l.fin + .2), (s, v) => sfx(s, t, v));
      return [T('YEAR', '1873'), T('HILL', 'HISARLIK'), T('CITIES', '???', '#ffd23f')]; },
    wait(t, lt, d, l) { const k = clamp(lt / d); if (lt < .05) sfx('rayado', t, 1);
      if (k < .28) { enCapa(() => camara(() => { corte(t, { zanja: 1, oro: false, etiquetas: true }); S.dibujar(c, 540, FONDO_ZANJA, .8, { ...SCHL, cara: 'contento', manoD: [110, -200], manoT: [-60, -130], codoD: -1, t }); oroEnMano(628, FONDO_ZANJA - 180, t, .9); }, 1420, 2.2)); R.wait(c, W, H, oc, lt); return L1873('GOLD!', '#ffd23f'); }
      const campos = ESC.error(t, d * (.36 + (k - .28)), d, l), r = clamp((k - .3) / .4);
      if (Math.abs(k - .3) < .02) sfx('tics', t, .5, .4 * d); if (r >= 1 && k < .73) sfx('ding', t, 1);
      R.rueda(c, W / 2, 700, 1000, r, { prefijo: '~', etiqueta: 'YEARS TOO OLD', desde: (k - .7) * d }); return campos; },
    moscu(t, lt, d, l) { const k = clamp(lt / d); // el oro viaja: Berlín → desaparece (1945) → Moscú (1993)
      c.fillStyle = '#20222e'; c.fillRect(0, 0, W, H);
      const P3 = [['BERLIN', 1200, '~1881'], ['1945', 0, '???'], ['MOSCOW', 0, '1993']], f = Math.min(2, Math.floor(k * 3)), kk = k * 3 - f;
      P3.forEach(([n, , a], i) => { const y = 680 + i * 300, on = i <= f; c.globalAlpha = on ? 1 : .3; c.fillStyle = i === 1 ? '#3a2a2a' : '#2e3a4e'; c.beginPath(); c.roundRect(140, y - 120, 800, 240, 24); c.fill();
        c.fillStyle = i === 1 ? '#ff9a8a' : '#ffffff'; c.font = '900 90px Inter'; c.textAlign = 'left'; c.fillText(n, 190, y + 30); c.fillStyle = '#ffd23f'; c.font = '900 50px Inter'; c.textAlign = 'right'; c.fillText(a, 900, y + 30); c.globalAlpha = 1; });
      const yy = 680 + lerp(f, Math.min(2, f + 1), ease(clamp((kk - .6) / .4)) * (f < 2 ? 1 : 0)) * 300;
      if (!(f === 1 && kk < .6)) oroEnMano(800, yy - 60, t, 1.1); else { c.fillStyle = '#ff9a8a'; c.font = '900 120px Inter'; c.textAlign = 'center'; c.fillText('?', 800, yy - 20); }
      C.grande(c, W, 420, f === 0 ? 'TO BERLIN' : f === 1 ? 'VANISHED' : 'FOUND IN MOSCOW', 1, 1, f === 1 ? '#ff9a8a' : '#ffd23f');
      return [T('YEAR', ['1881', '1945', '1993'][f]), T('GOLD', ['BERLIN', 'MISSING', 'MOSCOW'][f], f === 1 ? '#ff9a8a' : '#9dff9d'), T('CITIES', '~9')];
    },
    final(t, lt, d, l) { camara(() => { corte(t, { zanja: 1, oro: false, monton: 1, marca: 'VII' }); }, 760, 1.25);
      flecha(560, 640, 840, 700);
      C.grande(c, W, 380, 'TROY IS IN', 1, .85, '#ffffff'); C.grande(c, W, 490, 'THE DUMP', 1, 1, '#ffd23f');
      return [T('YEAR', '1873'), T("HOMER'S TROY", 'IN THE DUMP', '#ff9a8a'), T('CITIES', '~9')]; },
  };

  function vuelta(t, k, l, lt, d, v0) { // del montón al corte del principio (el último fotograma es el primero)
    const tf = t - TL.total, kk = clamp(k / .8);
    if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => climax(tf, 0)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return L1873('GOLD!'); }
    climax(tf, 0); return L1873('GOLD!');
  }

  window.miniatura = function (cx, MW, MH) { // Bob aterrado en la zanja con la pared encima, el oro brillando abajo
    const prev = c; c = cx; c.save(); const v = MW > MH;
    if (v) { c.scale(MW / 1280, MH / 720); c.translate(100, 0); c.scale(720 / H * 1.6, 720 / H * 1.6); c.translate(-W / 2 + 400, -700); } else c.scale(MW / W, MH / H);
    camara(() => { corte(2, { zanja: .75, oro: true, etiquetas: true, marca: 'VII' });
      c.fillStyle = '#9a7e60'; c.strokeStyle = INK; c.lineWidth = 4; c.save(); c.translate(ZX0 + 10, Y.V[0] - 40); c.rotate(.35); c.fillRect(-60, -110, 140, 150); c.strokeRect(-60, -110, 140, 150); c.restore(); }, 1180, 1.25);
    S.dibujar(c, 600, 1720, 2.2, { ...BOB, cara: 'miedo', mira: -.6, t: 1, manoD: [70, -300], manoT: [-70, -300], codoD: -1, codoT: 1 });
    C.grande(c, W, 330, '9 CITIES', 1, 1.3, '#ffd23f'); C.grande(c, W, 470, 'WRONG ONE', 1, .9, '#ffffff');
    flecha(200, 1500, 470, 1260);
    c.restore(); c = prev;
  };

  const GOLPES = { gancho: [0], capas: [.45, .93], oro: [.05], wait: [0, .7], troya: [.5], bob2: [-.12], moscu: [.34, .67] };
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
    if (l.escena === 'schliemann' || (l.escena === 'capas' && lt < d * .45)) R.chip(c, W, t, 'A?  B?  C?', false); else if (l.escena === 'capas') R.chip(c, W, t, 'C ✓ 9 CITIES', true);
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .5); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(\d{4}|~?[\d,]+.*)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    const q = PJ[l.quien];
    if (q) C.etiqueta(c, W, H, q.nombre, q.color, clamp((t - l.inicio + .1) * 5) * clamp((l.fin + .2 - t) * 5));
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, q ? q.color : null, { pop: true });
  };
  window.__ready = true;
})();
