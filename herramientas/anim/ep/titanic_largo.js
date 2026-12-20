// Largo L04 · Serie "Bob wakes up in…" · Episodio 3: Titanic, 14-15 de abril de 1912. 16:9, 1920x1080.
// Bob vive el último día del Titanic hora a hora (06:40 → 02:20). Escenas ORIGINALES de este episodio.
// El Ledger lleva la HORA y la cuenta atrás hasta el iceberg (23:40) y luego hasta el hundimiento (02:20).
(function () {
  const cv = document.getElementById('c'), W = cv.width, H = cv.height, S = Stickman, C = Capa, R = Recompensas;
  const c0 = cv.getContext('2d'); let c = c0;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', ORO = R.ORO, ROJO = R.ROJO, VERDE = R.VERDE, G = 880;
  const CASCO = '#16161c', BLANCO = '#efe9dc', CHIM = '#d9952a', ACERO = '#cfc6b0', MADERA = '#8a5a34', HIELO = '#eaf6fb';
  let TXT = null; const grande = (txt, y = 290, sc = 1, col = ORO, a = 1) => (y = Math.max(y, 290), TXT) ? TXT.push([txt, y, sc, col, a]) : C.grande(c, W, y, txt, a, sc * .8, col);
  const etq = (x, y, txt, col = '#fff', sz = 44, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.font = `900 ${sz}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = sz / 5; c.strokeStyle = INK; c.strokeText(txt, 0, 0); c.fillStyle = col; c.fillText(txt, 0, 0); c.restore(); };
  const rueda = (x, y, v, k, o) => R.rueda(c, x, y, v, k, o);

  // ---------- reparto (Titanic, 1912) ----------
  const BOB = { ...S.BOB, cuerpo: '#6a5440', cuello: '#d8cfc0', cinto: '#3a2a1a', pantalon: '#4a3a2a' };
  const PJ = {
    PHILLIPS: { nombre: 'JACK PHILLIPS · RADIO OPERATOR', color: '#9ad0ff', ropa: S.nuevo({ cuerpo: '#1f2a44', cuello: '#efe9dc', pelo: 'lado', colorPelo: '#4a2a14', gorra: '#1f2a44' }) },
    FLEET: { nombre: 'FREDERICK FLEET · LOOKOUT', color: '#ffd28a', ropa: S.nuevo({ cuerpo: '#2a3550', cuello: '#2a3550', pelo: 'corto', colorPelo: '#2a1a10', gorra: '#2a3550' }) },
  };
  const PHI = PJ.PHILLIPS.ropa, FLE = PJ.FLEET.ropa;
  const BRIDE = S.nuevo({ cuerpo: '#1f2a44', cuello: '#efe9dc', pelo: 'despeinado', colorPelo: '#8a5a2a' });
  const CAPI = S.nuevo({ cuerpo: '#1a2238', cuello: '#efe9dc', pelo: 'corto', colorPelo: '#ddd', barba: '#eeeeee', gorra: '#1a2238', franja: ORO });
  const ISMAY = S.nuevo({ cuerpo: '#2a2a2e', cuello: '#efe9dc', pelo: 'lado', colorPelo: '#1a1a1a', barba: '#1a1a1a', chistera: true });
  const ANDREWS = S.nuevo({ cuerpo: '#4a4a52', cuello: '#efe9dc', pelo: 'lado', colorPelo: '#3a2414' });
  const OFICIAL = S.nuevo({ cuerpo: '#1a2238', cuello: '#efe9dc', pelo: 'corto', colorPelo: '#6b3e1f', gorra: '#1a2238' });
  const EVANS = S.nuevo({ cuerpo: '#3a3a44', cuello: '#efe9dc', pelo: 'despeinado', colorPelo: '#2a1a10' });
  const JOUGHIN = S.nuevo({ cuerpo: '#f2f0ea', cuello: '#f2f0ea', pelo: 'calvo', barba: '#7a4a2a', gorro: '#ffffff' });
  const RICOS = [0, 1, 2].map(i => S.nuevo({ cuerpo: ['#1a1a1e', '#7a2a4a', '#2a3a2a'][i], cuello: '#efe9dc', pelo: ['lado', 'mono', 'corto'][i], colorPelo: ['#1a1a1a', '#6b3e1f', '#777'][i], chistera: i !== 1 }));
  const GENTE = [0, 1, 2, 3, 4].map(i => S.nuevo({ cuerpo: ['#5a6a4a', '#7a4a3a', '#4a5a7a', '#8a7a5a', '#6a3a5a'][i], cuello: '#d8cfc0', pelo: ['corto', 'mono', 'lado', 'despeinado', 'mono'][i], colorPelo: ['#3a2414', '#c98a3a', '#1a1a1a', '#6b3e1f', '#2a1a10'][i], gorra: i === 0 ? '#4a4a40' : i === 3 ? '#3a3a3a' : undefined }));
  const FOGON = [0, 1].map(i => S.nuevo({ cuerpo: '#2a2420', cuello: '#2a2420', pelo: 'corto', colorPelo: '#1a1a1a', manchas: true }));
  const MUSICOS = [0, 1, 2, 3].map(i => S.nuevo({ cuerpo: '#111118', cuello: '#efe9dc', pelo: ['lado', 'corto', 'lado', 'despeinado'][i], colorPelo: ['#1a1a1a', '#6b3e1f', '#3a2414', '#888'][i] }));

  // ---------- sonido ----------
  let TL = null, NOW = 0; const SFX = [], vistos = new Set(); window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  const ini = l => l.inicio - .05, esc = n => TL.lineas.find(l => l.escena === n);
  window.setTimeline = tl => { TL = tl;
    R.musica(sfx, [[0, ini(esc('vigias')) - .3], [ini(esc('medianoche')), ini(esc('bob2'))], [ini(esc('cierre')) + 1, tl.total + .2]], .3);
    sfx('rio', ini(esc('titulo')), .16, ini(esc('vigias')) - ini(esc('titulo')));
    sfx('temblor', ini(esc('ruido')), .3, ini(esc('barco')) - ini(esc('ruido')));
    sfx('gritos', ini(esc('musica')), .35, ini(esc('hunde')) - ini(esc('musica'))); sfx('derrumbe', ini(esc('rompe')) + 1.2, .9, 3); };
  const T = (k, v, color) => ({ k, v, color });
  const hhmm = m => { m = ((Math.floor(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const ICE = 23 * 60 + 40, FIN = 1440 + 140;
  const reloj = (min, extra) => { const f = [T('TITANIC 1912', min >= 1440 ? 'APR 15' : 'APR 14'), T('TIME', hhmm(min), '#ffffff')];
    f.push(min < ICE ? T('ICEBERG IN', hhmm(ICE - min), ROJO) : min < FIN ? T('SINKS IN', hhmm(FIN - min), ROJO) : T('TITANIC', 'SUNK', ROJO)); if (extra) f.push(extra); return f; };

  // ---------- piezas de dibujo ----------
  function cielo(o = {}) { const g = c.createLinearGradient(0, 0, 0, G);
    const [a, b] = o.noche ? ['#05070f', '#141c30'] : o.alba ? ['#2a3a5a', '#f0b08a'] : o.tarde ? ['#5a7ab0', '#ffd8a0'] : ['#7fb8ea', '#e8f0f2'];
    g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (o.noche) for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(255,255,255,${.3 + .6 * rnd(i) * (.7 + .3 * Math.sin(NOW * 2 + i))})`; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * 640, 2, 2); } }
  function mar(y, t, o = {}) { const g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, o.noche ? '#0a1424' : '#2a5a8a'); g.addColorStop(1, o.noche ? '#02050c' : '#123456'); c.fillStyle = g; c.fillRect(0, y, W, H - y);
    if (o.calma) { for (let i = 0; i < 50; i++) { c.fillStyle = `rgba(255,255,255,${.15 * rnd(i)})`; c.fillRect(rnd(i + 3) * W, y + 8 + rnd(i + 4) * (H - y), 2, 2); } return; }
    c.strokeStyle = o.noche ? 'rgba(255,255,255,.12)' : 'rgba(255,255,255,.35)'; c.lineWidth = 3; for (let i = 0; i < 16; i++) { const xx = ((i * 230 + t * 50 * (1 + i % 3)) % (W + 200)) - 100, yy = y + 20 + (i % 5) * 34; c.beginPath(); c.moveTo(xx, yy); c.quadraticCurveTo(xx + 30, yy - 8, xx + 60, yy); c.stroke(); } }
  // Transatlántico de 4 chimeneas visto de lado (proa a la derecha). (x, y) = centro en la línea de flotación.
  function titanic(x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.rotate(o.ang || 0); c.scale(s, s);
    if (o.clip) { c.beginPath(); c.rect(o.clip[0], -800, o.clip[1] - o.clip[0], 1600); c.clip(); }
    // humo
    if (o.humo !== false) for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) { const f = ((t * .4 + j / 6) % 1); c.fillStyle = `rgba(${o.noche ? '60,60,70' : '90,90,96'},${.5 * (1 - f)})`; c.beginPath(); c.arc(-330 + i * 190 - f * 260, -360 - f * 120, 20 + f * 40, 0, 7); c.fill(); }
    // mástiles y cables
    c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(470, -150); c.lineTo(440, -470); c.moveTo(-560, -140); c.lineTo(-590, -440); c.stroke();
    c.lineWidth = 1.5; c.beginPath(); c.moveTo(440, -470); c.lineTo(-590, -440); c.moveTo(440, -470); c.lineTo(690, -150); c.moveTo(-590, -440); c.lineTo(-690, -150); c.stroke();
    // casco
    c.fillStyle = CASCO; c.beginPath(); c.moveTo(-700, -170); c.lineTo(690, -170); c.lineTo(705, -150); c.lineTo(650, 60); c.lineTo(-640, 60); c.quadraticCurveTo(-700, 0, -715, -150); c.closePath(); c.fill();
    c.fillStyle = '#8a2a22'; c.beginPath(); c.moveTo(-660, 20); c.lineTo(660, 20); c.lineTo(650, 60); c.lineTo(-640, 60); c.fill();
    c.fillStyle = BLANCO; c.fillRect(-690, -172, 1380, 14);
    // ojos de buey
    for (let r = 0; r < 3; r++) for (let i = 0; i < 52; i++) { const xx = -640 + i * 25, yy = -130 + r * 40; c.fillStyle = o.noche && !o.apagado ? (rnd(i * 3 + r) > .2 ? '#ffd98a' : '#333') : '#2c2c34'; if (!(o.noche && !o.apagado)) c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.arc(xx, yy, 4, 0, 7); c.fill(); }
    // superestructura
    c.fillStyle = BLANCO; c.fillRect(-520, -230, 900, 60); c.fillRect(-420, -270, 720, 42); c.fillStyle = '#d8d0c0'; c.fillRect(250, -300, 110, 32);
    c.fillStyle = o.noche && !o.apagado ? '#ffd98a' : '#3a3a44'; for (let i = 0; i < 34; i++) c.fillRect(-505 + i * 26, -212, 14, 18); for (let i = 0; i < 26; i++) c.fillRect(-405 + i * 27, -258, 12, 14);
    // botes salvavidas
    c.fillStyle = '#f6f2ea'; c.strokeStyle = INK; c.lineWidth = 2; for (let i = 0; i < 8; i++) { if (o.sinBotes && i < o.sinBotes) continue; const xx = i < 4 ? 120 + i * 60 : -400 + (i - 4) * 60; c.beginPath(); c.ellipse(xx, -282, 24, 8, 0, 0, 7); c.fill(); c.stroke(); }
    // chimeneas (inclinadas hacia atrás)
    for (let i = 0; i < 4; i++) { const xx = 210 - i * 190; c.fillStyle = CHIM; c.beginPath(); c.moveTo(xx - 32, -270); c.lineTo(xx + 32, -270); c.lineTo(xx + 12, -440); c.lineTo(xx - 52, -440); c.closePath(); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.moveTo(xx - 28, -400); c.lineTo(xx + 17, -400); c.lineTo(xx + 12, -440); c.lineTo(xx - 52, -440); c.closePath(); c.fill(); }
    if (o.rotura) { c.strokeStyle = '#ffd98a'; c.lineWidth = 6; c.beginPath(); c.moveTo(-60, -300); for (let k = 0; k < 8; k++) c.lineTo(-60 + (k % 2 ? 14 : -14), -300 + k * 45); c.stroke(); }
    c.restore(); }
  function iceberg(x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); const pts = [[-260, 0], [-210, -140], [-150, -180], [-90, -330], [-20, -260], [40, -390], [110, -250], [180, -200], [260, 0]];
    c.fillStyle = o.noche ? '#1c2634' : HIELO; c.beginPath(); pts.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath(); c.fill(); c.strokeStyle = o.noche ? 'rgba(150,180,210,.35)' : '#9cc8dc'; c.lineWidth = 5; c.stroke();
    if (!o.noche) { c.fillStyle = '#bfe0ee'; c.beginPath(); c.moveTo(40, -390); c.lineTo(110, -250); c.lineTo(180, -200); c.lineTo(260, 0); c.lineTo(60, 0); c.closePath(); c.fill(); }
    if (o.espuma) { c.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 14; i++) { c.beginPath(); c.ellipse(-260 + i * 40, 4, 30, 9, 0, 0, 7); c.fill(); } }
    if (o.bajo) { c.fillStyle = 'rgba(160,210,230,.25)'; c.beginPath(); c.moveTo(-300, 0); c.lineTo(320, 0); c.lineTo(200, 600); c.lineTo(-240, 560); c.fill(); }
    c.restore(); }
  function remaches(x0, y0, w, h, p = 60) { c.fillStyle = 'rgba(0,0,0,.18)'; for (let x = x0 + 20; x < x0 + w; x += p) for (let y = y0 + 20; y < y0 + h; y += p) { c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); } }
  function ojoBuey(x, y, r, fn) { c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); fn(); c.restore(); c.strokeStyle = '#8a7a50'; c.lineWidth = r * .18; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); }
  function camarote(t, o = {}) { c.fillStyle = ACERO; c.fillRect(0, 0, W, G); remaches(0, 0, W, G, 70); c.fillStyle = '#6a5a48'; c.fillRect(0, G, W, H - G);
    c.fillStyle = MADERA; c.strokeStyle = INK; c.lineWidth = 5;
    for (const bx of [80, 1340]) { c.fillRect(bx, 380, 500, 26); c.strokeRect(bx, 380, 500, 26); c.fillRect(bx, 720, 500, 26); c.strokeRect(bx, 720, 500, 26); c.fillRect(bx + (bx < 900 ? 0 : 474), 300, 26, G - 300);
      c.fillStyle = '#e8e2d2'; c.fillRect(bx + 30, 350, 440, 30); c.fillRect(bx + 30, 690, 440, 30); c.fillStyle = MADERA; }
    if (o.vecinos) { S.dibujar(c, 300, 350, .8, { ...GENTE[1], t: 0, cara: 'cansado', agacha: .9, inclina: 1.45 }); S.dibujar(c, 1600, 350, .8, { ...GENTE[3], t: 0, cara: 'cansado', agacha: .9, inclina: -1.45, dir: -1 }); S.dibujar(c, 1580, 690, .8, { ...GENTE[0], t: 0, cara: 'cansado', agacha: .9, inclina: -1.45, dir: -1 }); }
    ojoBuey(960, 560, 130, o.ventana || (() => { cielo({ alba: true }); mar(600, t); })); }
  function litera(x, y, t, cara = 'neutral', dormido) { S.dibujar(c, x, y, .95, { ...BOB, t, cara: dormido ? 'cansado' : cara, agacha: .9, inclina: 1.45, parpadeo: dormido ? 1 : 0 }); c.fillStyle = '#7a8a9a'; c.fillRect(x - 40, y - 60, 220, 46); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x - 40, y - 60, 220, 46);
    if (dormido) for (let i = 0; i < 3; i++) { const f = (t * .6 + i / 3) % 1; etq(x - 120 + f * 60, y - 200 - f * 120, 'z', '#fff', 30 + f * 30); } }
  function bote(x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#f6f2ea'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-160, -40); c.lineTo(160, -40); c.quadraticCurveTo(150, 30, 100, 40); c.lineTo(-100, 40); c.quadraticCurveTo(-150, 30, -160, -40); c.fill(); c.stroke(); c.fillStyle = MADERA; c.fillRect(-160, -46, 320, 10);
    if (o.gente) for (let i = 0; i < o.gente; i++) { c.fillStyle = ['#5a6a4a', '#7a2a4a', '#1a1a1e', '#8a7a5a'][i % 4]; c.beginPath(); c.arc(-130 + (i % 9) * 32, -56 - Math.floor(i / 9) * 22, 12, 0, 7); c.fill(); }
    if (o.num) etq(0, 0, o.num, INK, 34); c.restore(); }
  function cubierta(t, o = {}) { cielo({ noche: o.noche !== false, tarde: o.tarde }); if (o.mar !== false) mar(620, t, { noche: o.noche !== false, calma: o.calma });
    c.fillStyle = '#c8a878'; c.fillRect(0, G - 20, W, H - G + 20); c.strokeStyle = 'rgba(80,50,20,.35)'; c.lineWidth = 2; for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x, G - 20); c.lineTo(x, H); c.stroke(); }
    c.fillStyle = BLANCO; c.fillRect(0, G - 110, W, 10); for (let x = 0; x < W; x += 40) c.fillRect(x, G - 110, 6, 90); }
  function farola(x, y) { c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); const g = c.createRadialGradient(x, y, 5, x, y, 160); g.addColorStop(0, 'rgba(255,217,138,.35)'); g.addColorStop(1, 'rgba(255,217,138,0)'); c.fillStyle = g; c.fillRect(x - 160, y - 160, 320, 320); }
  function papel(x, y, s, txt, rot = 0, col = '#f4ecd2') { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-90, -60, 180, 120); c.strokeRect(-90, -60, 180, 120);
    c.fillStyle = INK; c.font = '800 20px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; String(txt).split('\n').forEach((s2, i, a) => c.fillText(s2, 0, (i - (a.length - 1) / 2) * 26)); c.restore(); }
  function radioSala(t, o = {}) { c.fillStyle = '#b8ac90'; c.fillRect(0, 0, W, G); remaches(0, 0, W, G, 90); c.fillStyle = '#5a4a3a'; c.fillRect(0, G, W, H - G);
    c.fillStyle = MADERA; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(300, 620, 1300, 40); c.strokeRect(300, 620, 1300, 40); c.fillRect(340, 660, 30, 220); c.fillRect(1530, 660, 30, 220);
    c.fillStyle = '#3a3a40'; c.fillRect(520, 420, 420, 200); c.strokeRect(520, 420, 420, 200); for (let i = 0; i < 6; i++) { c.fillStyle = '#c9a46a'; c.beginPath(); c.arc(570 + i * 64, 480, 16, 0, 7); c.fill(); }
    const ch = (Math.sin(t * 23) > .3); if (ch && o.chispa !== false) { c.strokeStyle = '#9ad0ff'; c.lineWidth = 4; c.beginPath(); c.moveTo(700, 560); for (let i = 0; i < 5; i++) c.lineTo(720 + i * 20, 540 + (i % 2 ? 20 : -10)); c.stroke(); }
    c.fillStyle = '#f4ecd2'; const n = o.pila == null ? 10 : o.pila; for (let i = 0; i < n; i++) { c.save(); c.translate(1260 + (rnd(i) - .5) * 30, 600 - i * 12); c.rotate((rnd(i + 3) - .5) * .2); c.fillRect(-90, -6, 180, 12); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(-90, -6, 180, 12); c.restore(); } }
  function ondas(x, y, t, col = '#9ad0ff', n = 4) { c.strokeStyle = col; c.lineWidth = 5; for (let i = 0; i < n; i++) { const f = (t * .8 + i / n) % 1; c.globalAlpha = 1 - f; c.beginPath(); c.arc(x, y, 30 + f * 220, -1.1, -.4); c.stroke(); c.beginPath(); c.arc(x, y, 30 + f * 220, Math.PI + .4, Math.PI + 1.1); c.stroke(); } c.globalAlpha = 1; }
  function cofa(x, y, t, o = {}) { c.strokeStyle = INK; c.fillStyle = '#5a4030'; c.lineWidth = 8; c.beginPath(); c.moveTo(x, H); c.lineTo(x, y - 40); c.stroke();
    c.beginPath(); c.moveTo(x - 150, y); c.lineTo(x + 150, y); c.lineTo(x + 130, y + 120); c.lineTo(x - 130, y + 120); c.closePath(); c.fill(); c.stroke();
    S.dibujar(c, x - 60, y + 40, .75, { ...FLE, t, cara: o.cara || 'serio', mira: 1, manoD: o.mano || [60, -60], codoD: 1 }); S.dibujar(c, x + 60, y + 40, .75, { ...GENTE[2], gorra: '#2a3550', cuerpo: '#2a3550', t, cara: o.cara || 'serio', mira: 1, dir: 1 });
    c.fillStyle = '#c9a46a'; c.beginPath(); c.arc(x + 160, y - 20, 22, Math.PI, 0); c.lineTo(x + 182, y + 10); c.lineTo(x + 138, y + 10); c.fill(); c.stroke(); }
  function mapa(t, k) { c.fillStyle = '#1a3a5a'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 2; for (let x = 0; x < W; x += 120) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 120) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.fillStyle = '#6a8a5a'; c.beginPath(); c.moveTo(0, 220); c.quadraticCurveTo(260, 300, 320, 520); c.quadraticCurveTo(300, 760, 180, H); c.lineTo(0, H); c.fill(); etq(150, 420, 'AMERICA', '#fff', 34);
    c.beginPath(); c.moveTo(W, 200); c.quadraticCurveTo(1720, 300, 1760, 460); c.quadraticCurveTo(1800, 560, W, 600); c.fill(); etq(1820, 340, 'ENGLAND', '#fff', 30); }
  function personas(x, y, n, t, sp = 1, sc = .55, caras = 'miedo') { for (let i = 0; i < n; i++) S.dibujar(c, x + i * 120 * sc / .55, y, sc, { ...GENTE[i % 5], t: t + i, anda: sp ? t * sp + i : undefined, cara: caras, manoD: [60, -200], codoD: -1 }); }
  function violin(x, y, s = 1) { c.save(); c.translate(x, y); c.rotate(-.5); c.scale(s, s); c.fillStyle = '#8a4a1a'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 18, 30, 0, 0, 7); c.fill(); c.stroke(); c.fillRect(-4, -70, 8, 44); c.restore(); }
  function silla(x, y, rot = 0, s = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.strokeStyle = MADERA; c.lineWidth = 10; c.beginPath(); c.moveTo(-60, 30); c.lineTo(40, -40); c.moveTo(-60, -20); c.lineTo(60, 30); c.moveTo(-20, 0); c.lineTo(70, 0); c.stroke(); c.restore(); }
  // popa vertical (mitad trasera tras partirse): base en (x, y), alto h; devuelve el punto más alto
  function popa(x, y, h, ang = .08) { c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = CASCO; c.beginPath(); c.moveTo(-150, 0); c.lineTo(-150, -h + 60); c.quadraticCurveTo(-150, -h, -60, -h); c.lineTo(150, -h); c.lineTo(150, 0); c.closePath(); c.fill();
    c.fillStyle = '#8a2a22'; c.fillRect(110, -h, 40, h); c.fillStyle = BLANCO; c.fillRect(-150, -h, 18, h); c.fillStyle = '#2c2c34'; for (let i = 0; i < 14; i++) for (let r = 0; r < 3; r++) { c.beginPath(); c.arc(-90 + r * 60, -60 - i * (h - 120) / 14, 6, 0, 7); c.fill(); }
    c.fillStyle = '#b8a070'; c.beginPath(); c.arc(170, -h + 80, 36, 0, 7); c.fill(); c.fillRect(150, -h + 120, 40, 90); c.restore(); return [x + Math.sin(ang) * h - 60, y - Math.cos(ang) * h]; }
  function barcoSimple(x, y, s, col = '#c9282d', o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = CASCO; c.beginPath(); c.moveTo(-300, -70); c.lineTo(310, -70); c.lineTo(270, 30); c.lineTo(-270, 30); c.closePath(); c.fill();
    c.fillStyle = BLANCO; c.fillRect(-150, -120, 260, 50); c.fillStyle = col; c.fillRect(-30, -230, 60, 110); c.fillStyle = '#111'; c.fillRect(-30, -230, 60, 26); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-230, -70); c.lineTo(-230, -260); c.moveTo(220, -70); c.lineTo(220, -260); c.stroke();
    if (o.luces) { c.fillStyle = '#ffd98a'; for (let i = 0; i < 12; i++) c.fillRect(-240 + i * 40, -45, 10, 8); } c.restore(); }
  function bob(x, y, s, o = {}) { S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o }); }
  function barra(x, y, w, h, k, col, lab) { c.fillStyle = 'rgba(16,15,22,.85)'; c.fillRect(x, y, w, h); c.fillStyle = col; c.fillRect(x + 6, y + 6, (w - 12) * clamp(k), h - 12); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(x, y, w, h); if (lab) etq(x + w / 2, y + h / 2, lab, '#fff', h * .45); }
  function termometro(x, y, v, k) { const ht = 360; c.fillStyle = '#efe9dc'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(x - 26, y - ht, 52, ht, 26); c.fill(); c.stroke(); c.beginPath(); c.arc(x, y + 20, 44, 0, 7); c.fillStyle = ROJO; c.fill(); c.stroke();
    const f = clamp(v); c.fillStyle = ROJO; c.fillRect(x - 12, y - ht * f + 20, 24, ht * f); }

  // ---------- escenas ----------
  const ESC = {
    gancho(t, lt, d, l) { const k = lt / d; camarote(t, { vecinos: true, ventana: () => { cielo({ alba: true }); mar(600, t); iceberg(1000 - k * 60, 610, .22); } });
      litera(200, 705, t, k < .35 ? 'cansado' : 'sorpresa'); if (k > .35) { c.strokeStyle = ROJO; c.lineWidth = 8; c.beginPath(); c.arc(1000 - k * 60, 570, 50, 0, 7); c.stroke(); }
      grande('17 HOURS LEFT', 290, 1.15, ROJO); return reloj(400); },
    gancho2(t, lt, d, l) { const k = lt / d; cielo({ noche: true }); titanic(900, 860, .8, t, { noche: true, ang: .12 * ease(k), apagado: k > .7, humo: false }); mar(800, t, { noche: true, calma: true });
      rueda(W / 2, 450, 1500, clamp(k / .7), { prefijo: '>', etiqueta: 'DEAD BY MORNING', size: 100 }); return reloj(1440 + 140, T('DEAD', '>1,500', ROJO)); },
    regla(t, lt, d, l) { const k = lt / d; cielo({ tarde: true }); mar(620, t); titanic(1200, 700, .7, t); bob(500, G + 10, 1.4, { cara: 'feliz', manoD: [120, -260], codoD: -1, salto: Math.abs(Math.sin(t * 5)) * .2 });
      if (k > .6) R.sello(c, 560, 400, 'BOB NEVER SURVIVES', ROJO, (k - .6) / .15, -.08, 0, 56); grande('THE RULE', 290, .9, '#fff'); return reloj(400); },
    titulo(t, lt, d, l) { const k = lt / d; cielo(); mar(640, t); titanic(lerp(700, 1100, k), 700, .95, t);
      grande('BOB WAKES UP ON THE TITANIC', 330, 1, ORO); etq(W / 2, 450, 'APRIL 14, 1912 · NORTH ATLANTIC', '#fff', 44); return reloj(400); },
    despierta(t, lt, d, l) { const k = lt / d; camarote(t, { vecinos: true }); litera(200, 705, t, k < .5 ? 'cansado' : 'sorpresa', k < .3);
      etq(960, 470, '3RD CLASS · DECK F', '#fff', 40); grande('6:40 A.M.', 290, 1, '#fff'); return reloj(400, T('CABIN', '4 PEOPLE')); },
    ruido(t, lt, d, l) { c.fillStyle = '#2a1a14'; c.fillRect(0, 0, W, H); remaches(0, 0, W, G, 80); c.fillStyle = '#1a1210'; c.fillRect(0, G, W, H - G);
      for (let i = 0; i < 4; i++) { const x = 220 + i * 420; c.fillStyle = '#4a3a30'; c.fillRect(x, 380, 300, G - 380); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(x, 380, 300, G - 380); const fl = .6 + .4 * Math.sin(t * 9 + i * 2); c.fillStyle = `rgba(255,${120 + 60 * fl},40,1)`; c.beginPath(); c.arc(x + 150, 700, 70, Math.PI, 0); c.fillRect(x + 80, 700, 140, 60); c.fill(); }
      for (let i = 0; i < 2; i++) { const sw = Math.sin(t * 4 + i * 2); S.dibujar(c, 420 + i * 840, G + 10, 1.1, { ...FOGON[i], t, cara: 'esfuerzo', inclina: .25 + .15 * sw, manoD: [120 + 40 * sw, -130], manoT: [60 + 40 * sw, -150], codoD: 1 }); }
      c.save(); c.translate(W / 2 + Math.sin(t * 30) * 3, 0); grande('COAL · 24/7', 290, .9, ORO); c.restore(); etq(W / 2, 420, 'BOILER ROOM · RIGHT UNDER BOB', '#fff', 40); return reloj(410, T('BOILERS', '29')); },
    barco(t, lt, d, l) { const k = lt / d; cielo(); mar(700, t); titanic(W / 2, 760, 1.05, t);
      const a = clamp(k / .5); c.strokeStyle = ORO; c.lineWidth = 6; c.beginPath(); c.moveTo(225, 870); c.lineTo(225 + 1470 * a, 870); c.stroke(); if (a > .95) etq(W / 2, 820, '~269 METERS', ORO, 50);
      if (k > .5) { c.fillStyle = ORO; c.fillRect(1780, 290, 8, 470); etq(1785, 260, '~11 FLOORS', ORO, 40); } return reloj(415, T('LENGTH', '~269 M')); },
    pasajeros(t, lt, d, l) { const k = lt / d; c.fillStyle = '#16161c'; c.fillRect(0, 0, W, H); // corte transversal por clases
      const fil = [['1ST CLASS', '#c9a46a', '~324'], ['2ND CLASS', '#8aa0b8', '~284'], ['3RD CLASS', '#6a5440', '~709'], ['CREW', '#5a3a30', '~900']];
      fil.forEach(([n, col, v], i) => { const y = 250 + i * 140; c.fillStyle = col; c.fillRect(260, y, 1400, 125); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(260, y, 1400, 130); etq(420, y + 65, n, '#fff', 40); etq(1500, y + 65, v, '#fff', 46);
        if (i === 0) for (let j = 0; j < 3; j++) S.dibujar(c, 800 + j * 160, y + 128, .42, { ...RICOS[j], t, cara: 'orgulloso' }); if (i === 2) bob(1000, y + 128, .42, { cara: 'contento' }); });
      etq(W / 2, 850, '~2,224 ON BOARD · DAY 5: ENGLAND → NEW YORK', ORO, 40); return reloj(420, T('ON BOARD', '~2,224')); },
    bano(t, lt, d, l) { const k = lt / d; c.fillStyle = '#e8e2d2'; c.fillRect(0, 0, W, H); c.fillStyle = '#7a8a8a'; c.fillRect(0, G, W, H - G);
      for (let i = 0; i < 2; i++) { const x = 760 + i * 420; c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.roundRect(x - 150, G - 150, 300, 130, 40); c.fill(); c.stroke(); c.fillStyle = '#9ad0ff'; c.fillRect(x - 130, G - 140, 260, 30); }
      const n = Math.floor(clamp(k / .6) * 40); for (let i = 0; i < n; i++) S.dibujar(c, 80 + (i % 20) * 40, G + 20 - Math.floor(i / 20) * 40, .35, { ...GENTE[i % 5], t: t + i, cara: 'cansado' });
      rueda(1500, 420, 2, k > .55 ? 1 : 0, { etiqueta: 'BATHTUBS', size: 100 }); rueda(500, 420, 700, clamp(k / .5), { prefijo: '~', etiqueta: '3RD CLASS PASSENGERS', size: 100 }); return reloj(430, T('BATHTUBS', '2', ROJO)); },
    bano2(t, lt, d, l) { c.fillStyle = '#e8e2d2'; c.fillRect(0, 0, W, H); c.fillStyle = '#7a8a8a'; c.fillRect(0, G, W, H - G); bob(W / 2, G + 10, 1.5, { cara: 'pillo', manoD: [100, -180], codoD: 1, mira: -.5 });
      for (let i = 0; i < 5; i++) { const f = (t * .5 + i / 5) % 1; c.strokeStyle = `rgba(110,140,60,${1 - f})`; c.lineWidth = 5; c.beginPath(); c.moveTo(W / 2 - 80 + i * 40, 500 - f * 160); c.quadraticCurveTo(W / 2 - 60 + i * 40, 470 - f * 160, W / 2 - 80 + i * 40, 440 - f * 160); c.stroke(); }
      grande('WASH IN NEW YORK', 290, .9, VERDE); return reloj(435, T('BOB', 'SMELLY', VERDE)); },
    desayuno(t, lt, d, l) { const k = lt / d; c.fillStyle = '#f2efe6'; c.fillRect(0, 0, W, H); remaches(0, 0, W, G, 120); c.fillStyle = '#8a6a4a'; c.fillRect(0, G, W, H - G);
      c.fillStyle = MADERA; c.fillRect(160, 700, 1600, 30); c.fillRect(200, 730, 24, 150); c.fillRect(1700, 730, 24, 150);
      [['PORRIDGE', '#e8d8b0'], ['SMOKED HERRING', '#c98a3a'], ['HAM & EGGS', '#f2c24a'], ['FRESH BREAD', '#d9a35a']].forEach(([n, col], i) => { const x = 420 + i * 360; if (k < .1 + i * .15) return; c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(x, 690, 110, 26, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = col; c.beginPath(); c.ellipse(x, 680, 70, 18, 0, 0, 7); c.fill(); etq(x, 610, n, '#fff', 30); });
      bob(900, G + 10, 1.25, { cara: 'feliz', manoD: [120, -170], codoD: 1, habla: 1 }); personas(1300, G + 10, 3, t, 0, .9, 'contento'); grande('BREAKFAST', 290, 1, ORO); return reloj(480, T('MEAL', 'INCLUDED', VERDE)); },
    rejas(t, lt, d, l) { const k = lt / d; c.fillStyle = '#d8cfba'; c.fillRect(0, 0, W, H); c.fillStyle = '#6a5a48'; c.fillRect(0, G, W, H - G);
      for (let i = 0; i < 6; i++) { c.fillStyle = MADERA; c.fillRect(200 + i * 80, G - i * 80 - 40, 300, 40); }
      c.strokeStyle = '#3a3a44'; c.lineWidth = 10; for (let x = 980; x < 1380; x += 44) { c.beginPath(); c.moveTo(x, 360); c.lineTo(x, G); c.stroke(); } c.beginPath(); c.moveTo(970, 380); c.lineTo(1390, 380); c.moveTo(970, 620); c.lineTo(1390, 620); c.stroke();
      c.fillStyle = '#c9a46a'; c.fillRect(1120, 590, 60, 60); c.fillStyle = INK; c.fillRect(1142, 615, 16, 24);
      bob(lerp(600, 880, ease(clamp(k / .4))), G + 10, 1.2, { cara: k > .4 ? 'sorpresa' : 'contento', anda: k < .4 ? t * 3 : undefined, manoD: k > .4 ? [100, -210] : undefined, codoD: -1 });
      etq(1180, 400, '1ST & 2ND CLASS →', '#fff', 40); grande('THE GATE', 290, .9, '#fff'); return reloj(540, T('RULES', 'U.S. IMMIGRATION')); },
    primera(t, lt, d, l) { const k = lt / d; c.fillStyle = '#5a3a24'; c.fillRect(0, 0, W, H); // escalera principal con cúpula
      c.fillStyle = '#cfe6f2'; c.beginPath(); c.ellipse(W / 2, 220, 500, 140, 0, Math.PI, 0); c.fill(); c.strokeStyle = '#c9a46a'; c.lineWidth = 6; for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(W / 2, 220); c.lineTo(W / 2 + i * 120, 90 + Math.abs(i) * 18); c.stroke(); }
      c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(W / 2, 330, 40, 0, 7); c.fill(); for (let i = 0; i < 9; i++) { c.fillStyle = '#7a4a2a'; c.fillRect(560 + i * 20, G - i * 50, 800 - i * 40, 50); c.strokeStyle = '#3a2414'; c.lineWidth = 3; c.strokeRect(560 + i * 20, G - i * 50, 800 - i * 40, 50); }
      for (let j = 0; j < 3; j++) S.dibujar(c, 360 + j * 600 + (j === 1 ? 0 : 0), G + 10, 1.05, { ...RICOS[j], t, cara: 'orgulloso', manoD: [80, -120], codoD: 1 });
      if (k > .45) rueda(520, 500, 870, clamp((k - .45) / .25), { prefijo: '~£', etiqueta: 'BEST SUITE', size: 90 }); if (k > .7) rueda(1400, 500, 8, 1, { prefijo: '~£', etiqueta: "BOB'S TICKET", size: 90 });
      grande('MEANWHILE, UPSTAIRS', 290, .9, ORO); return reloj(560, T('1ST CLASS', 'POOL · GYM')); },
    simulacro(t, lt, d, l) { const k = lt / d; c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, W, H); c.fillStyle = '#9a6a3a'; c.fillRect(0, G, W, H - G);
      for (let i = 0; i < 4; i++) { c.fillStyle = '#c9b48a'; c.fillRect(140 + i * 460, 280, 260, 300); c.strokeStyle = '#8a7a50'; c.lineWidth = 6; c.strokeRect(140 + i * 460, 280, 260, 300); }
      c.fillStyle = MADERA; c.fillRect(1260, 680, 120, 200); S.dibujar(c, 1320, 690, 1.05, { ...CAPI, t, cara: 'serio', prop: 'libro', manoD: [70, -150], codoD: 1 });
      for (let i = 0; i < 5; i++) S.dibujar(c, 200 + i * 190, G + 10, .85, { ...(i % 2 ? RICOS[i % 3] : GENTE[i]), t, cara: 'neutral', mira: 1 });
      papel(1600, 420, 1.3, 'LIFEBOAT DRILL\nSUNDAY 14TH', -.05); if (k > .4) R.sello(c, 1600, 430, 'CANCELLED', ROJO, (k - .4) / .15, -.1, 0, 56);
      grande('10:30 · SUNDAY SERVICE', 290, .9, '#fff'); return reloj(630, T('DRILL', 'CANCELLED', ROJO)); },
    botes(t, lt, d, l) { const k = lt / d; cielo(); c.fillStyle = BLANCO; c.fillRect(0, 560, W, G - 560); c.fillStyle = '#c8a878'; c.fillRect(0, G, W, H - G);
      for (let i = 0; i < 5; i++) { const x = 220 + i * 370; c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.moveTo(x - 140, G); c.lineTo(x - 140, 480); c.quadraticCurveTo(x - 140, 440, x - 100, 440); c.moveTo(x + 140, G); c.lineTo(x + 140, 480); c.quadraticCurveTo(x + 140, 440, x + 100, 440); c.stroke(); bote(x, 520, .8, { num: String(i * 2 + 1) }); }
      barra(360, 680, 1200, 70, 1, 'rgba(255,255,255,.2)', ''); barra(360, 680, 1200, 70, clamp(k / .6) * (1178 / 2224), VERDE, ''); etq(360 + 1200 * 1178 / 2224 / 2, 715, '~1,178 SEATS', '#fff', 34); etq(1400, 715, '~2,224 PEOPLE', '#fff', 34);
      grande('20 LIFEBOATS', 290, 1, ORO); return reloj(640, T('BOAT SEATS', '~1,178', ROJO)); },
    botes2(t, lt, d, l) { const k = lt / d; c.fillStyle = '#3a3a44'; c.fillRect(0, 0, W, H); c.save(); c.translate(560, 600); c.rotate(-.04); c.fillStyle = '#7a2a22'; c.fillRect(-260, -300, 520, 600); c.fillStyle = '#efe6c8'; c.fillRect(-230, -270, 460, 540); c.fillStyle = INK; c.font = '900 40px Inter'; c.textAlign = 'center'; c.fillText('BOARD OF TRADE', 0, -190); c.font = '700 30px Inter'; c.fillText('RULES · 1894', 0, -140); c.fillText('SHIPS OVER 10,000 TONS:', 0, -40); c.font = '900 64px Inter'; c.fillText('16 BOATS', 0, 50); c.restore();
      titanic(1400, 720, .38, t, { humo: false }); etq(1400, 830, 'TITANIC: ~46,000 TONS', '#fff', 36); if (k > .45) rueda(1400, 470, 20, 1, { etiqueta: 'BOATS CARRIED', size: 90 }); if (k > .6) R.sello(c, 560, 640, 'LEGAL', VERDE, (k - .6) / .15, -.08, 0, 70);
      grande('THE LAW', 290, .9, '#fff'); return reloj(645, T('BOATS', '20 (LAW: 16)', VERDE)); },
    hielo(t, lt, d, l) { const k = lt / d; cubierta(t, { noche: false, tarde: true }); iceberg(1700, 640, .25);
      S.dibujar(c, 650, G + 10, 1.25, { ...CAPI, t, cara: 'serio', manoD: [160, -150], codoD: 1 }); S.dibujar(c, 1150, G + 10, 1.25, { ...ISMAY, t, cara: k > .6 ? 'pillo' : 'neutral', dir: -1, manoD: k > .6 ? [40, -80] : [-120, -150], codoD: 1 });
      const px = k < .35 ? 840 : k < .6 ? lerp(840, 1000, (k - .35) / .25) : lerp(1000, 1120, clamp((k - .6) / .2)), py = k < .6 ? 690 : lerp(690, 760, clamp((k - .6) / .2)), ps = k < .6 ? .7 : lerp(.7, .25, clamp((k - .6) / .2));
      papel(px, py, ps, 'ICEBERGS\nAHEAD'); if (k > .8) etq(1150, 450, 'INTO HIS POCKET', ORO, 44); etq(650, 480, 'CAPT. SMITH', '#fff', 32); etq(1150, 400, 'J. BRUCE ISMAY · OWNER', '#fff', 32);
      grande('1:42 P.M.', 290, 1, '#fff'); return reloj(822, T('ICE WARNINGS', '3')); },
    hielo2(t, lt, d, l) { const k = lt / d; c.fillStyle = '#16161c'; c.fillRect(0, 0, W, H); const n = Math.min(6, 1 + Math.floor(k * 7));
      const hs = ['09:00 CARONIA', '11:40 NOORDAM', '13:42 BALTIC', '13:45 AMERIKA', '19:30 CALIFORNIAN', '21:40 MESABA'];
      for (let i = 0; i < n; i++) { papel(330 + (i % 3) * 630, 470 + Math.floor(i / 3) * 280, 1.6, 'ICE\n' + hs[i], (rnd(i) - .5) * .2); }
      grande('6 ICE WARNINGS', 290, 1, ROJO); return reloj(830, T('ICE WARNINGS', String(n), ROJO)); },
    radio(t, lt, d, l) { radioSala(t, { pila: 6 }); S.dibujar(c, 760, G + 10, 1.1, { ...PHI, t, cara: 'esfuerzo', manoD: [70, -230], codoD: 1, mira: -1 }); S.dibujar(c, 1080, G + 10, 1.1, { ...BRIDE, t, cara: 'cansado', manoD: [140, -240], codoD: 1, prop: 'pergamino' });
      ondas(730, 420, t); grande('THE RADIO ROOM', 290, .9, ORO); return reloj(900, T('OPERATORS', 'PHILLIPS & BRIDE')); },
    radio2(t, lt, d, l) { const k = lt / d; radioSala(t, { pila: 6 + Math.floor(k * 30) }); S.dibujar(c, 760, G + 10, 1.1, { ...PHI, t, cara: 'esfuerzo', manoD: [70, -230], codoD: 1, mira: -1 });
      const msgs = ['SELL\nSTEEL', 'DINNER\nAT 8?', 'ARRIVING\nWEDNESDAY\nLOVE']; msgs.forEach((m, i) => { if (k > .2 + i * .22) papel(400 + i * 520, 470, 1.1, m, (i - 1) * .08); });
      grande('BACKLOG', 290, 1, ROJO); return reloj(960, T('MESSAGES', 'PILING UP', ROJO)); },
    rumbo(t, lt, d, l) { const k = lt / d; mapa(t, k); const pts = [[1760, 420], [1300, 470], [900, 520]]; c.strokeStyle = '#fff'; c.lineWidth = 6; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(...pts[0]); c.lineTo(...pts[1]); c.lineTo(...pts[2]); c.stroke(); c.setLineDash([]);
      const a = ease(clamp(k / .6)); const fx = lerp(900, 640, a), fy = lerp(520, 560, a); c.strokeStyle = ROJO; c.lineWidth = 8; c.beginPath(); c.moveTo(900, 520); c.lineTo(fx, fy); c.stroke(); titanic(fx, fy, .08, t, { humo: false });
      for (let i = 0; i < 9; i++) iceberg(560 + rnd(i) * 300, 440 + rnd(i + 3) * 120, .07, {}); etq(700, 380, 'ICE', HIELO, 40);
      rueda(1300, 760, 22, clamp((k - .3) / .3), { prefijo: '~', sufijo: ' KNOTS', etiqueta: 'ALMOST FULL SPEED', size: 90 }); grande('5:50 P.M. · NEW COURSE', 290, .9, '#fff'); return reloj(1070, T('SPEED', '~22 KN', ROJO)); },
    frio(t, lt, d, l) { const k = lt / d; cielo({ noche: true }); mar(620, t, { noche: true, calma: true }); titanic(1000, 640, .6, t, { noche: true });
      termometro(1700, 760, lerp(.6, .12, ease(clamp(k / .7))), k); etq(1700, 330, k > .6 ? '~0°C' : '', '#9ad0ff', 50); etq(420, 420, 'NO MOON', '#fff', 48); etq(420, 490, 'NO WAVES', '#fff', 48);
      grande('7 P.M.', 290, 1, '#fff'); return reloj(1140, T('AIR', '~0°C', '#9ad0ff')); },
    frio2(t, lt, d, l) { const k = lt / d; c.save(); c.beginPath(); c.rect(0, 0, W / 2 - 6, H); c.clip(); cielo({ noche: true }); mar(640, t, { noche: true }); iceberg(480, 650, .9, { noche: true, espuma: true }); c.restore();
      c.save(); c.beginPath(); c.rect(W / 2 + 6, 0, W / 2, H); c.clip(); cielo({ noche: true }); mar(640, t, { noche: true, calma: true }); iceberg(1440, 650, .9, { noche: true }); c.restore(); c.fillStyle = INK; c.fillRect(W / 2 - 6, 0, 12, H);
      etq(480, 420, 'NORMAL NIGHT: FOAM', VERDE, 40); etq(1440, 420, 'APRIL 14: INVISIBLE', ROJO, 40); if (k > .6) { c.strokeStyle = ROJO; c.lineWidth = 8; c.setLineDash([14, 10]); c.beginPath(); c.ellipse(1440, 560, 300, 200, 0, 0, 7); c.stroke(); c.setLineDash([]); }
      grande('BLACK ON BLACK', 290, 1, '#fff'); return reloj(1150); },
    cena(t, lt, d, l) { const k = lt / d; c.fillStyle = '#5a3a24'; c.fillRect(0, 0, W / 2, H); c.fillStyle = '#d8cfba'; c.fillRect(W / 2, 0, W / 2, H); c.fillStyle = INK; c.fillRect(W / 2 - 5, 0, 10, H);
      c.fillStyle = '#fff'; c.fillRect(80, 700, 800, 24); for (let i = 0; i < 2; i++) S.dibujar(c, 260 + i * 400, G + 10, 1, { ...RICOS[i], t, cara: 'feliz', manoD: [100, -140], codoD: 1 });
      const pl = ['OYSTERS', 'LAMB', 'DUCK', 'ECLAIRS']; pl.forEach((p, i) => { if (k > i * .12) etq(160 + i * 190, 450 + (i % 2) * 60, p, ORO, 34); }); rueda(480, 620, 10, clamp(k / .5), { etiqueta: 'COURSES', size: 60 });
      c.fillStyle = MADERA; c.fillRect(1040, 700, 800, 24); bob(1440, G + 10, 1.2, { cara: k > .6 ? 'triste' : 'neutral', manoD: [110, -160], codoD: 1 });
      if (k > .55) ['GRUEL', 'BISCUITS', 'CHEESE'].forEach((p, i) => etq(1180 + i * 260, 520, p, '#fff', 36)); c.fillStyle = '#c9c0a8'; c.beginPath(); c.ellipse(1600, 690, 80, 20, 0, 0, 7); c.fill();
      etq(480, 330, '1ST CLASS', ORO, 50); etq(1440, 330, 'BOB', '#fff', 50); return reloj(1170); },
    mesaba(t, lt, d, l) { const k = lt / d; radioSala(t, { pila: 34 }); S.dibujar(c, 760, G + 10, 1.1, { ...PHI, t, cara: 'esfuerzo', manoD: [70, -230], codoD: 1, mira: -1 });
      const py = k < .5 ? 400 : lerp(400, 560, ease((k - .5) / .3)); papel(1260, py, 1.2, 'MESABA:\nHEAVY ICE\nAHEAD', k > .5 ? .1 : 0, '#ffe0a0'); if (k > .75) etq(1260, 330, 'NEVER REACHED THE BRIDGE', ROJO, 40);
      grande('9:40 P.M.', 290, 1, '#fff'); return reloj(1300, T('WARNING', 'LOST', ROJO)); },
    californian(t, lt, d, l) { cielo({ noche: true }); mar(620, t, { noche: true, calma: true });
      for (let i = 0; i < 26; i++) { c.fillStyle = 'rgba(220,235,245,.55)'; c.beginPath(); c.ellipse(rnd(i) * W, 640 + rnd(i + 1) * 300, 30 + rnd(i + 2) * 60, 8 + rnd(i) * 8, 0, 0, 7); c.fill(); }
      barcoSimple(560, 650, .8, '#c98a5a', { luces: true }); etq(560, 420, 'CALIFORNIAN · STOPPED', '#fff', 34); ondas(560, 520, t, '#ffd28a'); etq(1600, 560, 'TITANIC →', '#fff', 40);
      grande('JUST BEFORE 11 P.M.', 290, .9, '#fff'); return reloj(1375, T('CALIFORNIAN', 'IN THE ICE')); },
    phillips(t, lt, d, l) { radioSala(t, { pila: 40 }); S.dibujar(c, W / 2, G + 160, 2.1, { ...PHI, t, cara: 'enfadado', habla: 1, manoD: [160, -330], codoD: -1, inclina: -.05 }); etq(W / 2, 330, '"SHUT UP!"', ROJO, 90, -.04); return reloj(1376); },
    californian2(t, lt, d, l) { const k = lt / d; c.fillStyle = k > .55 ? '#0a0a12' : '#3a3428'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a241c'; c.fillRect(0, G, W, H - G);
      c.fillStyle = MADERA; c.fillRect(300, 620, 700, 30); c.fillStyle = '#3a3a40'; c.fillRect(420, 460, 300, 160); c.fillStyle = k > .45 ? '#333' : '#5aff7a'; c.beginPath(); c.arc(680, 500, 14, 0, 7); c.fill();
      c.fillStyle = MADERA; c.fillRect(1200, 740, 560, 50); S.dibujar(c, k < .5 ? 820 : 1480, k < .5 ? G + 10 : 730, 1.05, k < .5 ? { ...EVANS, t, cara: 'cansado', manoD: [-150, -190], codoD: 1, dir: -1 } : { ...EVANS, t: 0, cara: 'cansado', agacha: .9, inclina: 1.45, parpadeo: 1 });
      if (k > .55) for (let i = 0; i < 3; i++) { const f = (t * .6 + i / 3) % 1; etq(1400 - f * 60, 580 - f * 120, 'z', '#fff', 30 + f * 30); } if (k > .45) R.sello(c, 600, 330, 'RADIO OFF', ROJO, (k - .45) / .15, -.08, 0, 60);
      grande('11:30 P.M.', 290, 1, '#fff'); etq(W / 2, 420, 'CYRIL EVANS · CALIFORNIAN', '#fff', 34); return reloj(1410, T('CALIFORNIAN', 'RADIO OFF', ROJO)); },
    vigias(t, lt, d, l) { const k = lt / d; cielo({ noche: true }); cofa(700, 520, t, { mano: [60, -40] });
      c.fillStyle = '#5a4030'; c.fillRect(1260, 520, 260, 200); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(1260, 520, 260, 200); c.fillStyle = '#c9a46a'; c.beginPath(); c.arc(1390, 630, 30, 0, 7); c.fill(); c.fillRect(1370, 630, 40, 50); etq(1390, 480, 'BINOCULARS', '#fff', 36);
      if (k > .5) { const a = clamp((k - .5) / .4); c.save(); c.translate(lerp(1390, 1800, a), lerp(760, 340, a)); c.rotate(a * 6); c.strokeStyle = ORO; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 18, 0, 7); c.moveTo(18, 0); c.lineTo(60, 0); c.moveTo(50, 0); c.lineTo(50, 16); c.stroke(); c.restore(); etq(1640, 840, 'KEY: LEFT IN ENGLAND', ORO, 38); }
      grande("THE CROW'S NEST", 290, .9, '#fff'); return reloj(1415, T('BINOCULARS', 'NONE', ROJO)); },
    vigias2(t, lt, d, l) { camarote(t, { vecinos: true, ventana: () => { cielo({ noche: true }); mar(600, t, { noche: true, calma: true }); } }); c.fillStyle = 'rgba(0,0,20,.45)'; c.fillRect(0, 0, W, H); litera(200, 705, t, 'cansado', true); return reloj(1418, T('BOB', 'ASLEEP')); },
    avista(t, lt, d, l) { const k = lt / d; cielo({ noche: true }); mar(640, t, { noche: true, calma: true }); iceberg(1300, 650, lerp(.2, .55, ease(k)), { noche: true });
      cofa(420, 560, t, { cara: 'sorpresa', mano: [140, -120] }); [0, .2, .4].forEach((s, i) => { if (k > .45 + s * .4) { if (k < .47 + s * .4) sfx('campana', NOW, .9); etq(640, 420 - i * 60, 'DING!', ORO, 44); } });
      grande('11:39 P.M.', 290, 1, ROJO); return reloj(1419, T('LOOKOUT', 'FLEET')); },
    fleet(t, lt, d, l) { cielo({ noche: true }); iceberg(1500, 900, .9, { noche: true }); S.dibujar(c, 760, G + 200, 2.3, { ...FLE, t, cara: 'miedo', habla: 1, manoD: [110, -440], codoD: 1, inclina: -.05 });
      c.fillStyle = '#1a1a1a'; c.beginPath(); c.roundRect(860, 340, 50, 110, 12); c.fill(); grande('ICEBERG, RIGHT AHEAD!', 290, 1, ROJO); return reloj(1419, T('ICEBERG', 'RIGHT AHEAD', ROJO)); },
    giro(t, lt, d, l) { const k = lt / d; c.fillStyle = '#0a1424'; c.fillRect(0, 0, W, H); // vista desde arriba
      const a = -ease(clamp(k / .9)) * .35; c.save(); c.translate(900, 640); c.rotate(a); c.fillStyle = CASCO; c.beginPath(); c.moveTo(-520, -60); c.lineTo(400, -60); c.quadraticCurveTo(560, 0, 400, 60); c.lineTo(-520, 60); c.quadraticCurveTo(-570, 0, -520, -60); c.fill(); c.fillStyle = BLANCO; c.fillRect(-400, -36, 720, 72); for (let i = 0; i < 4; i++) { c.fillStyle = CHIM; c.beginPath(); c.ellipse(220 - i * 180, 0, 34, 24, 0, 0, 7); c.fill(); } c.restore();
      iceberg(1540, 520, .5, { noche: true }); etq(1540, 360, 'ICEBERG', '#9ad0ff', 36); S.dibujar(c, 300, G + 10, 1, { ...OFICIAL, t, cara: 'esfuerzo', manoD: [110, -150], manoT: [60, -170], codoD: 1 });
      rueda(1600, 760, Math.min(37, Math.floor(k * 40)), 1, { sufijo: ' S', etiqueta: 'SECONDS', size: 80 }); grande('HARD TURN!', 290, 1, '#fff'); if (Math.floor(k * 40) !== Math.floor((k - .02) * 40)) sfx('tic', NOW, .5); return reloj(1419, T('ENGINES', 'REVERSE', ROJO)); },
    choque(t, lt, d, l) { const k = lt / d; cielo({ noche: true }); const sx = lerp(2400, 700, ease(clamp(k / .8))); titanic(sx, 760, 1, t, { noche: true });
      iceberg(1300, 760, 1.1, { noche: true }); mar(760, t, { noche: true, calma: true });
      if (k > .2 && k < .9) { for (let i = 0; i < 14; i++) { const f = (t * 3 + i / 14) % 1; c.fillStyle = `rgba(255,220,140,${1 - f})`; c.beginPath(); c.arc(1180 + rnd(i) * 80 + f * 120, 740 - f * 80, 5, 0, 7); c.fill(); } if (k < .25) sfx('golpe', NOW, 1); sfx('rayado', ini(l) + d * .25, .8, d * .5); }
      rueda(1600, 440, 90, clamp((k - .5) / .3), { prefijo: '~', sufijo: ' M', etiqueta: 'OF DAMAGE', size: 70 }); grande('11:40 P.M.', 290, 1, ROJO); return reloj(1420, T('HIT', 'ICEBERG', ROJO)); },
    choque2(t, lt, d, l) { const k = lt / d; if (k < .65) { cubierta(t, { calma: true }); for (let i = 0; i < 9; i++) { c.fillStyle = HIELO; c.save(); c.translate(300 + rnd(i) * 1300, G - 10 - rnd(i + 2) * 30); c.rotate(rnd(i) * 3); c.fillRect(-20, -14, 40, 28); c.restore(); }
        const bx = 900 + Math.sin(t * 4) * 200; c.fillStyle = HIELO; c.beginPath(); c.arc(bx, G - 60 - Math.abs(Math.sin(t * 4)) * 120, 24, 0, 7); c.fill(); S.dibujar(c, 600, G + 10, 1.1, { ...GENTE[3], t, cara: 'feliz', anda: t * 4, manoD: [80, -150] }); S.dibujar(c, 1250, G + 10, 1.1, { ...GENTE[0], t, cara: 'feliz', anda: t * 4, dir: -1 });
        grande('ICE FOOTBALL', 290, 1, '#fff'); return reloj(1425, T('DECK', 'ICE CHUNKS')); }
      camarote(t, { vecinos: true, ventana: () => { cielo({ noche: true }); mar(600, t, { noche: true, calma: true }); } }); c.fillStyle = 'rgba(0,0,20,.45)'; c.fillRect(0, 0, W, H); litera(200, 705, t, 'cansado', true); grande('BOB: BACK TO SLEEP', 290, .9, '#fff'); return reloj(1428, T('BOB', 'ASLEEP')); },
    compartimentos(t, lt, d, l) { const k = lt / d; c.fillStyle = '#1a2a3a'; c.fillRect(0, 0, W, H); const x0 = 160, w = 1600, y0 = 460, h = 280, n = 16;
      c.fillStyle = '#2a2a34'; c.fillRect(x0, y0, w, h); for (let i = 0; i < n; i++) { const xi = x0 + w - (i + 1) * w / n; if (i < 5) { const f = clamp(k * 1.4 - i * .12); c.fillStyle = '#2a6aaa'; c.fillRect(xi, y0 + h * (1 - f), w / n, h * f); } c.strokeStyle = '#efe9dc'; c.lineWidth = 4; c.beginPath(); c.moveTo(xi, y0 + 20); c.lineTo(xi, y0 + h); c.stroke(); }
      c.strokeStyle = '#efe9dc'; c.lineWidth = 6; c.strokeRect(x0, y0, w, h); etq(x0 + w - 5 * w / n / 2, y0 - 50, 'FLOODING: 5', ROJO, 46); etq(x0 + w - 4 * w / n / 2, y0 + h + 60, 'SURVIVABLE: 4', VERDE, 40);
      c.strokeStyle = VERDE; c.lineWidth = 6; c.setLineDash([12, 10]); c.beginPath(); c.moveTo(x0 + w - 4 * w / n, y0 - 10); c.lineTo(x0 + w - 4 * w / n, y0 + h + 20); c.stroke(); c.setLineDash([]); etq(x0 + 80, y0 - 50, 'STERN', '#fff', 30); etq(x0 + w - 60, y0 + h + 120, 'BOW', '#fff', 30);
      grande('5 > 4', 290, 1.2, ROJO); return reloj(1430, T('FLOODED', '5 / 4', ROJO)); },
    andrews(t, lt, d, l) { const k = lt / d; c.fillStyle = '#d8cfba'; c.fillRect(0, 0, W, H); c.fillStyle = '#6a5a48'; c.fillRect(0, G, W, H - G); c.fillStyle = '#2a4a7a'; c.fillRect(560, 420, 800, 260); c.strokeStyle = '#cfe6f2'; c.lineWidth = 3; c.strokeRect(600, 450, 720, 200); for (let i = 1; i < 16; i++) { c.beginPath(); c.moveTo(600 + i * 45, 450); c.lineTo(600 + i * 45, 650); c.stroke(); }
      S.dibujar(c, 420, G + 10, 1.25, { ...ANDREWS, t, cara: 'triste', manoD: [150, -220], codoD: -1 }); S.dibujar(c, 1520, G + 10, 1.25, { ...CAPI, t, cara: 'serio', dir: -1 }); etq(420, 470, 'THOMAS ANDREWS · DESIGNER', '#fff', 30);
      if (k > .5) R.sello(c, 960, 560, '1-2 HOURS', ROJO, (k - .5) / .15, -.06, 0, 70); grande('SHE WILL SINK', 290, 1, ROJO); return reloj(1440 + 0, T('TIME LEFT', '1-2 HOURS', ROJO)); },
    medianoche(t, lt, d, l) { const k = lt / d; cubierta(t, { calma: true }); for (let i = 0; i < 3; i++) { const x = 360 + i * 600; farola(x, 400); bote(x, 640, .9, {}); c.fillStyle = k > .2 + i * .15 ? 'rgba(0,0,0,0)' : '#d8cfba'; c.fillRect(x - 150, 560, 300, 70); }
      S.dibujar(c, 660, G + 10, 1, { ...OFICIAL, t, cara: 'serio', manoD: [100, -250], codoD: -1 }); personas(1000, G + 10, 3, t, 0, .9, 'miedo'); ondas(1700, 380, t, '#9ad0ff');
      etq(1700, 300, 'CQD · SOS', '#9ad0ff', 50); grande('MIDNIGHT', 290, 1, '#fff'); return reloj(1440 + 5, T('ORDER', 'BOATS OUT', ROJO)); },
    carpathia(t, lt, d, l) { const k = lt / d; mapa(t, k); c.fillStyle = 'rgba(10,20,40,.6)'; c.fillRect(0, 0, W, H);
      c.fillStyle = ROJO; c.beginPath(); c.arc(700, 560, 20, 0, 7); c.fill(); etq(700, 500, 'TITANIC', ROJO, 36); c.fillStyle = VERDE; c.beginPath(); c.arc(1400, 680, 18, 0, 7); c.fill(); etq(1400, 740, 'CARPATHIA', VERDE, 36);
      c.strokeStyle = '#fff'; c.lineWidth = 4; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(1400, 680); c.lineTo(lerp(1400, 720, clamp(k / .5)), lerp(680, 565, clamp(k / .5))); c.stroke(); c.setLineDash([]); etq(1050, 560, '~107 KM', '#fff', 40);
      barra(560, 840, 800, 50, k > .5 ? 1 : 0, VERDE, 'CARPATHIA: ~4 H'); barra(560, 910, 800, 50, k > .7 ? .5 : 0, ROJO, 'TITANIC: ~2 H'); grande('HELP IS COMING', 290, .9, VERDE); return reloj(1440 + 25, T('CARPATHIA', '~4 H AWAY')); },
    cohetes(t, lt, d, l) { const k = lt / d; cielo({ noche: true }); mar(640, t, { noche: true, calma: true }); titanic(500, 660, .35, t, { noche: true, ang: .05 }); barcoSimple(1550, 650, .45, '#c98a5a', { luces: true });
      for (let i = 0; i < 3; i++) { const f = ((t * .4 + i / 3) % 1); const y = 600 - f * 400; c.fillStyle = '#fff'; c.beginPath(); c.arc(500, y, 6, 0, 7); c.fill(); if (f > .8) for (let j = 0; j < 10; j++) { const a = j / 10 * 6.28; c.fillRect(500 + Math.cos(a) * 60 * (f - .8) * 5, y + Math.sin(a) * 60 * (f - .8) * 5, 4, 4); } }
      etq(1550, 520, 'CALIFORNIAN', '#fff', 34); S.dibujar(c, 1550, 640, .35, { ...EVANS, t, cara: 'sorpresa', mira: -1 }); if (k > .5) R.sello(c, 1550, 420, 'RADIO OFF', ROJO, (k - .5) / .15, .06, 0, 50);
      grande('WHITE ROCKETS', 290, 1, '#fff'); return reloj(1440 + 45, T('CALIFORNIAN', "DOESN'T COME", ROJO)); },
    bote7(t, lt, d, l) { const k = lt / d; cielo({ noche: true }); c.fillStyle = CASCO; c.fillRect(0, 400, W, 500); c.fillStyle = BLANCO; c.fillRect(0, 390, W, 16); for (let r = 0; r < 3; r++) for (let i = 0; i < 30; i++) { c.fillStyle = rnd(i + r * 30) > .15 ? '#ffd98a' : '#333'; c.beginPath(); c.arc(40 + i * 66, 480 + r * 120, 12, 0, 7); c.fill(); } mar(900, t, { noche: true, calma: true });
      const y = lerp(540, 860, ease(clamp(k / .8))); c.strokeStyle = '#d8cfba'; c.lineWidth = 3; c.beginPath(); c.moveTo(620, 400); c.lineTo(620, y - 40); c.moveTo(980, 400); c.lineTo(980, y - 40); c.stroke(); bote(800, y, 1.2, { gente: 14, num: '7' });
      rueda(1450, 520, 28, clamp(k / .5), { prefijo: '~', sufijo: ' / 65', etiqueta: 'PEOPLE IN BOAT 7', size: 90 }); grande('12:45 A.M. · FIRST BOAT', 290, .9, '#fff'); return reloj(1440 + 45, T('BOAT 7', '~28 / 65', ROJO)); },
    bote7b(t, lt, d, l) { cubierta(t, { calma: true }); farola(400, 420); farola(1500, 420); personas(160, G + 10, 4, t, 0, .95, 'neutral'); S.dibujar(c, 1180, G + 10, .95, { ...RICOS[1], t, cara: 'pillo', manoD: [60, -60] });
      bote(1600, 700, .5, { gente: 5 }); grande("CAN'T SINK, RIGHT?", 290, 1, '#fff'); return reloj(1440 + 50); },
    tercera(t, lt, d, l) { const k = lt / d; c.fillStyle = '#d8cfba'; c.fillRect(0, 0, W, H); c.strokeStyle = '#5a4a3a'; c.lineWidth = 30; c.lineCap = 'square';
      const m = [[[200, 300], [800, 300], [800, 600], [400, 600], [400, 900]], [[800, 450], [1300, 450], [1300, 800]], [[1100, 300], [1700, 300], [1700, 900]], [[600, 750], [1100, 750]]]; m.forEach(p => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke(); });
      c.lineCap = 'butt'; c.fillStyle = '#2a6aaa'; c.globalAlpha = .55; c.fillRect(0, H - k * 400, W, k * 400); c.globalAlpha = 1;
      for (let i = 0; i < 8; i++) { const f = (t * .15 + rnd(i)) % 1; S.dibujar(c, 220 + rnd(i + 1) * 1400 + Math.sin(t + i) * 40, 340 + rnd(i + 2) * 520, .45, { ...GENTE[i % 5], t: t + i, anda: t * 3 + i, cara: 'miedo' }); }
      [[1300, 600], [400, 760]].forEach(([x, y]) => { c.strokeStyle = '#3a3a44'; c.lineWidth = 8; for (let j = -2; j <= 2; j++) { c.beginPath(); c.moveTo(x - 40, y + j * 16); c.lineTo(x + 40, y + j * 16); c.stroke(); } });
      grande('THE MAZE', 290, 1, '#fff'); return reloj(1440 + 80, T('3RD CLASS', 'TRAPPED', ROJO)); },
    musica(t, lt, d, l) { c.save(); c.translate(W / 2, H / 2); c.rotate(.12); c.translate(-W / 2, -H / 2); cubierta(t, { calma: true, mar: false }); c.restore(); c.fillStyle = 'rgba(2,5,12,.0)';
      c.save(); c.beginPath(); c.moveTo(0, 820); c.lineTo(W, 1060); c.lineTo(W, H); c.lineTo(0, H); c.fillStyle = '#0a1424'; c.fill(); c.restore();
      MUSICOS.forEach((m, i) => { const x = 520 + i * 260, y = G + 10 + (x - W / 2) * .12; S.dibujar(c, x, y, 1, { ...m, t, cara: 'serio', manoD: [70, -200], manoT: [30, -170], codoD: 1, inclina: -.12 }); if (i !== 3) violin(x + 50, y - 210, 1); });
      etq(W / 2, 420, '♪', ORO, 70 + 10 * Math.sin(t * 6)); grande('2 A.M. · THE BAND PLAYS ON', 290, .85, '#fff'); return reloj(1440 + 120, T('BAND', 'PLAYING')); },
    ultimo(t, lt, d, l) { const k = lt / d; cielo({ noche: true }); titanic(1100, 760, .9, t, { noche: true, ang: .2, humo: false, sinBotes: 8 }); mar(700, t, { noche: true, calma: true }); bote(lerp(500, 260, k), 730, .7, { gente: 18 });
      rueda(1250, 470, 1500, clamp(k / .6), { prefijo: '>', etiqueta: 'STILL ON BOARD', size: 100 }); grande('2:05 · LAST BOAT', 290, .9, '#fff'); return reloj(1440 + 125, T('BOATS LEFT', '0', ROJO)); },
    panadero(t, lt, d, l) { const k = lt / d; c.save(); c.translate(W / 2, H / 2); c.rotate(.2); c.translate(-W / 2, -H / 2); cubierta(t, { calma: true, mar: false }); c.restore();
      const sw = Math.sin(t * 3); S.dibujar(c, 760, G + 40, 1.3, { ...JOUGHIN, t, cara: 'pillo', manoD: [150 + 60 * sw, -260 - 60 * sw], codoD: -1, inclina: -.1 }); c.fillStyle = '#7a4a1a'; c.fillRect(640, 640, 24, 60); c.fillRect(646, 620, 12, 24);
      for (let i = 0; i < 4; i++) { const f = ((t * .5 + i / 4) % 1); silla(lerp(900, 1700, f), 500 + f * f * 500, f * 6, .9); }
      etq(760, 380, 'CHARLES JOUGHIN · CHIEF BAKER', '#fff', 32); etq(500, 560, 'WHISKY', ORO, 36); grande('THE BAKER', 290, 1, ORO); return reloj(1440 + 128, T('BAKER', 'TIPSY', ORO)); },
    rompe(t, lt, d, l) { const k = lt / d; cielo({ noche: true }); const a = lerp(.25, .9, ease(clamp(k / .6)));
      if (k < .6) titanic(1100, 760, .9, t, { noche: true, ang: a, apagado: k > .35, humo: false, sinBotes: 8, rotura: k > .45 });
      else { titanic(1100, 760, .9, t, { noche: true, ang: .9, apagado: true, humo: false, clip: [-60, 800] }); titanic(1100, 760, .9, t, { noche: true, ang: lerp(.9, -.2, ease((k - .6) / .4)), apagado: true, humo: false, clip: [-800, -60] }); }
      mar(760, t, { noche: true, calma: true }); if (k > .35 && k < .38) sfx('chispazo', NOW, .8); grande('2:17 A.M.', 290, 1, ROJO); return reloj(1440 + 137, T('TITANIC', 'BREAKING', ROJO)); },
    hunde(t, lt, d, l) { const k = lt / d; cielo({ noche: true }); mar(640, t, { noche: true, calma: true }); for (let i = 0; i < 30; i++) { c.fillStyle = 'rgba(220,220,230,.5)'; c.beginPath(); c.arc(300 + rnd(i) * 1300, 660 + rnd(i + 1) * 120, 6, 0, 7); c.fill(); }
      termometro(1650, 820, .08, 1); etq(1650, 370, '~-2°C', '#9ad0ff', 56); grande('2:20 A.M. · GONE', 290, 1, '#fff'); return reloj(FIN, T('WATER', '~-2°C', '#9ad0ff')); },
    joughin(t, lt, d, l) { const k = lt / d; cielo({ noche: true }); const y = lerp(0, 620, ease(clamp(k / .5))); const [px, py] = popa(1500, 1060 + y, 520);
      S.dibujar(c, k < .5 ? px + 40 : 1500, k < .5 ? py + 6 : 790, 1, { ...JOUGHIN, t, cara: k < .5 ? 'pillo' : 'alivio', manoD: [80, -220], codoD: -1, agacha: k > .5 ? .7 : 0 }); mar(760, t, { noche: true, calma: true });
      if (k > .5) rueda(560, 520, 2, 1, { prefijo: '~', sufijo: ' HOURS', etiqueta: 'IN THE WATER', size: 80 }); if (k > .7) R.sello(c, 1450, 500, 'SURVIVED', VERDE, (k - .7) / .15, -.06, 0, 60);
      grande('THE ELEVATOR', 290, 1, ORO); return reloj(FIN + 5, T('BAKER', 'ALIVE', VERDE)); },
    rescate(t, lt, d, l) { const k = lt / d; cielo({ alba: true }); mar(640, t); for (let i = 0; i < 5; i++) iceberg(100 + i * 420, 650, .15 + rnd(i) * .2); barcoSimple(1400, 680, 1, '#c9282d'); etq(1400, 760, 'CARPATHIA', '#fff', 32);
      for (let i = 0; i < 4; i++) bote(260 + i * 240, 720 + (i % 2) * 40, .5, { gente: 10 }); rueda(700, 470, 710, clamp(k / .5), { prefijo: '~', etiqueta: 'SAVED', size: 100 });
      if (k > .55) { c.fillStyle = 'rgba(16,15,22,.85)'; c.beginPath(); c.arc(1450, 450, 120, 0, 7); c.fill(); c.fillStyle = VERDE; c.beginPath(); c.moveTo(1450, 450); c.arc(1450, 450, 120, -Math.PI / 2, -Math.PI / 2 + 6.283 * .25); c.fill(); etq(1450, 620, '3RD CLASS: ~1 IN 4', '#fff', 40); }
      grande('4 A.M. · CARPATHIA', 290, .9, VERDE); return reloj(1440 + 240, T('SAVED', '~710', VERDE)); },
    bob(t, lt, d, l) { const k = lt / d; cubierta(t, { calma: true }); farola(300, 420); const y = 760; bote(1350, y - 20, 1, { gente: 9, num: '7' });
      S.dibujar(c, 1650, G + 10, 1.1, { ...OFICIAL, t, cara: 'serio', manoD: [-160, -200], codoD: 1, dir: -1 });
      bob(900, G + 10, 1.35, { cara: k < .55 ? 'sorpresa' : 'orgulloso', manoD: k > .55 ? [130, -240] : [60, -120], codoD: -1, mira: k > .3 && k < .55 ? -1 : 1, dir: 1 });
      if (k > .55) { c.save(); c.translate(900, 440); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(-230, -60, 460, 110, 30); c.fill(); c.stroke(); c.fillStyle = INK; c.font = '900 40px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NO THANKS!', 0, -5); c.restore(); }
      grande('12:45 A.M. · A SEAT IN BOAT 7', 290, .85, '#fff'); return reloj(1440 + 45, T('BOAT 7', 'SEAT FREE', VERDE)); },
    bob2(t, lt, d, l) { if (lt < .05) { sfx('golpe', t, 1); sfx('rayado', t, .5); } const k = lt / d; cielo({ noche: true });
      const y = lerp(0, 720, ease(clamp(k / .45))); const [tx, ty] = popa(1500, 1060 + y, 520);
      if (k < .45) bob(tx + 40, ty + 6, 1.05, { cara: 'miedo', manoD: [80, -260], manoT: [-60, -250], codoD: -1, codoT: 1 }); mar(760, t, { noche: true, calma: true });
      if (k > .45) { for (let i = 0; i < 12; i++) { const f = ((t * .8 + i / 12) % 1); c.fillStyle = `rgba(255,255,255,${.6 * (1 - f)})`; c.beginPath(); c.arc(1500 + (rnd(i) - .5) * 200, 760 - f * 40, 6, 0, 7); c.fill(); }
        const g = clamp((k - .5) / .4); S.fantasma(c, 1500, 760, 1.2, g, t); R.sello(c, 560, 460, 'RIP BOB · 1912', ROJO, (k - .5) / .2, -.06, 0, 70); }
      grande('THE VERY TOP', 290, 1, ROJO); return reloj(FIN, T('BOB', k > .45 ? 'GHOST' : 'ON TOP', k > .45 ? '#c9c4ff' : ROJO)); },
    cierre(t, lt, d, l) { const k = lt / d; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a2a44'); g.addColorStop(1, '#010308'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#2a261e'; c.fillRect(0, 880, W, 200);
      for (let i = 0; i < 40; i++) { const f = (t * .05 + rnd(i)) % 1; c.fillStyle = 'rgba(200,220,230,.4)'; c.fillRect(rnd(i + 1) * W, f * H, 3, 3); }
      c.save(); c.translate(1000, 860); c.rotate(-.06); c.fillStyle = '#4a2a1a'; c.beginPath(); c.moveTo(-500, 30); c.lineTo(420, 30); c.lineTo(560, -230); c.lineTo(-500, -200); c.closePath(); c.fill(); c.fillStyle = '#7a4a2a'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(-450 + i * 60, -100, 9, 0, 7); c.fill(); } c.strokeStyle = '#7a4a2a'; c.lineWidth = 6; c.beginPath(); c.moveTo(560, -230); c.lineTo(380, -230); c.stroke(); c.restore();
      const g2 = c.createRadialGradient(1100, 700, 50, 1100, 700, 700); g2.addColorStop(0, 'rgba(255,255,220,.25)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, W, H);
      rueda(560, 480, 3800, clamp(k / .5), { prefijo: '~', sufijo: ' M', etiqueta: 'DOWN · FOUND 1985', size: 90 }); return [T('WRECK', 'FOUND 1985'), T('DEPTH', '~3,800 M'), T('STATE', 'IN 2 PIECES')]; },
    cierre2(t, lt, d, l) { const k = lt / d; c.fillStyle = '#efe6c8'; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.font = '900 64px Inter'; c.textAlign = 'center'; c.fillText('NEW RULES · 1914', W / 2, 360);
      ['A LIFEBOAT SEAT FOR EVERYONE', 'RADIO ON 24 HOURS', 'AN ICE PATROL'].forEach((s, i) => { if (k > .15 + i * .22) { c.fillStyle = VERDE; c.font = '900 70px Inter'; c.textAlign = 'left'; c.fillText('✓', 420, 520 + i * 130); c.fillStyle = INK; c.font = '800 54px Inter'; c.fillText(s, 520, 520 + i * 130); if (k < .17 + i * .22) sfx('ding', NOW, .6); } });
      return [T('LAW', 'SOLAS 1914'), T('BOATS', 'FOR ALL', VERDE)]; },
    comentario(t, lt, d, l) { c.fillStyle = '#05070f'; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = .3; titanic(W / 2, 1060, .9, t, { noche: true, ang: .15, humo: false }); c.restore();
      bote(480, 820, 1, { num: '7', gente: 6 }); bob(480, 740, 1, { cara: 'miedo', manoD: [60, -200], codoD: -1 }); bob(1440, 860, 1.3, { cara: 'orgulloso', manoD: [120, -250], codoD: -1 });
      etq(480, 440, 'A · LIFEBOAT 7', ORO, 56); etq(1440, 440, 'B · STAY ON THE SHIP', ORO, 56); const p = 1 + .05 * Math.sin(t * 7); c.save(); c.translate(W / 2, 640); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.9)'; c.beginPath(); c.roundRect(-290, -50, 580, 100, 30); c.fill(); c.strokeStyle = ORO; c.lineWidth = 5; c.stroke(); c.fillStyle = ORO; c.font = '900 50px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('COMMENT A OR B ↓', 0, 4); c.restore();
      grande('LIFEBOAT 7 OR STAY?', 290, .9, '#fff'); return [T('YOUR CHOICE', 'A OR B', ORO)]; },
    siguiente(t, lt, d, l) { const k = lt / d; cielo({ alba: true }); c.fillStyle = '#6a7a5a'; c.fillRect(0, 760, W, H - 760);
      for (let i = 0; i < 6; i++) { const x = 120 + i * 200; c.fillStyle = '#d8d0c0'; c.fillRect(x, 460 + (i % 2) * 40, 160, 300 - (i % 2) * 40); c.fillStyle = '#7a8a9a'; for (let r = 0; r < 8; r++) for (let q = 0; q < 4; q++) c.fillRect(x + 14 + q * 36, 480 + (i % 2) * 40 + r * 34, 20, 18); }
      c.fillStyle = '#b8b0a0'; c.fillRect(1380, 520, 420, 240); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#c9282d' : '#efefef'; c.fillRect(1620, 220 + i * 40, 60, 40); }
      bob(1250, 800, 1, { cara: k < .4 ? 'cansado' : 'sorpresa', cuerpo: '#4a5a3a', cuello: '#efe6d2', manoD: [80, -250], codoD: -1 });
      etq(W / 2, 330, 'NEXT EPISODE', '#fff', 40); etq(W / 2, 410, 'A TOWN NEXT TO A POWER PLANT', ORO, 64); return [T('NEXT', 'APRIL 1986', ORO), T('BOB', 'ALIVE', VERDE)]; },
  };
  const GOLPES = { gancho: [0], gancho2: [.1], regla: [.6], titulo: [0], bano: [.55], simulacro: [.4], hielo2: [.1], phillips: [0], avista: [.45], fleet: [0], choque: [.2], compartimentos: [.3], andrews: [.5], bote7: [.1], rompe: [.45], bob2: [0], cierre: [.5] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; c.save(); c.scale(MW / W, MH / H); const t = 1.3; NOW = t;
    cielo({ noche: true }); iceberg(1350, 760, 1.6, {}); titanic(700, 820, 1.1, t, { noche: true, ang: .16, humo: false }); mar(780, t, { noche: true, calma: true });
    const v = c.createRadialGradient(W * .35, H * .55, 300, W * .35, H * .55, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
    S.dibujar(c, 520, H + 680, 4.4, { ...BOB, t, cara: 'miedo', habla: 1, inclina: -.08, cabeza: -.12, mira: .55, manoD: [150, -330], manoT: [-150, -320], codoD: -1, codoT: 1 });
    c.save(); c.translate(1450, 760); c.rotate(-.05); c.fillStyle = ROJO; c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.roundRect(-400, -95, 800, 190, 24); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.font = '900 130px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('17 HOURS', 0, 8); c.restore();
    etq(1450, 930, 'LEFT', ORO, 140, -.05);
    c.restore(); c = prev; };

  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    NOW = t; const L = TL.lineas; let i = 0; for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); TXT = [];
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx) * (1 + .05 * clamp(lt / d)); c.save(); c.translate(W / 2, H * .5); c.scale(z, z); c.translate(-W / 2, -H * .5);
    const campos = (ESC[l.escena] || ESC.titulo)(t, lt, d, l); c.restore();
    c.setTransform(1, 0, 0, 1, 0, 0); const txt = TXT; TXT = null; txt.forEach(([s, y, sc, col, a]) => s && grande(s, y, sc, col, a));
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.3 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .3); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && f.k !== 'TIME' && f.k !== 'ICEBERG IN' && f.k !== 'SINKS IN' && !/^(…|\d+)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    const q = PJ[l.quien]; if (q) C.etiqueta(c, W, H, q.nombre, q.color, clamp((t - l.inicio + .1) * 5) * clamp((l.fin + .2 - t) * 5));
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, q ? q.color : null, { pop: true });
  };
  window.__ready = true;
})();
