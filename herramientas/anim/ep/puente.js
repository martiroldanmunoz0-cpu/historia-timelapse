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
  // Short 051 · El London Bridge acabó en Arizona (1968) · reglas 25-30
  // escenas: gancho | gancho2 | hunde | mcculloch | barco | mito | bob | bob2 | pregunta (+ final)
  const BOB = { ...S.BOB, cuerpo: '#d87a2a', cuello: '#f0ece0', pantalon: '#3a4a6a' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const MAC = S.nuevo({ cuerpo: '#e8e0c8', cuello: '#ffffff', pelo: 'lado', colorPelo: '#8a8a8a' });
  const OBR = [S.nuevo({ cuerpo: '#c8a040', cuello: '#e8e2d2', pelo: 'corto', colorPelo: '#2a1a10' }), S.nuevo({ cuerpo: '#c86a3a', cuello: '#e8e2d2', pelo: 'corto', colorPelo: '#6a4a2a', bigote: '#6a4a2a' })];
  const GRANITO = '#b8b0a0', GRANITO2 = '#8a8274';
  const txt = (x, y, t, k, col) => { c.save(); c.translate(x - W / 2, 0); C.grande(c, W, y, t, 1, k, col); c.restore(); };
  const cieloL = () => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8a9aa8'); g.addColorStop(1, '#c8ccd0'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
  const cieloD = () => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5aa8e8'); g.addColorStop(1, '#f8e0b0'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#ffe070'; c.beginPath(); c.arc(160, 1180, 80, 0, 7); c.fill(); };
  const desierto = (y = 1350) => { poly([[-10, y], [200, y - 120], [420, y - 40], [700, y - 180], [1090, y - 60], [1090, H], [-10, H]], '#c88a5a', 0); rect(-10, y, W + 20, H, '#e0b880', 0); for (let i = 0; i < 4; i++) cactus(120 + i * 290, y + 120 + (i % 2) * 60, .8); };
  function cactus(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#4a8a4a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(-20, -160, 40, 160, 18); c.roundRect(-60, -110, 30, 60, 14); c.roundRect(30, -130, 30, 70, 14); c.fill(); c.stroke(); c.restore(); }
  // puente de 5 arcos; y = nivel del agua
  function puente(x, y, s = 1, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); const hund = o.hund || 0; c.translate(0, hund);
    c.fillStyle = GRANITO; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(-520, -260); c.lineTo(520, -260); c.lineTo(520, 40); for (let i = 4; i >= 0; i--) { const cx = -416 + i * 208; c.lineTo(cx + 90, 40); c.arc(cx, 40, 90, 0, Math.PI, true); } c.lineTo(-520, 40); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = GRANITO2; c.lineWidth = 4; for (let yy = -220; yy < 0; yy += 50) { c.beginPath(); c.moveTo(-520, yy); c.lineTo(520, yy); c.stroke(); }
    rect(-540, -300, 1080, 45, GRANITO2, 6); for (let i = 0; i < 12; i++) rect(-520 + i * 90, -340, 30, 40, GRANITO2, 4); c.restore(); }
  function agua(y, col = '#5a7a8a') { rect(-10, y, W + 20, H, col, 0); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 5; for (let i = 0; i < 10; i++) { const x = ((NOW * 60 + i * 140) % 1200) - 60; c.beginPath(); c.moveTo(x, y + 40 + (i % 3) * 60); c.lineTo(x + 60, y + 40 + (i % 3) * 60); c.stroke(); } }
  function cartelSale(x, y, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); rect(-6, 0, 12, 200, '#6a4a2a', 4); rect(-190, -110, 380, 130, '#f4ecd8', 6); txt(0, -30, 'FOR SALE', .55, ROJO); c.restore(); }
  function barco(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); poly([[-300, 0], [300, 0], [240, 110], [-260, 110]], '#3a3a4a', 7); rect(-220, -90, 120, 90, '#c84a3a', 5); for (let i = 0; i < 6; i++) rect(-80 + (i % 3) * 90, -60 - Math.floor(i / 3) * 50, 80, 50, GRANITO, 4); rect(160, -160, 60, 160, '#e8e0d0', 5); c.restore(); }
  const dormido = (x, y, s) => { c.save(); c.translate(x, y); c.rotate(-Math.PI / 2); bob(0, 0, s, { cara: 'cansado', mira: 0 }); c.restore(); };
  const BS = 3.0, BX = 540, BY = 1720;
  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) + .8]]); };

  // ---------- fotograma 0: Bob ENORME en el desierto, delante del London Bridge entre cactus; cartel "LONDON →" ----------
  const ledger0 = () => [T('BRIDGE', 'LONDON', ORO), T('PLACE', 'ARIZONA', ROJO), T('BOB', 'CONFUSED', ROJO)];
  const gancho0 = (t, k = 1) => { cieloD(); desierto(1350); puente(540, 1360, .95); c.save(); c.translate(800, 1000); c.rotate(.08); rect(-6, 0, 12, 200, '#6a4a2a', 4); rect(-170, -90, 340, 110, '#f4ecd8', 6); txt(0, -20, 'LONDON 5,300 MI', .42, INK); c.restore();
    bob(380, BY, BS, { cara: 'sorpresa', mira: .5 + .2 * Math.sin(t * 2), manoD: [120, -220], codoD: 1, manoT: [-60, -320 + 20 * Math.sin(t * 6)] }); if (k != null) B('IN THE DESERT?', '#ffffff'); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1.1); sfx('viento', 0, .5); } gancho0(t); return ledger0(); },
    gancho2(t, lt, d, l) { const k = lt / d; cieloD(); desierto(1350); puente(540, 1360, .95); R.rueda(c, 540, 900, 2, clamp(k / .4), { prefijo: '$', sufijo: 'M', size: 140, etiqueta: 'FOR A BRIDGE', desde: lt - .4 * d }); if ((t * 8) % 1 < .12 && k < .4) sfx('tic', t, .4);
      if (k > .5) { R.sello(c, 540, 1130, 'WHO PAYS THAT?', ROJO, (lt - .5 * d) / .4, -.08, 0, 80); if (k < .53) sfx('golpe', t, .8); }
      B('$2 MILLION?!', ORO); return [T('BRIDGE', 'LONDON', ORO), T('PRICE', '~$2M+', ORO), T('WHY', '?', ROJO)]; },
    hunde(t, lt, d, l) { const k = lt / d; cieloL(); const h = 60 * ease(k); puente(540, 1300, .95, { hund: h }); agua(1340); c.fillStyle = '#5a5a6a'; for (let i = 0; i < 5; i++) c.fillRect(60 + i * 200, 700 - (i % 2) * 120, 110, 600);
      if ((t * 2) % 1 < .08) sfx('derrumbe', t, .3); flecha(900, 1000, 900, 1200, ROJO); etq(900, 950, 'SINKING', ROJO, 60);
      etq(540, 1800, 'LONDON · 1960s', '#ffffff', 50); B('IT\'S SINKING', ROJO); return [T('CITY', 'LONDON', ORO), T('BRIDGE', 'SINKING', ROJO), T('BUILT', '1831', ORO)]; },
    mcculloch(t, lt, d, l) { const k = lt / d; if (k < .45) { cieloL(); puente(540, 1300, .95, { hund: 60 }); agua(1340); cartelSale(540, 900, .05 * Math.sin(t * 3)); if (Math.abs(k - .05) < .02) sfx('pop', t, .9); B('FOR SALE', ROJO); }
      else { cieloD(); desierto(1350); S.dibujar(c, 540, 1760, 2.6, { ...MAC, t, cara: 'pillo', mira: -.3, manoD: [130, -220], codoD: 1 }); etq(540, 900, 'R. McCULLOCH', ORO, 60); const ty = 1050; rect(160, ty - 60, 280, 120, '#f4ecd8', 5); txt(300, ty + 15, 'TOURISTS: 0', .4, ROJO); B('A DESERT TOWN', ORO); }
      return [T('SELLER', 'LONDON', ORO), T('BUYER', k < .45 ? '?' : 'McCULLOCH', k < .45 ? ROJO : ORO), T('TOURISTS', k < .45 ? '?' : 'ZERO', ROJO)]; },
    barco(t, lt, d, l) { const k = lt / d; c.fillStyle = '#5aa8e8'; c.fillRect(0, 0, W, H); agua(1200, '#2a6aa8'); barco(lerp(-200, 1300, k), 1220, 1.1);
      R.rueda(c, 540, 800, 2.46, clamp(k / .5), { prefijo: '~$', sufijo: 'M', size: 110, etiqueta: 'PAID · 1968', desde: lt - .5 * d }); if ((t * 10) % 1 < .12 && k < .5) sfx('tic', t, .4); if (Math.abs(k - .1) < .02) sfx('whoosh', t, .8);
      B('THE STONES SAIL', ORO); return [T('YEAR', '1968', ORO), T('PRICE', '~$2.46M', ORO), T('ROUTE', 'BY SEA', VERDE)]; },
    mito(t, lt, d, l) { const k = lt / d; cieloL(); agua(1400); c.save(); c.translate(540, 1400); c.fillStyle = '#7a8a9a'; c.strokeStyle = INK; c.lineWidth = 7; c.fillRect(-380, -700, 150, 700); c.strokeRect(-380, -700, 150, 700); c.fillRect(230, -700, 150, 700); c.strokeRect(230, -700, 150, 700); c.fillRect(-230, -500, 460, 50); c.strokeRect(-230, -500, 460, 50); c.fillRect(-460, -200, 920, 40); c.strokeRect(-460, -200, 920, 40); c.restore();
      if (k > .2) { c.strokeStyle = ROJO; c.lineWidth = 30; const q = clamp((k - .2) / .2); c.beginPath(); c.moveTo(200, 650); c.lineTo(lerp(200, 880, q), lerp(650, 1350, q)); c.stroke(); if (q > .5) { c.beginPath(); c.moveTo(880, 650); c.lineTo(lerp(880, 200, (q - .5) * 2), lerp(650, 1350, (q - .5) * 2)); c.stroke(); } if (k < .22) sfx('rayado', t, 1); }
      if (k > .55) { R.sello(c, 540, 1250, 'MYTH', '#ffffff', (lt - .55 * d) / .4, -.1, 0, 120); if (k < .58) sfx('golpe', t, .9); }
      B('TOWER BRIDGE?', ORO); return [T('RUMOR', 'TOWER BR.', ORO), T('HE SAID', 'NO', VERDE), T('VERDICT', 'MYTH', VERDE)]; },
    bob(t, lt, d, l) { const k = lt / d; cieloD(); desierto(1350); puente(540, 1160, .95); poly([[0, 1220], [W, 1220], [W, 1400], [0, 1400]], '#c8a070', 5);
      if (k < .5) { for (let i = 0; i < 2; i++) S.dibujar(c, 250 + i * 560, 1720, 1.6, { ...OBR[i], t: t + i, cara: 'esfuerzo', manoD: [100, -60 + 40 * Math.sin(t * 8 + i)], codoD: 1 }); if ((t * 3) % 1 < .1) sfx('derrumbe', t, .3); etq(540, 880, 'NO RIVER', ROJO, 70); B('SO THEY DUG ONE', ORO); }
      else { dormido(BX + 300, 1330, 1.6); C.grande(c, W, 1050 - 20 * Math.sin(t * 3), 'Z z z', 1, .6, '#ffffff'); B('BOB NAPPED IN IT', ORO); }
      return [T('RIVER', 'NONE', ROJO), T('CANAL', 'DUG', VERDE), T('BOB', k < .5 ? 'TIRED' : 'NAPPING', ROJO)]; },
    bob2(t, lt, d, l) { const k = lt / d; cieloD(); desierto(1350); puente(540, 1160, .95); const hit = .3; const w = clamp((k - .05) / .3);
      poly([[0, 1220], [W, 1220], [W, 1400], [0, 1400]], '#c8a070', 5); if (k > .05) { const fx = lerp(-200, W + 100, w); poly([[-10, 1220], [fx, 1220], [fx + 80, 1300], [fx, 1400], [-10, 1400]], '#3a8ac8', 6); } if (Math.abs(k - .05) < .02) sfx('rio', t, 1.2);
      if (k < hit) dormido(BX + 300, 1330, 1.6);
      else { const q = clamp((k - hit) / .25); c.save(); c.translate(BX + q * 120, 1300 - 40 * Math.sin(t * 8)); c.rotate(q * 6); bob(0, 0, 2.4, { cara: 'miedo', manoD: [100, -240], manoT: [-100, -240] }); c.restore(); c.fillStyle = 'rgba(58,138,200,.6)'; c.fillRect(0, 1220, W, 180); }
      if (Math.abs(k - hit) < .015) sfx('golpe', t, 1.4);
      if (k > .62) { const r = (k - .62) / .38; if (r < .05) sfx('campana', t, .6); ghost(BX, 1250, r / .7, 1.8); R.sello(c, 300, 700, 'RIP BOB', ROJO, r / .15, -.08, 0, 110); }
      B(k < hit ? 'THEN: WATER' : 'BOB. WAKE UP.', ROJO); return [T('CANAL', k > .05 ? 'FLOODED' : 'DRY', k > .05 ? ROJO : VERDE), T('BOB', k > .62 ? 'GHOST' : 'ASLEEP', k > .62 ? '#c9c4ff' : ROJO), T('BRIDGE', 'FINE', VERDE)]; },
    pregunta(t, lt, d, l) { const k = lt / d; cieloD(); desierto(1350); puente(540, 1160, .95); poly([[0, 1220], [W, 1220], [W, 1400], [0, 1400]], '#3a8ac8', 5); ghost(BX, 1250, .4 + .05 * Math.sin(t * 2), 1.8);
      caja2('WOULD YOU BUY A BRIDGE? YES / NO', 1000, ORO); if (k > .4) sig('TOMORROW: BOB VS. VENICE'); B('YES OR NO?', '#ffffff');
      return [T('PRICE', '~$2.46M', ORO), T('PLACE', 'ARIZONA', ORO), T('YOU', '?', ORO)]; },
    final(t, lt, d, l) { return ESC.pregunta(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.5], hunde: [], mcculloch: [.45], barco: [], mito: [.55], bob: [.5], bob2: [.3], pregunta: [] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.0; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'LONDON BRIDGE', 1, .9, '#ffffff'); C.grande(c, 1080, 480, 'IN ARIZONA?', 1, 1.1, ORO); c.restore(); c.restore(); c = prev; };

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
