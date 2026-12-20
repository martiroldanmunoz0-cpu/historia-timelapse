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
  // Short 046 · El hombre de la bandera roja (Locomotive Act 1865 → 1896) · reglas 25-30
  // escenas: gancho | gancho2 | vapor | bandera | arnold | bob | bob2 | pregunta (+ final)
  const BOB = { ...S.BOB, cuerpo: '#7a5a3a', cuello: '#e8e2d2', pantalon: true };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const CONDUCTOR = S.nuevo({ cuerpo: '#2a2a3a', cuello: '#ffffff', chistera: true, pelo: 'corto', colorPelo: '#4a3a2a', barba: '#4a3a2a', pantalon: true });
  const POLI = S.nuevo({ cuerpo: '#1a2240', cuello: '#1a2240', casco: true, pelo: 'corto', colorPelo: '#2a1a10', barba: '#2a1a10', pantalon: true });
  const MAQ = S.nuevo({ cuerpo: '#5a4a3a', cuello: '#e8e2d2', gorra: '#3a3a3a', pelo: 'corto', colorPelo: '#3a2a1a', pantalon: true });
  function campo(t, cielo = ['#9cd0f0', '#e8f4fa']) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cielo[0]); g.addColorStop(1, cielo[1]); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 3; i++) { const x = ((i * 420 + t * 20) % 1500) - 200; c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(x, 620 + i * 40, 60, 0, 7); c.arc(x + 70, 600 + i * 40, 80, 0, 7); c.arc(x + 150, 630 + i * 40, 55, 0, 7); c.fill(); }
    poly([[0, 1050], [300, 930], [600, 1010], [900, 900], [W, 960], [W, 1200], [0, 1200]], '#7ab85a', 5);
    for (let i = 0; i < 3; i++) { const x = 80 + i * 330; rect(x, 950, 150, 110, '#e8dcc0', 5); poly([[x - 15, 950], [x + 75, 880], [x + 165, 950]], '#8a5a3a', 5); rect(x + 60, 1000, 30, 60, '#5a3a2a', 4); }
    c.fillStyle = '#5a9a44'; c.fillRect(0, 1060, W, H - 1060); poly([[380, 1060], [700, 1060], [1180, H], [-100, H]], '#c8b088', 0); c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(540 + (i - 2.5) * 40, 1060); c.lineTo(540 + (i - 2.5) * 260, H); c.stroke(); } }
  function bandera(x, y, s, t, ang = -.2) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); c.fillStyle = '#6a4a2a'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-4, -200, 8, 210); c.strokeRect(-4, -200, 8, 210);
    c.fillStyle = ROJO; c.beginPath(); c.moveTo(4, -200); for (let i = 0; i <= 6; i++) c.lineTo(4 + i * 18, -200 + Math.sin(t * 9 + i) * 8); for (let i = 6; i >= 0; i--) c.lineTo(4 + i * 18, -130 + Math.sin(t * 9 + i) * 8); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function rueda(x, y, r, t, col = '#2a2a2a') { circ(x, y, r, col, 6); circ(x, y, r * .2, '#8a8a8a', 4); c.strokeStyle = '#8a8a8a'; c.lineWidth = 5; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + t * 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r * .85, y + Math.sin(a) * r * .85); c.stroke(); } }
  function vapor(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); rueda(-150, -110, 110, -t, '#3a3a3a'); poly([[-200, -330], [200, -330], [200, -150], [-200, -150]], '#2a4a3a', 6); circ(200, -240, 90, '#2a4a3a', 6);
    rect(-120, -540, 60, 210, '#1a1a1a', 6); rect(-140, -560, 100, 30, '#1a1a1a', 6); rect(-260, -420, 120, 270, '#3a5a4a', 6); rueda(170, -80, 80, -t, '#3a3a3a');
    for (let i = 0; i < 5; i++) { const q = ((t * .8 + i * .2) % 1); c.fillStyle = `rgba(80,80,90,${.6 * (1 - q)})`; c.beginPath(); c.arc(-90 - q * 160, -580 - q * 380, 40 + q * 70, 0, 7); c.fill(); } c.restore(); }
  function coche(x, y, s, t, quien = CONDUCTOR) { c.save(); c.translate(x, y); c.scale(s, s); S.dibujar(c, -20, -140, 1, { ...quien, t, cara: 'contento', manoD: [80, -40], codoD: 1 });
    rect(-150, -150, 260, 70, '#7a1a1a', 6); rect(-110, -230, 90, 90, '#5a1a1a', 5); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(80, -150); c.lineTo(120, -230); c.stroke(); rueda(-110, -60, 70, -t * 2); rueda(90, -50, 55, -t * 2); c.restore(); }
  function caballo(x, y, s, t, susto = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-susto * .5); c.fillStyle = '#7a4a2a'; c.strokeStyle = INK; c.lineWidth = 6;
    for (const lx of [-80, -50, 60, 90]) { c.beginPath(); c.moveTo(lx, -120); c.lineTo(lx + (lx > 0 ? susto * 40 : 0), 0); c.stroke(); }
    c.beginPath(); c.ellipse(0, -160, 120, 60, 0, 0, 7); c.fill(); c.stroke(); poly([[80, -190], [150, -320], [200, -300], [130, -160]], '#7a4a2a', 6); poly([[150, -320], [240, -300], [230, -260], [170, -275]], '#7a4a2a', 6);
    circ(195, -300, 7, susto > .3 ? '#fff' : INK, 3); c.fillStyle = '#3a2010'; c.beginPath(); c.moveTo(120, -300); c.lineTo(80, -190); c.lineTo(100, -195); c.closePath(); c.fill(); c.restore(); }
  const cartel = (x, y, txt, col = '#ffffff', w = 260) => { c.fillStyle = '#6a4a2a'; c.fillRect(x - 8, y, 16, 220); rect(x - w / 2, y - 120, w, 130, col, 6); c.fillStyle = INK; c.font = '900 64px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y - 52); };
  const BS = 3.1, BX = 420, BY = 1640;
  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) + 1.0]]); };

  // ---------- fotograma 0: Bob ENORME andando con su bandera roja; detrás, a dos palmos, la máquina de vapor echando humo ----------
  const ledger0 = () => [T('JOB', 'WALK', ORO), T('TOOL', 'RED FLAG', ROJO), T('BEHIND', 'ENGINE', ROJO)];
  const gancho0 = (t, k = 1) => { campo(t); vapor(780 - 30 * Math.sin(t * 2), 1500, 1.15 + .08 * clamp(t / 2.5), t);
    bob(BX, BY, BS, { cara: 'contento', mira: .4, anda: t * .9, manoD: [70, -200], codoD: -1 }); bandera(BX + 70 * BS * .62, BY - 200 * BS * .62 - 30, BS * .9, t, -.15);
    if (k != null) B('HIS JOB: WALK', '#ffffff'); etq(860, 760, 'CHUFF', '#ffffff', 60, .1); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1.1); sfx('trueno', 0, .4); } if ((t * 2) % 1 < .05) sfx('tics', t, .3); gancho0(t); return ledger0(); },
    gancho2(t, lt, d, l) { const k = lt / d; campo(t, ['#c8a878', '#f0e4c8']); bob(540, 1640, 3.4, { cara: 'orgulloso', mira: .2, manoD: [70, -200], codoD: -1 }); bandera(540 + 70 * 3.4 * .62, 1640 - 200 * 3.4 * .62 - 30, 3, t, -.15);
      R.rueda(c, 540, 620, 31, clamp(k / .4), { size: 120, etiqueta: 'YEARS', desde: lt - .4 * d }); if ((t * 10) % 1 < .12 && k < .4) sfx('tic', t, .4);
      B('WHY? HOW DID IT END?', ORO); return [T('JOB', 'FLAG MAN', ORO), T('YEARS', '1865-96', ORO), T('ENDING', '?', ROJO)]; },
    vapor(t, lt, d, l) { const k = lt / d; campo(t); vapor(820, 1520, 1.0, t); caballo(300, 1560, 1.7, t, clamp(Math.sin(t * 6) * .5 + .6)); if ((t * 2) % 1 < .06) sfx('gallina', t, .0);
      S.dibujar(c, 160, 1620, 1.6, { ...MAQ, t, cara: 'miedo', mira: .5, manoD: [90, -220], codoD: 1 }); if (k > .5) { cartel(780, 900, '2 MPH', '#ffffff'); if (k < .53) sfx('golpe', t, 1); }
      B('HORSES PANIC', ROJO); return [T('STEAM', 'ON ROADS', ORO), T('HORSES', 'PANIC', ROJO), T('LIMIT', k > .5 ? '2 MPH' : '?', ORO)]; },
    bandera(t, lt, d, l) { const k = lt / d; campo(t); vapor(900, 1380, .55, t); c.setLineDash([24, 18]); c.strokeStyle = '#ffffff'; c.lineWidth = 8; c.beginPath(); c.moveTo(780, 1330); c.lineTo(330, 1560); c.stroke(); c.setLineDash([]);
      etq(620, 1240, '~60 YARDS', ORO, 70, -.1); bob(300, 1650, 2.4, { cara: 'contento', mira: -.4, anda: t * .5, dir: -1, manoD: [70, -200], codoD: -1 }); bandera(300 - 70 * 2.4 * .62, 1650 - 200 * 2.4 * .62 - 30, 2.2, t, .15);
      if (k > .45) { R.sello(c, 760, 760, 'THE LAW', ROJO, (lt - .45 * d) / .4, .1, 0, 90); if (k < .48) sfx('golpe', t, 1); }
      B('WAVE THE FLAG', ROJO); return [T('AHEAD', '~60 YDS', ORO), T('FLAG', 'RED', ROJO), T('SPEED', '2 MPH', ORO)]; },
    arnold(t, lt, d, l) { const k = lt / d; campo(t); const x = lerp(1300, 720, ease(clamp(k / .4))); coche(x, 1560, 2.0, t); if (k < .03) sfx('whoosh', t, .7);
      S.dibujar(c, 190, 1620, 2.1, { ...POLI, t, cara: 'enfadado', mira: .6, manoD: [150, -230], codoD: 1 }); etq(230, 980, 'OI!', ROJO, 90, -.1);
      if (k > .5) { R.sello(c, 600, 1050, 'FINED · 1896', ROJO, (lt - .5 * d) / .4, -.08, 0, 80); if (k < .53) sfx('golpe', t, 1); } etq(540, 1760, 'NO MAN IN FRONT', '#ffffff', 52, 0);
      B('CARS ARRIVE', ORO); return [T('YEAR', '1896', ORO), T('CRIME', 'NO WALKER', ROJO), T('FINE', 'YES', ROJO)]; },
    bob(t, lt, d, l) { const k = lt / d; campo(t); const zz = 1 + .15 * ease(k); c.save(); c.translate(540, 1200); c.scale(zz, zz); c.translate(-540, -1200);
      bob(480, 1660, 3.4, { cara: 'feliz', mira: .3, manoD: [70, -200], codoD: -1, salto: Math.abs(Math.sin(t * 6)) * 30 }); bandera(480 + 70 * 3.4 * .62, 1660 - 200 * 3.4 * .62 - 30 - Math.abs(Math.sin(t * 6)) * 30 * 3.4, 3.1, t, -.15); c.restore();
      if (k > .3) { R.sello(c, 760, 760, 'BEST JOB EVER', VERDE, (lt - .3 * d) / .4, .12, 0, 64); if (k < .33) sfx('ding', t, .8); }
      B('BOB LOVED IT', VERDE); return [T('BOB', 'FLAG MAN', ORO), T('MOOD', 'THRILLED', VERDE), T('PAY', 'WORTH IT', ORO)]; },
    bob2(t, lt, d, l) { const k = lt / d; campo(t); cartel(860, 960, k < .25 ? '2 MPH' : '14 MPH', k < .25 ? '#ffffff' : ORO, 300); if (Math.abs(k - .25) < .015) sfx('ding', t, 1);
      const hit = .62, cx = lerp(1500, 440, clamp((k - .3) / (hit - .3))); if (k > .3) { coche(cx, 1600, 2.2, t * 3); if (k < .33) sfx('whoosh', t, .9); }
      if (k < hit) { bob(380, 1640, 2.9, { cara: k < .45 ? 'feliz' : 'sorpresa', mira: k < .45 ? -.3 : .6, anda: t * .6, manoD: [70, -200], codoD: -1 }); bandera(380 + 70 * 2.9 * .62, 1640 - 200 * 2.9 * .62 - 30, 2.6, t, -.15); }
      else { const q = clamp((k - hit) / .2); c.save(); c.translate(lerp(380, -100, q), 1640 - Math.sin(q * 3.14) * 700); c.rotate(-q * 6); bob(0, 0, 2.6, { cara: 'muerto' }); c.restore(); bandera(lerp(500, 200, q), 1500 - Math.sin(q * 3.14) * 900, 2.2, t, q * 8); }
      if (Math.abs(k - hit) < .015) { sfx('golpe', t, 1.5); sfx('rayado', t, .6); }
      if (k > .8) { const r = (k - .8) / .2; if (r < .06) sfx('campana', t, .6); ghost(380, 1450, r / .8, 1.8); R.sello(c, 640, 1100, 'RIP BOB', ROJO, r / .2, -.08, 0, 110); }
      B(k < hit ? 'NOBODY TOLD BOB' : 'BOB?', ROJO); return [T('LAW', 'SCRAPPED', VERDE), T('LIMIT', '14 MPH', ORO), T('BOB', k > .8 ? 'GHOST' : 'WALKING', k > .8 ? '#c9c4ff' : ROJO)]; },
    pregunta(t, lt, d, l) { const k = lt / d; campo(t); bandera(540, 1700, 2.4, t, .6); ghost(540, 1450, .35 + .05 * Math.sin(t * 2), 1.8);
      caja2("WOULD YOU DO BOB'S JOB? YES / NO", 1000, ORO); if (k > .4) sig('TOMORROW: BOB VS. BIG BEN'); B('YES OR NO?', '#ffffff');
      return [T('LAW', '1865-1896', ORO), T('FLAG MAN', 'GONE', ROJO), T('YOU', '?', ORO)]; },
    final(t, lt, d, l) { return ESC.pregunta(t, d, d, l); },
  };
  const GOLPES = { gancho: [0], gancho2: [.4], vapor: [.5], bandera: [.45], arnold: [.5], bob: [.3], bob2: [.62], pregunta: [] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.0; NOW = t;
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); gancho0(t, null); c.restore(); } else { c.scale(MW / W, MH / H); gancho0(t, null); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'HIS JOB:', 1, 1.1, '#ffffff'); C.grande(c, 1080, 480, 'WALK IN FRONT', 1, 1.0, ROJO); c.restore(); c.restore(); c = prev; };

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
