// Short 003: Pompeya, año 79. Formato UN DÍA EN…: el reloj del Ledger va hora a hora desde la mañana tranquila hasta la nube ardiente.
// escenas: gancho | rebobina | panadero | erupcion | piedras | huyen | bob | nube | moldes | horno  (+ ▶▶ final que vuelve al fotograma 0)
(function () {
  const W = 1080, H = 1920, S = Stickman, P = Paris, C = Capa;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', B = 1300;
  const mixC = (a, b, k) => { const p = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)), A = p(a), Bc = p(b); return '#' + A.map((v, i) => Math.round(v + (Bc[i] - v) * clamp(k)).toString(16).padStart(2, '0')).join(''); };

  // ---------- reparto, vestido de Pompeya (año 79) ----------
  const PJ = { BAKER: { nombre: 'THE BAKER · AD 79', color: '#ffd35a', ropa: S.nuevo({ cuerpo: '#efe6d2', cuello: '#d9cdb0', cinto: '#8a5a2b', pelo: 'corto', colorPelo: '#3b2414', barba: '#3b2414' }) } };
  const ROMANOS = [S.nuevo({ cuerpo: '#b8442e', cuello: '#e8d9b8', cinto: '#5a3d26', pelo: 'corto' }), S.nuevo({ cuerpo: '#3a6a8a', cuello: '#efe6d2', cofia: '#efe6d2', pelo: 'mono', colorPelo: '#2a1a10' }),
    S.nuevo({ cuerpo: '#d9a45a', cuello: '#b8862a', pelo: 'despeinado' }), S.nuevo({ cuerpo: '#6a4a7a', cuello: '#efe6d2', pelo: 'mono', colorPelo: '#7a4a20' }), S.nuevo({ cuerpo: '#e8d9b8', cuello: '#c9b48a', cinto: '#a33a2a', barba: '#5a5a5a', pelo: 'corto', colorPelo: '#8a8a8a' })];
  const BOB = { ...S.BOB, cuerpo: '#c9b48a', cuello: '#b39a6a', cinto: '#6b4a2b' };
  const FIORELLI = S.nuevo({ cuerpo: '#2a2a32', cuello: '#f4efe2', chistera: true, barba: '#3a2a20', pelo: 'corto' });
  const OBRERO19 = S.nuevo({ cuerpo: '#5a6a7a', cuello: '#e8e0cf', gorro: '#3a3a3a', pelo: 'corto' });

  let TL = null; const SFX = [], vistos = new Set();
  window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  window.setTimeline = tl => { TL = tl; };
  const hablaDe = (l, t) => { if (!l || !l.env || t < l.inicio || t > l.fin) return 0; const j = Math.floor((t - l.inicio) * 30); return l.env[Math.min(j, l.env.length - 1)] || 0; };
  const ini = l => l.inicio - (l.escena === 'nube' ? 0 : (l.pausa_antes || 0)) - .05; // la pausa antes de la nube es de Bob (su fantasma sube)
  const T = (k, v, color) => ({ k, v, color });

  // ---------- el reloj: hh = horas desde la medianoche del primer día (8 = 8 AM; 13 = erupción; 31 = 7 AM del día siguiente) ----------
  const HH_CLIMAX = 31;
  const hora = hh => { const x = Math.floor(((hh % 24) + 24) % 24); return x === 0 ? '12 AM' : x < 12 ? x + ' AM' : x === 12 ? '12 PM' : (x - 12) + ' PM'; };
  const estado = hh => ({ erup: clamp((hh - 13) / 1.2), osc: clamp((hh - 13.3) / 5) * .8, pomez: clamp((hh - 13.5) / 16), cae: hh > 13.4 && hh < 31.5 ? 1 : 0, nube: clamp(hh - 30) * .42 });
  const ledgerHora = (hh, extra) => [T('DATE', 'AD 79'), T('TIME', hora(hh), hh >= 13 ? '#ff9a7a' : '#fff'), extra || T('VESUVIUS', hh < 13 ? 'QUIET' : 'ERUPTING', hh < 13 ? '#9dff9d' : '#ff9a7a')];

  // ---------- fondo: cielo, el Vesubio y su columna ----------
  const VX = 700, VY = 700, VB = 1120; // cima y base del Vesubio
  function cielo(t, osc) {
    const g = c.createLinearGradient(0, 0, 0, B); g.addColorStop(0, mixC('#6eaee0', '#1e1814', osc)); g.addColorStop(.7, mixC('#cfe3ef', '#3a2c24', osc)); g.addColorStop(1, mixC('#f4e3c3', '#5a3a2a', osc)); c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (osc < .3) for (let i = 0; i < 4; i++) { const x = ((i * 290 + t * (12 + i * 4)) % (W + 400)) - 200, y = 260 + i * 70; c.fillStyle = `rgba(255,255,255,${.85 * (1 - osc / .3)})`; c.beginPath(); c.ellipse(x, y, 90, 26, 0, 0, 7); c.ellipse(x + 50, y - 16, 60, 28, 0, 0, 7); c.fill(); }
  }
  function vesubio(t, erup, osc) {
    c.fillStyle = mixC('#7a8a5a', '#2e2620', osc); c.strokeStyle = INK; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-100, VB); c.quadraticCurveTo(300, VB - 120, VX - 90, VY + 10); c.lineTo(VX - 40, VY - 4 + erup * 18); c.lineTo(VX + 40, VY - 4 + erup * 18); c.lineTo(VX + 90, VY + 10); c.quadraticCurveTo(1000, VB - 160, W + 100, VB - 60); c.lineTo(W + 100, VB + 40); c.lineTo(-100, VB + 40); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = `rgba(40,60,30,${.35 * (1 - osc)})`; c.lineWidth = 3; for (let i = 0; i < 9; i++) { const y = VB - 30 - i * 40, w = 80 + (VB - y) * .9; c.beginPath(); for (let x = -w; x < w; x += 22) { c.moveTo(VX + x, y); c.lineTo(VX + x + 10, y); } c.stroke(); } // viñas en las laderas
    if (erup > 0) { const g = c.createRadialGradient(VX, VY + 10, 4, VX, VY + 10, 140); g.addColorStop(0, `rgba(255,170,60,${.9 * erup})`); g.addColorStop(1, 'rgba(255,90,30,0)'); c.fillStyle = g; c.fillRect(VX - 150, VY - 140, 300, 300); }
  }
  function columna(t, k, osc) { // la columna "como un pino" de Plinio: sube y se abre arriba
    if (k <= 0) return; const top = lerp(VY, 140, ease(k)), n = 46;
    for (let i = 0; i < n; i++) { const f = i / n, y = lerp(VY, top, f), r = 34 + f * 70 + rnd(i) * 20, x = VX + Math.sin(f * 5 + t * .8 + i) * 16 * f;
      c.fillStyle = mixC('#8a7f74', '#4a3f38', rnd(i + 3) * .6 + osc * .3); c.beginPath(); c.arc(x, y - (t * 30 % 20), r, 0, 7); c.fill(); }
    const sp = ease(clamp((k - .4) / .6)); // el paraguas arriba
    for (let i = 0; i < 40; i++) { const f = i / 40, x = lerp(VX - 760 * sp, VX + 520 * sp, f), y = top + Math.sin(f * 9 + t) * 26 + rnd(i) * 40, r = 70 + rnd(i + 5) * 60;
      c.fillStyle = mixC('#9a8f84', '#3e352f', rnd(i + 9) * .5 + osc * .4); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
    if (osc > .3) { const g = c.createLinearGradient(0, top, 0, VY); g.addColorStop(0, 'rgba(255,120,40,0)'); g.addColorStop(1, `rgba(255,120,40,${.35 * osc})`); c.fillStyle = g; c.fillRect(VX - 140, top, 280, VY - top);
      if (Math.sin(t * 3.1) > .93) { c.strokeStyle = 'rgba(230,240,255,.95)'; c.lineWidth = 5; c.beginPath(); let x = VX - 60 + rnd(Math.floor(t * 3)) * 120, y = top + 60; c.moveTo(x, y); for (let j = 0; j < 6; j++) { x += (rnd(j + t) - .5) * 80; y += 60; c.lineTo(x, y); } c.stroke(); } } // rayos en la columna
  }
  // ---------- la calle de Pompeya ----------
  const MUROS = ['#b8442e', '#d9a45a', '#e8d9b8', '#c96a3a', '#a33a2a'];
  const CASAS = [[-40, 230, 300], [190, 210, 250], [400, 250, 330], [650, 220, 270], [870, 240, 310]];
  function casa(i, x, w, h, o) {
    const s = i % 5, top = B - h, roto = o.rotos && o.rotos[i];
    c.fillStyle = mixC(MUROS[s], '#2a201a', o.osc * .55); c.fillRect(x, top, w, h); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x, top, w, h);
    c.fillStyle = mixC('#5a2a20', '#1a1210', o.osc * .5); c.fillRect(x, B - 70, w, 70); // zócalo
    c.fillStyle = '#2a1c14'; c.fillRect(x + w * .18, B - 150, w * .5, 150); c.fillStyle = '#c9b48a'; c.fillRect(x + w * .16, B - 70, w * .54, 14); // tienda con mostrador
    for (let j = 0; j < 2; j++) { c.fillStyle = '#c96a3a'; c.beginPath(); c.ellipse(x + w * .3 + j * w * .2, B - 76, 14, 10, 0, 0, 7); c.fill(); } // dolia en el mostrador
    c.fillStyle = mixC('#3a2a20', '#ffb35a', o.luces || 0); c.fillRect(x + w * .75, top + 40, 26, 34); // ventanita alta
    if (!roto) { c.fillStyle = mixC('#b5552e', '#3a2a22', o.osc * .5); c.beginPath(); c.moveTo(x - 16, top); c.lineTo(x + w / 2, top - 46); c.lineTo(x + w + 16, top); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2; for (let k = 1; k < 8; k++) { c.beginPath(); c.moveTo(x - 16 + k * (w + 32) / 8, top); c.lineTo(x + w / 2 + (k - 4) * 4, top - 40); c.stroke(); }
      if (o.pomez > 0) { c.fillStyle = '#d9d0c0'; c.beginPath(); c.moveTo(x - 10, top - 2); c.lineTo(x + w / 2, top - 46 - o.pomez * 60); c.lineTo(x + w + 10, top - 2); c.closePath(); c.fill(); } }
    else { c.fillStyle = '#3a2a22'; c.beginPath(); c.moveTo(x, top); for (let k = 0; k <= 8; k++) c.lineTo(x + k * w / 8, top + 20 + rnd(k + i) * 50); c.lineTo(x + w, top); c.fill(); c.fillStyle = '#d9d0c0'; c.fillRect(x + 10, top + 60, w - 20, 40); }
  }
  function calle(t, o) { // casas, acera alta y los pasos de piedra de Pompeya
    CASAS.forEach(([x, w, h], i) => casa(i, x, w, h, o));
    c.fillStyle = mixC('#b9a888', '#3a3028', o.osc * .6); c.fillRect(0, B, W, 60); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-5, B, W + 10, 60); // acera
    c.fillStyle = mixC('#7a6a56', '#2a221c', o.osc * .6); c.fillRect(0, B + 60, W, H - B - 60);
    for (let i = 0; i < 3; i++) { c.fillStyle = mixC('#9a8a72', '#3a3028', o.osc * .6); c.beginPath(); c.ellipse(380 + i * 150, B + 200, 56, 26, 0, 0, 7); c.fill(); c.stroke(); } // pasos de piedra
    c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 6; for (const y of [B + 140, B + 260]) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } // rodadas de carro
    if (o.pomez > 0) { const p = o.pomez * 150; c.fillStyle = '#d9d0c0'; c.beginPath(); c.moveTo(0, H); c.lineTo(0, B + 60 - p); for (let x = 0; x <= W; x += 60) c.lineTo(x, B + 60 - p + Math.sin(x * .03) * 12); c.lineTo(W, H); c.fill();
      c.fillStyle = 'rgba(120,110,100,.4)'; for (let i = 0; i < 120; i++) c.fillRect(rnd(i) * W, B + 70 - p + rnd(i + 1) * (H - B), 6, 5); }
  }
  function caePomez(t, a) { if (a <= 0) return; c.fillStyle = `rgba(225,218,205,${.9 * a})`; for (let i = 0; i < 140; i++) { const x = (rnd(i) * W + t * 40) % W, y = ((t * (500 + rnd(i + 2) * 300) + rnd(i + 1) * H) % H); c.fillRect(x, y, 6 + rnd(i) * 5, 6 + rnd(i) * 5); } }
  function oleada(t, k) { // la nube ardiente baja de la montaña (derecha) y barre la ciudad: cuerpo oscuro, borde incandescente
    if (k <= 0) return; const x0 = lerp(W + 250, -500, k);
    c.save(); c.fillStyle = '#3a2a24'; c.fillRect(x0 + 200, 0, W + 600, H);
    for (let i = 0; i < 80; i++) { const f = rnd(i), y = 200 + f * (H - 150), x = x0 + rnd(i + 4) * 260 + Math.sin(t * 2.5 + i) * 34 + (1 - f) * 160 + (rnd(i + 8) > .6 ? 260 : 0), r = 110 + rnd(i + 7) * 130;
      const g = c.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r); g.addColorStop(0, mixC('#b08a70', '#7a5a48', rnd(i + 2))); g.addColorStop(.7, '#4a3428'); g.addColorStop(1, '#3a2a24'); c.fillStyle = g; c.beginPath(); c.arc(x, y - (t * 40 % 30), r, 0, 7); c.fill(); }
    c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 14; i++) { const y = 500 + i * 100, x = x0 + 40 + Math.sin(t * 3 + i) * 40, r = 160 + 40 * Math.sin(t * 5 + i); const g = c.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(255,140,40,${.55 * clamp((y - 400) / 900)})`); g.addColorStop(1, 'rgba(255,80,20,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
    const g = c.createLinearGradient(0, B - 400, 0, H); g.addColorStop(0, 'rgba(255,110,40,0)'); g.addColorStop(1, 'rgba(255,110,40,.5)'); c.fillStyle = g; c.fillRect(x0, B - 400, W - x0 + 600, H); c.restore();
  }
  function vista(t, hh, o = {}) { // el plano general de la ciudad a la hora hh
    const e = estado(hh);
    cielo(t, e.osc);
    if (e.osc > .2) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(VX, VY - 100, 40, VX, VY - 100, 700); g.addColorStop(0, `rgba(255,110,30,${.5 * e.osc})`); g.addColorStop(1, 'rgba(255,60,20,0)'); c.fillStyle = g; c.fillRect(0, 0, W, B); c.restore(); }
    vesubio(t, e.erup, e.osc); columna(t, e.erup, e.osc);
    calle(t, { osc: e.osc, pomez: e.pomez, rotos: e.pomez > .35 ? [false, false, true, false, e.pomez > .7] : null, luces: e.osc > .3 ? .8 : 0 });
    if (o.gente) o.gente(e);
    oleada(t, e.nube); caePomez(t, e.cae * (o.sinPomez ? 0 : 1));
    if (e.osc > 0) { c.fillStyle = `rgba(20,12,8,${.2 * e.osc})`; c.fillRect(0, 0, W, H); }
    return e;
  }
  function brasas(t, a = 1) { for (let i = 0; i < 40; i++) { const f = (t * .35 + rnd(i)) % 1; c.fillStyle = `rgba(255,${180 + (i % 3) * 25},80,${a * (1 - f)})`; c.fillRect(rnd(i + 7) * W + Math.sin(t * 2 + i) * 30, H - f * H * 1.1, 5, 5); } }
  const ledgerClimax = () => [T('DATE', 'AD 79'), T('TIME', '7 AM', '#ff9a7a'), T('STILL IN TOWN', '1,000+', '#ff9a7a')];
  function climax(t, lt) {
    c.save(); const z = 1.06 + .05 * clamp(lt / 5); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2);
    vista(t, HH_CLIMAX, { gente: () => corren(t, 1, true) }); c.restore(); brasas(t, .8);
    C.grande(c, W, 430, '18 HOURS', 1, 1.12 + .03 * Math.sin(t * 6), '#ffd23f'); C.grande(c, W, 565, 'TO GET OUT', 1, .78, '#ffffff');
  }
  function corren(t, a, panico) { // gente huyendo hacia el mar (izquierda) con bultos y almohadas en la cabeza
    for (let i = 0; i < 5; i++) { const x = W + 80 - ((t * (110 + i * 18) + i * 260) % (W + 260)), y = B + 120 + (i % 3) * 60;
      S.dibujar(c, x, y, .85, { ...ROMANOS[i], anda: t * 1.6 + i, dir: -1, cara: panico ? 'miedo' : 'serio', t, manoD: [40, -230], manoT: [-20, -235], codoD: -1, codoT: 1 });
      c.fillStyle = '#f4efe2'; c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.roundRect(x - 40, y - .85 * 290, 80, 28, 10); c.fill(); c.stroke(); } // almohada (Plinio)
  }
  function pan(x, y, r, quemado) { c.fillStyle = quemado ? '#2a2220' : '#c98a3a'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = quemado ? '#4a3a34' : '#8a5a22'; c.lineWidth = 2.5; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c.beginPath(); c.moveTo(x + Math.cos(a) * r * .25, y + Math.sin(a) * r * .25); c.lineTo(x + Math.cos(a) * r * .92, y + Math.sin(a) * r * .92); c.stroke(); }
    c.beginPath(); c.arc(x, y, r * .25, 0, 7); c.stroke(); }
  function panaderia(t, o = {}) { // la panadería de Modesto: horno de ladrillo, molinos de piedra volcánica, panes
    const osc = o.osc || 0; c.fillStyle = mixC('#b8442e', '#2a1a14', osc); c.fillRect(0, 0, W, H); c.fillStyle = mixC('#e8d9b8', '#3a2e26', osc); c.fillRect(0, 0, W, 300);
    c.fillStyle = mixC('#5a2a20', '#1a1210', osc); c.fillRect(0, 1180, W, 120);
    // horno
    const ox = 700, oy = 1180; c.fillStyle = mixC('#a8643a', '#2a1a14', osc); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(ox - 260, oy); c.lineTo(ox - 260, oy - 260); c.quadraticCurveTo(ox, oy - 520, ox + 260, oy - 260); c.lineTo(ox + 260, oy); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2; for (let y = oy - 30; y > oy - 400; y -= 34) { c.beginPath(); c.moveTo(ox - 260, y); c.lineTo(ox + 260, y); c.stroke(); }
    c.fillStyle = '#1a1210'; c.beginPath(); c.moveTo(ox - 110, oy - 40); c.lineTo(ox - 110, oy - 160); c.quadraticCurveTo(ox, oy - 260, ox + 110, oy - 160); c.lineTo(ox + 110, oy - 40); c.closePath(); c.fill();
    if (!o.frio) { const g = c.createRadialGradient(ox, oy - 100, 10, ox, oy - 100, 160); g.addColorStop(0, `rgba(255,170,60,${.85 + .1 * Math.sin(t * 9)})`); g.addColorStop(1, 'rgba(255,90,30,0)'); c.fillStyle = g; c.fillRect(ox - 160, oy - 260, 320, 240); }
    for (let k = 0; k < 4; k++) pan(ox - 60 + k * 40, oy - 70, 18, o.quemado);
    // molino de piedra volcánica (reloj de arena)
    const mx = 200, my = 1180; c.fillStyle = mixC('#4a4448', '#1a1818', osc); c.strokeStyle = INK; c.lineWidth = 4;
    c.beginPath(); c.moveTo(mx - 80, my); c.lineTo(mx - 30, my - 170); c.lineTo(mx - 90, my - 340); c.lineTo(mx + 90, my - 340); c.lineTo(mx + 30, my - 170); c.lineTo(mx + 80, my); c.closePath(); c.fill(); c.stroke();
    c.save(); c.translate(mx, my - 210); c.rotate(Math.sin(t * 1.2) * .08); c.fillStyle = '#6b4a2b'; c.fillRect(-150, -8, 300, 16); c.restore();
    // la mesa con los panes
    c.fillStyle = mixC('#8a5a32', '#2a1a14', osc); c.fillRect(60, 1380, 960, 40); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(60, 1380, 960, 40); c.fillRect(90, 1420, 20, 260); c.fillRect(970, 1420, 20, 260);
    const n = o.panes ?? 9; for (let k = 0; k < n; k++) pan(130 + (k % 9) * 102, 1350 - Math.floor(k / 9) * 46, 42, o.quemado);
  }

  const ESC = {
    gancho(t, lt, d, l) {
      if (t < .05) { sfx('golpe', 0, .9); sfx('whoosh', 0, .6); sfx('temblor', 0, .6); sfx('derrumbe', .2, .5); sfx('gritos', .4, .25, 3); }
      climax(t, lt);
      if (lt > d * .72) C.grande(c, W, 700, 'WHY STAY?', clamp((lt - d * .72) * 5), .8, '#ff9a8a');
      return ledgerClimax();
    },
    rebobina(t, lt, d, l) { // ◀◀ de las 7 de la mañana a la mañana tranquila del día anterior
      const k = clamp(lt / Math.min(d * .55, 2.4)), hh = lerp(HH_CLIMAX, 8, ease(k));
      if (lt < .05) sfx('rebobina', ini(l), .6, 1.6);
      vista(t, hh, { gente: e => k >= 1 && paseo(t) });
      if (k < 1) { c.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2); C.grande(c, W, 430, '◀◀ REWIND', 1, 1, '#ffffff'); }
      else { if (lt - d * .55 < .05) sfx('pajaros', t, .3, 3); C.grande(c, W, 430, 'POMPEII · 8 AM', clamp((lt - d * .55) * 5), .85, '#ffd23f'); }
      return ledgerHora(hh);
    },
    panadero(t, lt, d, l) {
      panaderia(t); const hb = hablaDe(l, t);
      S.dibujar(c, 520, 1780, 2, { ...PJ.BAKER.ropa, manoD: [90, -250], manoT: [-60, -200], codoD: -1, cara: 'orgulloso', mira: .3, habla: hb, t });
      c.save(); c.translate(520 + 2 * 90, 1780 - 2 * 262); c.fillStyle = '#8a5a32'; c.fillRect(-120, -10, 240, 18); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-120, -10, 240, 18); for (let k = 0; k < 4; k++) pan(-80 + k * 54, -32, 24); c.restore();
      C.grande(c, W, 430, '81 LOAVES', clamp(lt * 4), 1, '#ffd23f');
      return ledgerHora(9, T('BREAD', '81 LOAVES', '#ffd23f'));
    },
    erupcion(t, lt, d, l) { // la una de la tarde: la montaña revienta
      const tb = Math.min(.6, d * .2), k = clamp((lt - tb) / (d * .7)), hh = lt < tb ? 12.9 : lerp(13, 14.2, k);
      if (Math.abs(lt - tb) < .02) { sfx('golpe', t, 1); sfx('temblor', t, .9, 3); sfx('derrumbe', t + .1, .5); }
      const sac = lt > tb && lt < tb + 1 ? (1 - (lt - tb)) * 14 : 0; c.save(); c.translate(Math.sin(t * 70) * sac, Math.cos(t * 60) * sac);
      vista(t, hh, { gente: () => { for (let i = 0; i < 4; i++) S.dibujar(c, 160 + i * 250, B + 170 + (i % 2) * 40, .95, { ...ROMANOS[i], cara: lt > tb ? 'sorpresa' : 'neutral', mira: .8, t, cabeza: lt > tb ? -.3 : 0, manoD: lt > tb ? [70, -260] : [40, -100], manoT: [-40, -100], codoD: -1 }); } });
      c.restore();
      if (lt > tb + .3) { const top = lerp(VY, 140, ease(k)); c.fillStyle = '#ffd23f'; c.fillRect(1010, top, 10, VY - top); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(1010, top, 10, VY - top); }
      C.grande(c, W, 430, lt > d * .5 ? '20 MILES HIGH' : '1 PM', 1, lt > d * .5 ? 1 : 1.1, lt > d * .5 ? '#ffd23f' : '#ffffff');
      return ledgerHora(hh, T('COLUMN', lt > tb ? '~20 MI' : '0', '#ff9a7a'));
    },
    piedras(t, lt, d, l) { // llueve piedra pómez toda la tarde y toda la noche; los tejados ceden
      const k = clamp(lt / d), hh = lerp(14.5, 26, k);
      if (lt < .05) { sfx('lluvia', ini(l), .5, d + .5); }
      if (Math.abs(lt - d * .55) < .02) sfx('derrumbe', t, .9);
      vista(t, hh, { gente: () => corren(t, 1, false) });
      C.grande(c, W, 430, 'IT RAINED STONES', 1, 1, '#ffd23f'); if (k > .6) C.grande(c, W, 555, '~9 FT DEEP', clamp((k - .6) * 5), .7, '#ffffff');
      return ledgerHora(hh, T('PUMICE', '~' + Math.round(estado(hh).pomez * 9) + ' FT', '#ffd23f'));
    },
    huyen(t, lt, d, l) {
      const hh = lerp(26, 27, clamp(lt / d));
      vista(t, hh, { gente: () => corren(t, 1, true) });
      C.grande(c, W, 430, 'RUN.', clamp(lt * 4), 1.2, '#ff9a8a');
      return ledgerHora(hh, T('FLED', 'MOST', '#9dff9d'));
    },
    bob(t, lt, d, l) { // Bob vuelve a la panadería a por el pan... y se le cae el tejado
      const tb = d * .42, tf = lt - tb;
      if (Math.abs(tf) < .02) { sfx('derrumbe', t, 1); sfx('golpe', t, 1); sfx('temblor', t, .5); }
      if (lt < .05) sfx('lluvia', ini(l), .4, d + 2);
      const sac = tf > 0 && tf < .5 ? (1 - tf / .5) * 16 : 0; c.save(); c.translate(Math.sin(t * 70) * sac, Math.cos(t * 63) * sac);
      panaderia(t, { osc: .45, panes: 5 }); caePomez(t, 1);
      const bx = 560, by = 1760;
      if (tf < 0) { const sube = clamp(lt / (tb * .6));
        S.dibujar(c, bx, by, 1.9, { ...BOB, cara: lt > tb * .5 ? 'feliz' : 'sorpresa', manoD: [40, -300 * sube - 120 * (1 - sube)], manoT: [-60, -120], codoD: -1, t, salto: lt > tb * .5 ? Math.abs(Math.sin(lt * 9)) * 18 : 0 });
        pan(bx + 1.9 * 40, by - 1.9 * 320 - (lt > tb * .5 ? Math.abs(Math.sin(lt * 9)) * 18 : 0), 46);
        // el techo cruje encima
        c.fillStyle = '#3a2a22'; c.fillRect(0, 0, W, 120); for (let i = 0; i < 6; i++) { c.strokeStyle = '#1a1210'; c.lineWidth = 4; c.beginPath(); c.moveTo(300 + i * 90, 120); c.lineTo(310 + i * 90 + Math.sin(i) * 20, 120 + lt / tb * 60); c.stroke(); } }
      else { const cae = clamp(tf / .25);
        for (let i = 0; i < 18; i++) { const x = 260 + rnd(i) * 600, y = lerp(-100, by - 40 - rnd(i + 2) * 160, cae); c.save(); c.translate(x, y); c.rotate(rnd(i + 3) * 3); c.fillStyle = i % 3 ? '#b5552e' : '#d9d0c0'; c.fillRect(-50, -14, 100, 28); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-50, -14, 100, 28); c.restore(); }
        if (cae >= 1) { S.aplastado(c, bx - 40, by + 10, 1.3, BOB); pan(bx + 190, by - 20, 40); }
        if (tf > .9) S.fantasma(c, bx, by - 60, 1.5, clamp((tf - .9) / 2.6), t);
        if (tf < .2) { c.fillStyle = `rgba(255,250,220,${1 - tf / .2})`; c.fillRect(-50, -50, W + 100, H + 100); } }
      c.restore();
      const insulto = t > lerp(l.inicio, l.fin, .5);
      C.grande(c, W, 430, insulto ? 'BOB, YOU IDIOT.' : 'FOR THE BREAD.', 1, 1, insulto ? '#ff9a8a' : '#ffd23f');
      return ledgerHora(27, T('BOB', tf > 1 ? 'GHOST' : tf > 0 ? '?!' : 'HUNGRY', tf > 1 ? '#c9c4ff' : '#fff'));
    },
    nube(t, lt, d, l) { // al amanecer: la nube ardiente barre la ciudad
      const k = clamp(lt / (d * .9)), hh = lerp(30, 31.6, k);
      if (lt < .05) { sfx('temblor', ini(l), .9, d); sfx('fuego', ini(l) + .3, .6, d); sfx('whoosh', ini(l) + .2, .7); }
      vista(t, hh, { gente: () => {} });
      brasas(t, k);
      C.grande(c, W, 430, 'AT HIGHWAY SPEED', 1, 1, '#ff9a7a');
      return ledgerHora(hh, T('CLOUD', '~' + Math.round(lerp(200, 400, k)) + '°C', '#ff9a7a'));
    },
    moldes(t, lt, d, l) { // 1863: Fiorelli rellena con yeso los huecos que dejaron en la ceniza
      const k = clamp(lt / d);
      if (lt < .05) { sfx('clink', ini(l) + .4, .4); sfx('clink', ini(l) + 1.1, .35); }
      c.fillStyle = '#9ac2e0'; c.fillRect(0, 0, W, 700); c.fillStyle = '#7a8a5a'; c.beginPath(); c.moveTo(0, 700); c.quadraticCurveTo(540, 380, W, 700); c.fill(); // el Vesubio, tranquilo otra vez
      // corte del terreno: capas de pómez y ceniza
      const capas = [['#c9b48a', 700, 860], ['#d9d0c0', 860, 1150], ['#8a7f74', 1150, 1500], ['#7a6a56', 1500, H]];
      capas.forEach(([col, a, b]) => { c.fillStyle = col; c.fillRect(0, a, W, b - a); }); c.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < 200; i++) c.fillRect(rnd(i) * W, 860 + rnd(i + 1) * 640, 5, 4);
      c.fillStyle = '#e8e0cf'; c.font = '800 30px Inter'; c.textAlign = 'left'; c.fillText('PUMICE', 30, 1000); c.fillText('ASH', 30, 1330);
      // el molde de Bob: gris, con su gorrito y su pan
      const a = ease(clamp((k - .25) / .3)); c.save(); c.globalAlpha = a; S.aplastado(c, 600, 1420, 2.2, { cuerpo: '#e8e4dc', bob: '#e8e4dc' }); pan(930, 1400, 56); c.restore();
      if (a < 1) { c.fillStyle = '#5a4a3e'; c.globalAlpha = 1 - a; c.beginPath(); c.ellipse(560, 1410, 420, 60, 0, 0, 7); c.fill(); c.globalAlpha = 1; }
      // Fiorelli echando yeso por un agujero
      S.dibujar(c, 300, 860, 1.1, { ...FIORELLI, manoD: [80, -180], manoT: [40, -200], codoD: 1, cara: 'serio', mira: .6, t, inclina: .2 });
      if (k < .5) { c.strokeStyle = '#f4f1ea'; c.lineWidth = 12; c.beginPath(); c.moveTo(390, 680); c.quadraticCurveTo(420, 900, 430, 1360); c.stroke(); }
      S.dibujar(c, 820, 860, 1, { ...OBRERO19, manoD: [60, -120], manoT: [-40, -110], cara: k > .5 ? 'sorpresa' : 'neutral', t, prop: 'martillo', propAng: .4 });
      if (k > .6) { c.strokeStyle = '#ff3b30'; c.lineWidth = 10; c.beginPath(); c.ellipse(930, 1400, 90, 80, 0, 0, 7); c.stroke(); C.grande(c, W, 1630, 'IS THAT... BREAD?', clamp((k - .6) * 5), .65, '#ffffff'); }
      C.grande(c, W, 430, '1863 · PLASTER', clamp(lt * 4), 1, '#ffd23f');
      return [T('YEAR', 'AD 1863'), T('DIGGER', 'FIORELLI'), T('CASTS', 'PLASTER', '#ffd23f')];
    },
    horno(t, lt, d, l) { // el horno de hoy: 81 panes carbonizados
      panaderia(t, { frio: true, quemado: true, osc: .35, panes: 18 });
      C.grande(c, W, 430, '81 LOAVES', 1, 1.05, '#ffd23f'); C.grande(c, W, 560, 'STILL WAITING', clamp((lt - .6) * 4), .75, '#ffffff');
      return [T('DATE', 'TODAY'), T('BREAD', 'CARBONIZED', '#ffd23f'), T('LOAVES', '81')];
    },
  };
  function paseo(t) { // la mañana tranquila: gente paseando, un carro
    for (let i = 0; i < 4; i++) { const dir = i % 2 ? 1 : -1, x = ((t * 50 * dir + i * 300) % (W + 200) + W + 200) % (W + 200) - 100;
      S.dibujar(c, x, B + 130 + (i % 2) * 70, .9, { ...ROMANOS[i], anda: t * .9 + i, dir, cara: 'feliz', t }); }
  }

  // final: ▶▶ del horno de hoy al clímax (el último fotograma es el primero)
  function vuelta(t, k, l, lt, d, v0) {
    const tf = t - TL.total, kk = clamp(k / .8), e = ease(kk), hh = lerp(8, HH_CLIMAX, e);
    if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { vista(t, hh, { gente: () => corren(t, 1, true) }); brasas(t, e);
      const a = clamp(1 - kk / .2); if (a > 0) { enCapa(() => ESC.horno(t, lt, d, l)); c.globalAlpha = a; c.drawImage(oc, 0, 0); c.globalAlpha = 1; }
      c.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2);
      const fz = clamp((kk - .75) / .25); if (fz > 0) { enCapa(() => climax(tf, 0)); c.globalAlpha = fz; c.drawImage(oc, 0, 0); c.globalAlpha = 1; }
      C.grande(c, W, 430, '▶▶ ' + hora(hh), 1 - fz, 1, '#ffffff'); return ledgerHora(hh); }
    climax(tf, 0); return ledgerClimax();
  }

  // miniatura (docs/08-miniaturas.md): Bob aterrado, la nube detrás, texto corto y flecha roja
  window.miniatura = function (cx, MW, MH) {
    const prev = c; c = cx; const v = MW > MH;
    c.save(); if (v) { c.scale(MW / 1280, MH / 720); } else c.scale(MW / W, MH / H);
    if (v) { c.save(); c.translate(0, -711); c.scale(1.185, 1.185); vista(2.3, 30.6, { gente: () => {} }); c.restore(); }
    else vista(2.3, 30.6, { gente: () => {} });
    const bx = v ? 300 : 360, by = v ? 760 : 1760, bs = v ? 2.2 : 2.6;
    S.dibujar(c, bx, by, bs, { ...BOB, cara: 'miedo', mira: 1, t: 1, manoD: [80, -170], manoT: [-60, -150], codoD: 1 }); pan(bx + bs * 80, by - bs * 172, 30 * bs);
    const tx = v ? 900 : 540, ty = v ? 150 : 420; const prevW = W;
    c.save(); if (v) { c.translate(tx - 540, 0); } C.grande(c, 1080, ty, '18 HOURS', 1, v ? .85 : 1.1, '#ffd23f'); c.restore();
    c.save(); if (v) c.translate(tx - 540, 0); C.grande(c, 1080, ty + (v ? 110 : 140), 'NOT ENOUGH', 1, v ? .62 : .8, '#ffffff'); c.restore();
    c.strokeStyle = '#ff3b30'; c.lineWidth = 16; c.lineCap = 'round'; const ax = v ? 820 : 640, ay = v ? 430 : 1150, bx2 = v ? 980 : 900, by2 = v ? 330 : 900;
    c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx2, by2); c.stroke(); c.fillStyle = '#ff3b30'; c.beginPath(); const an = Math.atan2(by2 - ay, bx2 - ax); c.moveTo(bx2 + Math.cos(an) * 20, by2 + Math.sin(an) * 20); c.lineTo(bx2 + Math.cos(an + 2.5) * 50, by2 + Math.sin(an + 2.5) * 50); c.lineTo(bx2 + Math.cos(an - 2.5) * 50, by2 + Math.sin(an - 2.5) * 50); c.fill();
    const g = c.createRadialGradient(v ? 640 : 540, v ? 360 : 960, 200, v ? 640 : 540, v ? 360 : 960, v ? 820 : 1200); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = g; c.fillRect(0, 0, v ? 1280 : W, v ? 720 : H);
    c.restore(); c = prev;
  };

  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    const L = TL.lineas; let i = 0;
    for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const v0 = L[L.length - 1].fin + .35;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.gancho)(t, lt, d, l);
    if (i > 0 && L[i - 1].escena !== l.escena && lt < .15) { c.fillStyle = `rgba(255,255,255,${.6 * (1 - lt / .15)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .5); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(AD \d+|~[\d,]+.*|\d+ [AP]M)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    const q = PJ[l.quien];
    if (q) C.etiqueta(c, W, H, q.nombre, q.color, clamp((t - l.inicio + .1) * 5) * clamp((l.fin + .2 - t) * 5));
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, q ? q.color : null);
  };
  window.__ready = true;
})();
