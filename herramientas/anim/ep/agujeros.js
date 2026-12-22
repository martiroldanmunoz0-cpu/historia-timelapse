// Plantilla de Short con las reglas 25-30 (20-12-2026): las escenas van en el marcador DEFS (armar_v2.sh) (ver docs/11-analisis-techo-1000.md).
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
  const caja = (txt, y = 1700, col = ORO) => { const p = 1 + .06 * Math.sin(NOW * 8); c.save(); c.translate(W / 2, y); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.9)'; c.beginPath(); c.roundRect(-300, -55, 600, 110, 30); c.fill(); c.strokeStyle = col; c.lineWidth = 5; c.stroke(); c.fillStyle = col; c.font = '900 54px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 4); c.restore(); };
  const cuenta = (n, k, sfxOn = true) => { const r = clamp(k); return r; };
  const fmt = n => Math.round(n).toLocaleString('en-US');
  // ---------- reglas 25-30 (20-12-2026, docs/11): primer plano, sello de serie los 2 primeros segundos, pregunta hablada ----------
  const caja2 = (txt, y = 1735, col = ORO, w = 940, sz = 46) => { const p = 1 + .04 * Math.sin(NOW * 8); c.save(); c.translate(W / 2, y); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.92)'; c.beginPath(); c.roundRect(-w / 2, -52, w, 104, 28); c.fill(); c.strokeStyle = col; c.lineWidth = 5; c.stroke(); c.fillStyle = col; c.font = `900 ${sz}px Inter`; const mw = c.measureText(txt).width; if (mw > w - 60) c.font = `900 ${Math.floor(sz * (w - 60) / mw)}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 4); c.restore(); };
  const sig = txt => { c.save(); c.font = '800 34px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(txt).width + 50; c.fillStyle = ROJO; c.beginPath(); c.roundRect(W / 2 - w / 2, 1830 - 30, w, 60, 18); c.fill(); c.fillStyle = '#fff'; c.fillText(txt, W / 2, 1832); c.restore(); };
  const ghost = (x, y, k, s = 1.4) => { S.fantasma(c, x, y, s, clamp(k), NOW); };
  const flecha = (x1, y1, x2, y2, col = ROJO) => { c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); const a = Math.atan2(y2 - y1, x2 - x1); c.beginPath(); c.moveTo(x2 + Math.cos(a) * 24, y2 + Math.sin(a) * 24); c.lineTo(x2 + Math.cos(a + 2.5) * 46, y2 + Math.sin(a + 2.5) * 46); c.lineTo(x2 + Math.cos(a - 2.5) * 46, y2 + Math.sin(a - 2.5) * 46); c.fill(); c.restore(); };
  const B = (txt, col = '#ffffff', y = TX) => C.grande(c, W, y, txt, 1, (txt.length <= 8 ? 1.2 : 1), col);
  const rect = (x, y, w, h, f, lw = 6) => { c.fillStyle = f; c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); c.rect(x, y, w, h); c.fill(); c.stroke(); };
  const poly = (pts, f, lw = 6) => { c.fillStyle = f; c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); if (lw) c.stroke(); };
  const circ = (x, y, r, f, lw = 6) => { c.fillStyle = f; c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); if (lw) c.stroke(); };
  const temblor = (k, a = 14) => { if (k > 0) c.translate((rnd(Math.floor(NOW * 30)) - .5) * a * k, (rnd(Math.floor(NOW * 30) + 7) - .5) * a * k); };
  const destello = (k, col = '255,240,200') => { if (k > 0 && k < 1) { c.fillStyle = `rgba(${col},${(1 - k) * .85})`; c.fillRect(0, 0, W, H); } };
  const humo = (x, y, k, n = 10, col = '90,90,100') => { for (let i = 0; i < n; i++) { const a = rnd(i) * 6.28, r = 40 + k * (120 + rnd(i + 3) * 260); c.fillStyle = `rgba(${col},${.5 * (1 - k)})`; c.beginPath(); c.arc(x + Math.cos(a) * r, y + Math.sin(a) * r * .6 - k * 120, 40 + k * 90, 0, 7); c.fill(); } };
  const SELLO = 'BOB DIES IN EVERY VIDEO';
  function selloSerie(a) { if (a <= 0) return; c.save(); c.globalAlpha = clamp(a); c.font = '900 50px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(SELLO).width + 90, y = 190;
    c.translate(W / 2, y); c.rotate(-.02 + .01 * Math.sin(NOW * 6)); c.fillStyle = ROJO; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.roundRect(-w / 2, -50, w, 100, 26); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.fillText(SELLO, 0, 4); c.restore(); }
  // Short 048 · Los agujeros del Coliseo (grapas de hierro arrancadas) · reglas 25-30
  // escenas: gancho | gancho2 | piedra | caos | ladrones | hierro | bob | bob2 | pregunta (+ final)
  const BOB = { ...S.BOB, cuerpo: '#7a6a4a', cuello: '#d8cfb8', pantalon: false };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const OBRERO = [S.nuevo({ cuerpo: '#c8b88a', cuello: '#e8e2d2', pelo: 'corto', colorPelo: '#2a1a10', barba: '#2a1a10' }), S.nuevo({ cuerpo: '#a07850', cuello: '#e8e2d2', pelo: 'despeinado', colorPelo: '#4a3020' })];
  const MEDIEVAL = [S.nuevo({ cuerpo: '#6a5a8a', cuello: '#d8cfb8', capucha: '#4a3a6a', pelo: 'corto', colorPelo: '#3a2a1a' }), S.nuevo({ cuerpo: '#5a7a4a', cuello: '#d8cfb8', capucha: '#3a5a2a', pelo: 'corto', colorPelo: '#6a4a2a', barba: '#6a4a2a' })];
  const TRAV = '#e2d3b0', TRAV2 = '#c8b48a', HUECO = '#3a2e22';
  const cielo = (a = '#8cc4ec', b = '#f4e6c8') => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); };
  function agujero(x, y, r = 14) { c.fillStyle = HUECO; c.beginPath(); c.ellipse(x, y, r, r * .8, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(x + 3, y + 4, r * .7, r * .4, 0, 0, Math.PI); c.fill(); }
  function muro(t, o = {}) { const hol = o.agujeros != null ? o.agujeros : 1, x0 = o.x0 || 0, esc = o.esc || 1; c.save(); c.translate(x0, 0); c.scale(esc, esc);
    rect(-20, 300, 1120, 1500, TRAV, 7); for (let f = 0; f < 3; f++) for (let a = 0; a < 4; a++) { const ax = 40 + a * 260, ay = 420 + f * 460; c.fillStyle = '#5a4a3a'; c.beginPath(); c.moveTo(ax + 30, ay + 400); c.lineTo(ax + 30, ay + 140); c.arc(ax + 115, ay + 140, 85, Math.PI, 0); c.lineTo(ax + 200, ay + 400); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); }
    c.strokeStyle = TRAV2; c.lineWidth = 4; for (let y = 360; y < 1800; y += 80) { c.beginPath(); c.moveTo(-20, y); c.lineTo(1100, y); c.stroke(); for (let x = (y / 80 % 2) * 70; x < 1100; x += 140) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 80); c.stroke(); } }
    if (hol > 0) for (let i = 0; i < 80 * hol; i++) { const y = 360 + Math.floor(rnd(i) * 18) * 80, x = (Math.floor(rnd(i + 5) * 8) * 140 + (y / 80 % 2) * 70); agujero(x, y, 12 + rnd(i + 2) * 6); } c.restore(); }
  function grapa(x, y, s, rot = 0, col = '#6a6e74') { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.rect(-60, -10, 120, 20); c.rect(-60, -10, 20, 60); c.rect(40, -10, 20, 60); c.fill(); c.stroke(); c.restore(); }
  function palanca(x, y, s, ang) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); c.fillStyle = '#4a4a50'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-6, -150, 12, 180); c.strokeRect(-6, -150, 12, 180); c.beginPath(); c.moveTo(-6, -150); c.lineTo(20, -175); c.lineTo(26, -165); c.lineTo(6, -140); c.fill(); c.stroke(); c.restore(); }
  function bloque(x, y, w, h, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); rect(-w / 2, -h / 2, w, h, TRAV, 7); c.strokeStyle = TRAV2; c.lineWidth = 4; c.beginPath(); c.moveTo(-w / 2 + 20, 0); c.lineTo(w / 2 - 20, 0); c.stroke(); agujero(-w / 2 + 30, -h / 2 + 20, 14); c.restore(); }
  const chispas = (x, y, n = 8) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? ORO : '#ff8a3a'; c.fillRect(x + (rnd(i + NOW * 40) - .5) * 90, y + (rnd(i + 3 + NOW * 40) - .5) * 90, 9, 9); } };
  const BS = 3.0, BX = 420, BY = 1620;
  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) + .8]]); };

  // ---------- fotograma 0: Bob ENORME colgado del muro agujereado, arrancando una grapa con la palanca; encima un bloque se tambalea ----------
  const ledger0 = () => [T('HOLES', 'HUNDREDS', ORO), T('CAUSE', '?', ROJO), T('BOB', 'PRYING', ROJO)];
  const gancho0 = (t, k = 1) => { cielo(); muro(t, { x0: -40, esc: 1.05 }); const w = .06 * Math.sin(t * 9); bloque(560, 640 + 40 * clamp(t / 2), 300, 150, w);
    bob(BX, BY, BS, { cara: 'esfuerzo', mira: .5, manoD: [90, -200], manoT: [70, -170], codoD: 1, codoT: 1 }); palanca(BX + 90 * BS * .62 + 20, BY - 200 * BS * .62, 2.2, .5 + .15 * Math.sin(t * 7));
    grapa(BX + 300, BY - 470 + 20 * Math.sin(t * 7), 1.1, .3); chispas(BX + 290, BY - 470); if ((t * 7 / 6.283) % 1 < .06) sfx('clink', t, .6);
    flecha(820, 520, 680, 600, ROJO); if (k != null) B('WHO DID THIS?', '#ffffff'); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1.1); sfx('derrumbe', 0, .5); } gancho0(t); return ledger0(); },
    gancho2(t, lt, d, l) { const k = lt / d; cielo(); const z = 1.6 + .2 * k; c.save(); c.translate(540, 1000); c.scale(z, z); c.translate(-540, -1000); muro(t); c.restore();
      c.save(); c.strokeStyle = INK; c.lineWidth = 14; c.beginPath(); c.arc(560, 980, 190, 0, 7); c.stroke(); c.lineWidth = 26; c.beginPath(); c.moveTo(700, 1120); c.lineTo(860, 1290); c.stroke(); c.restore();
      R.rueda(c, 540, 1360, 1000, clamp(k / .45), { prefijo: '~', size: 90, etiqueta: 'YEARS OLD', desde: lt - .45 * d }); if ((t * 10) % 1 < .12 && k < .45) sfx('tic', t, .4);
      B('WHAT MADE THEM?', ORO); return [T('HOLES', 'EVERYWHERE', ORO), T('AGE', '~1,000 YRS', ORO), T('CAUSE', '?', ROJO)]; },
    piedra(t, lt, d, l) { const k = lt / d; cielo(); rect(0, 1500, W, 420, '#c8a878', 5); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) rect(150 + i * 260, 1500 - (j + 1) * 150, 260, 150, TRAV, 6);
      const q = ease(clamp(k / .5)); grapa(540 - 130, lerp(700, 1050 - 0, q), 1.3, 0); S.dibujar(c, 820, 1060, 1.8, { ...OBRERO[0], t, cara: 'esfuerzo', mira: -.6, dir: -1, manoD: [140, -130], codoD: 1, prop: 'martillo' }); if (Math.abs(k - .5) < .02) sfx('clink', t, 1);
      if (k > .5) { R.sello(c, 540, 820, 'NO CEMENT', ROJO, (lt - .5 * d) / .4, -.08, 0, 90); flecha(300, 900, 390, 1010, ORO); etq(260, 860, 'IRON', ORO, 60); }
      B('STONE ON STONE', '#ffffff'); etq(540, 1760, 'ROME · 80 AD', '#ffffff', 50); return [T('YEAR', '80 AD', ORO), T('CEMENT', 'NONE', ROJO), T('GLUE', 'IRON', ORO)]; },
    caos(t, lt, d, l) { const k = lt / d; c.save(); temblor(.8, 26); cielo('#6a7a8a', '#c8b898'); muro(t, { agujeros: 0 }); for (let i = 0; i < 6; i++) { const q = clamp(k * 1.6 - i * .12); bloque(150 + i * 160, lerp(300, 1700, q * q), 120, 70, q * 4 + i); } c.restore();
      if ((t * 3) % 1 < .08) sfx('derrumbe', t, .6); etq(540, 1500, 'EARTHQUAKES · WARS', '#ffffff', 60); B('ROME FALLS', ROJO); return [T('ROME', 'FALLEN', ROJO), T('ARENA', 'EMPTY', ORO), T('YEAR', '~500s', ORO)]; },
    ladrones(t, lt, d, l) { const k = lt / d; cielo(); muro(t, { agujeros: clamp(k) }); for (let i = 0; i < 3; i++) { const x = 220 + i * 320, y = 900 + i * 260; c.strokeStyle = '#8a6a3a'; c.lineWidth = 8; c.beginPath(); c.moveTo(x - 40, y + 20); c.lineTo(x - 40, 1800); c.moveTo(x + 40, y + 20); c.lineTo(x + 40, 1800); c.stroke(); for (let r = y + 60; r < 1800; r += 70) { c.beginPath(); c.moveTo(x - 40, r); c.lineTo(x + 40, r); c.stroke(); }
        S.dibujar(c, x, y, 1.7, { ...MEDIEVAL[i % 2], t: t + i, cara: 'pillo', mira: .5, manoD: [120, -170 + 30 * Math.sin(t * 10 + i)], codoD: 1, prop: 'martillo' }); chispas(x + 130, y - 280, 5); }
      if ((t * 5) % 1 < .1) sfx('clink', t, .5); B('HAMMERS OUT', ORO); return [T('WHO', 'LOCALS', ORO), T('TOOL', 'HAMMER', ORO), T('TARGET', '?', ROJO)]; },
    hierro(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a1e16'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(540, 1450, 20, 540, 1450, 500); g.addColorStop(0, 'rgba(255,140,40,.8)'); g.addColorStop(1, 'rgba(255,140,40,0)'); c.fillStyle = g; c.fillRect(0, 900, W, 1000);
      for (let i = 0; i < 26; i++) grapa(220 + (i % 6) * 130 + (Math.floor(i / 6) % 2) * 60, 1500 - Math.floor(i / 6) * 70 - (i > 20 ? 30 : 0), .9, rnd(i) - .5, i % 3 ? '#6a6e74' : '#ff9a40');
      R.rueda(c, 540, 760, 300, clamp(k / .5), { prefijo: '~', sufijo: ' T', size: 120, etiqueta: 'OF IRON', desde: lt - .5 * d }); if ((t * 10) % 1 < .12 && k < .5) sfx('tic', t, .4);
      if (k > .55) { R.sello(c, 540, 1150, 'THE ANSWER', VERDE, (lt - .55 * d) / .4, -.06, 0, 90); if (k < .58) sfx('ding', t, 1); }
      B('IRON CLAMPS', ORO); return [T('IRON', '~300 T', ORO), T('HOLES', 'CLAMP SPOTS', VERDE), T('METAL', 'MELTED', ROJO)]; },
    bob(t, lt, d, l) { const k = lt / d; cielo(); muro(t); const zz = 1 + .15 * ease(k); c.save(); c.translate(540, 1200); c.scale(zz, zz); c.translate(-540, -1200);
      bob(460, 1660, 3.2, { cara: 'orgulloso', mira: .3, manoD: [80, -220], codoD: 1 }); poly([[560, 1100], [760, 1100], [800, 1450], [520, 1450]], '#8a6a3a', 6); for (let i = 0; i < 4; i++) grapa(600 + i * 45, 1100 - i * 12, .7, rnd(i) - .5); c.restore();
      if (k > .3) { R.sello(c, 760, 760, 'TOP HUNTER', ORO, (lt - .3 * d) / .4, .12, 0, 70); if (k < .33) sfx('pop', t, .8); }
      B('BOB WAS GOOD', ORO); return [T('BOB', 'SCRAP HUNTER', ORO), T('CLAMPS', 'LOTS', VERDE), T('SAFETY', 'ZERO', ROJO)]; },
    bob2(t, lt, d, l) { const k = lt / d; cielo(); muro(t, { x0: -40, esc: 1.05 }); const hit = .5;
      if (k < hit) { const w = k > .25 ? .08 * Math.sin(t * 20) : 0; bloque(560, 680, 300, 150, w); bob(BX, BY, BS, { cara: k < .25 ? 'esfuerzo' : 'sorpresa', mira: .5, manoD: [90, -200], manoT: [70, -170], codoD: 1, codoT: 1 }); palanca(BX + 90 * BS * .62 + 20, BY - 200 * BS * .62, 2.2, .5);
        if (k > .2) grapa(BX + 300 + (k - .2) * 400, BY - 470 - (k - .2) * 300, 1.1, k * 6); if (Math.abs(k - .2) < .02) sfx('clink', t, 1.2); }
      else { const q = clamp((k - hit) / .12); if (q < 1) { bob(BX, BY, BS, { cara: 'sorpresa', mira: .6 }); bloque(BX, lerp(680, BY - 120, q * q), 300, 150, .1); } else { S.aplastado(c, BX, BY, 3.0, BOB); bloque(BX, BY - 80, 300, 150, .05); } }
      if (Math.abs(k - hit - .12) < .015) { sfx('golpe', t, 1.5); sfx('derrumbe', t, .9); }
      if (k > .68) { const r = (k - .68) / .32; if (r < .05) sfx('campana', t, .6); ghost(BX, 1450, r / .7, 1.8); R.sello(c, 680, 1000, 'RIP BOB', ROJO, r / .15, -.08, 0, 110); }
      B(k < hit ? 'THE LAST CLAMP' : 'THE BLOCK FOUND BOB', ROJO); return [T('CLAMP', 'REMOVED', VERDE), T('BLOCK', 'LOOSE', ROJO), T('BOB', k > .68 ? 'GHOST' : 'BELOW', k > .68 ? '#c9c4ff' : ROJO)]; },
    pregunta(t, lt, d, l) { const k = lt / d; cielo(); muro(t); ghost(BX, 1450, .4 + .05 * Math.sin(t * 2), 1.8);
      caja2('WOULD YOU STEAL FROM IT? YES / NO', 1000, ORO); if (k > .4) sig('TOMORROW: BOB VS. NIAGARA FALLS'); B('YES OR NO?', '#ffffff');
      return [T('HOLES', 'CLAMPS', VERDE), T('IRON', '~300 T', ORO), T('YOU', '?', ORO)]; },
    final(t, lt, d, l) { return ESC.pregunta(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.45], piedra: [.5], caos: [.1], ladrones: [], hierro: [.55], bob: [.3], bob2: [.62], pregunta: [] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.0; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'WHY ALL', 1, 1.1, '#ffffff'); C.grande(c, 1080, 480, 'THE HOLES?', 1, 1.1, ORO); c.restore(); c.restore(); c = prev; };

  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => gancho0(tf)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); } gancho0(tf); return ledger0(); }
  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    NOW = t; const L = TL.lineas; let i = 0; for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx) * (1 + (i === 0 ? .14 * ease(clamp(t / 2.2)) : .06 * clamp(lt / d))); c.save(); if (i === 0) temblor(1 - clamp(t / 1.5), 12); if (z > 1.001) { c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45); }
    const v0 = L[L.length - 1].fin + .35;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.gancho)(t, lt, d, l);
    c.restore();
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .4); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(\d[\d,]*|…)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    if (t < 2.3) selloSerie(t < 2 ? 1 : 1 - (t - 2) / .3); if (t > 2) C.ledger(c, W, campos, clamp((t - 2) / .3), camb);
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, null, { pop: true });
  };
  window.__ready = true;
})();
