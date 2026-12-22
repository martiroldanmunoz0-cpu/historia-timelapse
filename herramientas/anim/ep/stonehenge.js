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
  // Short 050 · Stonehenge subastado en 1915 por £6.600 · reglas 25-30
  // escenas: gancho | gancho2 | sala | lote | chubb | sillas | respuesta | bob | bob2 | pregunta (+ final)
  const BOB = { ...S.BOB, cuerpo: '#6a4a3a', cuello: '#f0ece0', pantalon: '#3a3a40' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const CHUBB = S.nuevo({ cuerpo: '#2a2a34', cuello: '#ffffff', pelo: 'corto', colorPelo: '#3a2a1a', bigote: '#3a2a1a' });
  const SUBAST = S.nuevo({ cuerpo: '#3a2a20', cuello: '#ffffff', pelo: 'corto', colorPelo: '#aaaaaa', barba: '#aaaaaa' });
  const PUBLICO = [0, 1, 2, 3].map(i => S.nuevo({ cuerpo: ['#4a4a5a', '#5a3a2a', '#2a3a4a', '#4a3a4a'][i], cuello: '#f0ece0', pelo: 'corto', colorPelo: ['#2a1a10', '#8a6a3a', '#1a1a1a', '#6a4a2a'][i] }));
  const PIEDRA = '#9a948a', PIEDRA2 = '#7a746a';
  const cielo = (a = '#a8c8e0', b = '#e8eef0') => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); };
  const prado = (y = 1500) => { rect(-10, y, W + 20, H, '#6a9a4a', 0); c.fillStyle = '#5a8a3a'; for (let i = 0; i < 30; i++) c.fillRect(rnd(i) * W, y + 20 + rnd(i + 9) * 380, 30, 8); };
  function trilito(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rect(-150, -420, 90, 420, PIEDRA, 6); rect(60, -420, 90, 420, PIEDRA, 6); rect(-175, -500, 350, 85, PIEDRA2, 6); c.restore(); }
  function piedra(x, y, s = 1, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rect(-50, -220, 100, 220, PIEDRA, 6); c.strokeStyle = PIEDRA2; c.lineWidth = 4; c.beginPath(); c.moveTo(-30, -180); c.lineTo(-10, -60); c.stroke(); c.restore(); }
  function henge(x, y, s = 1) { trilito(x - 260 * s, y, s * .8); trilito(x + 260 * s, y, s * .8); trilito(x, y + 20, s); piedra(x - 480 * s, y, s * .9, -.05); piedra(x + 480 * s, y, s * .9, .08); }
  function sala() { rect(0, 0, W, H, '#5a3a2a', 0); c.fillStyle = '#4a2e20'; for (let i = 0; i < 6; i++) c.fillRect(i * 200, 0, 20, H); rect(0, 1400, W, 520, '#3a2418', 0); }
  function martillo(x, y, a) { c.save(); c.translate(x, y); c.rotate(a); rect(-8, -120, 16, 140, '#8a5a3a', 4); rect(-40, -160, 80, 50, '#6a3a20', 5); c.restore(); }
  function cartel(x, y, t2, col = '#f4ecd8') { rect(x - 220, y - 80, 440, 160, col, 6); txt(x, y + 20, t2, .6, INK); }
  function silla(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#8a5a3a'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.rect(-60, -260, 20, 260); c.rect(40, -120, 20, 120); c.rect(-60, -130, 120, 25); c.rect(-60, -260, 120, 25); c.fill(); c.stroke(); c.restore(); }
  const txt = (x, y, t, k, col) => { c.save(); c.translate(x - W / 2, 0); C.grande(c, W, y, t, 1, k, col); c.restore(); };
  const BS = 3.0, BX = 380, BY = 1760;
  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) + .8]]); };

  // ---------- fotograma 0: Bob ENORME levantando una piedra de Stonehenge con palanca (tambaleándose); cartel SOLD ----------
  const ledger0 = () => [T('LOT', 'STONEHENGE', ORO), T('PRICE', '?', ROJO), T('BOB', 'LIFTING', ROJO)];
  const gancho0 = (t, k = 1) => { cielo(); henge(620, 1450, .9); prado(1450); const w = .12 * Math.sin(t * 6);
    piedra(760, 1760, 1.9, .35 + w); bob(BX, BY, BS, { cara: 'esfuerzo', mira: .6, manoD: [130, -170], manoT: [110, -140], codoD: 1, codoT: 1 });
    R.sello(c, 800, 820, 'SOLD!', ROJO, 1, -.12, 0, 120); martillo(260, 820, -.5 + .4 * Math.abs(Math.sin(t * 5))); if (k != null) B('SOLD! TO WHO?', '#ffffff'); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1.1); sfx('publico', 0, .5); } gancho0(t); return ledger0(); },
    gancho2(t, lt, d, l) { const k = lt / d; cielo(); henge(540, 1500, 1); prado(1500); R.rueda(c, 540, 900, 6600, clamp(k / .45), { prefijo: '£', size: 130, etiqueta: 'THE PRICE', desde: lt - .45 * d }); if ((t * 10) % 1 < .12 && k < .45) sfx('tic', t, .4);
      if (k > .5) { R.sello(c, 540, 1150, 'FOR ALL OF IT', ROJO, (lt - .5 * d) / .4, -.08, 0, 80); if (k < .53) sfx('golpe', t, .8); }
      B('THAT CHEAP?!', ORO); return [T('LOT', 'STONEHENGE', ORO), T('PRICE', '£6,600', ORO), T('NEXT', '?', ROJO)]; },
    sala(t, lt, d, l) { const k = lt / d; sala(); cartel(540, 760, 'FOR SALE'); for (let i = 0; i < 4; i++) S.dibujar(c, 160 + i * 250, 1720, 1.5, { ...PUBLICO[i], t: t + i, cara: 'serio', mira: 0 });
      if (k > .2) { const q = clamp((k - .2) / .3); c.save(); c.globalAlpha = q; c.fillStyle = '#f4ecd8'; c.fillRect(380, 950, 320, 220); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(380, 950, 320, 220); txt(540, 1080, 'WW1', .7, ROJO); c.restore(); }
      etq(540, 1800, 'SALISBURY · 1915', '#ffffff', 50); B('THE LAND IS FOR SALE', '#ffffff'); return [T('YEAR', '1915', ORO), T('WAR', 'WW1', ROJO), T('LAND', 'FOR SALE', ORO)]; },
    lote(t, lt, d, l) { const k = lt / d; sala(); S.dibujar(c, 860, 1500, 1.6, { ...SUBAST, t, cara: 'serio', mira: -.5, manoD: [-100, -170], codoD: 1, dir: -1 }); c.save(); c.beginPath(); c.rect(100, 600, 600, 600); c.clip(); cielo(); henge(400, 1150, .55); prado(1150); c.restore(); c.strokeStyle = '#c8a040'; c.lineWidth = 20; c.strokeRect(100, 600, 600, 600);
      R.rueda(c, 400, 1350, 5000, clamp(k / .5), { prefijo: '~', size: 90, etiqueta: 'YEARS OLD', desde: lt - .5 * d }); if ((t * 10) % 1 < .12 && k < .5) sfx('tic', t, .4);
      B('NEXT LOT…', ORO); return [T('LOT', 'STONEHENGE', ORO), T('AGE', '~5,000 YRS', ORO), T('BIDS', 'OPEN', VERDE)]; },
    chubb(t, lt, d, l) { const k = lt / d; sala(); for (let i = 0; i < 3; i++) S.dibujar(c, 160 + i * 230, 1720, 1.5, { ...PUBLICO[i], t: t + i, cara: 'sorpresa', mira: .5 });
      const up = ease(clamp(k / .3)); S.dibujar(c, 840, 1720, 2.2, { ...CHUBB, t, cara: 'contento', mira: -.3, manoD: [40, lerp(-60, -330, up)], codoD: 0 });
      if (k > .55) { martillo(540, 800, -.3); if (k < .58) sfx('golpe', t, 1.3); R.sello(c, 540, 1000, 'SOLD', ROJO, (lt - .55 * d) / .3, -.1, 0, 140); } etq(840, 1080, 'CECIL CHUBB', ORO, 54);
      B('SOLD!', ROJO); return [T('BUYER', 'C. CHUBB', ORO), T('JOB', 'LAWYER', ORO), T('PRICE', '£6,600', VERDE)]; },
    sillas(t, lt, d, l) { const k = lt / d; rect(0, 0, W, H, '#e8dcc0', 0); rect(0, 1500, W, 420, '#a07850', 0); for (let i = 0; i < 4; i++) silla(220 + i * 210, 1560, 1.2);
      S.dibujar(c, 820, 1520, 2, { ...S.nuevo({ cuerpo: '#8a3a5a', cuello: '#f0ece0', pelo: 'largo', colorPelo: '#5a3a1a' }), t, cara: 'enfadado', mira: -.6, manoD: [-120, -150], codoD: 1, dir: -1 });
      if (k > .35) { R.sello(c, 540, 1000, 'LEGEND', '#ffffff', (lt - .35 * d) / .4, -.08, 0, 90); if (k < .38) sfx('pop', t, .8); }
      B('JUST BUY CHAIRS!', ORO); return [T('TASK', 'CHAIRS', ORO), T('BOUGHT', 'STONEHENGE', ROJO), T('STORY', 'LEGEND', '#c9c4ff')]; },
    respuesta(t, lt, d, l) { const k = lt / d; cielo(); henge(540, 1500, 1); prado(1500); const q = ease(clamp(k / .4)); c.save(); c.globalAlpha = q; rect(260, 700, 560, 280, '#f4ecd8', 6); txt(540, 830, 'GIFT TO', .7, INK); txt(540, 930, 'THE NATION', .7, VERDE); c.restore();
      etq(540, 1800, '1918', '#ffffff', 56); if (Math.abs(k - .4) < .02) sfx('ding', t, 1); if (k > .5) R.sello(c, 540, 1150, 'THE ANSWER', VERDE, (lt - .5 * d) / .4, -.06, 0, 90);
      B('HE GAVE IT AWAY', VERDE); return [T('YEAR', '1918', ORO), T('OWNER', 'THE NATION', VERDE), T('PRICE', 'FREE', VERDE)]; },
    bob(t, lt, d, l) { const k = lt / d; cielo(); henge(620, 1450, .9); prado(1450); const q = ease(clamp(k / .5));
      bob(BX, BY, BS, { cara: k < .3 ? 'triste' : 'pillo', mira: .6, manoD: [130, -170], codoD: 1 }); if (k > .4) { c.fillStyle = '#8a5a3a'; c.fillRect(150, 1680, 500, 30); c.beginPath(); c.arc(200, 1740, 40, 0, 7); c.arc(600, 1740, 40, 0, 7); c.fill(); etq(400, 1000, 'JUST ONE', ORO, 70); }
      B(k < .3 ? 'BOB LOST' : 'PLAN B', k < .3 ? ROJO : ORO); return [T('AUCTION', 'LOST', ROJO), T('PLAN', 'ONE STONE', ORO), T('WEIGHT', '?', ROJO)]; },
    bob2(t, lt, d, l) { const k = lt / d; cielo(); henge(620, 1450, .9); prado(1450); const hit = .4;
      if (k < hit) { const tilt = .35 + .8 * ease(clamp(k / hit)); piedra(760, 1760, 1.9, tilt); bob(BX, BY, BS, { cara: k < .2 ? 'esfuerzo' : 'miedo', mira: .6, manoD: [130, -170], manoT: [110, -140], codoD: 1, codoT: 1 }); if ((t * 4) % 1 < .1) sfx('derrumbe', t, .3); }
      else { const q = clamp((k - hit) / .1); if (q < 1) { bob(BX, BY, BS, { cara: 'miedo', mira: .6 }); piedra(lerp(760, BX, q), BY, 1.9, lerp(1.15, 1.57, q)); } else { S.aplastado(c, BX, BY, 3.0, BOB); piedra(BX + 200, BY + 20, 1.9, 1.57); } }
      R.rueda(c, 820, 820, 25, clamp(k / .3), { prefijo: '~', sufijo: ' T', size: 90, etiqueta: 'ONE STONE', desde: lt - .3 * d });
      if (Math.abs(k - hit - .1) < .015) { sfx('golpe', t, 1.5); sfx('derrumbe', t, .9); }
      if (k > .62) { const r = (k - .62) / .38; if (r < .05) sfx('campana', t, .6); ghost(BX, 1450, r / .7, 1.8); R.sello(c, 700, 1150, 'RIP BOB', ROJO, r / .15, -.08, 0, 110); }
      B(k < hit ? '~25 TONS…' : 'THE STONE SAID NO', ROJO); return [T('STONE', '~25 T', ORO), T('BOB', k > .62 ? 'GHOST' : 'UNDER IT', k > .62 ? '#c9c4ff' : ROJO), T('STONEHENGE', 'FINE', VERDE)]; },
    pregunta(t, lt, d, l) { const k = lt / d; cielo(); henge(540, 1500, 1); prado(1500); ghost(BX, 1450, .4 + .05 * Math.sin(t * 2), 1.8);
      caja2('WOULD YOU BUY IT? YES / NO', 1000, ORO); if (k > .4) sig('TOMORROW: BOB VS. LONDON BRIDGE'); B('YES OR NO?', '#ffffff');
      return [T('PRICE', '£6,600', ORO), T('OWNER', 'THE NATION', VERDE), T('YOU', '?', ORO)]; },
    final(t, lt, d, l) { return ESC.pregunta(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.5], sala: [], lote: [], chubb: [.55], sillas: [.35], respuesta: [.4], bob: [.4], bob2: [.5], pregunta: [] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.0; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'STONEHENGE', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'FOR £6,600', 1, 1.1, ORO); c.restore(); c.restore(); c = prev; };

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
