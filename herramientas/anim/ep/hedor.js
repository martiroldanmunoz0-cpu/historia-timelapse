// Short 030 · El Gran Hedor de Londres, 1858 (reglas 19-21b, voz C3).
// escenas: gancho | rio | cortinas | ley | cloacas | bob | bob2 | final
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
  // ---------- reparto y decorados (nuevos: Londres, verano de 1858) ----------
  const DIPUTADO = S.nuevo({ cuerpo: '#1a1a22', cuello: '#f4f1ea', cinto: '#f4f1ea', pelo: 'corto', colorPelo: '#6a6a6a' });
  const DAMA = S.nuevo({ cuerpo: '#5a6a8a', cuello: '#f4f1ea', pelo: 'despeinado', colorPelo: '#3a2a1a' });
  const OBRERO = S.nuevo({ cuerpo: '#8a6a3a', cuello: '#e8e2d2', pelo: 'corto', colorPelo: '#3a2a1a' });
  const BOB = { ...S.BOB, cuerpo: '#c8282d', cuello: '#f4f1ea', franja: '#f4f1ea' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const AGUA = '#5e5a2a', VERDOSO = 'rgba(130,180,50,';
  const NARIZ = { manoD: [62, -185], codoD: -1 };
  function cielo(cal = 0) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, cal ? '#e8c070' : '#a8c4d8'); g.addColorStop(1, cal ? '#f4e2b0' : '#eef0e6'); c.fillStyle = g; c.fillRect(0, 0, W, 1000); }
  // Parlamento (piedra arenisca, torre del reloj) en la otra orilla
  function parlamento(x, base, s) { c.save(); c.translate(x, base); c.scale(s, s); c.fillStyle = '#c8b48a'; c.strokeStyle = INK; c.lineWidth = 4;
    c.fillRect(-420, -170, 760, 170); c.strokeRect(-420, -170, 760, 170); for (let px = -400; px < 340; px += 60) { c.beginPath(); c.moveTo(px, -170); c.lineTo(px + 10, -215); c.lineTo(px + 20, -170); c.fill(); c.stroke(); }
    c.fillStyle = '#7a6a4a'; for (let px = -390; px < 320; px += 46) c.fillRect(px, -130, 16, 60);
    c.fillStyle = '#c8b48a'; c.fillRect(340, -470, 90, 470); c.strokeRect(340, -470, 90, 470); c.beginPath(); c.moveTo(330, -470); c.lineTo(385, -580); c.lineTo(440, -470); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#f4eedc'; c.beginPath(); c.arc(385, -400, 32, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(385, -400); c.lineTo(385, -422); c.moveTo(385, -400); c.lineTo(400, -400); c.stroke(); c.restore(); }
  function rio(t, y0 = 1000, y1 = 1400) { c.fillStyle = AGUA; c.fillRect(0, y0, W, y1 - y0); c.strokeStyle = 'rgba(30,30,10,.35)'; c.lineWidth = 4; for (let i = 0; i < 7; i++) { const y = y0 + 30 + i * (y1 - y0 - 40) / 7, o = (t * 25 + i * 37) % 120; c.beginPath(); for (let x = -120; x < W + 120; x += 40) c.lineTo(x + o, y + Math.sin(x * .03 + t) * 5); c.stroke(); }
    c.fillStyle = 'rgba(110,90,40,.8)'; for (let i = 0; i < 9; i++) { const bx = (i * 137 + t * 30) % (W + 100) - 50, by = y0 + 40 + (i * 71) % (y1 - y0 - 60); c.beginPath(); c.ellipse(bx, by, 22, 9, 0, 0, 7); c.fill(); } }
  function orilla(y = 1380) { c.fillStyle = '#6a5a44'; c.fillRect(0, y, W, H - y); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); c.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 14; i++) c.fillRect((i * 173) % W, y + 30 + (i * 59) % (H - y - 60), 60, 10); }
  // nube de hedor: rizos verdes que suben
  function hedor(x, y, s, t, a = 1) { c.save(); c.lineWidth = 9 * s; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const q = ((t * .5 + i / 3) % 1 + 1) % 1; c.strokeStyle = VERDOSO + (a * .85 * (1 - q)) + ')'; c.beginPath();
      for (let k = 0; k <= 16; k++) { const yy = y - q * 260 * s - k * 12 * s; c.lineTo(x + (i - 1) * 40 * s + Math.sin(k * .7 + t * 4 + i) * 22 * s, yy); } c.stroke(); } c.restore(); }
  const escena0 = t => { cielo(1); parlamento(470, 1000, 1.1); rio(t); for (let i = 0; i < 6; i++) hedor(100 + i * 180, 1260, 1.3, t + i * .4); orilla(); };

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: Parlamento, Támesis verde humeante, londinenses tapándose la nariz; sello GREAT STINK ----------
  const ledger0 = () => [T('WHERE', 'LONDON'), T('YEAR', '1858'), T('SMELL', 'UNBEARABLE', ROJO)];
  const gancho0 = (t, k = 1) => { escena0(t); S.dibujar(c, 330, SUELO + 140, 1.9, { ...DIPUTADO, t, cara: 'enfadado', mira: .3, chistera: true, ...NARIZ }); S.dibujar(c, 720, SUELO + 140, 1.8, { ...DAMA, t: t + 1, cara: 'miedo', mira: -.3, ...NARIZ });
    if (k != null) R.sello(c, 430, 660, 'GREAT STINK', VERDE, k, -.08, 0, 100); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('rio', 0, .6, 2.5); sfx('golpe', 0, 1); } gancho0(t, .1 + lt / .5); big('LONDON, 1858', TX, 1.15, '#ffffff'); return ledger0(); },
    // aguas fecales al río + ola de calor
    rio(t, lt, d, l) { const k = lt / d; cielo(k > .5); if (k > .5) { c.fillStyle = '#ffd24a'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(880, 700, 110 + Math.sin(t * 4) * 6, 0, 7); c.fill(); c.stroke(); if (k < .55) sfx('subida', t, .7); }
      rio(t, 900, 1500); c.fillStyle = '#8a7a62'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(0, 700, W, 200); c.strokeRect(-10, 700, W + 20, 200); c.strokeStyle = 'rgba(0,0,0,.2)'; c.lineWidth = 3; for (let yy = 740; yy < 900; yy += 40) { c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); } for (const px of [120, 420, 720]) { c.fillStyle = '#5a5a5a'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(px, 760, 90, 70); c.strokeRect(px, 760, 90, 70); c.fillStyle = '#6a5a2a'; c.fillRect(px + 20, 830, 50, 70 + Math.sin(t * 8 + px) * 8); }
      if (k > .5) for (let i = 0; i < 6; i++) hedor(90 + i * 180, 1300, 1.4, t + i * .3, clamp((k - .5) / .2)); orilla(1500);
      etq(540, k < .5 ? 1040 : 1120, k < .5 ? 'SEWAGE' : 'HEATWAVE', k < .5 ? '#c8b46a' : ROJO, 80, -.05);
      big(k < .5 ? 'THE THAMES' : '+ HEATWAVE', TX, 1.15, k < .5 ? '#ffffff' : ROJO); return [T('RIVER', 'SEWAGE', ROJO), T('WEATHER', k > .5 ? 'HOT' : '…', k > .5 ? ROJO : '#ffffff'), T('SMELL', k > .5 ? 'RISING' : 'BAD', ROJO)]; },
    // cortinas empapadas en cloruro de cal
    cortinas(t, lt, d, l) { const k = lt / d; c.fillStyle = '#6a3a2a'; c.fillRect(0, 0, W, H); c.fillStyle = '#4a2418'; for (let x = 0; x < W; x += 90) c.fillRect(x, 0, 12, SUELO);
      c.fillStyle = '#d8ecf0'; c.strokeStyle = INK; c.lineWidth = 8; c.fillRect(240, 620, 600, 620); c.strokeRect(240, 620, 600, 620); hedor(540, 1180, 1.6, t, 1 - .4 * clamp((k - .5) / .3));
      const moja = clamp(k / .4); c.fillStyle = moja > .2 ? '#3a7a4a' : '#8a1a1a'; for (const sx of [-1, 1]) { c.beginPath(); const x0 = sx < 0 ? 200 : 880; c.moveTo(x0, 600); c.quadraticCurveTo(x0 + sx * -180 + Math.sin(t * 2) * 10, 900, x0 + sx * -120, 1260); c.lineTo(x0 + sx * 40, 1260); c.lineTo(x0 + sx * 40, 600); c.closePath(); c.fill(); c.stroke(); }
      c.fillStyle = '#5a3a1a'; c.fillRect(160, 590, 760, 30); c.fillStyle = '#8a5a2a'; c.fillRect(0, SUELO, W, H - SUELO);
      S.dibujar(c, 820, SUELO + 140, 1.8, { ...DIPUTADO, t, cara: k > .7 ? 'enfadado' : 'listo', mira: -.6, chistera: true, ...(k > .7 ? NARIZ : { manoD: [-120, -150], codoD: 1 }) });
      c.fillStyle = '#9aa0a6'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(560, 1440); c.lineTo(580, 1560); c.lineTo(680, 1560); c.lineTo(700, 1440); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#cfe8b0'; c.fillRect(565, 1440, 130, 20);
      etq(540, 520, 'CHLORIDE OF LIME', '#cfe8b0', 64, -.04); if (k > .7) R.sello(c, W / 2, 1730, 'FAILED', ROJO, (k - .7) / .15, -.06, 0, 100); if (Math.abs(k - .7) < .03) sfx('rayado', t, .8);
      big('THE CURTAINS', TX, 1.15, ORO); return [T('CURTAINS', 'SOAKED', ORO), T('SMELL', k > .7 ? 'STILL THERE' : 'BLOCKED?', ROJO), T('MPS', 'GAGGING', ROJO)]; },
    // ley en ~18 días
    ley(t, lt, d, l) { const k = lt / d; cielo(1); parlamento(540, 1100, 1.2); rio(t, 1100, 1400); for (let i = 0; i < 5; i++) hedor(100 + i * 220, 1300, 1.2, t + i * .5); orilla();
      for (let i = 0; i < 3; i++) S.dibujar(c, 260 + i * 280, SUELO + 140, 1.5, { ...DIPUTADO, t: t + i, cara: 'esfuerzo', mira: 0, chistera: true, ...NARIZ });
      R.rueda(c, 540, 1730, 18, clamp(k / .5), { prefijo: '~', etiqueta: 'DAYS', size: 100 }); if (k > .6) R.sello(c, 540, 700, 'LAW PASSED', VERDE, (k - .6) / .15, -.08, 0, 100); if (Math.abs(k - .6) < .03) sfx('golpe', t, 1);
      big('SUDDENLY FAST', TX, 1.05, VERDE); return [T('BILL', k > .6 ? 'LAW' : 'RUSHED', VERDE), T('DAYS', '~18', ORO), T('REASON', 'THE SMELL', ROJO)]; },
    // Bazalgette: ~1.100 millas de alcantarillas, aún en uso
    cloacas(t, lt, d, l) { const k = lt / d; c.fillStyle = '#5a4a3a'; c.fillRect(0, 0, W, H); c.fillStyle = '#8a4a32'; c.strokeStyle = INK; c.lineWidth = 6;
      c.beginPath(); c.arc(540, 1150, 420, Math.PI, 0); c.lineTo(960, 1500); c.lineTo(120, 1500); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#2a1e18'; c.beginPath(); c.arc(540, 1150, 340, Math.PI, 0); c.lineTo(880, 1500); c.lineTo(200, 1500); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 3; for (let a = Math.PI; a < 2 * Math.PI; a += .16) { c.beginPath(); c.moveTo(540 + Math.cos(a) * 340, 1150 + Math.sin(a) * 340); c.lineTo(540 + Math.cos(a) * 420, 1150 + Math.sin(a) * 420); c.stroke(); }
      c.fillStyle = '#3a3a2a'; c.fillRect(200, 1400, 680, 100); S.dibujar(c, 420, 1420, 1.4, { ...OBRERO, t, cara: 'contento', mira: .4, anda: t * 4, prop: 'antorcha' });
      R.rueda(c, 540, 1730, 1100, clamp(k / .5), { prefijo: '~', etiqueta: 'MILES', size: 100 }); if (k > .6) R.sello(c, 540, 700, 'STILL IN USE', VERDE, (k - .6) / .15, -.06, 0, 100); if (Math.abs(k - .6) < .03) sfx('ding', t, 1);
      big('THE SEWERS', TX, 1.15, '#ffffff'); return [T('ENGINEER', 'BAZALGETTE'), T('SEWERS', '~1,100 MI', ORO), T('TODAY', 'STILL USED', VERDE)]; },
    bob(t, lt, d, l) { const k = lt / d; escena0(t); bob(560, SUELO + 140, 2.4, { cara: 'contento', mira: -.4, manoD: [120, -330], codoD: -1, manoT: [-120, -330], codoT: -1 });
      etq(800, 1000, 'SO HOT', ROJO, 70, .08); big('BOB WAS HOT', TX, 1.1, ORO); return [T('BOB', 'HOT', ROJO), T('PLAN', 'SWIM', ORO), T('RIVER', 'SEWAGE', ROJO)]; },
    bob2(t, lt, d, l) { const k = lt / d; escena0(t);
      if (k < .35) { const q = k / .35; bob(lerp(560, 600, q), SUELO + 140 - Math.sin(q * Math.PI) * 300 + q * q * 200, 2.4, { cara: 'feliz', inclina: q * 1.4, manoD: [60, -360], manoT: [-60, -360] }); return [T('BOB', 'JUMPING', ORO), T('WATER', 'BROWN', ROJO), T('PLAN', 'SWIM', ORO)]; }
      if (lt < d * .35 + .05) { sfx('rio', t, 1, 1.2); sfx('golpe', t, .8); } c.fillStyle = AGUA; c.strokeStyle = INK; c.lineWidth = 5; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .4, q = clamp((k - .35) / .15); c.beginPath(); c.ellipse(600 + Math.cos(a) * 140 * q, 1300 + Math.sin(a) * 200 * q, 22, 36, a, 0, 7); c.fill(); c.stroke(); }
      for (let i = 0; i < 4; i++) { const q = ((t * .8 + i / 4) % 1); c.fillStyle = VERDOSO + (1 - q) + ')'; c.beginPath(); c.arc(600 + Math.sin(t * 3 + i) * 30, 1330 - q * 60, 14, 0, 7); c.fill(); }
      if (k > .6) { S.fantasma(c, 600, SUELO - 200, 1.5, clamp((k - .6) / .3), t); R.sello(c, W / 2, 1730, 'RIP BOB', ROJO, (k - .62) / .12, -.06, 0, 90); }
      big('ONE STROKE', TX, 1.15, ROJO); return [T('BOB', k > .6 ? 'GHOST' : 'SINKING', k > .6 ? '#c9c4ff' : ROJO), T('STROKES', '1', ROJO), T('RIVER', 'WINS', ROJO)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); escena0(t); S.dibujar(c, 540, SUELO + 140, 2.0, { ...DIPUTADO, t, cara: 'esfuerzo', mira: 0, chistera: true, ...NARIZ });
      big('COULD YOU?', TX, 1.2, ORO); caja('COULD YOU WORK HERE? ↓'); return [T('RIVER', 'SEWAGE', ROJO), T('SMELL', 'GREAT STINK', ROJO), T('YOU', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], rio: [.5], cortinas: [.7], ley: [.6], cloacas: [.6], bob: [], bob2: [.35], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'THE GREAT STINK', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'LONDON 1858', 1, 1.0, VERDE); c.restore();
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
