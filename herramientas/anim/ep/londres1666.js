// Short 001: el Gran Incendio de Londres, 2-6 de septiembre de 1666. Formato MAPA VIVO: el fuego se extiende calle a calle.
// escenas: inicio | alcalde | extiende | rio | queso | paul | polvora | soldado | bob | balance | monumento  (+ bucle al primer fotograma)
(function () {
  const W = 1080, H = 1920, S = Stickman, P = Paris, C = Capa;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', B = 1250;

  // ---------- reparto NUEVO, vestido de 1666 ----------
  const PJ = {
    MAYOR: { nombre: 'LORD MAYOR · 1666', color: '#f2e6c0', ropa: S.nuevo({ cuerpo: '#efe8da', cuello: '#d9cfb8', cinto: '#d9b44a', gorro: '#f4efe2', pelo: 'corto', colorPelo: '#6b6b6b', barba: '#8a8580' }) },
    PEPYS: { nombre: 'SAMUEL PEPYS · 1666', color: '#ffd35a', ropa: S.nuevo({ cuerpo: '#6a2a3a', cuello: '#f4efe2', cinto: '#3d2a1a', pelo: 'mono', colorPelo: '#3b2414' }) },
    SOLDIER: { nombre: 'SOLDIER · 1666', color: '#ff9a8a', ropa: S.nuevo({ cuerpo: '#a8282a', cuello: '#f4efe2', cinto: '#3a2a1a', gorro: '#2a2a2a', pelo: 'corto', prop: 'antorcha', propAng: -.2 }) },
  };
  const LONDINENSES = [S.nuevo({ cuerpo: '#5a4a3a', cuello: '#f4efe2', gorro: '#3a3030', pelo: 'corto' }), S.nuevo({ cuerpo: '#3a5a7a', cuello: '#f2ece0', cofia: '#f2ece0', pelo: 'mono', colorPelo: '#7a4a20' }),
    S.nuevo({ cuerpo: '#7a5a2a', cuello: '#5e4420', pelo: 'despeinado' }), S.nuevo({ cuerpo: '#6a3a5a', cuello: '#f4efe2', cofia: '#efe8da', pelo: 'mono' }), S.nuevo({ cuerpo: '#4a5a3a', cuello: '#36432a', gorro: '#5a4632', barba: '#4a3320' })];
  const BOB = { ...S.BOB, cuerpo: '#efe8da', cuello: '#d9cfb8' }; // Bob en camisón, durmiendo la siesta en el peor sitio

  let TL = null; const SFX = [], vistos = new Set();
  window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  window.setTimeline = tl => { TL = tl; };
  const hablaDe = (l, t) => { if (!l || !l.env || t < l.inicio || t > l.fin) return 0; const j = Math.floor((t - l.inicio) * 30); return l.env[Math.min(j, l.env.length - 1)] || 0; };
  const primera = esc => TL.lineas.find(l => l.escena === esc);
  const ini = l => l.inicio - (l.escena === 'balance' ? 0 : (l.pausa_antes || 0)) - .05; // la pausa antes del balance es de Bob (su fantasma sube)
  const cam = (z, fx, fy) => { c.translate(fx, fy); c.scale(z, z); c.translate(-fx, -fy); };
  const T = (k, v, color) => ({ k, v, color });

  // ---------- el reloj del incendio: h = horas desde la 1 de la madrugada del 2 de septiembre ----------
  const CASAS = [[0, 0], [7, 300], [24, 2500], [40, 6000], [60, 10000], [80, 12600], [96, 13200]];
  const casasEn = h => { for (let i = 1; i < CASAS.length; i++) if (h <= CASAS[i][0]) { const [a, x] = CASAS[i - 1], [b, y] = CASAS[i]; return lerp(x, y, (h - a) / (b - a)); } return 13200; };
  const horaDe = n => { for (let i = 1; i < CASAS.length; i++) if (n <= CASAS[i][1]) { const [a, x] = CASAS[i - 1], [b, y] = CASAS[i]; return lerp(a, b, (n - x) / (y - x)); } return 96; };
  const fecha = h => 'SEP ' + (2 + Math.floor((h + 1) / 24)) + ', 1666';
  const hora = h => { const x = Math.floor(h + 1) % 24; return x === 0 ? '12 AM' : x < 12 ? x + ' AM' : x === 12 ? '12 PM' : (x - 12) + ' PM'; };
  const fmt = n => n.toLocaleString('en-US');
  const noche = h => { const x = (h + 1) % 24; return x < 5 ? 1 : x < 7 ? 1 - (x - 5) / 2 : x < 19 ? 0 : x < 21 ? (x - 19) / 2 : 1; };

  // ---------- el mapa de la City (vista cenital) ----------
  const RIO0 = 1190, RIO1 = 1340, PANAD = { x: 690, y: 1120 }, PAUL = { x: 265, y: 690 }, TORRE = { x: 960, y: 1070 };
  const muralla = [[95, 1190], [80, 900], [110, 620], [200, 450], [420, 400], [700, 410], [900, 470], [1010, 640], [1030, 900], [1000, 1190]];
  const dentroMuralla = (x, y) => { let d = false; for (let i = 0, j = muralla.length - 1; i < muralla.length; j = i++) { const [xi, yi] = muralla[i], [xj, yj] = muralla[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) d = !d; } return d || y > 1150; };
  const casas = [];
  for (let gy = 430; gy < RIO0 - 12; gy += 30) for (let gx = 20; gx < W - 10; gx += 34) {
    const fila = Math.round((gy - 430) / 30), col = Math.round((gx - 20) / 34);
    if (fila % 4 === 3 || col % 5 === 4) continue; // calles
    const x = gx + (rnd(gx * 3 + gy) - .5) * 6, y = gy + (rnd(gx + gy * 7) - .5) * 5;
    if (Math.hypot((x - PAUL.x) / 1.7, y - PAUL.y) < 70) continue; // la catedral
    if (Math.abs(x - TORRE.x) < 70 && Math.abs(y - TORRE.y) < 70) continue; // la Torre
    const dentro = dentroMuralla(x, y); if (!dentro && x > 120 && y < 480) continue; // campos al norte
    const salva = (x > 870 && y > 860) || (x > 820 && y < 640) || (y < 470 && x > 300) || x < 40; // lo que el fuego NO alcanzó (NE, la Torre)
    const dx = x - PANAD.x, dy = y - PANAD.y, d = Math.hypot(dx < 0 ? dx * .55 : dx * 1.6, dy * .95) + rnd(x * y) * 70;
    casas.push({ x, y, w: 26 + rnd(x) * 6, h: 20 + rnd(y) * 5, s: Math.floor(rnd(x + y) * 5), salva, d });
  }
  const arden = casas.filter(k => !k.salva).sort((a, b) => a.d - b.d);
  arden.forEach((k, i) => { k.ti = horaDe(13200 * (i + .5) / arden.length); });
  casas.forEach(k => { if (k.salva) k.ti = 1e9; });
  const BRECHA = arden.filter((k, i) => k.ti > 64 && k.ti < 92 && i % 2 === 0); // casas voladas con pólvora justo antes de que llegue el fuego
  BRECHA.forEach(k => { k.vuela = k.ti - 5; });

  const TEJAS = ['#8a4a32', '#7a5a4a', '#5e5a60', '#9a5a3a', '#6b4a3a'];
  function mapa(t, h, o = {}) {
    // suelo y calles
    c.fillStyle = '#c9b48a'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#7fa25a'; c.fillRect(0, 0, W, 430); for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(60,90,40,.25)'; c.fillRect(rnd(i) * W, rnd(i + 9) * 400, 60, 30); }
    // el Támesis
    const g = c.createLinearGradient(0, RIO0, 0, RIO1); g.addColorStop(0, '#5c8a9a'); g.addColorStop(1, '#41687a'); c.fillStyle = g; c.fillRect(0, RIO0, W, RIO1 - RIO0);
    c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 2; for (let i = 0; i < 22; i++) { const x = ((rnd(i) * W - t * 25) % W + W) % W, y = RIO0 + 15 + rnd(i + 4) * (RIO1 - RIO0 - 30); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 12, y - 5, x + 24, y); c.stroke(); }
    c.fillStyle = '#5a7a4a'; c.fillRect(0, RIO1, W, H - RIO1); c.fillStyle = '#c9b48a'; c.fillRect(0, RIO1, W, 26);
    // Southwark al otro lado
    for (let i = 0; i < 26; i++) { const x = 20 + i * 41, y = RIO1 + 40 + (i % 3) * 30; c.fillStyle = TEJAS[i % 5]; c.fillRect(x, y, 30, 22); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1.5; c.strokeRect(x, y, 30, 22); }
    // el puente de Londres, con casas encima
    c.fillStyle = '#b8ab92'; c.fillRect(615, RIO0 - 10, 50, RIO1 - RIO0 + 20); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(615, RIO0 - 10, 50, RIO1 - RIO0 + 20);
    for (let y = RIO0 + 4; y < RIO1 - 10; y += 22) { const quema = y < RIO0 + 40 && h > 3; c.fillStyle = quema ? '#2a2422' : TEJAS[(y / 22 | 0) % 5]; c.fillRect(619, y, 18, 16); c.fillRect(643, y, 18, 16); }
    // muralla y puertas
    c.strokeStyle = '#8f8778'; c.lineWidth = 10; c.lineJoin = 'round'; c.beginPath(); muralla.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
    c.strokeStyle = 'rgba(29,27,38,.5)'; c.lineWidth = 2; c.stroke();
    // casas
    for (const k of casas) {
      if (o.reconstruye) { const a = clamp((o.reconstruye - rnd(k.x * 3 + k.y)) * 3); if (k.ti < 96 && a < 1) { c.fillStyle = '#3a3330'; c.fillRect(k.x, k.y, k.w, k.h); } if (k.ti >= 96 || a > 0) { c.save(); if (k.ti < 96) c.globalAlpha = a; techo(k, k.ti < 96 ? '#a8543a' : TEJAS[k.s]); c.restore(); } continue; }
      const voló = k.vuela && h >= k.vuela;
      if (voló) { c.fillStyle = '#d9c9a4'; c.fillRect(k.x - 2, k.y - 2, k.w + 4, k.h + 4); for (let j = 0; j < 4; j++) { c.fillStyle = '#8a7a64'; c.fillRect(k.x + rnd(j + k.x) * k.w, k.y + rnd(j + k.y) * k.h, 5, 4); } continue; }
      let e = h - k.ti; if (o.todoArde && k.ti < 64) e = rnd(k.x * 1.7 + k.y) * 5.5; // clímax: todo el centro en llamas a la vez
      if (e < 0) { techo(k, TEJAS[k.s]); continue; }
      if (e < 7) { const f = 1 - e / 7; c.fillStyle = mixC('#ff6a2a', '#5a2a1a', e / 7); c.fillRect(k.x, k.y, k.w, k.h); llama(k.x + k.w / 2, k.y + k.h / 2, 16 * (.5 + f), t + k.x); continue; }
      c.fillStyle = '#2e2826'; c.fillRect(k.x, k.y, k.w, k.h); c.fillStyle = 'rgba(255,120,60,' + (.35 * clamp(1 - (e - 7) / 6)) + ')'; c.fillRect(k.x + 4, k.y + 4, k.w - 8, k.h - 8);
    }
    // San Pablo (vista de arriba: cruz latina) y la Torre de Londres
    const pq = o.reconstruye ? 0 : clamp((h - 36) / 6);
    c.save(); c.translate(PAUL.x, PAUL.y); c.fillStyle = mixC('#9a9488', '#2e2826', pq); c.strokeStyle = INK; c.lineWidth = 2.5;
    c.fillRect(-110, -20, 220, 40); c.fillRect(20, -55, 40, 110); c.strokeRect(-110, -20, 220, 40); c.strokeRect(20, -55, 40, 110); c.fillStyle = mixC('#6b665c', '#1e1a18', pq); c.fillRect(25, -15, 30, 30); c.restore();
    if (pq > 0 && pq < 1 && !o.reconstruye) for (let i = 0; i < 5; i++) llama(PAUL.x - 90 + i * 45, PAUL.y, 26, t + i);
    c.save(); c.translate(TORRE.x, TORRE.y); c.fillStyle = '#b9b19e'; c.fillRect(-62, -62, 124, 124); c.strokeStyle = INK; c.lineWidth = 2.5; c.strokeRect(-62, -62, 124, 124);
    c.fillStyle = '#d9d2c0'; c.fillRect(-28, -28, 56, 56); c.strokeRect(-28, -28, 56, 56); for (const [a, b] of [[-62, -62], [62, -62], [-62, 62], [62, 62]]) { c.beginPath(); c.arc(a, b, 11, 0, 7); c.fill(); c.stroke(); } c.restore();
    // barcas en el río (huyendo con sus cosas)
    const nb = o.barcas || 0; for (let i = 0; i < nb; i++) { const x = ((i * 173 + t * (18 + i % 3 * 6)) % 1300) - 120, y = RIO0 + 30 + (i * 37) % 100; barcaCenital(x, y, i, t); }
    // humo del incendio, empujado hacia el oeste por el viento del este
    if (!o.reconstruye && h > .3 && h < 110) { const humo = clamp(h / 10) * clamp((110 - h) / 20);
      for (let i = 0; i < 26; i++) { const f = (t * .12 + i / 26) % 1, a = arden[Math.floor(rnd(i + 2) * Math.min(arden.length - 1, 40 + casasEn(Math.min(h, 95)) / 13200 * arden.length))];
        if (!a) continue; const x = a.x - f * 380, y = a.y - 30 - f * 120, r = 30 + f * 120; c.fillStyle = `rgba(70,62,60,${.35 * (1 - f) * humo})`; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } }
    // la noche
    const n = noche(h) * (o.reconstruye ? 0 : 1); if (n > 0) { c.fillStyle = `rgba(10,14,40,${.55 * n})`; c.fillRect(0, 0, W, H);
      for (const k of casas) { const e = h - k.ti; if (e >= 0 && e < 7) { const gl = c.createRadialGradient(k.x + 13, k.y + 10, 2, k.x + 13, k.y + 10, 60); gl.addColorStop(0, `rgba(255,150,60,${.35 * n})`); gl.addColorStop(1, 'rgba(255,150,60,0)'); c.fillStyle = gl; c.fillRect(k.x - 50, k.y - 50, 126, 120); } } }
  }
  function techo(k, col) { c.fillStyle = col; c.fillRect(k.x, k.y, k.w, k.h); c.strokeStyle = 'rgba(29,27,38,.55)'; c.lineWidth = 1.5; c.strokeRect(k.x, k.y, k.w, k.h); c.beginPath(); c.moveTo(k.x + 2, k.y + k.h / 2); c.lineTo(k.x + k.w - 2, k.y + k.h / 2); c.stroke(); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(k.x, k.y + k.h / 2, k.w, k.h / 2); }
  function llama(x, y, r, t) { const f = 1 + .25 * Math.sin(t * 17); c.fillStyle = 'rgba(255,140,40,.35)'; c.beginPath(); c.arc(x, y, r * 1.6, 0, 7); c.fill();
    for (const [col, k] of [['#e8452a', 1], ['#ff9a2a', .7], ['#ffe06a', .4]]) { c.fillStyle = col; c.beginPath(); c.moveTo(x - r * .6 * k, y + r * .3); c.quadraticCurveTo(x - r * .7 * k, y - r * .5 * k * f, x, y - r * 1.2 * k * f); c.quadraticCurveTo(x + r * .7 * k, y - r * .5 * k * f, x + r * .6 * k, y + r * .3); c.fill(); } }
  function barcaCenital(x, y, i, t) { c.save(); c.translate(x, y); c.fillStyle = '#7a5232'; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.ellipse(0, 0, 30, 11, 0, 0, 7); c.fill(); c.stroke();
    const col = ['#c9a66b', '#8a3a2a', '#4a6a8a', '#e8dcc2']; for (let j = 0; j < 3; j++) { c.fillStyle = col[(i + j) % 4]; c.fillRect(-18 + j * 11, -6, 9, 9); } c.fillStyle = '#f6efe4'; c.beginPath(); c.arc(22, 0, 5, 0, 7); c.fill(); c.restore(); }
  function mixC(a, b, k) { const p = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)), A = p(a), Bc = p(b); return '#' + A.map((v, i) => Math.round(v + (Bc[i] - v) * clamp(k)).toString(16).padStart(2, '0')).join(''); }
  const ledgerMapa = h => [T('DATE', fecha(h)), T('TIME', hora(h)), T('HOUSES BURNED', h < .5 ? '0' : '~' + fmt(Math.round(casasEn(h) / 10) * 10), h < .5 ? '#fff' : '#ff9a7a')];

  // ---------- calle de 1666 a pie de calle (para los personajes) ----------
  function calle(t, o = {}) {
    P.cielo(c, W, H, t, { noche: true });
    const g = c.createLinearGradient(0, 300, 0, B); g.addColorStop(0, 'rgba(255,110,40,0)'); g.addColorStop(1, `rgba(255,120,40,${.55 * (o.brillo ?? 1)})`); c.fillStyle = g; c.fillRect(0, 0, W, B);
    if (o.fuegoAtras) for (let i = 0; i < 3; i++) P.fuego(c, 160 + i * 380, B - 260, .9, t + i * .7, o.fuegoAtras);
    for (let i = 0; i < 6; i++) { if (o.hueco && i === 2) continue; P.casaMedieval(c, -60 + i * 200, B, 176, 300 + (i % 3) * 50, i + 3, { noche: true, humo: false, t }); }
    P.suelo(c, W, H, B, 'medieval', t, { noche: true });
    c.fillStyle = 'rgba(255,140,60,.12)'; c.fillRect(0, B, W, H - B);
  }

  // ---------- apertura en frío (v2): el fotograma 0 es el clímax ----------
  const CLIMAX_H = 46, camClimax = lt => [1.32 + .1 * clamp(lt / 5), 470, 760];
  const camIni = [2.6, PANAD.x, PANAD.y - 40];
  const camMix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  function brasas(t, a = 1) { for (let i = 0; i < 40; i++) { const f = (t * .35 + rnd(i)) % 1; c.fillStyle = `rgba(255,${180 + (i % 3) * 25},80,${a * (1 - f)})`; c.fillRect(rnd(i + 7) * W + Math.sin(t * 2 + i) * 30, H - f * H * 1.1, 5, 5); } }
  function mapaCam(cm, t, h, o = {}) { c.save(); cam(cm[0], cm[1], cm[2]); mapa(t, h, o); c.restore(); }
  const ledgerClimax = () => [T('DATE', 'SEP 2-6, 1666'), T('DAYS', '4', '#ffd23f'), T('HOUSES BURNED', '~13,200', '#ff9a7a')];
  function climax(t, lt) { mapaCam(camClimax(lt), t, CLIMAX_H, { todoArde: true }); c.save(); c.globalCompositeOperation = 'lighter'; for (const [x, y, r] of [[300, 900, 520], [760, 820, 480], [540, 1150, 420]]) { const g = c.createRadialGradient(x, y, 20, x, y, r); g.addColorStop(0, `rgba(255,120,30,${.32 + .05 * Math.sin(t * 7 + x)})`); g.addColorStop(1, 'rgba(255,80,20,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); } c.restore(); brasas(t);
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(255,90,30,.18)'); g.addColorStop(.5, 'rgba(255,90,30,0)'); g.addColorStop(1, 'rgba(255,90,30,.22)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    C.grande(c, W, 430, '13,000 HOUSES', 1, 1.05 + .03 * Math.sin(t * 6), '#ffd23f'); C.grande(c, W, 560, 'IN 4 DAYS', 1, .75, '#ffffff'); }
  const ESC = {
    gancho(t, lt, d, l) { // clímax: la City ardiendo de noche, ya en movimiento, con el texto grande desde el fotograma 0
      if (t < .05) { sfx('golpe', 0, .9); sfx('whoosh', 0, .6); sfx('fuego', 0, .5, d + 1); sfx('gritos', .3, .25, 3); }
      climax(t, lt);
      if (lt > d * .7) C.grande(c, W, 690, 'WHY GO BACK TO BED?', clamp((lt - d * .7) * 5), .7, '#ff9a8a');
      return ledgerClimax();
    },
    rebobina(t, lt, d, l) { // ◀◀ del infierno a la llamita de la panadería
      const k = clamp(lt / Math.min(d * .55, 2.2)), e = ease(k), h = lerp(CLIMAX_H, 0, e);
      if (lt < .05) sfx('rebobina', ini(l), .6, 1.6);
      if (k < 1) { mapaCam(camMix(camClimax(0), camIni, e), t, h); const fz = clamp(1 - k / .2); if (fz > 0) { enCapa(() => mapaCam(camClimax(0), t, CLIMAX_H, { todoArde: true })); c.globalAlpha = fz; c.drawImage(oc, 0, 0); c.globalAlpha = 1; } } else ESC.inicio(t, 99, 1, l);
      if (k < 1) { c.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2); C.grande(c, W, 430, '◀◀ REWIND', 1, 1, '#ffffff'); }
      else C.grande(c, W, 430, '1 AM · PUDDING LANE', clamp((lt - d * .55) * 5), .8, '#ffd23f');
      return k < 1 ? [T('DATE', fecha(h)), T('TIME', hora(h)), T('HOUSES BURNED', h < .5 ? '0' : '~' + fmt(Math.round(casasEn(h) / 10) * 10), '#ff9a7a')] : ledgerMapa(0);
    },
    horno(t, lt, d, l) { // el final: la llamita, "solo un horno pequeño"
      ESC.inicio(t, 99, 1, l); C.grande(c, W, 430, 'ONE SMALL OVEN', clamp(lt * 4), 1, '#ffd23f');
      return ledgerMapa(0);
    },
    inicio(t, lt, d, l) { // la llamita en Pudding Lane: el primer y el último fotograma del vídeo
      const h = 0;
      c.save(); cam(2.6, PANAD.x, PANAD.y - 40); mapa(t, h); llama(PANAD.x + 13, PANAD.y + 8, 22 + Math.sin(t * 3) * 3, t);
      c.fillStyle = '#ffd35a'; c.font = '900 18px Inter'; c.textAlign = 'center'; c.fillText('PUDDING LANE', PANAD.x + 10, PANAD.y + 52); c.restore();
      if (lt < .05 && t > .2) sfx('fuego', t, .15, d);
      C.grande(c, W, 420, 'THE KING’S BAKER', clamp((lt - .3) * 3) * clamp((d - lt) * 3), .8, '#ffd23f');
      return ledgerMapa(h);
    },
    alcalde(t, lt, d, l) { // el alcalde, en camisón: "vuelvo a la cama"
      if (lt < .05) sfx('campana', ini(l) + .2, .3);
      calle(t, { fuegoAtras: .45, brillo: .5 });
      const hb = hablaDe(l, t), x = 560;
      S.dibujar(c, x, 1720, 2.2, { ...PJ.MAYOR.ropa, manoD: lt > d * .6 ? [60, -40] : [80, -230], manoT: [-40, -100], codoD: -1, cara: lt > d * .6 ? 'cansado' : 'pillo', mira: -.3, habla: hb, t, bostezo: true });
      // vela en la mano de atrás
      c.fillStyle = '#efe8da'; c.fillRect(x - 100, 1450, 16, 50); c.fillStyle = '#ffd35a'; c.beginPath(); c.ellipse(x - 92, 1440, 7, 14 + Math.sin(t * 20) * 2, 0, 0, 7); c.fill();
      C.grande(c, W, 420, lt > d * .55 ? 'BACK TO BED' : 'SIR THOMAS BLOODWORTH', 1, .85, '#ffffff');
      return [T('DATE', 'SEP 2, 1666'), T('TIME', '3 AM'), T('MAYOR', lt > d * .55 ? 'ASLEEP' : 'UNIMPRESSED', '#ffd23f')];
    },
    extiende(t, lt, d, l) { // el mapa se aleja mientras el fuego crece hacia el oeste
      const k = clamp(lt / d), h = lerp(.5, 7.5, ease(k)), z = lerp(2.6, 1.05, ease(clamp(k * 1.3)));
      if (lt < .05) { sfx('fuego', ini(l), .35, d + .5); sfx('viento', ini(l), .25, d); }
      c.save(); cam(z, lerp(PANAD.x, 560, ease(k)), lerp(PANAD.y - 40, 900, ease(k))); mapa(t, h); c.restore(); viento(t, clamp(lt * 3));
      return ledgerMapa(h);
    },
    rio(t, lt, d, l) { // la gente echa todo a las barcas del Támesis
      const k = clamp(lt / d), h = lerp(8, 22, k);
      if (lt < .05) { sfx('rio', ini(l), .4, d + 1); sfx('gritos', ini(l) + .3, .35, 3); }
      c.save(); cam(2, 640, 1190); mapa(t, h, { barcas: 12 });
      // gente que corre a la orilla con bultos
      for (let i = 0; i < 9; i++) { const x = 380 + ((i * 70 + lt * 60) % 520), y = 1160 + (i % 3) * 8; c.fillStyle = '#f6efe4'; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); c.fillStyle = ['#c9a66b', '#8a3a2a', '#4a6a8a'][i % 3]; c.fillRect(x - 6, y - 14, 12, 9); }
      c.restore();
      return ledgerMapa(h);
    },
    queso(t, lt, d, l) { // Pepys entierra su vino... y su parmesano
      const h = 70, hb = hablaDe(l, t), cava = Math.sin(t * 5);
      if (lt < .05) { sfx('fuego', ini(l), .2, d); }
      calle(t, { fuegoAtras: .8 });
      // agujero en el jardín con botellas de vino
      c.fillStyle = '#3a2a1a'; c.beginPath(); c.ellipse(820, 1330, 170, 45, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
      for (let i = 0; i < 5; i++) { c.save(); c.translate(720 + i * 45, 1325); c.rotate(-.5 + i * .25); c.fillStyle = '#2a4a2a'; c.fillRect(-9, -40, 18, 46); c.fillRect(-4, -58, 8, 20); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(-9, -40, 18, 46); c.restore(); }
      c.fillStyle = '#6b4a2a'; c.beginPath(); c.ellipse(1010, 1360, 90, 36, 0, 0, 7); c.fill(); // tierra sacada
      // Pepys abrazado al queso
      S.dibujar(c, 380, 1600, 1.9, { ...PJ.PEPYS.ropa, manoD: [95, -175], manoT: [45, -165], codoD: 1, codoT: 1, cara: 'triste', mira: .5, habla: hb, t, inclina: .05 * cava });
      const qx = 380 + 1.9 * 82, qy = 1600 - 1.9 * 160;
      c.fillStyle = '#f2c95a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(qx, qy + 20, 95, 40, 0, 0, Math.PI); c.lineTo(qx - 95, qy - 10); c.ellipse(qx, qy - 10, 95, 40, 0, Math.PI, 0, true); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#ffe08a'; c.beginPath(); c.ellipse(qx, qy - 10, 95, 40, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#b8862a'; c.font = '900 22px Inter'; c.textAlign = 'center'; c.fillText('PARMIGIANO', qx, qy - 4);
      if (lt > d * .5) for (let i = 0; i < 3; i++) { c.fillStyle = 'rgba(120,190,255,.9)'; c.beginPath(); c.ellipse(380 + 30 + i * 8, 1600 - 1.9 * 210 + ((t * 120 + i * 30) % 80), 5, 8, 0, 0, 7); c.fill(); } // lagrimitas
      C.grande(c, W, 420, 'PRIORITIES', clamp((lt - .2) * 3), 1, '#ffd23f');
      return [T('DATE', 'SEP 4, 1666'), T('BURIED', 'WINE + CHEESE', '#ffd23f'), T('SOURCE', "PEPYS' DIARY")];
    },
    paul(t, lt, d, l) { // la vieja catedral de San Pablo arde y el plomo del tejado corre por la calle
      const k = clamp(lt / d), h = lerp(38, 44, k);
      if (lt < .05) { sfx('fuego', ini(l), .6, d + .5); sfx('derrumbe', ini(l) + d * .55, .6); sfx('campana', ini(l) + .3, .35); }
      P.cielo(c, W, H, t, { tarde: 1, gris: .3 }); c.fillStyle = 'rgba(80,40,30,.35)'; c.fillRect(0, 0, W, H);
      // edificios alrededor ya quemados
      for (let i = 0; i < 7; i++) { c.fillStyle = '#2e2622'; const x = i * 160 - 20, hh = 120 + (i % 3) * 60; c.fillRect(x, B - hh, 110, hh); c.fillStyle = 'rgba(255,120,50,.5)'; c.fillRect(x + 20, B - hh + 30, 20, 30); }
      viejoSanPablo(t, k);
      // río de plomo fundido por la calle
      P.suelo(c, W, H, B, 'medieval', t, { tarde: 1 });
      const pl = ease(clamp((k - .25) / .6));
      c.save(); c.beginPath(); c.moveTo(W * .5, B); for (let i = 0; i <= 30; i++) { const y = B + i * 22, x = W * .5 + Math.sin(i * .6 + t * 2) * 40 - i * 6; c.lineTo(x - 30 - i * 2, y); } for (let i = 30; i >= 0; i--) { const y = B + i * 22, x = W * .5 + Math.sin(i * .6 + t * 2) * 40 - i * 6; c.lineTo(x + 30 + i * 2, y); } c.closePath(); c.clip();
      c.fillStyle = '#bfc6cc'; c.fillRect(0, B, W, (H - B) * pl); c.fillStyle = 'rgba(255,150,60,.55)'; c.fillRect(0, B, W, (H - B) * pl);
      c.strokeStyle = 'rgba(255,240,200,.8)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const y = B + ((i * 60 + t * 120) % ((H - B) * pl + 1)); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y + 10); c.stroke(); } c.restore();
      C.grande(c, W, 420, pl > .2 ? 'A RIVER OF LEAD' : "ST PAUL'S BURNS", 1, 1, '#ffd23f');
      return [T('DATE', 'SEP 4, 1666'), T('TIME', '8 PM'), T("ST PAUL'S", 'BURNING', '#ff9a7a')];
    },
    polvora(t, lt, d, l) { // volar casas para dejar al fuego sin comida: el mapa con explosiones en cadena
      const k = clamp(lt / d), h = lerp(60, 80, k);
      c.save(); c.translate(540, 860); c.scale(1.9, 1.9); c.translate(-400, -520); mapa(t, h);
      for (const b of BRECHA) { const e = h - b.vuela; if (e > 0 && e < 2.2) { const r = 25 + e * 70, a = clamp(1 - e / 2.2), x = b.x + 13, y = b.y + 10;
          c.fillStyle = `rgba(110,100,95,${a * .6})`; c.beginPath(); c.arc(x, y - 6 - e * 10, r, 0, 7); c.fill();
          const fl = clamp(1 - e / 1.2); if (fl > 0) { const g = c.createRadialGradient(x, y, 2, x, y, 30 + e * 40); g.addColorStop(0, `rgba(255,255,230,${fl})`); g.addColorStop(.5, `rgba(255,170,60,${fl})`); g.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 30 + e * 40, 0, 7); c.fill();
            c.strokeStyle = `rgba(255,255,255,${fl})`; c.lineWidth = 4; c.beginPath(); c.arc(x, y, 10 + e * 60, 0, 7); c.stroke(); }
        const tt = ini(l) + (b.vuela - 60) / 20 * d; if (b.vuela < 79 && rnd(b.x) < .5) sfx('golpe', tt, .45); } }
      c.restore();
      C.grande(c, W, 420, 'FIREBREAKS', clamp(lt * 3), 1, '#ffd23f');
      return ledgerMapa(h);
    },
    soldado(t, lt, d, l) { // un soldado con un barril de pólvora delante de la casa de Bob
      calleBob(t, lt, 0);
      const hb = hablaDe(l, t);
      barril(330, 1300, t, true);
      S.dibujar(c, 760, 1760, 2.1, { ...PJ.SOLDIER.ropa, manoD: [80, -200], manoT: [-30, -240], codoT: 1, propAng: -.3, cara: 'enfadado', mira: -.7, habla: hb, t, dir: -1 });
      C.grande(c, W, 420, 'EVERYBODY OUT!', clamp(lt * 4), 1, '#ff9a7a');
      return [T('DATE', 'SEP 5, 1666'), T('TIME', '2 AM'), T('HOUSES BURNED', '~12,000', '#ff9a7a')];
    },
    bob(t, lt, d, l) { // todos salieron... casi todos
      const tb = .9; // explosión
      if (Math.abs(lt - tb) < .02) { sfx('golpe', t, 1); sfx('derrumbe', t + .05, 1); sfx('temblor', t, .7); }
      const tf = lt - tb;
      if (tf > 1.6 && tf < 1.7) sfx('campana', t, .25);
      const sacude = tf > 0 && tf < .6 ? (1 - tf / .6) * 18 : 0; c.save(); c.translate(Math.sin(t * 70) * sacude, Math.cos(t * 63) * sacude);
      calleBob(t, lt, tf > 0 ? 1 : 0);
      if (tf < 0) barril(330, 1300, t, true);
      if (tf > 0) { // escombros volando y humo
        for (let i = 0; i < 26; i++) { const vx = (rnd(i) - .5) * 900, vy = -500 - rnd(i + 3) * 700, tt = Math.min(tf, 1.6); const x = 540 + vx * tt, y = 900 + vy * tt + 900 * tt * tt;
          if (y < H) { c.save(); c.translate(x, y); c.rotate(tt * (5 + i)); c.fillStyle = i % 3 ? '#5a3d26' : '#efe2c4'; c.fillRect(-14, -6, 28, 12); c.restore(); } }
        for (let i = 0; i < 10; i++) { const a = clamp(1 - tf / 2.5); c.fillStyle = `rgba(90,85,85,${.6 * a})`; c.beginPath(); c.arc(540 + (rnd(i) - .5) * 500, 1050 - tf * 80 - i * 30, 80 + tf * 60, 0, 7); c.fill(); }
        // Bob, chamuscado, en lo alto del montón de escombros; luego su fantasma
        const bobY = 1250;
        S.dibujar(c, 540, bobY, 1.25, { ...BOB, cara: 'muerto', cuerpo: '#4a4440', cuello: '#3a3430', t, manoD: [50, -60], manoT: [-50, -60], inclina: Math.sin(t * 4) * .05 });
        c.fillStyle = 'rgba(30,25,25,.55)'; c.beginPath(); c.arc(540, bobY - 1.25 * 205, 40, 0, 7); c.fill(); // hollín en la cara
        for (let i = 0; i < 3; i++) { const f = (t * .8 + i / 3) % 1; c.fillStyle = `rgba(120,120,120,${.6 * (1 - f)})`; c.beginPath(); c.arc(540 + 10 + Math.sin(f * 6) * 10, bobY - 1.25 * 300 - f * 120, 10 + f * 16, 0, 7); c.fill(); }
        if (tf > 1.4) S.fantasma(c, 540, bobY, 1.3, clamp((tf - 1.4) / 2.4), t);
        if (tf < .25) { c.fillStyle = `rgba(255,250,220,${1 - tf / .25})`; c.fillRect(-50, -50, W + 100, H + 100); }
      }
      c.restore();
      C.grande(c, W, 420, t > lerp(l.inicio, l.fin, .5) ? 'BOB, YOU IDIOT.' : tf > 1.2 ? 'ALMOST.' : '', 1, t > lerp(l.inicio, l.fin, .5) ? 1 : 1, t > lerp(l.inicio, l.fin, .5) ? '#ff9a8a' : '#ffffff');
      return [T('DATE', 'SEP 5, 1666'), T('TIME', '2 AM'), T('BOB', tf > 1.2 ? 'GHOST' : tf > 0 ? '?!' : 'NAPPING', tf > 1.2 ? '#c9c4ff' : '#fff')];
    },
    balance(t, lt, d, l) { // el mapa entero quemado y las cuentas
      const k = clamp(lt / d), h = lerp(90, 100, k);
      c.save(); cam(1.02, 540, 820); mapa(t, h); c.restore();
      c.fillStyle = 'rgba(15,12,20,.45)'; c.fillRect(0, 0, W, H);
      const filas = [['HOUSES', '~13,200'], ['CHURCHES', '87'], ['HOMELESS', '~70,000'], ['OFFICIAL DEATHS', '6']];
      filas.forEach(([a, b], i) => { const ap = clamp((k - i * .2) * 5); if (ap <= 0) return; c.save(); c.globalAlpha = ap; const y = 560 + i * 130;
        c.fillStyle = 'rgba(16,15,22,.85)'; c.beginPath(); c.roundRect(120, y - 50, 840, 100, 18); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; c.font = '800 40px Inter'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(a, 160, y);
        c.fillStyle = i === 3 ? '#9dff9d' : '#ffd23f'; c.font = '900 60px Inter'; c.textAlign = 'right'; c.fillText(b, 920, y); c.restore(); });
      // el fantasma de Bob, con su cartelito "+1"
      if (k > .75) { const a = clamp((k - .75) * 6); c.save(); c.globalAlpha = a; S.fantasma(c, 860, 1250, .9, 0, t); c.restore();
        c.save(); c.globalAlpha = a; c.translate(780, 1010); c.rotate(-.12); c.fillStyle = '#f4efe2'; c.fillRect(-55, -38, 110, 70); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-55, -38, 110, 70); c.fillStyle = '#d4342a'; c.font = '900 48px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('+1', 0, 0); c.restore(); }
      return [T('DATE', 'SEP 6, 1666'), T('FIRE', 'OUT', '#9dff9d'), T('HOUSES BURNED', '~13,200', '#ff9a7a')];
    },
    monumento(t, lt, d, l) { // el Monumento: 202 pies de alto, a 202 pies de la panadería
      const k = clamp(lt / d), sube = ease(clamp(k / .45)), año = Math.floor(lerp(1671, 1677, sube));
      if (lt < .05) { sfx('clink', ini(l) + .3, .4); sfx('clink', ini(l) + .8, .35); sfx('clink', ini(l) + 1.3, .35); sfx('ciudad', ini(l), .3, d); }
      P.cielo(c, W, H, t, {});
      for (let i = 0; i < 6; i++) P.casa18(c, -20 + i * 190, B, 170, 260 + (i % 3) * 40, i, {});
      c.fillStyle = 'rgba(150,70,50,.25)'; c.fillRect(0, B - 380, W, 380); // ladrillo nuevo: Londres se reconstruye en ladrillo y piedra
      P.suelo(c, W, H, B, 'xviii', t, {});
      const X = 180, top = 470, hFull = B - top, hh = hFull * sube;
      monumento(X, B, hh, hFull, t, sube);
      if (sube < 1) P.andamio(c, X - 70, X + 70, B - hh - 20, B, { madera: true });
      // la cinta métrica por el suelo hasta Pudding Lane
      const m = ease(clamp((k - .5) / .3));
      if (m > 0) { const x1 = lerp(X + 60, 990, m); c.fillStyle = '#f2c230'; c.fillRect(X + 60, B + 60, x1 - X - 60, 20); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(X + 60, B + 60, x1 - X - 60, 20);
        c.fillStyle = INK; for (let x = X + 80; x < x1; x += 40) c.fillRect(x, B + 60, 3, 10);
        if (m > .95) { c.fillStyle = '#5a3d26'; c.fillRect(985, B - 60, 8, 140); c.fillStyle = '#f4efe2'; c.fillRect(900, B - 120, 170, 64); c.strokeRect(900, B - 120, 170, 64); c.fillStyle = INK; c.font = '900 22px Inter'; c.textAlign = 'center'; c.fillText('PUDDING', 985, B - 92); c.fillText('LANE', 985, B - 66); }
        c.save(); c.globalAlpha = clamp((m - .5) * 3); c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 8; c.font = '900 64px Inter'; c.textAlign = 'center'; c.strokeText('202 FT', 600, B + 170); c.fillText('202 FT', 600, B + 170);
        c.save(); c.translate(X + 120, B - hFull / 2); c.rotate(-Math.PI / 2); c.strokeText('202 FT', 0, 0); c.fillText('202 FT', 0, 0); c.restore(); c.restore(); }
      return [T('YEAR', 'AD ' + año), T('MONUMENT', sube < 1 ? 'BUILDING' : '202 FT', sube < 1 ? '#ffd23f' : '#9dff9d'), T('LONDON', 'BRICK & STONE')];
    },
  };

  function viento(t, a) { c.save(); c.globalAlpha = .55 * a; c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const x = W + 100 - ((t * 420 + i * 260) % (W + 400)), y = 500 + i * 85; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 140, y); c.moveTo(x + 40, y + 18); c.lineTo(x + 160, y + 18); c.stroke(); }
    c.restore(); C.grande(c, W, 1380, 'EAST WIND ←', a, .55, '#ffffff'); }
  function barril(x, y, t, mecha) { c.fillStyle = '#7a5232'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(x, y, 52, 70, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#3a3a3a'; c.fillRect(x - 52, y - 40, 104, 8); c.fillRect(x - 52, y + 32, 104, 8); c.fillStyle = INK; c.font = '900 22px Inter'; c.textAlign = 'center'; c.fillText('POWDER', x, y + 8);
    if (mecha) { c.strokeStyle = '#3a2a1a'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y - 70); c.quadraticCurveTo(x + 60, y - 120, x + 120, y - 90); c.stroke();
      for (let i = 0; i < 8; i++) { const a = rnd(i + Math.floor(t * 20)) * 6.28; c.fillStyle = '#ffd35a'; c.fillRect(x + 120 + Math.cos(a) * 14, y - 90 + Math.sin(a) * 14, 4, 4); } } }
  function calleBob(t, lt, voló) { // la calle con la casa de Bob en medio (Bob se ha echado la siesta... en pleno incendio)
    calle(t, { fuegoAtras: .7, hueco: true });
    if (voló) { c.fillStyle = '#4a3a2e'; c.beginPath(); c.moveTo(330, B); c.quadraticCurveTo(540, 1080, 760, B); c.fill();
      for (let i = 0; i < 14; i++) { c.save(); c.translate(360 + rnd(i) * 380, B - 30 - rnd(i + 4) * 90); c.rotate(rnd(i + 1) * 3); c.fillStyle = i % 2 ? '#5a3d26' : '#d9c9a4'; c.fillRect(-26, -7, 52, 14); c.restore(); } return; }
    P.casaMedieval(c, 360, B, 360, 520, 2, { noche: true, t });
    // la ventana de Bob: durmiendo, con su gorro
    const wx = 540, wy = B - 380; c.fillStyle = '#ffc65a'; c.fillRect(wx - 70, wy - 60, 140, 110); c.strokeStyle = '#5a3d26'; c.lineWidth = 6; c.strokeRect(wx - 70, wy - 60, 140, 110);
    c.save(); c.beginPath(); c.rect(wx - 70, wy - 60, 140, 110); c.clip(); S.dibujar(c, wx, wy + 150, .85, { ...BOB, cara: 'alivio', parpadeo: 1, t, cabeza: .25 }); c.restore();
    c.fillStyle = '#ffffff'; c.font = '900 40px Inter'; c.textAlign = 'left'; ['z', 'Z', 'Z'].forEach((z, i) => { const f = (t * .6 + i / 3) % 1; c.globalAlpha = 1 - f; c.fillText(z, wx + 60 + f * 50 + i * 6, wy - 60 - f * 90); }); c.globalAlpha = 1;
  }
  function viejoSanPablo(t, k) { // San Pablo antes de Wren: gótica, nave larga y torre cuadrada (la aguja cayó en 1561)
    const x0 = 120, x1 = 960, base = B, nave = 230, torreX = 700;
    c.fillStyle = '#a49c8c'; c.strokeStyle = INK; c.lineWidth = 3;
    c.fillRect(x0, base - nave, x1 - x0, nave); c.strokeRect(x0, base - nave, x1 - x0, nave);
    for (let x = x0 + 40; x < x1; x += 60) { c.fillStyle = '#3a3440'; c.beginPath(); c.moveTo(x - 12, base - 60); c.lineTo(x - 12, base - 160); c.quadraticCurveTo(x, base - 190, x + 12, base - 160); c.lineTo(x + 12, base - 60); c.fill(); c.fillStyle = '#8f8778'; c.fillRect(x + 22, base - nave, 10, nave); }
    c.fillStyle = '#5e5a5e'; c.beginPath(); c.moveTo(x0 - 10, base - nave); c.lineTo(x0 + 40, base - nave - 90); c.lineTo(x1 - 40, base - nave - 90); c.lineTo(x1 + 10, base - nave); c.closePath(); c.fill(); c.stroke(); // tejado de plomo
    c.fillStyle = '#a49c8c'; c.fillRect(torreX - 70, base - nave - 260, 140, 260); c.strokeRect(torreX - 70, base - nave - 260, 140, 260);
    for (let i = 0; i < 2; i++) { c.fillStyle = '#3a3440'; c.fillRect(torreX - 40 + i * 50, base - nave - 220, 26, 90); }
    for (let i = 0; i < 6; i++) { c.fillStyle = '#a49c8c'; c.fillRect(torreX - 70 + i * 26, base - nave - 284, 16, 24); }
    // fuego en el tejado y plomo que gotea por los muros
    for (let i = 0; i < 5; i++) P.fuego(c, x0 + 90 + i * 180, base - nave - 60, .75, t + i * .4, clamp(k * 2 - i * .15));
    for (let i = 0; i < 14; i++) { const x = x0 + 30 + i * 60, f = (t * .9 + rnd(i)) % 1, len = 40 + f * (nave - 40); c.strokeStyle = 'rgba(220,228,235,.9)'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, base - nave); c.lineTo(x, base - nave + len * clamp(k * 1.5)); c.stroke();
      c.fillStyle = '#ffb35a'; c.beginPath(); c.arc(x, base - nave + len * clamp(k * 1.5), 5, 0, 7); c.fill(); }
  }
  function monumento(x, base, hh, hFull, t, sube) { // columna dórica con la urna de llamas doradas
    c.save(); c.beginPath(); c.rect(0, base - hh, W, hh); c.clip();
    c.fillStyle = '#e2d6b8'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(x - 70, base - 150, 140, 150); c.strokeRect(x - 70, base - 150, 140, 150);
    c.fillStyle = '#cfc2a2'; c.fillRect(x - 50, base - 120, 100, 80); c.fillRect(x - 80, base - 165, 160, 18); c.strokeRect(x - 80, base - 165, 160, 18);
    const colTop = base - hFull + 90; c.fillStyle = '#ebe0c4'; c.beginPath(); c.moveTo(x - 46, base - 165); c.lineTo(x - 38, colTop); c.lineTo(x + 38, colTop); c.lineTo(x + 46, base - 165); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(0,0,0,.15)'; c.lineWidth = 3; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x + i * 16, base - 165); c.lineTo(x + i * 13, colTop); c.stroke(); }
    c.fillStyle = '#d9cdb0'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(x - 56, colTop - 20, 112, 20); c.strokeRect(x - 56, colTop - 20, 112, 20); c.fillRect(x - 30, colTop - 50, 60, 30); c.strokeRect(x - 30, colTop - 50, 60, 30);
    c.fillStyle = '#e0b030'; c.beginPath(); c.arc(x, colTop - 66, 18, 0, 7); c.fill(); c.stroke();
    for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .28, l = 36 + Math.sin(t * 6 + i) * 4; c.fillStyle = '#f2c230'; c.beginPath(); c.moveTo(x + Math.cos(a - .15) * 14, colTop - 72 + Math.sin(a - .15) * 14); c.lineTo(x + Math.cos(a) * l, colTop - 72 + Math.sin(a) * l); c.lineTo(x + Math.cos(a + .15) * 14, colTop - 72 + Math.sin(a + .15) * 14); c.fill(); }
    c.restore();
  }

  // final en bucle: rebobinado de 1677 a la llamita de 1666 (el último fotograma es el primero)
  function vuelta(t, k, l, lt, d, v0) {
    if (TL.lineas[0].escena === 'gancho') { // ▶▶ de la llamita al clímax: el último fotograma es el primero
      const tf = t - TL.total, kk = clamp(k / .8), e = ease(kk);
      if (k < .03) sfx('whoosh', v0, .5);
      if (kk < 1) { mapaCam(camMix(camIni, camClimax(0), e), t, lerp(0, CLIMAX_H, e)); brasas(t, e); c.fillStyle = `rgba(0,0,0,${.14})`; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2); const fz = clamp((kk - .75) / .25); if (fz > 0) { enCapa(() => climax(tf, 0)); c.globalAlpha = fz; c.drawImage(oc, 0, 0); c.globalAlpha = 1; } C.grande(c, W, 430, '▶▶ 4 DAYS', 1 - fz, 1, '#ffffff');
        const hh = lerp(0, CLIMAX_H, e); return [T('DATE', fecha(hh)), T('TIME', hora(hh)), T('HOUSES BURNED', hh < .5 ? '0' : '~' + fmt(Math.round(casasEn(hh) / 10) * 10), '#ff9a7a')]; }
      climax(tf, 0); return ledgerClimax();
    }
    if (k < .03) sfx('rebobina', v0, .5, 1.4);
    const tf = t - TL.total; const campos = ESC.inicio(tf, Math.max(0, tf - 0), 1, TL.lineas[0]);
    const a = ease(clamp(k / .6)); if (a < 1) { enCapa(() => ESC.monumento(t, lt, d, l)); c.globalAlpha = 1 - a; c.drawImage(oc, 0, 0); c.globalAlpha = 1; }
    const f = clamp((.85 - k) / .2); if (f > 0) { c.fillStyle = `rgba(0,0,0,${.14 * f})`; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2); C.grande(c, W, 420, '◀◀ 1666', f, 1, '#ffffff'); }
    return campos;
  }

  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    const L = TL.lineas; let i = 0;
    for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const v0 = L[L.length - 1].fin + .35;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.inicio)(t, lt, d, l);
    if (i > 0 && L[i - 1].escena !== l.escena && lt < .15) { c.fillStyle = `rgba(255,255,255,${.6 * (1 - lt / .15)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .5); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(AD \d+|~[\d,]+|\d+ [AP]M)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    const q = PJ[l.quien];
    if (q) C.etiqueta(c, W, H, q.nombre, q.color, clamp((t - l.inicio + .1) * 5) * clamp((l.fin + .2 - t) * 5));
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, q ? q.color : null);
  };
  window.__ready = true;
})();
