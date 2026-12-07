// Largo L01: la Gran Pirámide, año a año (16:9, 1920x1080). Formato SAME SPOT: la meseta de Guiza siempre desde el mismo punto,
// con cortes a la cantera, el Nilo, el Diario de Merer, el pueblo de los obreros, el interior y Bob.
(function () {
  const cv = document.getElementById('c'), W = cv.width, H = cv.height, S = Stickman, C = Capa;
  const c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const mixC = (a, b, k) => { const p = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)), A = p(a), Bc = p(b); return '#' + A.map((v, i) => Math.round(v + (Bc[i] - v) * clamp(k)).toString(16).padStart(2, '0')).join(''); };
  const INK = '#1d1b26', G = 840, PX = 1180, BW = 1000, HP = 637; // suelo, centro y tamaño de la pirámide (proporción real 146,6/230,3)
  let TXT = null; // durante el render, los textos grandes se guardan y se pintan al final, encima y sin el zoom de la cámara
  const grande = (txt, y = 330, sc = 1, col = '#ffd23f', a = 1) => TXT ? TXT.push([txt, y, sc, col, a]) : C.grande(c, W, y, txt, a, sc * .8, col);

  // ---------- reparto (Egipto, ~2560 a. C.) ----------
  const EG = o => S.nuevo({ cuerpo: '#f4efe2', cuello: '#d9b44a', pelo: 'corto', colorPelo: '#1a1a1a', ...o });
  const PJ = {
    ARCHITECT: { nombre: 'ARCHITECT · 2560 BC', color: '#ffd35a', ropa: EG({ cuerpo: '#efe6d2', cuello: '#3a6a8a', cinto: '#d9b44a', prop: 'pergamino' }) },
    QUARRYMAN: { nombre: 'QUARRYMAN · 2560 BC', color: '#ffb38a', ropa: EG({ cuello: '#8a5a2b', prop: 'martillo', propAng: -.4 }) },
    MERER: { nombre: 'MERER · INSPECTOR', color: '#9ad0ff', ropa: EG({ cuello: '#2a6a5a', cinto: '#d9b44a' }) },
    BAKER: { nombre: 'BAKER · GIZA', color: '#ffd35a', ropa: EG({ cuerpo: '#efe6d2', cofia: '#1a1a1a', pelo: 'mono' }) },
  };
  const OBREROS = [EG({}), EG({ cuello: '#a33a2a' }), EG({ cuello: '#2a6a5a', barba: '#1a1a1a' }), EG({ cuello: '#8a5a2b' })];
  const BOB = { ...S.BOB, cuerpo: '#f4efe2', cuello: '#e8e0cf' };

  let TL = null; const SFX = [], vistos = new Set();
  window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  window.setTimeline = tl => { TL = tl; };
  const hablaDe = (l, t) => { if (!l || !l.env || t < l.inicio || t > l.fin) return 0; const j = Math.floor((t - l.inicio) * 30); return l.env[Math.min(j, l.env.length - 1)] || 0; };
  const ini = l => l.inicio - (l.escena === 'ano20' ? 0 : (l.pausa_antes || 0)) - .05; // la pausa antes del año 20 es del fantasma de Bob
  const T = (k, v, color) => ({ k, v, color });

  // ---------- el año de obra → piedra puesta y altura (a ritmo constante: volumen lineal, altura = 1-(1-v)^(1/3)) ----------
  const vol = y => clamp(y / 20), alto = y => 1 - Math.pow(1 - vol(y), 1 / 3);
  const fmt = n => n.toLocaleString('en-US');
  const ledgerAño = (y, extra) => [T('YEAR', y <= 0 ? '~2560 BC' : 'YEAR ' + Math.min(20, Math.ceil(y)), '#ffd23f'), T('BLOCKS', y <= 0 ? '0' : '~' + fmt(Math.round(vol(y) * 2300) * 1000)),
    extra || T('HEIGHT', '~' + Math.round(alto(y) * 481) + ' FT', alto(y) >= 1 ? '#9dff9d' : '#fff')];

  // ---------- el plano fijo: cielo, Nilo, meseta, cantera y pirámide ----------
  function cielo(t, o = {}) {
    const tarde = o.tarde || 0, g = c.createLinearGradient(0, 0, 0, G);
    g.addColorStop(0, mixC('#5fa3dc', '#3a2a5a', tarde)); g.addColorStop(.75, mixC('#cfe3ef', '#f08a4a', tarde)); g.addColorStop(1, mixC('#f6e7c6', '#ffc07a', tarde)); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const sx = lerp(300, 260, tarde), sy = lerp(170, 560, tarde), sg = c.createRadialGradient(sx, sy, 10, sx, sy, 260); sg.addColorStop(0, 'rgba(255,250,220,1)'); sg.addColorStop(.25, 'rgba(255,240,190,.55)'); sg.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = sg; c.fillRect(0, 0, W, G);
    for (let i = 0; i < 3; i++) { const x = ((i * 700 + t * (10 + i * 4)) % (W + 400)) - 200, y = 150 + i * 60; c.fillStyle = tarde ? 'rgba(255,190,150,.6)' : 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(x, y, 110, 26, 0, 0, 7); c.ellipse(x + 60, y - 16, 70, 26, 0, 0, 7); c.fill(); }
  }
  function nilo(t, crecida = 0) { // el río al fondo, con palmeras; en la crecida el agua llega casi a la meseta
    const y0 = 700 - crecida * 20, y1 = 735 + crecida * 70;
    c.fillStyle = '#6a8a4a'; c.fillRect(0, 680, W, 70);
    c.fillStyle = '#4f86a8'; c.fillRect(0, y0, W, y1 - y0); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; for (let i = 0; i < 14; i++) { const x = ((rnd(i) * W + t * 30) % W); c.beginPath(); c.moveTo(x, y0 + 8 + (i % 3) * 10); c.lineTo(x + 40, y0 + 8 + (i % 3) * 10); c.stroke(); }
    for (let i = 0; i < 18; i++) { const x = 40 + i * 110 + rnd(i) * 40, y = y0 - 4; c.strokeStyle = '#6b4a2b'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 6, y - 30, x + 2, y - 58); c.stroke();
      c.fillStyle = '#3f6a32'; for (let k = 0; k < 5; k++) { c.beginPath(); c.ellipse(x + 2 + Math.cos(k * 1.3) * 16, y - 60 + Math.sin(k * 1.3) * 5, 20, 6, k * 1.3, 0, 7); c.fill(); } }
    if (crecida > .3) for (let i = 0; i < 3; i++) barco(((i * 640 + t * 26) % (W + 300)) - 150, y1 - 20, .55, t + i, true);
  }
  function meseta(t, o = {}) {
    const g = c.createLinearGradient(0, 750, 0, H); g.addColorStop(0, '#e2c88e'); g.addColorStop(1, '#c9a86a'); c.fillStyle = g; c.beginPath(); c.moveTo(0, 760); c.quadraticCurveTo(W / 2, 735, W, 760); c.lineTo(W, H); c.lineTo(0, H); c.fill();
    c.fillStyle = 'rgba(150,110,60,.18)'; for (let i = 0; i < 60; i++) c.fillRect(rnd(i) * W, 790 + rnd(i + 1) * 280, 40 + rnd(i + 2) * 60, 5);
    if (o.cantera !== false) { c.fillStyle = '#b8955a'; c.beginPath(); c.moveTo(60, 900); c.lineTo(110, 980); c.lineTo(470, 985); c.lineTo(540, 905); c.closePath(); c.fill(); c.strokeStyle = 'rgba(29,27,38,.5)'; c.lineWidth = 3; c.stroke();
      for (let k = 0; k < 3; k++) { c.strokeStyle = 'rgba(29,27,38,.3)'; c.beginPath(); c.moveTo(100 + k * 20, 925 + k * 20); c.lineTo(500 - k * 20, 925 + k * 20); c.stroke(); } }
  }
  const mitad = h => BW / 2 * (1 - h / HP); // media anchura de la pirámide a la altura h
  function piramide(t, f, o = {}) { // f = fracción de altura construida; o.revest = revestimiento blanco (0..1 desde arriba); o.pelada = la de hoy
    const top = HP * f, yt = G - top;
    c.save(); c.beginPath(); c.moveTo(PX - BW / 2, G); c.lineTo(PX - mitad(top), yt); c.lineTo(PX + mitad(top), yt); c.lineTo(PX + BW / 2, G); c.closePath();
    const g = c.createLinearGradient(PX - BW / 2, 0, PX + BW / 2, 0); g.addColorStop(0, '#e8cf98'); g.addColorStop(.5, '#d9bb80'); g.addColorStop(.5, '#c9a66b'); g.addColorStop(1, '#b8955a'); c.fillStyle = g; c.fill(); c.clip();
    c.strokeStyle = 'rgba(80,60,30,.35)'; c.lineWidth = 1.5; for (let h = 0; h < top; h += 9) { const y = G - h; c.beginPath(); c.moveTo(PX - BW / 2, y); c.lineTo(PX + BW / 2, y); c.stroke();
      for (let x = PX - mitad(h) + ((h / 9) % 2) * 9; x < PX + mitad(h); x += 18) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 9); c.stroke(); } }
    c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(PX, 0, BW, G); // la cara en sombra
    if (o.revest > 0) { const hr = top * (1 - o.revest); c.fillStyle = '#f4efe2'; c.beginPath(); c.moveTo(PX - mitad(hr), G - hr); c.lineTo(PX - mitad(top), yt); c.lineTo(PX + mitad(top), yt); c.lineTo(PX + mitad(hr), G - hr); c.closePath(); c.fill();
      c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(PX, 0, BW, G); const sh = c.createLinearGradient(PX - 300, yt, PX + 100, G); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(.5 + .1 * Math.sin(t), 'rgba(255,255,255,.55)'); sh.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = sh; c.fillRect(PX - BW, yt, BW * 2, G - yt); }
    c.restore();
    c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(PX - BW / 2, G); c.lineTo(PX - mitad(top), yt); c.lineTo(PX + mitad(top), yt); c.lineTo(PX + BW / 2, G); c.stroke();
    if (o.pelada) { c.fillStyle = '#f4efe2'; for (let k = 0; k < 9; k++) c.fillRect(PX - BW / 2 + 40 + k * 60, G - 18, 50, 18); }
    if (f > .02 && f < .995 && !o.sinGente) { for (let i = 0; i < 12; i++) hombre(PX - mitad(top) + 20 + ((i * 53 + t * 18 * (i % 2 ? 1 : -1)) % (2 * mitad(top) - 40 + 1) + 2 * mitad(top)) % (2 * mitad(top) - 40 + 1), yt, .9, t * 3 + i); }
  }
  // 2026-12-07: fuera los muñequitos de palo. Hasta la gente diminuta de los planos generales son personajes de verdad
  // (cabeza redonda, cuerpo de judía, caras), cada uno distinto: el orden de dibujo es fijo, así que cada uno conserva su ropa.
  let nHombre = 0;
  const GENTE = [EG({}), EG({ cuello: '#a33a2a' }), EG({ cuello: '#2a6a5a', barba: '#1a1a1a' }), EG({ cuello: '#8a5a2b' }), EG({ cuello: '#4f86a8', pelo: 'calvo' }),
    EG({ cuello: '#c98a3a', cinta: '#a33a2a' }), EG({ cuello: '#6a8a4a', pelo: 'despeinado', colorPelo: '#1a1a1a' }), EG({ cuello: '#d9a441', barba: '#1a1a1a', cinta: '#2a6a8a' })];
  function hombre(x, y, s, fase, col = '#f4efe2') {
    const i = nHombre++, P = col === '#f4efe2' ? GENTE[i % GENTE.length] : S.nuevo({ cuerpo: col, cuello: '#f4efe2', pelo: ['corto', 'mono', 'lado'][i % 3], colorPelo: ['#3b2414', '#1a1a1a', '#c9a23a'][i % 3], pantalon: true });
    S.dibujar(c, x, y, s * .115, { ...P, anda: fase * .3, cara: i % 4 === 0 ? 'esfuerzo' : i % 4 === 1 ? 'contento' : 'serio', mira: .4, t: fase });
  }
  function barco(x, y, s, t, carga, granito) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#8a5a2b'; c.strokeStyle = INK; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-160, -20); c.quadraticCurveTo(-120, 30, 0, 30); c.quadraticCurveTo(120, 30, 170, -30); c.lineTo(140, -10); c.lineTo(-130, -6); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(0, -10); c.lineTo(0, -170); c.stroke(); c.fillStyle = '#efe6d2'; c.beginPath(); c.moveTo(4, -165); c.lineTo(80, -150); c.lineTo(76, -40); c.lineTo(4, -30); c.closePath(); c.fill(); c.stroke();
    if (carga) { c.fillStyle = granito ? '#c97a7a' : '#efe8da'; if (granito) { c.fillRect(-140, -46, 260, 34); c.strokeRect(-140, -46, 260, 34); c.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 20; i++) c.fillRect(-130 + i * 13, -40 + (i % 3) * 8, 4, 4); } else for (let i = 0; i < 4; i++) { c.fillRect(-120 + i * 55, -40, 48, 28); c.strokeRect(-120 + i * 55, -40, 48, 28); } }
    for (let i = 0; i < 3; i++) hombre(-110 + i * 50, granito ? -46 : -40, 1.3, t * 2 + i); c.restore(); }
  function trineo(x, y, s, t, o = {}) { // bloque en trineo, la cuerda, los que tiran y el que echa agua delante
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#8a5a2b'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-110, 0); c.lineTo(110, 0); c.quadraticCurveTo(140, 0, 145, -22); c.lineTo(110, -12); c.lineTo(-110, -12); c.closePath(); c.fill(); c.stroke();
    S.PROPS.bloque(c, 0, -52, 0, 190, 80);
    c.strokeStyle = '#b39a6a'; c.lineWidth = 4; c.beginPath(); c.moveTo(130, -14); c.lineTo(560, -70); c.stroke();
    const n = o.n || 4; for (let i = 0; i < n; i++) { const hx = 230 + i * 85; S.dibujar(c, hx, 0, .55, { ...OBREROS[i % 4], anda: t * 1.2 + i * .7, inclina: .28, manoD: [-60, -150], manoT: [-40, -150], cara: 'esfuerzo', t }); }
    if (o.agua !== false) { const ax = 170; S.dibujar(c, ax, 0, .55, { ...OBREROS[2], manoD: [40, -170], manoT: [10, -190], codoD: -1, cara: 'serio', mira: -.5, t, dir: -1 });
      c.save(); c.translate(ax - 30, -98); c.rotate(-.9); c.fillStyle = '#b5552e'; c.beginPath(); c.ellipse(0, 0, 14, 20, 0, 0, 7); c.fill(); c.stroke(); c.restore();
      c.strokeStyle = 'rgba(120,190,255,.9)'; c.lineWidth = 5; c.beginPath(); c.moveTo(ax - 45, -100); c.quadraticCurveTo(ax - 70, -60, ax - 60, -4); c.stroke(); c.fillStyle = 'rgba(110,90,60,.6)'; c.beginPath(); c.ellipse(ax - 70, 2, 50, 8, 0, 0, 7); c.fill(); }
    c.restore(); }
  function obra(t, y, o = {}) { cielo(t, o); nilo(t, o.crecida || 0); meseta(t, o);
    piramide(t, o.f ?? alto(y), o);
    if (!o.vacia && y > 0 && y < 20) for (let i = 0; i < 3; i++) { const k = ((t * .04 + i / 3) % 1); trineo(lerp(1900, PX - BW / 2 - 60, k) + 120, 1000 - i * 50, .32, t + i, { n: 3 }); }
    if (o.rampa) rampa(t, o.rampa, o.f ?? alto(y)); }
  function rampa(t, tipo, f) { const top = HP * f, yt = G - top;
    c.save(); c.fillStyle = 'rgba(150,100,60,.85)'; c.strokeStyle = INK; c.lineWidth = 3;
    if (tipo === 1) { c.beginPath(); c.moveTo(PX - mitad(top) - 10, yt); c.lineTo(PX - mitad(top) + 40, yt); c.lineTo(PX - BW / 2 + 60, G); c.lineTo(20, G + 10); c.closePath(); c.fill(); c.stroke(); }
    if (tipo === 2) { for (let k = 0; k < 4; k++) { const h0 = top * k / 4, h1 = top * (k + 1) / 4, izq = k % 2 === 0; c.beginPath();
        const a0 = izq ? PX - mitad(h0) : PX + mitad(h0), a1 = izq ? PX + mitad(h1) * .2 : PX - mitad(h1) * .2; c.moveTo(a0, G - h0); c.lineTo(a1, G - h1); c.lineTo(a1, G - h1 + 22); c.lineTo(a0, G - h0 + 22); c.closePath(); c.fill(); c.stroke(); } }
    if (tipo === 3) { c.setLineDash([16, 10]); c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.beginPath(); for (let k = 0; k <= 4; k++) { const h = top * k / 4, s = k % 2 ? 1 : -1; c.lineTo(PX + s * mitad(h) * .75, G - h - 10); } c.stroke(); c.setLineDash([]); }
    c.restore(); }
  function corteInterior(t, o = {}) { // la pirámide terminada, en corte: pasajes, galería, cámaras, el túnel de los ladrones y el gran vacío
    const P = (x, h) => [PX + x * BW / 230, G - h * HP / 146.6]; // metros → píxeles
    c.save(); c.globalAlpha = o.a ?? 1; c.fillStyle = 'rgba(40,30,20,.55)'; c.beginPath(); c.moveTo(...P(-115, 0)); c.lineTo(...P(0, 146.6)); c.lineTo(...P(115, 0)); c.closePath(); c.fill();
    c.strokeStyle = '#1a1210'; c.lineCap = 'round';
    const seg = (a, b, w, col = '#1a1210') => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(...P(...a)); c.lineTo(...P(...b)); c.stroke(); };
    seg([-76.6 * .62, 17], [-10, -30], 5); seg([-27.5, 4.5], [-10, 21.6], 5); seg([-10, 21.6], [0, 21.6], 5); seg([-10, 21.6], [0, 42.3], 14, '#2a1c14'); // pasajes y Gran Galería
    c.fillStyle = '#c97a7a'; const [kx, ky] = P(0, 43), [kx2, ky2] = P(10.5, 49); c.fillRect(kx, ky2, kx2 - kx, ky - ky2); for (let i = 0; i < 5; i++) c.fillRect(kx, ky2 - 8 - i * 11, kx2 - kx, 7); // cámara del rey y cámaras de descarga
    c.fillStyle = '#5a4a3e'; const [qx, qy] = P(-3, 21.6); c.fillRect(qx, qy - 14, 22, 14); // cámara de la reina
    if (o.tunel) seg([-115 + 7 * .8, 7], [-28, 6], 7, '#4a3a2e');
    if (o.vacio) { const [vx, vy] = P(-8, 62), [vx2] = P(20, 62); c.save(); c.globalAlpha *= .6 + .3 * Math.sin(t * 3); c.fillStyle = '#ffd23f'; c.fillRect(vx, vy - 12, vx2 - vx, 18); c.restore();
      c.strokeStyle = 'rgba(160,220,255,.6)'; c.lineWidth = 2; for (let i = 0; i < 8; i++) { const x0 = PX - 400 + i * 110 + ((t * 120) % 110); c.beginPath(); c.moveTo(x0, 0); c.lineTo(x0 + 60, G + 60); c.stroke(); }
      const [nx, ny] = P(-82, 23); c.fillStyle = '#ffd23f'; c.fillRect(nx, ny, 40, 6); }
    c.restore(); }
  function hoja(x, y, w, h, k) { // papiro que se desenrolla
    c.save(); c.translate(x, y); const ww = w * ease(k); c.fillStyle = '#e8d6a8'; c.fillRect(-ww / 2, -h / 2, ww, h); c.strokeStyle = '#8a6a3a'; c.lineWidth = 3; c.strokeRect(-ww / 2, -h / 2, ww, h);
    c.strokeStyle = '#2a1a10'; c.lineWidth = 3; for (let r = 0; r < 8; r++) for (let i = 0; i < 14; i++) { const gx = -w / 2 + 40 + i * (w - 80) / 14; if (gx > ww / 2 - 20 || gx < -ww / 2 + 10) continue; const gy = -h / 2 + 40 + r * (h - 70) / 8;
      c.beginPath(); c.moveTo(gx, gy); c.quadraticCurveTo(gx + 10, gy - 12 * rnd(r * 14 + i), gx + 20, gy + 4); c.stroke(); }
    c.fillStyle = '#d9c08a'; c.beginPath(); c.ellipse(ww / 2, 0, 16, h / 2 + 6, 0, 0, 7); c.fill(); c.stroke(); c.restore(); }
  function primerPlano(t, y, o = {}) { cielo(t, o); nilo(t, 0); c.save(); c.translate(-PX * 1.2 + W * .75, -G * 1.2 + G * 1.05); c.scale(1.2, 1.2); meseta(t); piramide(t, alto(y), o); c.restore(); c.fillStyle = 'rgba(226,200,142,.95)'; c.fillRect(0, 900, W, H); }

  const ESC = {
    gancho(t, lt, d, l) { // fotograma 0: la pirámide terminada, blanca, y el texto ya en pantalla
      if (t < .05) { sfx('golpe', 0, .9); sfx('whoosh', 0, .6); sfx('viento', 0, .3, d); }
      const z = 1 + .05 * clamp(lt / d); c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2); obra(t, 20, { revest: 1, vacia: true }); c.restore();
      const k = lt / d; grande(k < .3 ? 'SLAVES?' : 'NO SLAVES.', 300, 1.3, k < .3 ? '#ffffff' : '#ffd23f');
      if (k > .3 && k < .34) sfx('golpe', t, .7);
      [['20,000 WORKERS', .45], ['2.3M BLOCKS', .6], ['20 YEARS', .74]].forEach(([s, a], i) => { if (k > a) { c.save(); c.globalAlpha = clamp((k - a) * 8); c.fillStyle = 'rgba(16,15,22,.85)'; c.beginPath(); c.roundRect(60, 470 + i * 110, 520, 90, 18); c.fill(); c.fillStyle = '#ffd23f'; c.font = '900 52px Inter'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(s, 90, 517 + i * 110); c.restore(); if (k - a < .02) sfx('clink', t, .4); } });
      return ledgerAño(20, T('BUILT BY', k < .3 ? '?' : 'WORKERS', '#9dff9d'));
    },
    gancho2(t, lt, d, l) { // ◀◀ desmontada hasta la meseta vacía
      const k = clamp(lt / Math.min(d * .55, 2.4)), y = lerp(20, 0, ease(k));
      if (lt < .05) sfx('rebobina', ini(l), .6, 1.6);
      obra(t, y, { revest: clamp(1 - k * 3), vacia: true });
      if (k < 1) { c.fillStyle = 'rgba(0,0,0,.12)'; for (let yy = 0; yy < H; yy += 6) c.fillRect(0, yy + (t * 300) % 6, W, 2); grande('◀◀ YEAR ' + Math.ceil(y), 300, 1.2, '#ffffff'); }
      else grande('SAME SPOT · YEAR BY YEAR', 300, 1, '#ffd23f', clamp((lt - d * .55) * 4));
      return ledgerAño(y);
    },
    titulo(t, lt, d, l) { obra(t, 0, { vacia: true }); grande('THE GREAT PYRAMID', 300, 1.3, '#ffd23f'); grande('YEAR BY YEAR', 430, .8, '#ffffff', clamp(lt * 3));
      return ledgerAño(0, T('PHARAOH', 'KHUFU', '#ffd23f')); },
    nivelar(t, lt, d, l) { const k = clamp(lt / d); obra(t, .5 * k, { vacia: true, f: 0 });
      c.strokeStyle = 'rgba(80,140,200,.8)'; c.lineWidth = 4; for (let i = 0; i <= 10; i++) { const x = PX - BW / 2 + i * BW / 10; c.beginPath(); c.moveTo(x, G - 4); c.lineTo(x, G + 40 * k); c.stroke(); }
      c.fillStyle = 'rgba(80,140,200,.7)'; c.fillRect(PX - BW / 2, G - 6, BW * ease(k), 10);
      for (let i = 0; i < 10; i++) hombre(PX - BW / 2 + 50 + i * 95, G + 30, 1.6, t * 2 + i);
      grande('~2 CM OFF', 300, 1.2, '#ffd23f'); grande('ACROSS 13 ACRES', 420, .7, '#ffffff', clamp((k - .4) * 4));
      return ledgerAño(1, T('LEVEL', '±~2 CM', '#9dff9d')); },
    orientar(t, lt, d, l) { const k = clamp(lt / d); // vista de arriba, de noche: el cuadrado mirando al norte
      c.fillStyle = '#0d1230'; c.fillRect(0, 0, W, H); for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(255,255,240,${.3 + .5 * rnd(i)})`; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * H, 2.5, 2.5); }
      c.save(); c.translate(W * .62, H * .58); c.rotate(lerp(.3, -.001, ease(k))); c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.strokeRect(-230, -230, 460, 460); c.beginPath(); c.moveTo(-230, -230); c.lineTo(230, 230); c.moveTo(230, -230); c.lineTo(-230, 230); c.stroke(); c.restore();
      c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.beginPath(); c.moveTo(W * .62, H * .58); c.lineTo(W * .62, 60); c.stroke(); c.fillStyle = '#ffffff'; c.font = '900 60px Inter'; c.textAlign = 'center'; c.fillText('N', W * .62, 50);
      grande('1/15 OF A DEGREE', 300, 1, '#ffd23f'); grande('NO COMPASS', 420, .7, '#ffffff', clamp((k - .5) * 4));
      return ledgerAño(1, T('NORTH', '~1/15°', '#9dff9d')); },
    arquitecto(t, lt, d, l) { primerPlano(t, 1); const hb = hablaDe(l, t);
      S.dibujar(c, 620, 1040, 1.6, { ...PJ.ARCHITECT.ropa, manoD: [110, -200], manoT: [-60, -150], codoD: -1, cara: 'enfadado', mira: .6, habla: hb, t, inclina: .05 * Math.sin(t * 3) });
      c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(620 + 1.6 * 110, 1040 - 1.6 * 200); c.lineTo(620 + 1.6 * 110, 1040 - 1.6 * 80); c.stroke(); c.fillStyle = '#c9a23a'; c.beginPath(); c.moveTo(620 + 1.6 * 110 - 12, 1040 - 1.6 * 80); c.lineTo(620 + 1.6 * 110 + 12, 1040 - 1.6 * 80); c.lineTo(620 + 1.6 * 110, 1040 - 1.6 * 60); c.fill(); // plomada
      S.dibujar(c, 1180, 1040, 1.4, { ...OBREROS[1], cara: 'miedo', mira: -.7, t, manoD: [40, -100], manoT: [-40, -100], dir: -1 });
      return ledgerAño(1, T('ERROR', '0 FINGERS', '#ffd23f')); },
    cantera(t, lt, d, l) { cantera(t, lt, false); grande('QUARRY: RIGHT HERE', 300, 1, '#ffd23f'); return ledgerAño(2, T('STONE', 'LOCAL LIMESTONE')); },
    cantero(t, lt, d, l) { cantera(t, lt, true, hablaDe(l, t)); grande('BLUNT. AGAIN.', 300, 1.1, '#ffb38a'); return ledgerAño(2, T('TOOLS', 'COPPER', '#ffb38a')); },
    cantera2(t, lt, d, l) { cantera(t, lt, false); // la fragua: afilar sin parar
      const fx = 1450, fy = 960; c.fillStyle = '#5a4a3e'; c.beginPath(); c.ellipse(fx, fy, 120, 40, 0, 0, 7); c.fill(); for (let i = 0; i < 5; i++) { const f = (t * 1.5 + i / 5) % 1; c.fillStyle = `rgba(255,${150 + i * 20},60,${1 - f})`; c.beginPath(); c.arc(fx + (rnd(i) - .5) * 80, fy - 20 - f * 120, 18 * (1 - f) + 6, 0, 7); c.fill(); }
      S.dibujar(c, fx - 220, 1040, 1.2, { ...OBREROS[3], manoD: [90, -120 + Math.abs(Math.sin(t * 8)) * 60], manoT: [70, -80], codoD: 1, prop: 'martillo', propAng: .8, cara: 'esfuerzo', t }); if (Math.sin(t * 8) > .95) sfx('clink', t, .25);
      grande('SHARPEN. REPEAT.', 300, 1, '#ffd23f'); return ledgerAño(2, T('SMITHS', 'NONSTOP', '#ffb38a')); },
    bloques(t, lt, d, l) { const k = clamp(lt / d); cielo(t); meseta(t, { cantera: false });
      S.PROPS.bloque(c, 620, 860, 0, 380, 220); c.fillStyle = INK; c.font = '900 48px Inter'; c.textAlign = 'center'; c.fillText('~2.5 TONS', 620, 870);
      coche(1240, 960, 1.4); grande('=', 860, 2, '#ffffff');
      if (k > .55) { grande('× 2,300,000', 300, 1.2, '#ffd23f', clamp((k - .55) * 5)); if (k - .55 < .02) sfx('golpe', t, .6); } else grande('ONE BLOCK ≈ ONE CAR', 300, 1, '#ffd23f');
      return ledgerAño(3, T('AVG BLOCK', '~2.5 T')); },
    cuentas(t, lt, d, l) { const k = clamp(lt / d); obra(t, lerp(3, 4, k));
      c.fillStyle = 'rgba(16,15,22,.8)'; c.fillRect(0, 0, W, H); const cx = 520, cy = 620, r = 230; c.fillStyle = '#f4efe2'; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 10; c.stroke();
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.fillStyle = INK; c.fillRect(cx + Math.cos(a) * (r - 30) - 5, cy + Math.sin(a) * (r - 30) - 5, 10, 10); }
      const a = t * 3; c.strokeStyle = '#d4342a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * (r - 50), cy + Math.sin(a) * (r - 50)); c.stroke();
      const n = Math.floor(t * 3 / 6.283); S.PROPS.bloque(c, 1250, 640 - (lt * 3 % 6.283) * 10, 0, 200, 110); c.fillStyle = '#ffd23f'; c.font = '900 90px Inter'; c.textAlign = 'center'; c.fillText(fmt(31 * (n % 300)) + ' / DAY?', 1300, 900);
      grande('1 BLOCK EVERY ~2 MIN', 300, 1.05, '#ffd23f'); return ledgerAño(4, T('PACE', '~1 / 2 MIN', '#ffd23f')); },
    trineo(t, lt, d, l) { const k = clamp(lt / d); cielo(t); nilo(t); meseta(t, { cantera: false });
      trineo(lerp(250, 520, k), 1010, 1.15, t); if (lt < .05) sfx('escribe', ini(l), .2, d);
      grande('NO WHEELS', 300, 1.1, '#ffd23f'); if (k > .6) grande('…JUST WATER', 420, .75, '#9ad0ff', clamp((k - .6) * 5)); return ledgerAño(4, T('WHEELS', '0', '#ff9a7a')); },
    agua(t, lt, d, l) { const k = clamp(lt / d); cielo(t); nilo(t); meseta(t, { cantera: false }); trineo(400, 1010, 1.15, t);
      // la gráfica: fuerza con arena seca vs mojada
      const bx = 1400, by = 760; c.fillStyle = 'rgba(16,15,22,.85)'; c.beginPath(); c.roundRect(bx - 60, by - 430, 480, 520, 24); c.fill();
      c.fillStyle = '#e8c15a'; c.fillRect(bx, by, 140, -380); c.fillStyle = '#4f9ad8'; c.fillRect(bx + 220, by, 140, -380 * lerp(1, .5, ease(clamp((k - .2) * 2)))); c.fillStyle = '#fff'; c.font = '800 32px Inter'; c.textAlign = 'center'; c.fillText('DRY', bx + 70, by + 50); c.fillText('WET', bx + 290, by + 50);
      grande('½ THE FORCE', 300, 1.2, '#9ad0ff'); return [T('YEAR', '2014 STUDY', '#9ad0ff'), T('WET SAND', '~50% FORCE', '#9dff9d'), T('SOURCE', 'PHYS. REV. LETT.')]; },
    pintura(t, lt, d, l) { // estilo pintura de tumba (Djehutihotep, ~1900 a. C.)
      c.fillStyle = '#e8cf98'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(150,100,50,.15)'; for (let i = 0; i < 300; i++) c.fillRect(rnd(i) * W, rnd(i + 1) * H, 6, 3);
      c.fillStyle = '#2a6a8a'; c.fillRect(0, 150, W, 14); c.fillRect(0, 960, W, 14); c.fillStyle = '#a33a2a'; c.fillRect(0, 170, W, 8); c.fillRect(0, 950, W, 8);
      c.save(); c.translate(560, 900); c.fillStyle = '#c9a66b'; c.fillRect(-120, -560, 240, 560); c.fillStyle = '#a33a2a'; c.beginPath(); c.arc(0, -500, 70, 0, 7); c.fill(); c.fillStyle = '#e8e0cf'; c.fillRect(-120, -380, 240, 300); c.restore(); // la estatua
      c.fillStyle = '#8a5a2b'; c.fillRect(380, 900, 420, 30); c.strokeStyle = '#a33a2a'; c.lineWidth = 6; c.beginPath(); c.moveTo(800, 905); c.lineTo(1880, 860); c.stroke();
      for (let i = 0; i < 10; i++) eg(1000 + i * 90, 940, .9, t, i);
      eg(840, 940, 1, t, 99, true); c.strokeStyle = '#4f86a8'; c.lineWidth = 7; c.beginPath(); c.moveTo(820, 820); c.quadraticCurveTo(800, 870, 805, 930); c.stroke();
      c.strokeStyle = '#ff3b30'; c.lineWidth = 10; c.beginPath(); c.ellipse(830, 860, 90, 120, 0, 0, 7); c.stroke();
      grande('~1900 BC', 290, .9, '#ffffff'); return [T('YEAR', '~1900 BC'), T('TOMB', 'DJEHUTIHOTEP'), T('DETAIL', 'WATER!', '#9ad0ff')]; },
    ano5(t, lt, d, l) { const y = lerp(4.5, 5.5, clamp(lt / d)); obra(t, y); grande('YEAR 5', 300, 1.3, '#ffd23f'); return ledgerAño(y); },
    granito(t, lt, d, l) { const k = clamp(lt / d); mapa(t, k); grande('~500 MILES', 300, 1.1, '#ffd23f'); return ledgerAño(6, T('GRANITE', 'ASWAN', '#ff9a8a')); },
    barcos(t, lt, d, l) { rio(t); barcaza(bxBarco(lt, d), 690, .85, t, { carga: 'granito', grita: 'STROKE!' }); grande('UP TO ~80 TONS', 300, 1.1, '#ffd23f'); return ledgerAño(6, T('BEAMS', '~25-80 T', '#ff9a8a')); },
    canal(t, lt, d, l) { obra(t, 7, { crecida: 1 }); grande('THE FLOOD = A HIGHWAY', 300, 1, '#9ad0ff'); return ledgerAño(7, T('NILE', 'FLOODING', '#9ad0ff')); },
    merer_intro(t, lt, d, l) { c.fillStyle = '#2a2030'; c.fillRect(0, 0, W, H); hoja(W / 2, 620, 1300, 520, clamp(lt / 1.5)); grande('THE OLDEST PAPYRI', 220, 1.1, '#ffd23f');
      if (lt < .05) sfx('escribe', ini(l), .25, 2); return [T('FOUND', '2013'), T('WHERE', 'WADI AL-JARF'), T('WHAT', 'A LOGBOOK', '#ffd23f')]; },
    merer(t, lt, d, l) { rio(t, true); const k = clamp(lt / d); barcaza(lerp(1450, 650, k), 690, .8, t, { carga: 'caliza', merer: true, grita: 'GIZA!' });
      grande('MERER: ~40 MEN', 300, 1.1, '#ffd23f'); return [T('INSPECTOR', 'MERER', '#9ad0ff'), T('CREW', '~40'), T('CARGO', 'TURA LIMESTONE')]; },
    merer_voz(t, lt, d, l) { c.fillStyle = '#3a2a1e'; c.fillRect(0, 0, W, H); hoja(1250, 560, 900, 420, 1); const hb = hablaDe(l, t);
      S.dibujar(c, 520, 1060, 1.7, { ...PJ.MERER.ropa, manoD: [120, -170 + Math.sin(t * 10) * 5], manoT: [60, -150], codoD: 1, cara: 'serio', mira: .7, habla: hb, t });
      return [T('DIARY', 'OF MERER', '#9ad0ff'), T('REIGN', 'KHUFU, LATE'), T('ENTRY', 'DAILY')]; },
    merer2(t, lt, d, l) { const k = clamp(lt / d); obra(t, 19.5, { revest: lerp(0, .25, k) }); grande('THE WHITE CASING', 300, 1, '#ffffff'); return ledgerAño(19.5, T('CASING', 'TURA STONE')); },
    ano10(t, lt, d, l) { const y = lerp(9.5, 10.5, clamp(lt / d)); obra(t, y); barras(t, vol(y), alto(y)); grande('YEAR 10', 300, 1.3, '#ffd23f'); return ledgerAño(y); },
    rampa(t, lt, d, l) { obra(t, 12); grande('HOW?', 300, 1.6, '#ffd23f'); c.fillStyle = '#ffd23f'; c.font = '900 200px Inter'; c.textAlign = 'center'; c.fillText('?', PX, G - HP * alto(12) - 40 + Math.sin(t * 4) * 10); return ledgerAño(12, T('RAMP', '???', '#ff9a8a')); },
    rampa1(t, lt, d, l) { obra(t, 12, { rampa: 1 }); grande('1 · STRAIGHT', 300, 1.2, '#ffd23f'); return ledgerAño(12, T('RAMP', 'STRAIGHT?')); },
    rampa2(t, lt, d, l) { obra(t, 12, { rampa: 2 }); grande('2 · SPIRAL', 300, 1.2, '#ffd23f'); return ledgerAño(12, T('RAMP', 'SPIRAL?')); },
    rampa3(t, lt, d, l) { obra(t, 12, { rampa: 3 }); grande('3 · INSIDE', 300, 1.2, '#ffd23f'); return ledgerAño(12, T('RAMP', 'INTERNAL?')); },
    hatnub(t, lt, d, l) { cielo(t); c.fillStyle = '#c9b48a'; c.fillRect(0, 700, W, H); // rampa empinada con escaleras y agujeros para postes
      c.save(); c.translate(960, 1000); c.rotate(-.35); c.fillStyle = '#a8875a'; c.fillRect(-700, -120, 1400, 240); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-700, -120, 1400, 240);
      for (let x = -680; x < 700; x += 40) { c.fillStyle = '#8a6a3a'; c.fillRect(x, -120, 30, 30); c.fillRect(x, 90, 30, 30); } for (let x = -600; x < 700; x += 180) { c.fillStyle = '#2a1a10'; c.beginPath(); c.arc(x, 0, 16, 0, 7); c.fill(); }
      S.PROPS.bloque(c, lerp(-500, 300, (t * .05) % 1), -10, 0, 170, 90); c.restore();
      grande('2018 · A STEEP RAMP', 300, 1, '#ffd23f'); return [T('FOUND', '2018'), T('WHERE', 'HATNUB QUARRY'), T('DATE', "KHUFU'S TIME", '#9dff9d')]; },
    comentario(t, lt, d, l) { c.fillStyle = '#1e1a26'; c.fillRect(0, 0, W, H);
      [1, 2, 3].forEach((n, i) => { c.save(); c.translate(80 + i * 600, 260); c.scale(.3, .3); c.beginPath(); c.rect(0, 0, W, H); c.clip(); c.translate(-PX + W / 2, -60); obra(t, 12, { rampa: n }); c.restore();
        c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.strokeRect(80 + i * 600, 260, W * .3, H * .3); c.fillStyle = '#ffd23f'; c.font = '900 90px Inter'; c.textAlign = 'center'; c.fillText(String(n), 80 + i * 600 + W * .15, 700); });
      grande('WHICH ONE? TELL ME 👇', 880, 1.1, '#ffffff'); return [T('THEORIES', '3'), T('PROVEN', '0', '#ff9a7a'), T('YOUR VOTE', '?', '#ffd23f')]; },
    pueblo(t, lt, d, l) { cielo(t); nilo(t); meseta(t, { cantera: false }); c.save(); c.translate(560, 60); c.scale(.55, .55); piramide(t, alto(13), {}); c.restore(); pueblo(t);
      grande("THE BUILDERS' TOWN", 300, 1, '#ffd23f'); return ledgerAño(13, T('TOWN', 'FOUND', '#9dff9d')); },
    pan(t, lt, d, l) { panaderia(t); grande('BREAD + MEAT', 300, 1.2, '#ffd23f'); return ledgerAño(13, T('MENU', 'BREAD, BEER, MEAT', '#ffd23f')); },
    panadera(t, lt, d, l) { panaderia(t); const hb = hablaDe(l, t);
      S.dibujar(c, 1300, 1060, 1.8, { ...PJ.BAKER.ropa, manoD: [100, -230], manoT: [-60, -160], codoD: -1, cara: 'feliz', mira: -.4, habla: hb, t, dir: -1 }); pan(1300 - 1.8 * 100, 1060 - 1.8 * 240);
      return ledgerAño(13, T('CREW', 'FRIENDS OF KHUFU', '#ffd23f')); },
    tumbas(t, lt, d, l) { cielo(t, { tarde: .4 }); meseta(t, { cantera: false }); c.save(); c.translate(700, 40); c.scale(.6, .6); piramide(t, alto(14), {}); c.restore();
      for (let i = 0; i < 7; i++) { const x = 140 + i * 250, s = .8 + rnd(i) * .5; c.fillStyle = '#a8875a'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 70 * s, 980); c.lineTo(x, 980 - 120 * s); c.lineTo(x + 70 * s, 980); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#b5552e'; c.beginPath(); c.ellipse(x + 90 * s, 970, 16, 24, 0, 0, 7); c.fill(); c.stroke(); pan(x - 90 * s, 975, 18); }
      grande('BURIED WITH HONOR', 300, 1, '#ffd23f'); return ledgerAño(14, T('SLAVES?', 'NO', '#9dff9d')); },
    medico(t, lt, d, l) { c.fillStyle = '#0d1a2a'; c.fillRect(0, 0, W, H); rayosX(t); grande('HEALED BONES', 300, 1.1, '#9dff9d'); return ledgerAño(14, T('MEDICAL CARE', 'YES', '#9dff9d')); },
    equipos(t, lt, d, l) { obra(t, 14); for (let g = 0; g < 4; g++) { const x = ((t * 40 + g * 480) % (W + 300)) - 150; c.fillStyle = ['#a33a2a', '#2a6a8a', '#d9a441', '#2a6a5a'][g]; c.fillRect(x - 4, 900, 8, -90); c.fillRect(x, 812, 80, 40);
        for (let i = 0; i < 8; i++) hombre(x - 20 - (i % 4) * 22, 1000 + Math.floor(i / 4) * 30, 1.4, t * 3 + i); }
      grande('~20,000 · IN SHIFTS', 300, 1, '#ffd23f'); return ledgerAño(14, T('WORKERS', '~20,000', '#ffd23f')); },
    ano15(t, lt, d, l) { const y = lerp(14.5, 15.5, clamp(lt / d)); obra(t, y); c.save(); c.beginPath(); c.rect(0, G - HP * alto(y), W, H); c.clip(); corteInterior(t, { a: .8 }); c.restore(); grande('YEAR 15', 300, 1.3, '#ffd23f'); return ledgerAño(y); },
    galeria(t, lt, d, l) { galeria(t, lt); grande('~28 FT HIGH', 300, 1.1, '#ffd23f'); return [T('YEAR', 'YEAR 15'), T('GRAND GALLERY', '~28 FT', '#ffd23f'), T('ROOF', 'STEPPED')]; },
    camara(t, lt, d, l) { camaraRey(t, lt, d, false); grande("THE KING'S CHAMBER", 300, 1, '#ff9a8a'); return [T('YEAR', 'YEAR 16'), T('STONE', 'GRANITE', '#ff9a8a'), T('GAPS ABOVE', '5')]; },
    grafiti(t, lt, d, l) { camaraRey(t, lt, d, true); grande('"FRIENDS OF KHUFU"', 300, 1, '#ff6a5a'); return [T('PAINT', 'RED OCHRE', '#ff6a5a'), T('FOUND', '1837'), T('AUTHORS', 'THE CREWS', '#9dff9d')]; },
    bob_intro(t, lt, d, l) { obraBob(t, 0, -1); grande('NOT EVERYONE WAS A GENIUS', 300, .9, '#ffffff'); return ledgerAño(16, T('BOB', 'ON SITE', '#ffd23f')); },
    bob(t, lt, d, l) { obraBob(t, lt, -1); grande(lt > d * .5 ? 'SO BOB STOOD THERE.' : 'RULE #1', 300, 1, lt > d * .5 ? '#ffd23f' : '#ff9a8a'); return ledgerAño(16, T('BOB', 'UNDER THE BLOCK', '#ff9a8a')); },
    bob2(t, lt, d, l) { const tf = lt - .15; if (Math.abs(tf) < .02) { sfx('golpe', t, 1); sfx('derrumbe', t, .9); sfx('temblor', t, .6); } obraBob(t, lt, tf); grande('BOB, YOU IDIOT.', 300, 1.3, '#ff9a8a'); return ledgerAño(16, T('BOB', tf > 1 ? 'GHOST' : '!!!', '#c9c4ff')); },
    ano20(t, lt, d, l) { const y = lerp(19, 20, clamp(lt / d)); obra(t, y); grande('YEAR 20', 300, 1.3, '#ffd23f'); return ledgerAño(y); },
    piramidion(t, lt, d, l) { const k = clamp(lt / d); obra(t, 20, { revest: ease(k), vacia: true }); grande('SMOOTH AS GLASS', 300, 1, '#ffffff'); return ledgerAño(20, T('CASING', Math.round(k * 100) + '%', '#ffffff')); },
    brillo(t, lt, d, l) { const k = clamp(lt / d); obra(t, 20, { revest: 1, vacia: true }); c.fillStyle = `rgba(255,255,240,${.25 + .1 * Math.sin(t * 4)})`; c.fillRect(0, 0, W, H);
      c.fillStyle = 'rgba(16,15,22,.85)'; c.beginPath(); c.roundRect(60, 430, 640, 230, 20); c.fill(); c.fillStyle = '#ffd23f'; c.font = '900 120px Inter'; c.textAlign = 'center'; c.fillText(fmt(Math.round(lerp(0, 3800, ease(k)))), 380, 570); c.fillStyle = '#fff'; c.font = '800 40px Inter'; c.fillText('YEARS AS #1', 380, 630);
      grande('TALLEST ON EARTH', 300, 1.1, '#ffd23f'); return [T('HEIGHT', '~481 FT', '#9dff9d'), T('RECORD', '~3,800 YEARS', '#ffd23f'), T('BEATEN BY', 'LINCOLN, ~1311')]; },
    hoy_intro(t, lt, d, l) { obra(t, 20, { pelada: true, vacia: true }); turistas(t); grande('WHY THE STAIRS?', 300, 1.2, '#ffd23f'); return [T('YEAR', 'TODAY'), T('HEIGHT', '~455 FT'), T('CASING', 'GONE', '#ff9a7a')]; },
    terremoto(t, lt, d, l) { const k = clamp(lt / d), sac = k < .6 ? 14 * (1 - k / .6) : 0; if (lt < .05) { sfx('temblor', ini(l), 1, 3); sfx('derrumbe', ini(l) + .4, .8); }
      c.save(); c.translate(Math.sin(t * 60) * sac, Math.cos(t * 55) * sac); obra(t, 20, { revest: lerp(1, .7, k), vacia: true });
      for (let i = 0; i < 20; i++) { const f = clamp(k * 2 - rnd(i)); if (f <= 0) continue; const x = PX - 400 + rnd(i + 3) * 800, y = lerp(300 + rnd(i) * 300, G + 30, f); S.PROPS.bloque(c, x, y, f * 4 * rnd(i), 50, 24); } c.restore();
      grande('1303: EARTHQUAKE', 300, 1.1, '#ff9a7a'); return [T('YEAR', 'AD 1303', '#ff9a7a'), T('CASING', 'LOOSE', '#ff9a7a'), T('HEIGHT', '~481 FT')]; },
    cairo(t, lt, d, l) { const k = clamp(lt / d); obra(t, 20, { revest: lerp(.7, 0, k), pelada: k > .8, vacia: true }); ciudadCairo(t);
      for (let i = 0; i < 5; i++) { const f = (t * .06 + i / 5) % 1; const x = lerp(PX - 300, 260, f); camello(x, 1000 + (i % 2) * 30, .9, t + i); }
      grande('THE PYRAMID BECAME A QUARRY', 300, .9, '#ffd23f'); return [T('YEAR', '~AD 1300s'), T('CASING', Math.round(lerp(70, 0, k)) + '%', '#ff9a7a'), T('DESTINATION', 'CAIRO')]; },
    base(t, lt, d, l) { cielo(t); c.fillStyle = '#c9a86a'; c.fillRect(0, 760, W, H); // la base de hoy: núcleo escalonado y algunos bloques de revestimiento
      for (let r = 0; r < 8; r++) for (let x = -1; x < 12; x++) { const y = 760 - r * 90, xx = x * 180 + (r % 2) * 90 - r * 40; if (xx > W) continue; c.fillStyle = mixC('#d9bb80', '#b8955a', rnd(x + r * 13)); c.fillRect(xx, y - 88, 176, 88); c.strokeStyle = 'rgba(29,27,38,.5)'; c.lineWidth = 2; c.strokeRect(xx, y - 88, 176, 88); }
      c.fillStyle = '#f4efe2'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(300, 860); c.lineTo(1500, 860); c.lineTo(1300, 700); c.lineTo(500, 700); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = '#ff3b30'; c.lineWidth = 10; c.beginPath(); c.ellipse(900, 780, 640, 130, 0, 0, 7); c.stroke(); turistas(t, 980);
      grande('THE ORIGINAL SKIN', 300, 1.1, '#ffffff'); return [T('YEAR', 'TODAY'), T('CASING LEFT', 'A FEW STONES', '#ff9a7a'), T('WHERE', 'THE BASE')]; },
    robo(t, lt, d, l) { obra(t, 20, { pelada: true, vacia: true }); corteInterior(t, { tunel: true }); grande("AD 820: THE ROBBERS' TUNNEL", 300, .9, '#ffd23f'); return [T('YEAR', 'AD 820'), T('GOLD FOUND', '0'), T('TUNNEL', 'STILL USED', '#9dff9d')]; },
    vacio(t, lt, d, l) { obra(t, 20, { pelada: true, vacia: true, tarde: .5 }); corteInterior(t, { vacio: true }); grande(lt > d * .5 ? '2023: A HIDDEN CORRIDOR' : '2017: THE BIG VOID', 300, 1, '#ffd23f'); return [T('YEAR', lt > d * .5 ? '2023' : '2017'), T('VOID', '≥ ~100 FT', '#ffd23f'), T('ENTERED', 'NEVER', '#ff9a7a')]; },
    final(t, lt, d, l) { obra(t, 20, { pelada: true, vacia: true, tarde: .8 }); corteInterior(t, { vacio: true, a: .7 }); grande('NOBODY HAS ENTERED', 300, 1.1, '#ffd23f'); return [T('AGE', '~4,500 YEARS'), T('SECRETS', 'STILL INSIDE', '#ffd23f'), T('BOB', 'GHOST', '#c9c4ff')]; },
    cierre(t, lt, d, l) { obra(t, 20, { revest: 1, vacia: true, tarde: .6 }); const k = clamp(lt / 1.2); S.fantasma(c, 420, 980, 1.6, .05, t);
      c.save(); c.globalAlpha = k; c.translate(420, 470); c.rotate(-.06); c.fillStyle = '#d4342a'; c.beginPath(); c.roundRect(-210, -60, 420, 120, 20); c.fill(); c.fillStyle = '#fff'; c.font = '900 64px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SUBSCRIBE', 0, 4); c.restore();
      grande('BOB DOESN\'T SURVIVE', 300, 1, '#ffffff'); return [T('NEXT', 'NEW ERA', '#ffd23f'), T('BOB', 'GHOST', '#c9c4ff'), T('CHANNEL', 'THE LEDGER OF AGES')]; },
  };

  // ---------- planos sueltos ----------
  function cantera(t, lt, habla, hb = 0) { cielo(t); c.fillStyle = '#d9bb80'; c.fillRect(0, 380, W, H); c.strokeStyle = 'rgba(80,60,30,.45)'; c.lineWidth = 4;
    for (let r = 0; r < 5; r++) for (let x = 0; x < W; x += 260) c.strokeRect(x + (r % 2) * 130, 380 + r * 130, 260, 130);
    c.fillStyle = '#b8955a'; c.fillRect(0, 1000, W, 80);
    for (let i = 0; i < 3; i++) { const x = 300 + i * 520, golpe = Math.abs(Math.sin(t * 6 + i)); S.dibujar(c, x, 1040, 1.15, { ...OBREROS[i], manoD: [110, -150 - golpe * 70], manoT: [120, -110], codoD: 1, prop: 'martillo', propAng: -.6 + golpe, cara: 'esfuerzo', t }); if (golpe > .98) sfx('clink', t, .2); }
    if (habla) S.dibujar(c, 1500, 1060, 1.7, { ...PJ.QUARRYMAN.ropa, manoD: [80, -230], manoT: [-60, -120], codoD: -1, cara: 'enfadado', mira: -.4, habla: hb, t, dir: -1 }); }
  function coche(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#3a6ad8'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.roundRect(-170, -90, 340, 70, 20); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-100, -90); c.lineTo(-60, -150); c.lineTo(70, -150); c.lineTo(110, -90); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#bfe3ff'; c.fillRect(-55, -140, 55, 44); c.fillRect(10, -140, 55, 44);
    for (const wx of [-100, 100]) { c.fillStyle = INK; c.beginPath(); c.arc(wx, -18, 34, 0, 7); c.fill(); c.fillStyle = '#9a9aa2'; c.beginPath(); c.arc(wx, -18, 14, 0, 7); c.fill(); } c.restore(); }
  function eg(x, y, s, t, i, agua) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#a8643a'; c.strokeStyle = INK; c.lineWidth = 3; // figura de pintura egipcia, de perfil
    c.beginPath(); c.arc(0, -150, 22, 0, 7); c.fill(); c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(-4, -156, 23, Math.PI * .9, Math.PI * 2.1); c.fill(); c.fillStyle = '#a8643a'; c.fillRect(-12, -128, 24, 60); c.fillStyle = '#f4efe2'; c.fillRect(-16, -72, 32, 34);
    c.strokeStyle = '#a8643a'; c.lineWidth = 8; const p = Math.sin(t * 3 + i) * 6; c.beginPath(); c.moveTo(-6, -40); c.lineTo(-14 + p, 0); c.moveTo(6, -40); c.lineTo(16 - p, 0); c.moveTo(0, -116); c.lineTo(agua ? -24 : 30, agua ? -130 : -100); c.stroke();
    if (agua) { c.fillStyle = '#b5552e'; c.beginPath(); c.ellipse(-30, -136, 12, 18, -.6, 0, 7); c.fill(); } c.restore(); }
  function mapa(t, k) { c.fillStyle = '#e8d6a8'; c.fillRect(0, 0, W, H); c.fillStyle = '#cfe0e8'; c.fillRect(0, 0, W, 120); // el Nilo de Asuán (sur, derecha) a Guiza (norte, izquierda)
    c.strokeStyle = '#4f86a8'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(1780, 900); c.bezierCurveTo(1400, 700, 1200, 980, 900, 760); c.bezierCurveTo(600, 560, 400, 700, 200, 380); c.lineTo(120, 150); c.stroke();
    c.fillStyle = '#6a8a4a'; c.globalAlpha = .4; c.lineWidth = 60; c.strokeStyle = '#6a8a4a'; c.stroke(); c.globalAlpha = 1;
    const pts = [[1780, 900], [1400, 760], [900, 760], [500, 600], [200, 380]], i = Math.min(3, Math.floor(k * 4)), f = k * 4 - i, a = pts[i], b = pts[i + 1]; barco(lerp(a[0], b[0], f), lerp(a[1], b[1], f) - 10, .35, t, true, true);
    c.fillStyle = INK; c.font = '900 46px Inter'; c.textAlign = 'center'; c.fillText('ASWAN', 1780, 990); c.fillText('GIZA', 200, 470); c.fillStyle = '#a33a2a'; c.beginPath(); c.arc(1780, 900, 16, 0, 7); c.arc(200, 380, 16, 0, 7); c.fill(); }
  function rio(t, orillas) { cielo(t); c.fillStyle = '#6a8a4a'; c.fillRect(0, 560, W, 80); c.fillStyle = '#4f86a8'; c.fillRect(0, 640, W, H); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3;
    for (let i = 0; i < 40; i++) { const x = ((rnd(i) * W + t * 60) % W), y = 660 + rnd(i + 1) * 400; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 60, y); c.stroke(); }
    if (orillas) { c.save(); c.translate(-200, -180); c.scale(.3, .3); c.restore(); } }
  function barras(t, v, h) { c.fillStyle = 'rgba(16,15,22,.85)'; c.beginPath(); c.roundRect(60, 430, 560, 300, 20); c.fill(); c.font = '800 36px Inter'; c.textAlign = 'left'; c.fillStyle = '#fff';
    c.fillText('STONE', 90, 500); c.fillText('HEIGHT', 90, 640); c.fillStyle = '#ffd23f'; c.fillRect(260, 470, 320 * v, 50); c.fillStyle = '#9ad0ff'; c.fillRect(260, 610, 320 * h, 50);
    c.fillStyle = '#fff'; c.font = '900 34px Inter'; c.fillText(Math.round(v * 100) + '%', 270 + 320 * v, 500); c.fillText('~' + Math.round(h * 100) + '%', 270 + 320 * h, 640); }
  function pueblo(t) { for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = 80 + i * 200 + r * 60, y = 880 + r * 70; c.fillStyle = mixC('#b98a5a', '#a8784a', rnd(i + r)); c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(x, y - 70, 160, 70); c.strokeRect(x, y - 70, 160, 70); c.fillStyle = '#2a1c14'; c.fillRect(x + 60, y - 40, 26, 40);
      if ((i + r) % 3 === 0) for (let k = 0; k < 3; k++) { const f = (t * .3 + k / 3) % 1; c.fillStyle = `rgba(200,200,200,${.5 * (1 - f)})`; c.beginPath(); c.arc(x + 130 + f * 20, y - 80 - f * 120, 12 + f * 20, 0, 7); c.fill(); } }
    for (let i = 0; i < 10; i++) hombre(((t * 30 * (i % 2 ? 1 : -1) + i * 197) % W + W) % W, 1050, 1.5, t * 3 + i); }
  function pan(x, y, r = 28) { c.fillStyle = '#c98a3a'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(x - r, y + r * .4); c.quadraticCurveTo(x, y - r * 1.6, x + r, y + r * .4); c.closePath(); c.fill(); c.stroke(); }
  function panaderia(t) { c.fillStyle = '#c9a070'; c.fillRect(0, 0, W, H); c.fillStyle = '#a8784a'; c.fillRect(0, 820, W, H);
    for (let i = 0; i < 12; i++) { const x = 120 + i * 140, y = 860; c.fillStyle = '#b5552e'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 30, y); c.lineTo(x - 18, y - 110); c.lineTo(x + 18, y - 110); c.lineTo(x + 30, y); c.closePath(); c.fill(); c.stroke(); } // moldes de pan
    for (let i = 0; i < 10; i++) { const f = (t * .8 + i / 10) % 1, x = 140 + i * 160; c.fillStyle = `rgba(255,${120 + i * 8},40,${.8 * (1 - f)})`; c.beginPath(); c.arc(x, 880 - f * 60, 30 * (1 - f) + 8, 0, 7); c.fill(); }
    c.fillStyle = '#efe6d2'; for (let i = 0; i < 18; i++) { c.save(); c.translate(1500 + (i % 6) * 50, 1000 - Math.floor(i / 6) * 26); c.rotate(rnd(i) * 3); c.fillRect(-26, -6, 52, 12); c.beginPath(); c.arc(-26, 0, 9, 0, 7); c.arc(26, 0, 9, 0, 7); c.fill(); c.restore(); } // huesos de vaca y oveja
    c.fillStyle = INK; c.font = '800 34px Inter'; c.textAlign = 'center'; c.fillText('BREAD MOULDS', 700, 980); c.fillText('CATTLE · SHEEP · GOAT BONES', 1620, 1060); }
  function rayosX(t) { c.save(); c.translate(W / 2, H / 2 + 60); c.strokeStyle = 'rgba(200,230,255,.9)'; c.lineWidth = 26; c.lineCap = 'round'; c.shadowColor = '#9ad0ff'; c.shadowBlur = 30;
    c.beginPath(); c.moveTo(-500, 0); c.lineTo(-40, 0); c.moveTo(40, 0); c.lineTo(500, 0); c.stroke(); for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 520, -14, 24, 0, 7); c.arc(s * 520, 14, 24, 0, 7); c.fillStyle = 'rgba(200,230,255,.9)'; c.fill(); }
    c.shadowBlur = 0; c.strokeStyle = '#9dff9d'; c.lineWidth = 10; c.beginPath(); c.ellipse(0, 0, 70, 46, 0, 0, 7); c.stroke(); c.fillStyle = 'rgba(157,255,157,.25)'; c.fill();
    c.fillStyle = '#9dff9d'; c.font = '800 36px Inter'; c.textAlign = 'center'; c.fillText('HEALED FRACTURE', 0, 110); c.restore(); }
  function galeria(t, lt) { c.fillStyle = '#1a1210'; c.fillRect(0, 0, W, H); const cx = W / 2; // muros que se cierran hacia arriba, escalón a escalón
    for (let k = 0; k < 8; k++) { const w = 620 - k * 40, y = 1000 - k * 100; c.fillStyle = mixC('#c9a66b', '#8a6a44', k / 8); c.fillRect(cx - w, y - 100, w - 200 + k * 25, 100); c.fillRect(cx + 200 - k * 25, y - 100, w - 200 + k * 25, 100); }
    const g = c.createRadialGradient(cx - 200, 860, 20, cx - 200, 860, 600); g.addColorStop(0, 'rgba(255,190,80,.35)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    S.dibujar(c, cx - 200, 1040, .9, { ...OBREROS[0], prop: 'antorcha', manoD: [40, -200], cara: 'sorpresa', mira: .2, cabeza: -.3, t });
    c.strokeStyle = '#ffd23f'; c.lineWidth = 5; c.beginPath(); c.moveTo(cx + 420, 1000); c.lineTo(cx + 420, 200); c.stroke(); for (const y of [1000, 200]) { c.beginPath(); c.moveTo(cx + 400, y); c.lineTo(cx + 440, y); c.stroke(); } }
  function camaraRey(t, lt, d, zoom) { c.fillStyle = '#2a1c14'; c.fillRect(0, 0, W, H); const x0 = 460, x1 = 1460;
    c.fillStyle = '#b86a6a'; c.fillRect(x0, 640, x1 - x0, 360); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(x0, 640, x1 - x0, 360);
    for (let i = 0; i < 5; i++) { const y = 600 - i * 95; for (let b = 0; b < 9; b++) { c.fillStyle = mixC('#c97a7a', '#a05a5a', rnd(b + i)); c.fillRect(x0 + b * 111, y - 30, 108, 30); c.strokeRect(x0 + b * 111, y - 30, 108, 30); } if (i < 4) { c.fillStyle = '#1a1210'; c.fillRect(x0 + 10, y - 95, x1 - x0 - 20, 60); } }
    c.fillStyle = '#8a4a4a'; c.fillRect(1100, 880, 260, 120); c.strokeRect(1100, 880, 260, 120); // el sarcófago vacío
    if (zoom) { const k = clamp(lt / 1.5); c.fillStyle = `rgba(214,58,40,${k})`; c.font = '900 40px Inter'; c.textAlign = 'center'; c.fillText('𓋹 FRIENDS OF KHUFU 𓋹', W / 2, 545); c.strokeStyle = '#ff3b30'; c.lineWidth = 8; c.beginPath(); c.ellipse(W / 2, 532, 340, 50, 0, 0, 7); c.stroke(); } }
  function obraBob(t, lt, tf) { // la cumbre de la obra con un bloque colgando de cuerdas... y Bob debajo
    cielo(t); c.fillStyle = '#c9a66b'; c.fillRect(0, 760, W, H); c.strokeStyle = 'rgba(80,60,30,.35)'; for (let x = 0; x < W; x += 120) for (let y = 760; y < H; y += 60) c.strokeRect(x + (y / 60 % 2) * 60, y, 120, 60);
    c.strokeStyle = '#8a5a2b'; c.lineWidth = 18; c.beginPath(); c.moveTo(500, 760); c.lineTo(960, 220); c.lineTo(1420, 760); c.stroke(); // trípode de madera
    const cae = tf < 0 ? 0 : clamp(tf / .25), by = tf < 0 ? 420 + Math.sin(t * 2) * 8 : lerp(420, 890, cae * cae);
    if (tf < 0 || cae < 1) { c.strokeStyle = '#b39a6a'; c.lineWidth = 5; c.beginPath(); c.moveTo(960, 230); c.lineTo(960, by - 70); c.stroke(); }
    if (tf >= 0 && tf < .3) { c.strokeStyle = '#b39a6a'; c.lineWidth = 5; c.beginPath(); c.moveTo(960, 230); c.lineTo(940 + Math.sin(t * 30) * 30, 330); c.stroke(); }
    S.PROPS.bloque(c, 960, by, 0, 280, 150);
    // el cartel de la obra
    c.save(); c.translate(1580, 840); c.rotate(.04); c.fillStyle = '#f4efe2'; c.fillRect(-170, -150, 340, 160); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(-170, -150, 340, 160); c.fillStyle = '#d4342a'; c.font = '900 40px Inter'; c.textAlign = 'center'; c.fillText('RULE #1', 0, -95); c.fillStyle = INK; c.font = '800 26px Inter'; c.fillText("DON'T STAND UNDER", 0, -50); c.fillText('LIFTED BLOCKS', 0, -18); c.fillStyle = '#6b4a2b'; c.fillRect(-8, 10, 16, 120); c.restore();
    for (let i = 0; i < 2; i++) S.dibujar(c, 360 + i * 1080, 1040, 1.1, { ...OBREROS[i], manoD: [60, -250], manoT: [20, -250], codoD: -1, cara: tf > 0 ? 'sorpresa' : 'esfuerzo', mira: i ? -1 : 1, t, dir: i ? -1 : 1 });
    if (tf < 0) { const llega = lt; S.dibujar(c, Math.min(960, 200 + llega * 380), 1040, 1.3, { ...BOB, anda: llega < 1.9 ? t * 1.5 : null, cara: 'feliz', mira: .3, t, manoD: [60, -90], manoT: [-60, -90] }); if (lt > 2) { c.fillStyle = '#fff'; c.font = '900 60px Inter'; c.textAlign = 'center'; c.fillText('♪', 1040, 760 - (t * 40 % 40)); } }
    else { if (cae >= 1) { S.aplastado(c, 900, 1050, 1.6, BOB); S.PROPS.bloque(c, 960, 965, 0, 280, 150); } if (tf > .6) S.fantasma(c, 960, 960, 1.5, clamp((tf - .6) / 2.6), t); if (tf < .2) { c.fillStyle = `rgba(255,250,220,${1 - tf / .2})`; c.fillRect(0, 0, W, H); } } }
  function turistas(t, y = 1020) { for (let i = 0; i < 9; i++) { const x = ((i * 213 + t * 20 * (i % 2 ? 1 : -1)) % W + W) % W; hombre(x, y + (i % 3) * 20, 1.8, t * 3 + i, ['#d4342a', '#3a6ad8', '#2a8a5a', '#ffd23f'][i % 4]); } }
  function ciudadCairo(t) { for (let i = 0; i < 6; i++) { const x = 20 + i * 90; c.fillStyle = '#e2d2b0'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(x, 760 - 90 - (i % 3) * 30, 80, 90 + (i % 3) * 30); c.strokeRect(x, 760 - 90 - (i % 3) * 30, 80, 90 + (i % 3) * 30); }
    c.fillStyle = '#e2d2b0'; c.fillRect(250, 520, 26, 240); c.strokeRect(250, 520, 26, 240); c.beginPath(); c.arc(263, 520, 22, Math.PI, 0); c.fill(); c.stroke(); c.beginPath(); c.arc(140, 690, 70, Math.PI, 0); c.fill(); c.stroke(); } // minarete y cúpula
  function camello(x, y, s, t) { c.save(); c.translate(x, y); c.scale(-s, s); c.fillStyle = '#c9a06a'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.ellipse(0, -70, 60, 30, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(-10, -96, 22, Math.PI, 0); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(50, -80); c.lineTo(80, -130); c.lineTo(100, -126); c.stroke(); c.lineWidth = 6; const p = Math.sin(t * 4) * 8; for (const lx of [-40, -20, 20, 40]) { c.beginPath(); c.moveTo(lx, -50); c.lineTo(lx + (lx > 0 ? p : -p), 0); c.stroke(); }
    c.fillStyle = '#f4efe2'; c.fillRect(-40, -130, 60, 30); c.strokeRect(-40, -130, 60, 30); c.restore(); }

  // miniatura (docs/08-miniaturas.md): Bob aterrado bajo un bloque colgando, la pirámide a medias detrás con su rampa, flecha roja
  // ---------- 2026-12-07: gente de verdad en los barcos y planos de detalle (más escenas por frase) ----------
  // Reparto nuevo de este guion: la tripulación del barco del granito y la gente de los planos de detalle.
  const TRIP = {
    CAPITAN: EG({ cuerpo: '#efe6d2', cuello: '#a33a2a', cinto: '#d9b44a', barba: '#1a1a1a', cinta: '#a33a2a' }),
    PROEL: EG({ cuello: '#2a6a5a', cinta: '#ffd23f' }),
    REMEROS: [EG({ cuello: '#4f86a8' }), EG({ cuello: '#c98a3a', pelo: 'calvo' }), EG({ cuello: '#6a8a4a', barba: '#1a1a1a' }), EG({ cuello: '#4f86a8', pelo: 'despeinado', colorPelo: '#1a1a1a' }), EG({ cuello: '#c98a3a' })],
  };
  const DET = {
    KHUFU: EG({ cuerpo: '#f4efe2', cuello: '#2a4a9b', cinto: '#d9b44a', nemes: '#2a4a9b', pelo: null }),
    ESCRIBA: EG({ cuerpo: '#efe6d2', cuello: '#8a5a2b', pelo: 'calvo', prop: 'pergamino' }),
    CAPATAZ: EG({ cuerpo: '#e8dcc0', cuello: '#a33a2a', cinto: '#5b3a1e', barba: '#1a1a1a' }),
    PALANCA: [EG({ cuello: '#2a6a8a' }), EG({ cuello: '#a33a2a', pelo: 'despeinado', colorPelo: '#1a1a1a' })],
    AGUADOR: EG({ cuello: '#6a8a4a', cinta: '#4f86a8' }),
    MEDIDOR: [EG({ cuello: '#3a6a8a', cinta: '#d9b44a' }), EG({ cuello: '#8a5a2b', pelo: 'calvo' })],
    CUADRILLA: [EG({ cuello: '#d9a441' }), EG({ cuello: '#d9a441', barba: '#1a1a1a' }), EG({ cuello: '#d9a441', pelo: 'calvo' }), EG({ cuello: '#d9a441', cinta: '#a33a2a' })],
    CANTERO_CAIRO: S.nuevo({ cuerpo: '#5a6a8a', cuello: '#3d4a66', cinto: '#8a5a2b', turbante: '#efe6d2', barba: '#3b2a1e' }),
    ARRIERO: S.nuevo({ cuerpo: '#a8643a', cuello: '#7a4426', turbante: '#d4342a', barba: '#1a1a1a' }),
    TURISTA: S.nuevo({ cuerpo: '#3a6ad8', cuello: '#ffffff', gorra: '#d4342a', pantalon: true }),
    GUIA: S.nuevo({ cuerpo: '#efe6d2', cuello: '#2a8a5a', pelo: 'corto', colorPelo: '#1a1a1a', pantalon: true, gafas: true }),
  };
  function rotulo(x, y, txt, col = '#ffd23f') { c.save(); c.font = '800 30px Inter'; const w = c.measureText(txt).width + 30; x = W - 60 - w / 2; y = 92; /* arriba a la derecha: no tapa subtítulos ni Ledger */ c.fillStyle = 'rgba(16,15,22,.85)'; c.beginPath(); c.roundRect(x - w / 2, y - 24, w, 48, 12); c.fill();
    c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y + 1); c.restore(); }
  function bocadillo(x, y, txt, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = clamp(a); c.font = '900 40px Inter'; const w = c.measureText(txt).width + 44;
    c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.roundRect(x - w / 2, y - 36, w, 72, 30); c.moveTo(x - 10, y + 34); c.lineTo(x + 18, y + 70); c.lineTo(x + 24, y + 34); c.fill(); c.stroke();
    c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y + 2); c.restore(); }

  // Barcaza del Nilo, río abajo a remo (el mástil va bajado): proa a la izquierda. (x, y) = cubierta en el centro.
  // o.carga: 'granito' | 'caliza'; o.merer: el inspector va a bordo escribiendo el diario; o.grita: lo que grita el capitán.
  function barcaza(x, y, s, t, o = {}) {
    c.save(); c.translate(x, y); c.scale(s, s);
    // remos de la banda de atrás (asoman por detrás del casco)
    const remeros = [-560, -470, -380, 400, 490], P = 1.6;
    const fase = i => (t / P + i * .04) % 1, tir = k => k < .55 ? ease(k / .55) : 1 - ease((k - .55) / .45); // tirón y vuelta
    remeros.forEach((rx, i) => { const k = tir(fase(i)); c.strokeStyle = '#6b4a2b'; c.lineWidth = 6; c.beginPath(); c.moveTo(rx + .55 * lerp(115, 45, k) + 14, -.55 * 128 - 4); c.lineTo(rx - 170 + 90 * k + 14, 92); c.stroke(); });
    // el casco: cuerpo largo y bajo, proa y popa levantadas en forma de haz de papiro
    c.fillStyle = '#9a6a35'; c.strokeStyle = INK; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-800, -110); c.quadraticCurveTo(-720, 70, -560, 70); c.lineTo(560, 70); c.quadraticCurveTo(740, 60, 820, -130);
    c.lineTo(795, -128); c.quadraticCurveTo(720, -8, 580, 0); c.lineTo(-580, 0); c.quadraticCurveTo(-720, -5, -775, -105); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(29,27,38,.35)'; c.lineWidth = 3; for (const yy of [22, 44]) { c.beginPath(); c.moveTo(-660, yy); c.lineTo(660, yy); c.stroke(); }
    for (const [ex, ey, sg] of [[-800, -110, -1], [820, -130, 1]]) { c.fillStyle = '#d9b44a'; c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex + sg * 34, ey - 40); c.lineTo(ex + sg * 4, ey - 46); c.lineTo(ex - sg * 22, ey - 34); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); }
    c.fillStyle = '#7a5228'; c.fillRect(-640, -8, 1280, 10); // la borda
    // el mástil, bajado y atado sobre la carga
    c.save(); c.translate(-300, -110); c.rotate(.04); c.fillStyle = '#8a5a2b'; c.fillRect(-20, -8, 640, 14); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-20, -8, 640, 14); c.restore();
    // la carga
    if (o.carga === 'granito') { c.fillStyle = '#c97a7a'; c.fillRect(-330, -96, 660, 96); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-330, -96, 660, 96);
      c.fillStyle = 'rgba(40,20,20,.35)'; for (let i = 0; i < 70; i++) c.fillRect(-320 + rnd(i) * 640, -90 + rnd(i + 7) * 84, 5, 5);
      c.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 40; i++) c.fillRect(-320 + rnd(i + 50) * 640, -90 + rnd(i + 90) * 84, 4, 4);
      c.strokeStyle = '#b39a6a'; c.lineWidth = 6; for (const rx of [-240, 0, 240]) { c.beginPath(); c.moveTo(rx, -98); c.lineTo(rx + 10, 0); c.stroke(); }
      c.save(); c.translate(0, -48); c.rotate(-.03); c.fillStyle = 'rgba(16,15,22,.8)'; c.beginPath(); c.roundRect(-120, -26, 240, 52, 12); c.fill(); c.fillStyle = '#ffd23f'; c.font = '900 36px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('~80 T', 0, 2); c.restore(); }
    else { for (let i = 0; i < 6; i++) S.PROPS.bloque(c, -280 + i * 112, -42 - (i % 2) * 0, 0, 104, 84); S.PROPS.bloque(c, -224, -126, 0, 104, 84); S.PROPS.bloque(c, 0, -126, 0, 104, 84); S.PROPS.bloque(c, 224, -126, 0, 104, 84); }
    // remeros: tiran a la vez (la boga), con cara de esfuerzo; el remo de su banda delante
    remeros.forEach((rx, i) => { const k = tir(fase(i));
      S.dibujar(c, rx, 0, .55, { ...TRIP.REMEROS[i % 5], manoD: [lerp(115, 45, k), -128], manoT: [lerp(100, 32, k), -120], codoD: 1, codoT: 1, inclina: lerp(.28, -.12, k), cara: k > .4 && k < .7 ? 'esfuerzo' : 'serio', mira: .3, t: t + i });
      c.strokeStyle = '#7a5228'; c.lineWidth = 8; c.lineCap = 'round'; const hx = rx + .55 * lerp(115, 45, k), hy = -.55 * 128; c.beginPath(); c.moveTo(hx, hy); c.lineTo(rx - 190 + 100 * k, 110); c.stroke();
      c.fillStyle = '#7a5228'; c.save(); c.translate(rx - 190 + 100 * k, 110); c.rotate(-.9); c.beginPath(); c.ellipse(0, 0, 14, 34, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 2.5; c.stroke(); c.restore();
      if (k > .5 && k < .53) sfx('rio', t, .08, .6); });
    // el proel, en la proa: sonda el fondo con una pértiga (el Nilo tiene bancos de arena)
    { const sube = (Math.sin(t * 1.3) + 1) / 2, px = -690, py = -60; S.dibujar(c, px, py, .55, { ...TRIP.PROEL, dir: -1, manoD: [80, -150 + sube * 40], manoT: [40, -110 + sube * 40], codoD: -1, inclina: .15, cara: 'serio', mira: .8, t });
      c.strokeStyle = '#8a5a2b'; c.lineWidth = 7; c.beginPath(); c.moveTo(px - 30, py - 140 + sube * 30); c.lineTo(px - 190, py + 200 + sube * 30); c.stroke(); }
    // el capitán, en la popa: el remo-timón en la mano de atrás y señala adelante
    { const cx = 640, cy = -70, sen = (t % 3) < 1.4, gr = o.grita;
      c.strokeStyle = '#6b4a2b'; c.lineWidth = 12; c.beginPath(); c.moveTo(cx + 40, cy - 70); c.lineTo(cx + 330, cy + 220); c.stroke(); c.fillStyle = '#6b4a2b'; c.save(); c.translate(cx + 330, cy + 220); c.rotate(-.8); c.beginPath(); c.ellipse(0, 0, 22, 60, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.restore();
      S.dibujar(c, cx, cy, .62, { ...TRIP.CAPITAN, dir: -1, manoT: [-70, -115], manoD: sen ? [120, -235] : [40, -110], codoD: -1, cara: sen ? 'enfadado' : 'serio', mira: .6, habla: sen && gr ? .5 + .5 * Math.sin(t * 18) : 0, t });
      if (gr && sen) bocadillo(cx - 40, cy - 300, gr, clamp((t % 3) * 6)); }
    // Merer a bordo: apunta la jornada en su papiro
    if (o.merer) S.dibujar(c, 230, -96, .6, { ...PJ.MERER.ropa, dir: -1, prop: 'pergamino', manoD: [60, -120], manoT: [50, -128 + Math.sin(t * 9) * 4], codoD: 1, cara: 'serio', mira: .5, cabeza: .12, t });
    // el agua por delante del casco (lo hunde un poco) y la espuma de la proa
    c.fillStyle = 'rgba(79,134,168,.92)'; c.fillRect(-1600, 52, 3200, 600); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 4;
    for (let i = 0; i < 16; i++) { const xx = -900 + ((i * 137 + t * 120) % 1800), yy = 66 + (i % 4) * 26; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 70, yy); c.stroke(); }
    c.restore();
  }

  // ---------- planos de detalle (se intercalan dentro de las frases largas) ----------
  function suelo(col = '#e2c88e', y = 860) { const g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, col); g.addColorStop(1, mixC(col, '#8a6a3a', .35)); c.fillStyle = g; c.fillRect(0, y, W, H - y); }
  const VIN = {
    khufu(t) { cielo(t); nilo(t); meseta(t, { cantera: false }); c.fillStyle = 'rgba(255,240,200,.18)'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#d9c39a'; c.fillRect(1150, 700, 900, 400); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(1150, 700, 900, 400); // la terraza del palacio
      for (let i = 0; i < 2; i++) { const x = 1250 + i * 560; c.fillStyle = '#e8dcc0'; c.fillRect(x - 30, 160, 60, 540); c.strokeRect(x - 30, 160, 60, 540); c.fillStyle = '#6a9a4a'; c.beginPath(); c.ellipse(x, 160, 70, 34, 0, 0, 7); c.fill(); c.stroke(); }
      S.dibujar(c, 1420, 1040, 1.75, { ...DET.KHUFU, dir: -1, manoD: [140, -250], manoT: [30, -140], codoD: -1, cara: 'orgulloso', mira: .9, t, respira: true });
      c.strokeStyle = '#d9b44a'; c.lineWidth = 9; c.beginPath(); c.moveTo(1420 - 1.75 * 25, 1040 - 1.75 * 140); c.lineTo(1420 - 1.75 * 25, 1040 - 1.75 * 30); c.stroke(); c.beginPath(); c.arc(1420 - 1.75 * 25 - 16, 1040 - 1.75 * 140, 16, 0, Math.PI, true); c.stroke(); // el cayado
      S.dibujar(c, 1760, 1040, 1.3, { ...DET.ESCRIBA, dir: -1, agacha: .6, manoD: [70, -110], manoT: [40, -120 + Math.sin(t * 9) * 4], cara: 'serio', mira: .4, cabeza: .1, t });
      rotulo(1420, 1080 - 60, 'KHUFU · PHARAOH'); },
    medir(t) { cielo(t); nilo(t); meseta(t, { cantera: false }); // la zanja con agua: la regla para nivelar
      c.fillStyle = '#4f86a8'; c.fillRect(0, 930, W, 26); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-4, 930, W + 8, 26); c.strokeStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 10; i++) { const x = (i * 210 + t * 40) % W; c.beginPath(); c.moveTo(x, 940); c.lineTo(x + 50, 940); c.stroke(); }
      const rx = 1200; c.fillStyle = '#efe6d2'; c.fillRect(rx - 10, 560, 20, 380); c.strokeRect(rx - 10, 560, 20, 380); for (let k = 0; k < 9; k++) { c.fillStyle = k % 2 ? '#a33a2a' : INK; c.fillRect(rx - 10, 580 + k * 40, 20, 8); }
      S.dibujar(c, rx + 110, 1060, 1.3, { ...DET.MEDIDOR[0], dir: -1, manoD: [80, -200], manoT: [70, -150], cara: 'serio', mira: .8, t });
      S.dibujar(c, 600, 1060, 1.3, { ...DET.MEDIDOR[1], agacha: .9, inclina: .35, manoD: [120, -70], manoT: [90, -60], cara: 'serio', mira: .9, cabeza: .25, t });
      c.strokeStyle = 'rgba(255,60,48,.9)'; c.lineWidth = 4; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(640, 900 - 150 * 1.3 + 80); c.lineTo(rx, 680 + 40 * Math.round((Math.sin(t) + 1) * 2)); c.stroke(); c.setLineDash([]);
      rotulo(rx + 110, 1020, 'SURVEYORS'); },
    tajo(t, lp = 0, p = {}) { // A PIE DE OBRA: dentro de la hilada que se está poniendo, con la cuadrilla entera trabajando
      const y = p.y ?? 10, alt = alto(y), pan = -lp * 18; cielo(t);
      const hz = lerp(560, 790, alt); c.fillStyle = '#e2c88e'; c.fillRect(0, hz, W, H);
      for (let i = 0; i < 14; i++) { const px = 950 + i * 75, py = hz + 4, sc = lerp(1, .35, alt); c.strokeStyle = '#6b4a2b'; c.lineWidth = 3 * sc; c.beginPath(); c.moveTo(px, py); c.lineTo(px + 2, py - 40 * sc); c.stroke(); c.fillStyle = '#3f6a32'; c.beginPath(); c.ellipse(px + 2, py - 40 * sc, 16 * sc, 6 * sc, 0, 0, 7); c.fill(); }
      if (alt > .3) { c.fillStyle = `rgba(255,255,255,${.25 * alt})`; c.fillRect(0, 0, W, hz); } // a esta altura, el suelo queda lejos y con bruma // abajo, lejos: el desierto y el Nilo (más lejos cuanto más alta va la obra)
      c.fillStyle = '#4f86a8'; c.fillRect(0, hz + 14, W, 10 + 18 * (1 - alt)); c.fillStyle = '#6a8a4a'; c.fillRect(0, hz + 6, W, 8);
      c.save(); c.translate(pan, 0);
      // la hilada de atrás (un escalón más arriba), a medio poner, con su gente
      for (let x = -200; x < 900; x += 170) S.PROPS.bloque(c, x, 690, 0, 168, 74);
      c.fillStyle = 'rgba(0,0,0,.06)'; c.fillRect(-200, 653, 1100, 74);
      for (let i = 0; i < 4; i++) { const x = 160 + i * 230 + Math.sin(t * .7 + i) * 20; S.dibujar(c, x, 653, .5, { ...GENTE[(i + 3) % 8], anda: i % 2 ? t * 1.2 : null, inclina: i % 2 ? 0 : .3,
        manoD: i % 2 ? [40, -250] : [80, -120], manoT: i % 2 ? [-10, -250] : [70, -110], carga: i % 2 ? 'bloque' : null, cara: i % 2 ? 'cansado' : 'esfuerzo', mira: .4, t: t + i }); }
      S.PROPS.bloque(c, 1300, 640, 0, 168, 74);
      // la hilada donde estamos
      for (let r = 0; r < 4; r++) for (let x = -290 + (r % 2) * 90; x < W + 300; x += 180) S.PROPS.bloque(c, x, 840 + r * 84, 0, 178, 82);
      c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(-300, 798, W + 600, H);
      // 1) la cuadrilla que llega por la rampa con el bloque en trineo (cuerda, agua delante)
      trineo(lerp(-120, 60, (t * .05) % 1), 800, .78, t, { n: 4 });
      // 2) los de la palanca encajan un bloque
      const k = (Math.sin(t * 3) + 1) / 2, bx = 1120, by = 712; c.save(); c.translate(bx, by); c.rotate(-.05 * k); S.PROPS.bloque(c, 0, 0, 0, 260, 150); c.restore();
      c.strokeStyle = '#8a5a2b'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(bx - 140, by + 70); c.lineTo(bx - 400, by - 30 + 70 * k); c.stroke();
      DET.PALANCA.forEach((P, i) => S.dibujar(c, bx - 440 - i * 110, 800, .95, { ...P, manoD: [70 + i * 40, -150 + 70 * k], manoT: [50 + i * 40, -140 + 70 * k], codoD: 1, inclina: .25 + .15 * k, cara: 'esfuerzo', mira: .5, t: t + i }));
      // 3) el cantero que afina la cara del bloque
      { const A = S.accion('martillar', t + .3, { cara: 'esfuerzo' }); S.dibujar(c, 1560, 800, .95, { ...OBREROS[3], ...A, t }); S.PROPS.bloque(c, 1665, 762, 0, 120, 70); if (A.golpe && p.v) sfx('clink', t, .15); }
      // 4) el capataz con el papiro, señalando
      S.dibujar(c, 1380, 800, 1, { ...DET.CAPATAZ, dir: -1, manoD: [130, -220 + 10 * Math.sin(t * 5)], manoT: [-30, -150], codoD: -1, prop: 'pergamino', cara: 'serio', habla: .3 + .3 * Math.sin(t * 7), mira: .7, t });
      // 5) el escriba que cuenta bloques (palotes que van subiendo)
      { const ex = 1800; S.dibujar(c, ex, 820, .9, { ...DET.ESCRIBA, dir: -1, agacha: .7, manoD: [60, -90], manoT: [40, -100 + Math.sin(t * 9) * 4], cara: 'serio', mira: .5, cabeza: .15, t });
        c.fillStyle = '#efe0b8'; c.fillRect(ex - 170, 690, 110, 80); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(ex - 170, 690, 110, 80); c.strokeStyle = '#a33a2a';
        const n = 3 + Math.floor((t * .8) % 12); for (let i = 0; i < n; i++) { c.beginPath(); c.moveTo(ex - 160 + i * 8, 700); c.lineTo(ex - 160 + i * 8, 724); c.stroke(); } }
      c.restore();
      // 6) el aguador que cruza por delante (fuera del paneo, más cerca)
      { const ax = ((t * 90) % (W + 400)) - 200; S.dibujar(c, ax, 1075, 1.15, { ...DET.AGUADOR, anda: t * 1.3, manoD: [20, -250], manoT: [-20, -250], codoD: -1, codoT: -1, cara: 'cansado', t });
        c.fillStyle = '#b5552e'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.ellipse(ax, 1075 - 1.15 * 290, 34, 40, 0, 0, 7); c.fill(); c.stroke(); }
      rotulo(0, 0, 'ON SITE · YEAR ' + Math.max(1, Math.round(y))); },
    arrastre(t) { cielo(t); c.fillStyle = '#e2c88e'; c.fillRect(0, 820, W, H); // la rampa: una cuadrilla sube un bloque en trineo
      c.save(); c.translate(-100, 1080); c.rotate(-.14); c.fillStyle = '#a8875a'; c.fillRect(0, -40, W + 400, 400); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -40); c.lineTo(W + 400, -40); c.stroke();
      c.fillStyle = 'rgba(120,90,50,.4)'; for (let x = 0; x < W + 400; x += 120) c.fillRect(x + ((t * 25) % 120), -30, 60, 8);
      trineo(330, -40, 1.6, t, { n: 4 }); c.restore();
      S.dibujar(c, 1740, 820, 1, { ...DET.CAPATAZ, dir: -1, manoD: [40, -130 + 40 * Math.abs(Math.sin(t * 5))], manoT: [60, -130 + 40 * Math.abs(Math.sin(t * 5))], cara: 'contento', habla: .5 + .5 * Math.sin(t * 10), mira: .4, t }); // marca el ritmo
      bocadillo(1650, 470, (t % 1.2) < .6 ? 'PULL!' : 'AND…', 1); },
    puerto(t) { cielo(t); c.fillStyle = '#4f86a8'; c.fillRect(0, 620, W, H); // el puerto de Guiza en la crecida
      c.fillStyle = '#c9b48a'; c.fillRect(0, 720, 520, H); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-4, 720, 524, H); for (let r = 0; r < 4; r++) for (let x = 0; x < 520; x += 130) c.strokeRect(x + (r % 2) * 65, 720 + r * 90, 130, 90);
      c.save(); c.translate(0, 0); barcaza(1250, 820, .72, t, { carga: 'caliza', grita: 'EASY…' }); c.restore();
      for (let i = 0; i < 3; i++) { const x = 160 + i * 120; S.dibujar(c, x, 720, .9, { ...OBREROS[i], dir: -1, manoD: [-70, -120], manoT: [-40, -125], inclina: -.25, cara: 'esfuerzo', t: t + i }); }
      c.strokeStyle = '#b39a6a'; c.lineWidth = 5; c.beginPath(); c.moveTo(160 + 60, 720 - 110); c.lineTo(1250 - 560 * .72, 820 - 80); c.stroke(); },
    cuadrilla(t) { cielo(t); meseta(t, { cantera: false }); c.save(); c.translate(900, 60); c.scale(.45, .45); piramide(t, alto(14), { sinGente: true }); c.restore();
      const x0 = ((t * 70) % 500) + 300; c.fillStyle = '#6b4a2b'; c.fillRect(x0 + 470, 600, 10, 440); c.fillStyle = '#d9a441'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(x0 + 480, 600, 170, 100); c.strokeRect(x0 + 480, 600, 170, 100);
      c.fillStyle = INK; c.font = '900 28px Inter'; c.textAlign = 'center'; c.fillText('FRIENDS', x0 + 565, 645); c.fillText('OF KHUFU', x0 + 565, 680);
      for (let g = 0; g < 2; g++) for (let i = 0; i < 6; i++) { const xx = ((t * 45 + g * 700 + i * 80) % (W + 300)) - 150; S.dibujar(c, xx, 900 + g * 40, .55, { ...GENTE[(i + g * 3) % 8], anda: t * 1.4 + i * .3, carga: i % 3 === 0 ? 'bloque' : null, manoD: i % 3 === 0 ? [40, -250] : null, manoT: i % 3 === 0 ? [-10, -250] : null, cara: i % 2 ? 'contento' : 'cansado', t: t + i }); }
      DET.CUADRILLA.forEach((P, i) => S.dibujar(c, x0 + i * 130, 1050, 1.1, { ...P, anda: t * 1.4 + i * .3, manoD: i === 3 ? [70, -170] : [60, -60], cara: i % 2 ? 'feliz' : 'contento', habla: i === 1 ? .4 + .4 * Math.sin(t * 9) : 0, t: t + i }));
      rotulo(x0 + 200, 1060 - 0, 'CREW · ~20 MEN', '#ffd23f'); },
    cairoCantero(t) { cielo(t, { tarde: .2 }); suelo('#d9bb80', 900); // la cara de la pirámide de cerca: le arrancan el revestimiento
      c.save(); c.beginPath(); c.moveTo(0, 900); c.lineTo(1400, 900); c.lineTo(0, -500); c.closePath(); c.clip();
      for (let r = 0; r < 16; r++) for (let x = -200; x < 1600; x += 160) { c.fillStyle = mixC('#d9bb80', '#b8955a', rnd(x + r * 7)); c.fillRect(x + (r % 2) * 80, 900 - (r + 1) * 72, 158, 70); }
      c.fillStyle = '#f4efe2'; c.beginPath(); c.moveTo(700, 900); c.lineTo(1400, 900); c.lineTo(400, -100); c.lineTo(250, 50); c.closePath(); c.fill(); c.restore();
      c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(1400, 900); c.lineTo(0, -500); c.stroke();
      const k = Math.abs(Math.sin(t * 2.4)); c.save(); c.translate(1060, 830); c.rotate(-.1 * k); S.PROPS.bloque(c, 0, 0, 0, 200, 110); c.restore(); // el bloque de revestimiento que sale
      c.strokeStyle = '#6f6f72'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(1170, 820); c.lineTo(1330, 640 + 50 * k); c.stroke();
      S.dibujar(c, 1420, 1000, 1.25, { ...DET.CANTERO_CAIRO, dir: -1, manoD: [80, -200 + 60 * k], manoT: [50, -190 + 60 * k], codoD: -1, inclina: .2 * k, cara: 'esfuerzo', mira: .5, t });
      S.dibujar(c, 1700, 1050, 1.1, { ...DET.ARRIERO, prop: 'cuerda', dir: -1, manoD: [60, -120], cara: 'pillo', mira: .3, t, respira: true });
      rotulo(1420, 1040, 'CAIRO · ~AD 1300s'); },
    turista(t) { cielo(t); suelo('#d9bb80', 880); c.save(); c.translate(-200, 0); for (let r = 0; r < 9; r++) for (let x = 0; x < 1300 - r * 120; x += 170) { c.fillStyle = mixC('#d9bb80', '#b8955a', rnd(x + r * 11)); c.fillRect(x + r * 60, 880 - (r + 1) * 84, 166, 82); c.strokeStyle = 'rgba(29,27,38,.45)'; c.lineWidth = 2; c.strokeRect(x + r * 60, 880 - (r + 1) * 84, 166, 82); } c.restore();
      S.dibujar(c, 1300, 1050, 1.5, { ...DET.TURISTA, dir: -1, manoD: [140, -250], manoT: [-40, -120], codoD: -1, cara: 'feliz', mira: .2, t });
      c.fillStyle = '#1d1b26'; c.save(); c.translate(1300 - 1.5 * 150, 1050 - 1.5 * 262); c.rotate(.2); c.fillRect(-18, -32, 36, 64); c.restore(); // el móvil (selfie)
      if ((t % 2.5) < .08) { c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(0, 0, W, H); }
      S.dibujar(c, 1620, 1050, 1.35, { ...DET.GUIA, dir: -1, manoD: [130, -230], manoT: [40, -120], prop: 'libro', cara: 'contento', habla: .4 + .4 * Math.sin(t * 9), mira: .7, t });
      bocadillo(1560, 560, 'ORIGINAL CASING!', 1); rotulo(1300, 1040, 'TODAY'); },
  };
  // planos de cada escena: {z, fx, fy} = cámara (zoom al punto) · {v} = plano de detalle · función = cámara que sigue algo.
  // Sin entrada = un solo plano. Cada frase se reparte a partes iguales entre sus planos (un cambio cada ~2-4 s).
  const bxBarco = (lt, d) => lerp(1250, 780, clamp(lt / d));
  const PLANOS = {
    titulo: [{ z: 1 }, { v: 'khufu' }, { z: 1.35, fx: PX, fy: G - 60 }],
    nivelar: [{ z: 1 }, { v: 'medir' }, { z: 1.3, fx: PX, fy: G }],
    cantera: [{ z: 1 }, { z: 1.7, fx: 820, fy: 840 }],
    cantera2: [{ z: 1 }, { z: 1.6, fx: 1350, fy: 860 }],
    cuentas: [{ z: 1 }, { v: 'tajo', y: 4 }, { z: 1 }],
    trineo: [{ z: 1 }, (lt, d) => ({ z: 1.7, fx: lerp(250, 520, clamp(lt / d)) + 330, fy: 880 }), { v: 'arrastre' }],
    pintura: [{ z: 1 }, { z: 1.8, fx: 840, fy: 820 }],
    ano5: [{ z: 1 }, { v: 'tajo', y: 5 }],
    barcos: [{ z: 1 }, (lt, d) => ({ z: 2.3, fx: bxBarco(lt, d) + 470, fy: 560 }), (lt, d) => ({ z: 1.75, fx: bxBarco(lt, d) - 360, fy: 520 })],
    canal: [{ z: 1 }, { v: 'puerto' }],
    merer: [{ z: 1 }, (lt, d) => ({ z: 2.1, fx: lerp(1450, 650, clamp(lt / d)) + 160, fy: 560 }), (lt, d) => ({ z: 1.8, fx: lerp(1450, 650, clamp(lt / d)) + 520, fy: 600 })],
    merer2: [{ z: 1 }, { z: 1.6, fx: PX, fy: G - HP * alto(19.5) + 120 }],
    ano10: [{ z: 1 }, { v: 'tajo', y: 10 }, { v: 'arrastre' }],
    rampa: [{ z: 1 }, { v: 'arrastre' }],
    rampa1: [{ z: 1 }, { v: 'arrastre' }, { z: 1.3, fx: PX - 300, fy: G - 150 }],
    rampa2: [{ z: 1 }, { v: 'arrastre' }, { z: 1.3, fx: PX + 200, fy: G - 200 }],
    rampa3: [{ z: 1 }, { v: 'tajo', y: 12 }, { z: 1.5, fx: PX, fy: G - 200 }],
    pueblo: [{ z: 1 }, { z: 1.6, fx: 900, fy: 880 }],
    pan: [{ z: 1 }, { z: 1.6, fx: 700, fy: 820 }, { z: 1.6, fx: 1600, fy: 960 }],
    tumbas: [{ z: 1 }, { z: 1.6, fx: 700, fy: 920 }],
    equipos: [{ z: 1 }, { v: 'cuadrilla' }, { v: 'tajo', y: 14 }],
    ano15: [{ z: 1 }, { v: 'tajo', y: 15 }],
    galeria: [{ z: 1 }, { z: 1.35, fx: W / 2, fy: H * .45 }],
    camara: [{ z: 1 }, { z: 1.4, fx: W / 2, fy: H * .4 }],
    ano20: [{ z: 1 }, { v: 'tajo', y: 20 }],
    piramidion: [{ z: 1 }, { z: 1.7, fx: PX, fy: G - HP + 140 }],
    cairo: [{ z: 1 }, { v: 'cairoCantero' }],
    base: [{ z: 1 }, { v: 'turista' }],
    robo: [{ z: 1 }, { z: 1.5, fx: PX - 150, fy: G - 150 }, { z: 1 }],
    vacio: [{ z: 1 }, { z: 1.6, fx: PX, fy: G - 330 }, { z: 1.25, fx: PX, fy: G - 250 }],
  };
  function plano(esc, lt, d) { const L = PLANOS[esc]; if (!L) return { p: { z: 1 }, j: 0, lp: lt };
    const n = L.length, j = Math.min(n - 1, Math.floor(lt / d * n)), sp = L[j], lp = lt - j * d / n;
    return { p: typeof sp === 'function' ? sp(lt, d) : sp, j, lp, dp: d / n }; }
  function camara(p, lp, dp) { const z = (p.z || 1) * (1 + .05 * clamp(lp / (dp || 4))); // cada plano empuja un poco hacia dentro
    const hw = W / 2 / z, hh = H / 2 / z, fx = clamp(p.fx ?? W / 2, hw, W - hw), fy = clamp(p.fy ?? H / 2, hh, H - hh);
    c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-fx, -fy); }

  window.miniatura = function (cx, MW, MH) {
    const prev = c; c = cx; c.save(); c.scale(MW / 1280, MH / 720); c.save(); c.scale(1280 / W, 720 / H);
    obra(2, 12, { rampa: 1 }); c.fillStyle = 'rgba(255,120,40,.12)'; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#b39a6a'; c.lineWidth = 8; c.beginPath(); c.moveTo(380, 0); c.lineTo(380, 250); c.stroke(); S.PROPS.bloque(c, 380, 330, .08, 380, 170);
    S.dibujar(c, 380, 1080, 1.75, { ...BOB, cara: 'miedo', mira: .2, cabeza: -.35, t: 1, manoD: [70, -300], manoT: [-70, -300], codoD: -1, codoT: 1 });
    c.restore();
    c.save(); c.translate(330, 0); C.grande(c, 1080, 140, 'NO SLAVES?', 1, .9, '#ffd23f'); c.restore();
    c.strokeStyle = '#ff3b30'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(640, 250); c.lineTo(400, 230); c.stroke(); c.fillStyle = '#ff3b30'; c.beginPath(); const an = Math.atan2(-20, -240); c.moveTo(400 + Math.cos(an) * 18, 230 + Math.sin(an) * 18); c.lineTo(400 + Math.cos(an + 2.5) * 46, 230 + Math.sin(an + 2.5) * 46); c.lineTo(400 + Math.cos(an - 2.5) * 46, 230 + Math.sin(an - 2.5) * 46); c.fill();
    const g = c.createRadialGradient(640, 360, 250, 640, 360, 800); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = g; c.fillRect(0, 0, 1280, 720);
    c.restore(); c = prev;
  };

  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    const L = TL.lineas; let i = 0;
    for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); nHombre = 0;
    const esc = ESC[l.escena] || ESC.titulo, pl = plano(l.escena, lt, d); TXT = [];
    let campos;
    if (pl.p.v) { campos = enCapa(() => esc(t, lt, d, l)); VIN[pl.p.v](t, pl.lp, pl.p); } // plano de detalle: la escena solo da el Ledger, los sonidos y el texto
    else { c.save(); camara(pl.p, pl.lp, pl.dp); campos = esc(t, lt, d, l); c.restore(); }
    c.setTransform(1, 0, 0, 1, 0, 0); const txt = TXT; TXT = null; txt.forEach(([s, y, sc, col, a]) => grande(s, y, sc, col, a));
    if (pl.j > 0 && pl.lp < .06) { c.fillStyle = `rgba(255,255,255,${.18 * (1 - pl.lp / .06)})`; c.fillRect(0, 0, W, H); } // corte de plano
    if (i > 0 && L[i - 1].escena !== l.escena && lt < .12) { c.fillStyle = `rgba(255,255,255,${.4 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .35); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(YEAR \d+|~[\d,]+.*|\d+%)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    const q = PJ[l.quien];
    if (q) C.etiqueta(c, W, H, q.nombre, q.color, clamp((t - l.inicio + .1) * 5) * clamp((l.fin + .2 - t) * 5));
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, q ? q.color : null);
  };
  window.__ready = true;
})();
