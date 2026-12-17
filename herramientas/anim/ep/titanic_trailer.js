// Short 043 · Tráiler del L04: despiertas en el Titanic, 17 horas antes del iceberg (14-4-1912) · sistema de ganchos 17-12-2026: Bob despertando con el iceberg por el ojo de buey en el fotograma 0.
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
  // ---------- comunes de los Shorts del sistema de ganchos (17-12-2026) ----------
  const caja2 = (txt, y = 1735, col = ORO, w = 940, sz = 46) => { const p = 1 + .04 * Math.sin(NOW * 8); c.save(); c.translate(W / 2, y); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.92)'; c.beginPath(); c.roundRect(-w / 2, -52, w, 104, 28); c.fill(); c.strokeStyle = col; c.lineWidth = 5; c.stroke(); c.fillStyle = col; c.font = `900 ${sz}px Inter`; const mw = c.measureText(txt).width; if (mw > w - 60) c.font = `900 ${Math.floor(sz * (w - 60) / mw)}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 4); c.restore(); };
  const sig = txt => { c.save(); c.font = '800 34px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(txt).width + 50; c.fillStyle = ROJO; c.beginPath(); c.roundRect(W / 2 - w / 2, 1830 - 30, w, 60, 18); c.fill(); c.fillStyle = '#fff'; c.fillText(txt, W / 2, 1832); c.restore(); };
  const cierre = (k, preg, sg) => { if (k > .45) caja2(preg); if (k > .6 && sg) sig(sg); };
  const ghost = (x, y, k, s = 1.4) => { S.fantasma(c, x, y, s, clamp(k), NOW); };
  const flecha = (x1, y1, x2, y2, col = ROJO) => { c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); const a = Math.atan2(y2 - y1, x2 - x1); c.beginPath(); c.moveTo(x2 + Math.cos(a) * 20, y2 + Math.sin(a) * 20); c.lineTo(x2 + Math.cos(a + 2.5) * 40, y2 + Math.sin(a + 2.5) * 40); c.lineTo(x2 + Math.cos(a - 2.5) * 40, y2 + Math.sin(a - 2.5) * 40); c.fill(); c.restore(); };
  const tiempoNum = (k, n) => Math.round(clamp(k) * n);
  const B = (txt, col = '#ffffff', y = TX) => C.grande(c, W, y, txt, 1, Math.min(1.05, 12.5 / Math.max(1, txt.length)), col);
  // escenas: gancho | gancho2 | simulacro | avisos | iceberg | botes | bob | bob2 (+ final)
  const CASCO = '#1a1a22', SUPER = '#f2efe6', CHIM = '#d8a040', MAR = '#1a3a5a';
  const OFICIAL = S.nuevo({ cuerpo: '#1a2238', cuello: '#f4f1ea', franja: '#c8a030', gorra: '#1a2238', pelo: 'corto', colorPelo: '#e8e8e8', barba: '#e8e8e8' });
  const RADIO = S.nuevo({ cuerpo: '#2a2a3a', cuello: '#f4f1ea', pelo: 'corto', colorPelo: '#6a4a2a' });
  const VIGIA = S.nuevo({ cuerpo: '#2a3a5a', cuello: '#e8e2d2', gorra: '#2a2a2a', pelo: 'corto', colorPelo: '#3a2a1a' });
  const PASAJ = [S.nuevo({ cuerpo: '#6a4a3a', cuello: '#e8e2d2', gorra: '#5a4a3a', pelo: 'corto', colorPelo: '#3a2a1a' }), S.nuevo({ cuerpo: '#7a3a4a', cuello: '#e8e2d2', cofia: true, pelo: 'largo', colorPelo: '#8a5a2a' })];
  const BOB = { ...S.BOB, cuerpo: '#8a7a5a', cuello: '#e8e2d2' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  function barco(x, y, s, t) { c.save(); c.translate(x, y + Math.sin(t * 1.5) * 4); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 6;
    c.fillStyle = CASCO; c.beginPath(); c.moveTo(-480, -80); c.lineTo(500, -80); c.lineTo(440, 60); c.lineTo(-450, 60); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#8a1a1a'; c.fillRect(-450, 40, 890, 20);
    c.fillStyle = SUPER; c.fillRect(-380, -150, 720, 70); c.strokeRect(-380, -150, 720, 70); c.fillStyle = '#3a4a6a'; for (let i = 0; i < 22; i++) c.fillRect(-370 + i * 32, -130, 14, 14);
    for (let i = 0; i < 4; i++) { const fx = -240 + i * 150; c.fillStyle = CHIM; c.fillRect(fx - 26, -330, 52, 180); c.strokeRect(fx - 26, -330, 52, 180); c.fillStyle = '#1a1a1a'; c.fillRect(fx - 26, -330, 52, 40); c.fillStyle = 'rgba(80,80,90,.4)'; c.beginPath(); c.arc(fx - 20 - ((t * 30) % 60), -360 - ((t * 30) % 60), 30, 0, 7); c.fill(); }
    c.fillStyle = '#f4f1ea'; for (let i = 0; i < 8; i++) { c.fillRect(-340 + i * 90, -170, 50, 18); c.strokeRect(-340 + i * 90, -170, 50, 18); } c.restore(); }
  function iceberg(x, y, s, t, brillo = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e8f4fa'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-200, 0); c.lineTo(-120, -260); c.lineTo(-40, -200); c.lineTo(30, -380); c.lineTo(120, -180); c.lineTo(210, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(150,200,230,.6)'; c.beginPath(); c.moveTo(30, -380); c.lineTo(120, -180); c.lineTo(210, 0); c.lineTo(40, 0); c.closePath(); c.fill(); if (brillo) { c.fillStyle = `rgba(255,255,255,${brillo})`; c.beginPath(); c.arc(0, -200, 260, 0, 7); c.fill(); } c.restore(); }
  function mar(y, t, noche = 0) { c.fillStyle = noche ? '#0a1a2a' : MAR; c.fillRect(0, y, W, H - y); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const x = (i * 150 + t * 60) % (W + 100) - 50; c.beginPath(); c.moveTo(x, y + 20 + i * 30); c.lineTo(x + 50, y + 20 + i * 30); c.stroke(); } }
  function cielo(noche) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, noche ? '#020814' : '#8ab8e0'); g.addColorStop(1, noche ? '#0a1a30' : '#e8f0f4'); c.fillStyle = g; c.fillRect(0, 0, W, H); if (noche) { c.fillStyle = '#fff'; for (let i = 0; i < 60; i++) c.fillRect(rnd(i) * W, rnd(i + 50) * 1100, 3, 3); } }
  function camarote(t, agua = 0) { c.fillStyle = '#c8b898'; c.fillRect(0, 0, W, H); c.fillStyle = '#a89878'; for (let x = 0; x < W; x += 90) c.fillRect(x, 0, 6, H); c.fillStyle = '#6a5a4a'; c.fillRect(0, 1400, W, H);
    c.fillStyle = '#5a3a2a'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(120, 1200, 760, 60); c.strokeRect(120, 1200, 760, 60); c.fillStyle = '#e8e2d2'; c.fillRect(140, 1150, 720, 50); c.strokeRect(140, 1150, 720, 50);
    if (agua) { c.fillStyle = `rgba(40,90,130,.75)`; c.fillRect(0, H - agua * 1200, W, agua * 1200); } }
  function ojobuey(x, y, r, t, conIce) { c.fillStyle = '#c8a030'; c.beginPath(); c.arc(x, y, r + 18, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); cielo(1); c.fillStyle = '#0a1a30'; c.fillRect(x - r, y + 20, 2 * r, r); if (conIce) iceberg(x + r - ((t * 80) % (2 * r + 200)), y + 40, .5, t, 0); c.restore(); c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); }
  function reloj(txt, y = 330, col = ROJO) { c.save(); c.font = '900 64px "DejaVu Sans Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(10,10,16,.85)'; c.beginPath(); c.roundRect(W / 2 - 220, y - 50, 440, 100, 20); c.fill(); c.fillStyle = col; c.fillText(txt, W / 2, y + 4); c.restore(); }
  const cuentaH = (h) => { const s = Math.max(0, Math.round(h * 3600)); const hh = Math.floor(s / 3600), mm = Math.floor(s / 60) % 60, ss = s % 60; return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`; };

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) - .15]]); };

  // ---------- fotograma 0: Bob se despierta en la litera; por el ojo de buey pasa un iceberg; reloj 17:00:00 ----------
  const ledger0 = () => [T('SHIP', 'TITANIC', ORO), T('ICEBERG IN', '~17 H', ROJO), T('BOB', 'WAKING UP', ORO)];
  const gancho0 = (t, k = 1) => { camarote(t); ojobuey(760, 820, 150, t, true); bob(420, 1160, 1.3, { cara: 'cansado', mira: .6, manoD: [100, -330], manoT: [-80, -300], codoD: 1, agacha: .3 });
    reloj(cuentaH(17 - t / 3600 * 60)); if (k != null) B('17 HOURS LEFT', ROJO, 470); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('campana', 0, .4); } gancho0(t); return ledger0(); },
    // el barco y la cuenta atrás
    gancho2(t, lt, d, l) { const k = lt / d; cielo(0); mar(1250, t); barco(540, 1250, 1.0, t); reloj(cuentaH(17 - k * .5)); if ((t * 2) % 1 < .06) sfx('tic', t, .6);
      B('CAN YOU SURVIVE?', '#ffffff', 470); return [T('DATE', 'APR 14 1912', ORO), T('ON BOARD', '~2,224', ORO), T('ICEBERG IN', '~17 H', ROJO)]; },
    // el simulacro de botes que nunca se hizo
    simulacro(t, lt, d, l) { const k = lt / d; c.fillStyle = '#e8e2d2'; c.fillRect(0, 0, W, H); c.fillStyle = '#a07a4a'; c.fillRect(0, 1350, W, H); c.fillStyle = '#f4f1ea'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(250, 900); c.quadraticCurveTo(540, 1080, 830, 900); c.lineTo(830, 860); c.lineTo(250, 860); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = '#5a5a5a'; c.lineWidth = 10; c.beginPath(); c.moveTo(220, 1350); c.lineTo(220, 700); c.lineTo(330, 700); c.moveTo(860, 1350); c.lineTo(860, 700); c.lineTo(750, 700); c.stroke(); S.dibujar(c, 540, 1420, 1.3, { ...OFICIAL, t, cara: 'serio', mira: 0, manoD: [140, -120], codoD: 1 });
      etq(540, 680, 'LIFEBOAT DRILL', ORO, 64, 0); if (k > .45) R.sello(c, 540, 1000, 'CANCELLED', ROJO, (k - .45) / .15, -.1, 0, 110); reloj(cuentaH(16 - k), 330, ORO); B('MORNING', '#ffffff', 470);
      return [T('DRILL', k > .45 ? 'NEVER' : 'PLANNED', k > .45 ? ROJO : ORO), T('BOATS', '20', ORO), T('TIME', 'MORNING', ORO)]; },
    // seis avisos de hielo
    avisos(t, lt, d, l) { const k = lt / d; c.fillStyle = '#4a4a5a'; c.fillRect(0, 0, W, H); c.fillStyle = '#5a3a2a'; c.fillRect(100, 1200, 880, 60); S.dibujar(c, 300, 1500, 1.3, { ...RADIO, t, cara: 'cansado', mira: .6, manoD: [150, -230 + Math.sin(t * 20) * 8], codoD: 1 });
      const n = tiempoNum(k / .7, 6); for (let i = 0; i < n; i++) { const x = 560 + (i % 3) * 140, y = 880 + Math.floor(i / 3) * 170, vuela = i === 5 && k > .8; c.save(); c.translate(x + (vuela ? (k - .8) * 2000 : 0), y); c.rotate((i - 2) * .08); c.fillStyle = '#f8f4e0'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-60, -70, 120, 140); c.strokeRect(-60, -70, 120, 140); c.fillStyle = ROJO; c.font = '900 22px Inter'; c.textAlign = 'center'; c.fillText('ICE!', 0, -30); c.restore(); }
      if ((t * 6) % 1 < .1 && k < .7) sfx('tics', t, .4); etq(540, 1700, `${n} / 6`, ORO, 90, 0); reloj(cuentaH(9 - k), 330, ORO); B('ICE WARNINGS', ROJO, 470); return [T('WARNINGS', String(n), ROJO), T('TO BRIDGE', 'NOT ALL', ROJO), T('SPEED', 'FAST', ORO)]; },
    // 23:40, iceberg a proa
    iceberg(t, lt, d, l) { const k = lt / d; cielo(1); mar(1300, t, 1); iceberg(lerp(1300, 620, ease(k)), 1300, 1.6, t); c.fillStyle = '#5a4a3a'; c.fillRect(140, 820, 30, 700); c.fillStyle = '#6a5a4a'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(80, 780, 150, 70); c.strokeRect(80, 780, 150, 70);
      S.dibujar(c, 155, 800, .9, { ...VIGIA, t, cara: 'miedo', mira: .8, manoD: [100, -260], codoD: 1 }); if (k < .1) sfx('campana', t, 1); etq(560, 700, 'ICEBERG, RIGHT AHEAD!', '#ffffff', 52, -.04); reloj('11:40 PM', 330, ROJO);
      return [T('TIME', '11:40 PM', ROJO), T('ICEBERG', 'AHEAD', ROJO), T('TURN', 'TOO LATE', ROJO)]; },
    // botes para la mitad
    botes(t, lt, d, l) { const k = lt / d; c.fillStyle = '#0a1a30'; c.fillRect(0, 0, W, H); const p = ease(clamp(k / .6));
      c.fillStyle = '#3a3a4a'; c.fillRect(140, 900, 800, 120); c.fillStyle = VERDE; c.fillRect(140, 900, 800 * .53 * p, 120); c.strokeStyle = '#fff'; c.lineWidth = 5; c.strokeRect(140, 900, 800, 120);
      etq(540, 820, 'SEATS IN LIFEBOATS', '#ffffff', 50, 0); etq(140 + 800 * .53 * p, 1100, `~${fmt(1178 * p)}`, VERDE, 60, 0); etq(940, 1100, '~2,224', ROJO, 60, 0); if (k > .6) R.sello(c, 540, 1300, 'ONLY HALF', ROJO, (k - .6) / .15, -.08, 0, 110);
      reloj(cuentaH(2 + 40 / 60 - k * .1), 330, ROJO); return [T('SEATS', '~1,178', VERDE), T('PEOPLE', '~2,224', ROJO), T('TIME LEFT', '~2:40', ROJO)]; },
    // Bob dormido en tercera; el agua entra
    bob(t, lt, d, l) { const k = lt / d; camarote(t, .08 * k); bob(500, 1160, 1.3, { cara: 'cansado', inclina: -1.45, manoD: [60, -200], codoD: 1 }); for (let i = 0; i < 3; i++) etq(720 + i * 60, 900 - i * 70 - ((t * 40) % 40), 'Z', '#ffffff', 50 + i * 14, 0);
      reloj(cuentaH(2.5 - k * .2), 330, ROJO); B('THIRD CLASS', ORO, 470); return [T('BOB', 'ASLEEP', ORO), T('DECK', 'BELOW', ROJO), T('WATER', 'RISING', ROJO)]; },
    // spoiler: Bob no lo cuenta; episodio completo
    bob2(t, lt, d, l) { const k = lt / d; camarote(t, clamp(.08 + k * 1.2)); if (k < .4) bob(500, 1160 - k * 300, 1.3, { cara: 'miedo', manoD: [100, -300], manoT: [-100, -300] }); if (k < .1) sfx('rio', t, .9);
      if (k > .4) { const r = (k - .4) / .6; if (r < .04) sfx('campana', t, .6); ghost(540, 1100, r / .7); R.sello(c, 540, 1000, 'SPOILER', ROJO, r / .15, -.08, 0, 110); }
      if (k > .5) { c.fillStyle = ROJO; c.beginPath(); c.roundRect(140, 1640, 800, 120, 28); c.fill(); c.fillStyle = '#fff'; c.font = '900 52px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('▶ FULL EPISODE (LINK ABOVE)', 540, 1702); }
      reloj(cuentaH(Math.max(0, 1 - k)), 330, ROJO); B('HOW?', ORO, 470); return [T('BOB', k > .4 ? 'GHOST' : 'AWAKE', k > .4 ? '#c9c4ff' : ROJO), T('HOW', 'FULL EP', ORO), T('LINK', 'ABOVE', ORO)]; },
    final(t, lt, d, l) { return ESC.bob2(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [], simulacro: [.45], avisos: [], iceberg: [0], botes: [.6], bob: [], bob2: [.4] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 470, '17 HOURS', 1, 1.1, '#ffffff'); C.grande(c, 1080, 620, 'TO LIVE', 1, 1.1, ROJO); c.restore();
    c.restore(); c = prev; };

  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => gancho0(tf)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); } gancho0(tf); return ledger0(); }
  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    NOW = t; const L = TL.lineas; let i = 0; for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx) * (1 + .06 * clamp(lt / d)); c.save(); if (z > 1.001) { c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45); }
    const v0 = L[L.length - 1].fin + .35;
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
