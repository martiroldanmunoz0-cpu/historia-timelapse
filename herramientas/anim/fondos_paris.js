// Decorados de París por épocas + Notre-Dame (fachada oeste) en cualquier estado:
// en obras con andamios de madera y grúa de rueda, terminada, sin cabezas (1793), abandonada, restaurada (aguja de 1859),
// ardiendo (2019) y reconstruida (2024). Todo dibujado en canvas, estilo plano con contorno como los personajes.
(function (G) {
  const INK = '#1d1b26';
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b);
    return '#' + A.map((x, i) => Math.round(x + (B[i] - x) * clamp(k)).toString(16).padStart(2, '0')).join(''); };
  const pico = (c, x, y, w, h) => { // arco apuntado (gótico): base en y, ancho w, alto h
    c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y - h + w * .55); c.quadraticCurveTo(x - w / 2, y - h + w * .1, x, y - h); c.quadraticCurveTo(x + w / 2, y - h + w * .1, x + w / 2, y - h + w * .55); c.lineTo(x + w / 2, y); };

  // ---------------- cielos ----------------
  function cielo(c, W, H, t, o = {}) {
    const hz = o.horizonte || 1250;
    if (o.noche) {
      const g = c.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, '#0d1230'); g.addColorStop(.7, '#26305a'); g.addColorStop(1, '#4a3a55'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(255,255,240,${.3 + .5 * rnd(i) * (0.6 + .4 * Math.sin(t * 2 + i))})`; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * hz * .6, 2.5, 2.5); }
      c.fillStyle = '#f3ecd0'; c.beginPath(); c.arc(W * .8, 330, 46, 0, 7); c.fill(); c.fillStyle = '#26305a'; c.beginPath(); c.arc(W * .8 + 20, 318, 42, 0, 7); c.fill();
      return;
    }
    const gris = o.gris || 0, tarde = o.tarde || 0;
    const g = c.createLinearGradient(0, 0, 0, hz);
    g.addColorStop(0, mix(mix('#6eaee0', '#7d8794', gris), '#4a3a66', tarde));
    g.addColorStop(.65, mix(mix('#cfe3ef', '#b9bcc2', gris), '#f08a4a', tarde));
    g.addColorStop(1, mix(mix('#f4e3c3', '#d3d0c8', gris), '#ffc07a', tarde)); c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (!gris && !tarde) { const sg = c.createRadialGradient(W * .8, 360, 10, W * .8, 360, 240); sg.addColorStop(0, 'rgba(255,248,215,1)'); sg.addColorStop(.3, 'rgba(255,240,190,.5)'); sg.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = sg; c.fillRect(0, 0, W, H); }
    for (let i = 0; i < 5; i++) { const x = ((i * 290 + t * (12 + i * 4)) % (W + 400)) - 200, y = 300 + i * 70 + (i % 2) * 30;
      c.fillStyle = gris ? `rgba(150,152,160,${.85})` : tarde ? 'rgba(255,190,150,.7)' : 'rgba(255,255,255,.85)';
      c.beginPath(); c.ellipse(x, y, 90, 26, 0, 0, 7); c.ellipse(x + 50, y - 16, 60, 28, 0, 0, 7); c.ellipse(x - 50, y - 8, 50, 20, 0, 0, 7); c.fill(); }
    if (!gris && !o.sinPajaros) { c.strokeStyle = 'rgba(40,40,50,.6)'; c.lineWidth = 2.5; for (let i = 0; i < 5; i++) { const x = (i * 210 + t * 40) % (W + 100) - 50, y = 420 + Math.sin(t + i) * 30 + i * 22, a = Math.sin(t * 9 + i) * 6;
      c.beginPath(); c.moveTo(x - 9, y - a); c.quadraticCurveTo(x - 4, y - 6, x, y); c.quadraticCurveTo(x + 4, y - 6, x + 9, y - a); c.stroke(); } }
  }
  function lluvia(c, W, H, t, a = 1) { c.strokeStyle = `rgba(200,210,225,${.45 * a})`; c.lineWidth = 2; c.beginPath();
    for (let i = 0; i < 160; i++) { const x = (rnd(i) * W + t * 120) % W, y = (rnd(i + 7) * H + t * 1400) % H; c.moveTo(x, y); c.lineTo(x - 8, y + 34); } c.stroke(); }

  // ---------------- la ciudad ----------------
  function casaMedieval(c, x, base, w, h, s, o = {}) {
    const muro = ['#efe2c4', '#e8d2a8', '#f2e8d2', '#e3c99c'][s % 4], viga = '#5a3d26', techo = o.paja ? '#b8955a' : ['#6b4a3a', '#5d5a5e', '#7a4a32'][s % 3];
    const pisos = Math.max(2, Math.round(h / 70)), ph = h / pisos;
    for (let p = 0; p < pisos; p++) { const vuelo = p * 6, y0 = base - (p + 1) * ph; c.fillStyle = o.noche ? mix(muro, '#2a2c48', .65) : o.gris ? mix(muro, '#8f9096', .35) : muro;
      c.fillRect(x - vuelo, y0, w + vuelo * 2, ph); c.strokeStyle = o.noche ? '#1b1826' : viga; c.lineWidth = 5; c.strokeRect(x - vuelo, y0, w + vuelo * 2, ph);
      c.lineWidth = 4; c.beginPath(); c.moveTo(x - vuelo + w / 2 + vuelo, y0); c.lineTo(x - vuelo + w / 2 + vuelo, y0 + ph);
      if ((s + p) % 2) { c.moveTo(x - vuelo, y0 + ph); c.lineTo(x + w / 2, y0); c.moveTo(x + w + vuelo, y0 + ph); c.lineTo(x + w / 2, y0); } else { c.moveTo(x - vuelo, y0); c.lineTo(x + w / 2, y0 + ph); c.moveTo(x + w + vuelo, y0); c.lineTo(x + w / 2, y0 + ph); } c.stroke();
      for (const wx of [x + w * .22, x + w * .78]) { if (p === 0 && wx > x + w / 2) continue; const lit = o.noche && rnd(s * 7 + p * 3 + wx) > .35;
        c.fillStyle = lit ? '#ffc65a' : '#3a2e2a'; c.fillRect(wx - 9, y0 + ph * .3, 18, ph * .38); c.strokeStyle = viga; c.lineWidth = 2; c.strokeRect(wx - 9, y0 + ph * .3, 18, ph * .38);
        if (lit) { c.fillStyle = 'rgba(255,200,90,.18)'; c.beginPath(); c.arc(wx, y0 + ph * .5, 30, 0, 7); c.fill(); } } }
    c.fillStyle = '#4a3324'; c.fillRect(x + w * .58, base - ph * .7, w * .24, ph * .7);
    const top = base - pisos * ph, vu = (pisos - 1) * 6; c.fillStyle = o.noche ? mix(techo, '#151524', .6) : techo;
    c.beginPath(); c.moveTo(x - vu - 10, top); c.lineTo(x + w / 2, top - w * .85); c.lineTo(x + w + vu + 10, top); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
    c.fillStyle = '#7a5a48'; c.fillRect(x + w * .7, top - w * .55, 14, w * .4);
    if (o.humo) for (let i = 0; i < 5; i++) { const k = (o.t * .25 + i / 5 + s * .13) % 1; c.fillStyle = `rgba(190,190,195,${.35 * (1 - k)})`; c.beginPath(); c.arc(x + w * .7 + 7 + k * 40, top - w * .55 - k * 120, 8 + k * 22, 0, 7); c.fill(); }
  }
  function casa18(c, x, base, w, h, s, o = {}) { // París del s. XVIII-XIX: revoco, contraventanas, mansarda de pizarra
    const muro = ['#e9dcc0', '#dcc9a6', '#efe4cf', '#d9c3a0'][s % 4], pisos = Math.max(3, Math.round(h / 62)), ph = h / pisos;
    c.fillStyle = o.noche ? mix(muro, '#262842', .62) : o.gris ? mix(muro, '#8a8c93', .4) : muro; c.fillRect(x, base - h, w, h); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x, base - h, w, h);
    const nv = Math.max(2, Math.round(w / 48));
    for (let p = 0; p < pisos; p++) for (let i = 0; i < nv; i++) { const wx = x + (i + .5) * w / nv, y0 = base - (p + 1) * ph + ph * .2, lit = o.noche && rnd(s * 11 + p * 5 + i) > .45;
      c.fillStyle = lit ? '#ffc65a' : '#33363f'; c.fillRect(wx - 9, y0, 18, ph * .55); c.fillStyle = o.noche ? '#2a3448' : '#5a7a8c'; c.fillRect(wx - 17, y0, 7, ph * .55); c.fillRect(wx + 10, y0, 7, ph * .55); }
    c.fillStyle = o.noche ? '#1c1f2e' : '#5e636e'; c.beginPath(); c.moveTo(x - 6, base - h); c.lineTo(x + 14, base - h - 50); c.lineTo(x + w - 14, base - h - 50); c.lineTo(x + w + 6, base - h); c.fill(); c.stroke();
    c.fillStyle = '#8a6a58'; c.fillRect(x + w * .3, base - h - 72, 16, 26); c.fillRect(x + w * .75, base - h - 66, 14, 20);
    if (o.bandera) { const bx = x + w * .5, by = base - h * .62; c.fillStyle = '#6b4a2b'; c.fillRect(bx, by - 4, 50, 4); ['#2a4a9b', '#f4f1ea', '#c8282d'].forEach((col, i) => { c.fillStyle = col; c.fillRect(bx + 50 - 0, by + i * 14 - 2, 34, 14); }); }
  }
  function casaH(c, x, base, w, h, s, o = {}) { // haussmanniana: piedra crema, balcones de hierro, mansarda de zinc
    const piedra = ['#ecdfc5', '#e6d6b8', '#f0e6d2'][s % 3], pisos = 6, ph = h / pisos, nv = Math.max(2, Math.round(w / 52));
    c.fillStyle = o.tarde ? mix(piedra, '#f0a070', .3) : piedra; c.fillRect(x, base - h, w, h); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x, base - h, w, h);
    c.strokeStyle = 'rgba(120,100,70,.25)'; c.lineWidth = 1.5; for (let p = 1; p < pisos; p++) { c.beginPath(); c.moveTo(x, base - p * ph); c.lineTo(x + w, base - p * ph); c.stroke(); }
    for (let p = 1; p < pisos; p++) for (let i = 0; i < nv; i++) { const wx = x + (i + .5) * w / nv, y0 = base - (p + 1) * ph + ph * .15;
      c.fillStyle = o.tarde ? '#f7b066' : '#4c5f72'; c.fillRect(wx - 10, y0, 20, ph * .68); }
    c.strokeStyle = '#1e2124'; c.lineWidth = 3; for (const p of [2, 5]) { const y = base - p * ph + 2; c.beginPath(); c.moveTo(x + 4, y); c.lineTo(x + w - 4, y); c.stroke(); c.lineWidth = 1.5; for (let k = x + 8; k < x + w - 4; k += 8) { c.beginPath(); c.moveTo(k, y); c.lineTo(k, y - 12); c.stroke(); } c.lineWidth = 3; }
    c.fillStyle = ['#b33a32', '#2f6a4a', '#2c4a7a'][s % 3]; c.beginPath(); c.moveTo(x + 6, base - ph * .62); c.lineTo(x + w - 6, base - ph * .62); c.lineTo(x + w + 4, base - ph * .4); c.lineTo(x - 4, base - ph * .4); c.fill();
    c.fillStyle = '#7f8b96'; c.beginPath(); c.moveTo(x - 4, base - h); c.lineTo(x + 18, base - h - 54); c.lineTo(x + w - 18, base - h - 54); c.lineTo(x + w + 4, base - h); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
    for (let i = 0; i < nv - 1; i++) { const dx = x + (i + 1) * w / nv; c.fillStyle = '#eadfca'; c.fillRect(dx - 9, base - h - 40, 18, 26); c.fillStyle = '#4c5f72'; c.fillRect(dx - 5, base - h - 34, 10, 18); }
    c.fillStyle = '#c96a4a'; for (let i = 0; i < 4; i++) c.fillRect(x + w * .2 + i * 9, base - h - 72, 6, 18); c.fillStyle = '#9a8f86'; c.fillRect(x + w * .18, base - h - 58, 44, 6);
  }
  function ciudad(c, W, base, era, t, o = {}) {
    const izq = [[-20, 120, 300], [90, 110, 250], [178, 90, 330]], der = [[812, 100, 320], [902, 110, 260], [1000, 110, 310]];
    const f = era === 'medieval' ? casaMedieval : era === 'moderna' ? casaH : casa18;
    // fondo lejano: tejados y campanarios de la ciudad
    c.fillStyle = o.noche ? '#1c2038' : o.gris ? '#9a9ca4' : o.tarde ? '#b8705a' : '#c9bfae';
    c.beginPath(); c.moveTo(0, base - 200); for (let x = 0; x <= W; x += 40) c.lineTo(x, base - 190 - rnd(x) * 70 - (x % 120 === 0 ? 40 : 0)); c.lineTo(W, base); c.lineTo(0, base); c.fill();
    if (era === 'medieval' || era === 'xviii') { c.fillStyle = c.fillStyle; for (const sx of [90, 980]) { c.beginPath(); c.moveTo(sx - 16, base - 260); c.lineTo(sx, base - 360); c.lineTo(sx + 16, base - 260); c.fill(); c.fillRect(sx - 16, base - 260, 32, 80); } }
    [...izq, ...der].forEach(([x, w, h], i) => f(c, x, base, w, h, i, { ...o, t }));
  }

  // ---------------- el Sena, el suelo ----------------
  function sena(c, W, y0, y1, t, o = {}) {
    const agua = o.noche ? '#1b2440' : o.tarde ? '#a0605a' : o.gris ? '#6f7f86' : o.era === 'medieval' ? '#6f8f7e' : '#5f93a6';
    const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, mix(agua, '#ffffff', .15)); g.addColorStop(1, agua); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
    c.strokeStyle = o.noche ? 'rgba(255,190,90,.35)' : o.tarde ? 'rgba(255,190,120,.5)' : 'rgba(255,255,255,.45)'; c.lineWidth = 3;
    for (let i = 0; i < 26; i++) { const y = y0 + 8 + (i * 37) % (y1 - y0 - 14), x = ((i * 173 + t * (20 + (i % 3) * 10)) % (W + 80)) - 40, l = 18 + (i % 4) * 10; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y); c.stroke(); }
    if (o.era === 'medieval') { c.fillStyle = '#7a6a4a'; c.fillRect(0, y0 - 8, W, 10); c.fillStyle = '#5a4530'; for (let x = 10; x < W; x += 46) c.fillRect(x, y0 - 22, 8, 30); }
    else { c.fillStyle = o.noche ? '#3a3a4a' : '#bfb093'; c.fillRect(0, y0 - 16, W, 18); c.strokeStyle = 'rgba(0,0,0,.2)'; c.lineWidth = 1.5; for (let x = 0; x < W; x += 40) { c.beginPath(); c.moveTo(x, y0 - 16); c.lineTo(x, y0 + 2); c.stroke(); }
      c.fillStyle = o.noche ? '#2e2e3c' : '#a99a7c'; c.fillRect(0, y1 - 4, W, 12); }
  }
  function barcaza(c, x, y, s, t, carga = 3) { // barca medieval con piedra y barquero con pértiga
    c.save(); c.translate(x, y + Math.sin(t * 1.6) * 3); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 3;
    c.fillStyle = '#7a5532'; c.beginPath(); c.moveTo(-120, -10); c.lineTo(120, -10); c.lineTo(100, 16); c.lineTo(-100, 16); c.closePath(); c.fill(); c.stroke();
    for (let i = 0; i < carga; i++) { c.fillStyle = '#e8e0cf'; c.fillRect(-70 + i * 46, -40, 42, 30); c.strokeRect(-70 + i * 46, -40, 42, 30); }
    c.strokeStyle = '#5a3d26'; c.lineWidth = 5; c.beginPath(); c.moveTo(96, -90); c.lineTo(140, 40); c.stroke();
    c.fillStyle = '#8a5a3a'; c.beginPath(); c.ellipse(96, -40, 14, 24, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.fillStyle = '#f2d6b3'; c.beginPath(); c.arc(96, -74, 13, 0, 7); c.fill(); c.stroke();
    c.restore(); }
  function bateau(c, x, y, s, t) { // bateau-mouche
    c.save(); c.translate(x, y + Math.sin(t * 1.3) * 2); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 3;
    c.fillStyle = '#f2f2ee'; c.beginPath(); c.moveTo(-200, -10); c.lineTo(210, -10); c.lineTo(185, 18); c.lineTo(-190, 18); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#9fc4d6'; c.beginPath(); c.roundRect(-170, -48, 340, 38, 12); c.fill(); c.stroke();
    for (let i = 0; i < 14; i++) { c.fillStyle = ['#d9483a', '#4f8ac9', '#e0b040', '#6fbf73'][i % 4]; c.beginPath(); c.arc(-150 + i * 23, -26, 7, 0, 7); c.fill(); }
    c.fillStyle = '#2c4a7a'; c.fillRect(-200, 4, 410, 6); c.restore(); }
  function suelo(c, W, H, y, era, t, o = {}) {
    if (era === 'medieval') { c.fillStyle = o.noche ? '#2e2620' : '#8a6a4a'; c.fillRect(0, y, W, H - y);
      for (let i = 0; i < 160; i++) { c.fillStyle = i % 3 ? 'rgba(60,40,20,.25)' : 'rgba(255,230,180,.18)'; c.fillRect((i * 137) % W, y + 8 + (i * 53) % (H - y), 14 + (i % 5) * 7, 4); }
      for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(120,140,150,.45)'; c.beginPath(); c.ellipse(rnd(i + 40) * W, y + 80 + rnd(i + 50) * (H - y - 120), 60 + i * 8, 12, 0, 0, 7); c.fill(); }
      c.strokeStyle = '#c9a85a'; c.lineWidth = 2; for (let i = 0; i < 40; i++) { const x = rnd(i + 90) * W, yy = y + 20 + rnd(i + 91) * (H - y - 40); c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 14, yy - 4); c.stroke(); }
      return; }
    const base = era === 'moderna' ? (o.tarde ? '#b99a84' : '#d6cdbb') : (o.noche ? '#3a3446' : o.gris ? '#8d8a86' : '#a8987e');
    c.fillStyle = base; c.fillRect(0, y, W, H - y); c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 2;
    for (let r = 0; r * 30 < H - y; r++) { const yy = y + r * 30 + r * r * .6; c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke();
      if (era !== 'moderna') for (let x = (r % 2) * 22; x < W; x += 44) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x, yy + 30); c.stroke(); } }
    if (o.mojado) { c.fillStyle = 'rgba(180,200,220,.18)'; for (let i = 0; i < 8; i++) { c.beginPath(); c.ellipse(rnd(i + 3) * W, y + 60 + rnd(i + 4) * (H - y - 100), 80, 10, 0, 0, 7); c.fill(); } }
  }
  function farolaParis(c, x, y, s, lit) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#25352c'; c.fillRect(-4, -200, 8, 200); c.fillRect(-12, -10, 24, 10); c.fillRect(-18, -205, 36, 8);
    c.fillStyle = lit ? '#ffe7a0' : '#d9e2d8'; c.beginPath(); c.moveTo(-14, -205); c.lineTo(-10, -240); c.lineTo(10, -240); c.lineTo(14, -205); c.fill(); c.fillStyle = '#25352c'; c.fillRect(-14, -246, 28, 8); c.restore(); }
  function platano(c, x, y, s, otoño) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#c9b89a'; c.fillRect(-9, -170, 18, 170); c.fillStyle = '#9a8a6a'; c.fillRect(-9, -120, 9, 26); c.fillRect(0, -60, 9, 18);
    const v = otoño ? ['#c98a3a', '#e0a84a'] : ['#5f8046', '#7aa05a']; c.fillStyle = v[0]; c.beginPath(); c.ellipse(0, -220, 95, 70, 0, 0, 7); c.fill(); c.fillStyle = v[1]; c.beginPath(); c.ellipse(-30, -240, 50, 36, 0, 0, 7); c.ellipse(36, -230, 46, 32, 0, 0, 7); c.fill(); c.restore(); }
  function gallina(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); const p = Math.sin(t * 5) > .7 ? 8 : 0; c.strokeStyle = INK; c.lineWidth = 2.5;
    c.fillStyle = '#f2ece0'; c.beginPath(); c.ellipse(0, -14, 18, 13, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(14, -26 + p, 8, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#d9483a'; c.beginPath(); c.arc(14, -35 + p, 4, 0, 7); c.fill(); c.fillStyle = '#e0a030'; c.beginPath(); c.moveTo(21, -27 + p); c.lineTo(28, -24 + p); c.lineTo(21, -22 + p); c.fill();
    c.beginPath(); c.moveTo(-4, -2); c.lineTo(-4, 6); c.moveTo(4, -2); c.lineTo(4, 6); c.stroke(); c.restore(); }
  function puesto(c, x, y, s, t) { // puesto de mercado medieval con toldo a rayas
    c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 3; c.fillStyle = '#7a5532'; c.fillRect(-80, -60, 160, 60); c.strokeRect(-80, -60, 160, 60);
    for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#c8402d' : '#efe2c4'; c.fillRect(-90 + i * 22.5, -130 + Math.sin(t * 2 + i) * 1.5, 22.5, 26); } c.strokeRect(-90, -130, 180, 26);
    c.fillStyle = '#5a3d26'; c.fillRect(-84, -104, 6, 44); c.fillRect(78, -104, 6, 44);
    for (let i = 0; i < 6; i++) { c.fillStyle = ['#d9483a', '#e0b040', '#6fbf73'][i % 3]; c.beginPath(); c.arc(-60 + i * 24, -66, 10, 0, 7); c.fill(); c.stroke(); } c.restore(); }
  function cuervo(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#1e1c22'; c.beginPath(); c.ellipse(0, -10, 16, 10, -.2, 0, 7); c.fill(); c.beginPath(); c.arc(13, -18, 7, 0, 7); c.fill();
    c.fillStyle = '#3a3640'; c.beginPath(); c.moveTo(19, -18); c.lineTo(28, -15 + (Math.sin(t * 3) > .8 ? 3 : 0)); c.lineTo(19, -14); c.fill(); c.strokeStyle = '#1e1c22'; c.lineWidth = 2; c.beginPath(); c.moveTo(-2, -2); c.lineTo(-2, 6); c.moveTo(4, -2); c.lineTo(4, 6); c.stroke(); c.restore(); }

  // ---------------- andamios y grúa ----------------
  function andamio(c, x0, x1, ytop, ybot, o = {}) { // madera (Edad Media / s. XIX) o metal (2019)
    const metal = o.metal, col = metal ? '#9aa1a8' : '#8a6a45', col2 = metal ? '#c9ced3' : '#b08a5a';
    c.save(); c.globalAlpha = o.alpha ?? 1; c.lineCap = 'round';
    c.strokeStyle = col; c.lineWidth = metal ? 3.5 : 5; c.beginPath();
    for (let x = x0; x <= x1 + 1; x += metal ? 34 : 46) { c.moveTo(x, ybot); c.lineTo(x + (metal ? 0 : Math.sin(x) * 3), ytop - 10); }
    for (let y = ybot; y >= ytop; y -= metal ? 40 : 56) { c.moveTo(x0 - 6, y); c.lineTo(x1 + 6, y); } c.stroke();
    c.lineWidth = metal ? 2 : 3; c.beginPath(); let k = 0; for (let y = ybot; y - (metal ? 40 : 56) >= ytop; y -= metal ? 40 : 56, k++) for (let x = x0 + (k % 2) * (metal ? 34 : 46); x + (metal ? 34 : 46) <= x1 + 1; x += (metal ? 34 : 46) * 2) { c.moveTo(x, y); c.lineTo(x + (metal ? 34 : 46), y - (metal ? 40 : 56)); } c.stroke();
    c.strokeStyle = col2; c.lineWidth = metal ? 5 : 7; c.beginPath(); for (let y = ybot - (metal ? 40 : 56); y >= ytop; y -= (metal ? 80 : 112)) { c.moveTo(x0 - 8, y); c.lineTo(x1 + 8, y); } c.stroke();
    if (!metal) { c.strokeStyle = '#6b4a2b'; c.lineWidth = 3; for (const lx of [x0 + 20, x1 - 30]) { c.beginPath(); c.moveTo(lx, ybot); c.lineTo(lx + 10, ytop + 20); c.moveTo(lx + 18, ybot); c.lineTo(lx + 28, ytop + 20); for (let y = ybot - 12; y > ytop + 20; y -= 16) { const kk = (ybot - y) / (ybot - ytop - 20); c.moveTo(lx + 10 * kk, y); c.lineTo(lx + 18 + 10 * kk, y); } c.stroke(); } }
    if (o.lona) { c.fillStyle = 'rgba(240,240,235,.55)'; c.fillRect(x0, ytop, x1 - x0, (ybot - ytop) * .45); }
    c.restore(); }
  function grua(c, x, y, s, t, o = {}) { // grúa de rueda de pisar (la "jaula de ardilla" medieval)
    c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 3; const madera = '#8a6a45';
    c.fillStyle = madera; c.beginPath(); c.moveTo(-50, 0); c.lineTo(-8, -150); c.lineTo(8, -150); c.lineTo(50, 0); c.lineTo(38, 0); c.lineTo(0, -132); c.lineTo(-38, 0); c.closePath(); c.fill(); c.stroke();
    c.save(); c.translate(0, -70); c.rotate(t * 1.2); c.lineWidth = 6; c.strokeStyle = madera; c.beginPath(); c.arc(0, 0, 62, 0, 7); c.stroke(); c.lineWidth = 3;
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 62, Math.sin(a) * 62); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 65, 0, 7); c.stroke(); c.restore();
    // el hombre que camina dentro de la rueda
    const pa = Math.sin(t * 7); c.strokeStyle = INK; c.lineWidth = 3.5; c.beginPath(); c.moveTo(0, -96); c.lineTo(0, -66); c.moveTo(0, -66); c.lineTo(pa * 9, -48); c.moveTo(0, -66); c.lineTo(-pa * 9, -48); c.moveTo(0, -88); c.lineTo(12, -80); c.stroke();
    c.fillStyle = '#f2d6b3'; c.beginPath(); c.arc(0, -104, 9, 0, 7); c.fill(); c.stroke();
    // pluma y cuerda con piedra que sube y baja
    c.strokeStyle = madera; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -150); c.lineTo(140, -230); c.stroke(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    const sube = (Math.sin(t * .6) + 1) / 2, ly = -200 + sube * 140; c.strokeStyle = '#b39a6a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(140, -230); c.lineTo(140, ly); c.stroke();
    c.fillStyle = '#e8e0cf'; c.fillRect(124, ly, 32, 22); c.strokeStyle = INK; c.strokeRect(124, ly, 32, 22); c.restore(); }

  // ---------------- NOTRE-DAME (fachada oeste) ----------------
  // e: { obra 0..1, edad 0..1, cabezas 0..28, aguja: null|'medieval'|'viollet', agujaAlto 0..1, agujaCae 0..1, fuego 0..1,
  //      andamio: null|'madera'|'metal', bosque 0..1 (tejado transparente: vigas de roble), luz: 'dia'|'noche'|'fuego'|'gris', limpio, t }
  const FW = 560, HT = 720; // ancho de la fachada y alto hasta lo alto de las torres
  function notreDame(c, cx, base, sc, e = {}) {
    const t = e.t || 0, obra = e.obra ?? 1, edad = e.edad || 0, x0 = cx - FW / 2 * sc, u = sc;
    const luz = e.luz || 'dia', noche = luz === 'noche', fuegoL = luz === 'fuego';
    const P = mix(mix('#efe5cf', '#b9ad95', edad), noche ? '#3a3a58' : fuegoL ? '#f0a070' : '#efe5cf', noche ? .7 : fuegoL ? .35 : 0);
    const S = mix(P, '#5a5048', .28), D = noche ? '#14121e' : mix('#4a4238', '#2a2622', edad);
    const Y = h => base - h * u, X = x => x0 + x * u;
    // tejado de la nave, detrás (con "el bosque" de vigas si bosque > 0) y la aguja
    const techoCol = noche ? '#1f2433' : '#5e6b72';
    if (obra > .7 || e.tejado) {
      const rx0 = X(200), rx1 = X(360), ry0 = Y(480), ryT = Y(610) + (e.fuego > .6 ? (e.fuego - .6) * 260 * u : 0);
      if (!(e.fuego >= 1)) { c.fillStyle = techoCol; c.beginPath(); c.moveTo(rx0, ry0); c.lineTo(cx, ryT); c.lineTo(rx1, ry0); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); }

    }
    if (e.aguja && (e.agujaAlto ?? 1) > 0 && (e.agujaCae ?? 0) < 1) {
      const alto = (e.aguja === 'viollet' ? 300 : 250) * u * (e.agujaAlto ?? 1), bx = cx, by = Y(560), cae = e.agujaCae || 0;
      c.save(); c.translate(bx, by + cae * cae * 260 * u); c.rotate(cae * .9); c.globalAlpha = 1 - clamp((cae - .7) / .3);
      const col = e.aguja === 'viollet' ? (noche ? '#1c2a2c' : '#5f7377') : (noche ? '#1c2430' : '#6b747a');
      c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(-26 * u, 0); c.lineTo(-22 * u, -alto * .22); c.lineTo(-4 * u, -alto); c.lineTo(4 * u, -alto); c.lineTo(22 * u, -alto * .22); c.lineTo(26 * u, 0); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 2; for (let i = 1; i < 7; i++) { const yy = -alto * .22 - i * alto * .1, w = lerp(22, 4, (i * .1 + .22 - .22) / .78) * u; c.beginPath(); c.moveTo(-w, yy); c.lineTo(w, yy); c.stroke(); }
      if (e.aguja === 'viollet') { c.fillStyle = '#4f8a7a'; for (let i = -2; i <= 2; i++) { c.beginPath(); c.arc(i * 10 * u, -alto * .2, 4 * u, 0, 7); c.fill(); } }
      c.fillStyle = '#d9b44a'; c.beginPath(); c.moveTo(0, -alto - 16 * u); c.lineTo(9 * u, -alto - 8 * u); c.lineTo(0, -alto - 2 * u); c.lineTo(-7 * u, -alto - 9 * u); c.closePath(); c.fill(); // gallo
      c.restore();
    }
    // fachada (se va levantando de abajo arriba)
    c.save(); const topVis = Y(HT * obra + 2); c.beginPath(); c.rect(X(-40), topVis - (obra < 1 ? 0 : 400), FW * u + 80 * u, base - topVis + (obra < 1 ? 10 : 410)); c.clip();
    // cuerpo central y torres
    c.fillStyle = P; c.strokeStyle = INK; c.lineWidth = 3;
    c.fillRect(X(0), Y(480), FW * u, 480 * u); c.strokeRect(X(0), Y(480), FW * u, 480 * u);
    for (const tx of [0, 380]) { c.fillStyle = P; c.fillRect(X(tx), Y(HT), 180 * u, (HT - 480) * u); c.strokeRect(X(tx), Y(HT), 180 * u, (HT - 480) * u);
      // ventanales altos de las torres (con lamas)
      for (const wx of [tx + 52, tx + 128]) { c.fillStyle = D; c.beginPath(); pico(c, X(wx), Y(500), 40 * u, 190 * u); c.closePath(); c.fill(); c.strokeStyle = INK; c.stroke();
        c.strokeStyle = mix(P, '#000000', .35); c.lineWidth = 2; for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(X(wx - 18), Y(510 + k * 22)); c.lineTo(X(wx + 18), Y(514 + k * 22)); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 3; }
      // remate de la torre: balaustrada
      c.fillStyle = S; c.fillRect(X(tx - 4), Y(HT + 6), 188 * u, 14 * u); c.strokeRect(X(tx - 4), Y(HT + 6), 188 * u, 14 * u);
      for (let k = 0; k < 9; k++) { c.fillStyle = P; c.fillRect(X(tx + 6 + k * 20), Y(HT + 24), 8 * u, 18 * u); }
    }
    // gablete central entre torres
    c.fillStyle = P; c.beginPath(); c.moveTo(X(180), Y(480)); c.lineTo(cx, Y(540)); c.lineTo(X(380), Y(480)); c.closePath(); c.fill(); c.stroke();
    // contrafuertes (4 pilares verticales con sombra)
    for (const bx of [0, 172, 368, 540]) { c.fillStyle = S; c.fillRect(X(bx), Y(bx === 0 || bx === 540 ? HT : 480), 20 * u, (bx === 0 || bx === 540 ? HT : 480) * u); c.strokeRect(X(bx), Y(bx === 0 || bx === 540 ? HT : 480), 20 * u, (bx === 0 || bx === 540 ? HT : 480) * u); }
    // galería de las quimeras (arquería calada)
    c.fillStyle = S; c.fillRect(X(0), Y(482), FW * u, 8 * u); c.fillStyle = noche ? '#202848' : fuegoL ? '#c86a3a' : '#bcd3de';
    for (let k = 0; k < 26; k++) { c.beginPath(); pico(c, X(16 + k * 20.5), Y(424), 12 * u, 50 * u); c.closePath(); c.fill(); }
    c.fillStyle = S; c.fillRect(X(0), Y(424), FW * u, 8 * u);
    // nivel del rosetón: rosetón central + ventanas gemelas en las torres
    const rx = cx, ry = Y(350), rr = 64 * u;
    c.fillStyle = S; c.beginPath(); c.arc(rx, ry, rr + 10 * u, 0, 7); c.fill(); c.stroke();
    const vid = noche ? ['#2a2a6a', '#4a2a4a'] : fuegoL ? ['#ff9a4a', '#c84a3a'] : ['#2f4f9a', '#9b2a3a'];
    c.fillStyle = vid[0]; c.beginPath(); c.arc(rx, ry, rr, 0, 7); c.fill();
    for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8; c.fillStyle = k % 2 ? vid[1] : '#d9b44a'; c.beginPath(); c.arc(rx + Math.cos(a) * rr * .68, ry + Math.sin(a) * rr * .68, rr * .17, 0, 7); c.fill(); }
    c.strokeStyle = P; c.lineWidth = 3; for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8; c.beginPath(); c.moveTo(rx + Math.cos(a) * rr * .2, ry + Math.sin(a) * rr * .2); c.lineTo(rx + Math.cos(a) * rr, ry + Math.sin(a) * rr); c.stroke(); }
    c.fillStyle = '#d9b44a'; c.beginPath(); c.arc(rx, ry, rr * .2, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(rx, ry, rr, 0, 7); c.stroke();
    if (e.vidrierasBrillan) { const g = c.createRadialGradient(rx, ry, 4, rx, ry, rr * 1.8); g.addColorStop(0, 'rgba(255,220,150,.45)'); g.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = g; c.beginPath(); c.arc(rx, ry, rr * 1.8, 0, 7); c.fill(); }
    for (const wx of [90, 470]) for (const dx of [-28, 28]) { c.fillStyle = D; c.beginPath(); pico(c, X(wx + dx), Y(285), 36 * u, 122 * u); c.closePath(); c.fill(); c.stroke(); }
    // galería de los reyes: 28 estatuas (con o sin cabeza)
    c.fillStyle = S; c.fillRect(X(0), Y(268), FW * u, 66 * u); c.strokeRect(X(0), Y(268), FW * u, 66 * u);
    const cab = e.cabezas ?? 28;
    for (let k = 0; k < 28; k++) { const sx = X(12 + k * 19.6), sy = Y(208);
      c.fillStyle = mix(S, '#000000', .45); c.beginPath(); pico(c, sx, sy, 17 * u, 56 * u); c.closePath(); c.fill();
      c.fillStyle = mix(P, '#ffffff', .25); c.strokeStyle = INK; c.lineWidth = 1.2; c.beginPath(); c.moveTo(sx - 6 * u, sy); c.lineTo(sx - 4 * u, sy - 30 * u); c.lineTo(sx + 4 * u, sy - 30 * u); c.lineTo(sx + 6 * u, sy); c.closePath(); c.fill(); c.stroke();
      if (k < cab) { c.beginPath(); c.arc(sx, sy - 36 * u, 5.5 * u, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#d9b44a'; c.fillRect(sx - 5 * u, sy - 45 * u, 10 * u, 4 * u); }
      else { c.fillStyle = mix(P, '#000000', .2); c.fillRect(sx - 2.5 * u, sy - 34 * u, 5 * u, 4 * u); } }
    c.strokeStyle = INK; c.lineWidth = 3;
    // nivel de los portales
    const portal = (px, pw, ph) => { const pX = X(px), pY = Y(0);
      for (let k = 0; k < 4; k++) { c.fillStyle = k % 2 ? S : mix(S, '#000000', .12); c.beginPath(); pico(c, pX, pY, (pw - k * 12) * u, (ph - k * 9) * u); c.closePath(); c.fill(); c.stroke(); }
      c.fillStyle = mix(P, '#d9b44a', .2); c.beginPath(); pico(c, pX, pY - (ph * .45) * u, (pw - 50) * u, (ph * .5) * u); c.closePath(); c.fill(); c.stroke(); // tímpano
      for (let k = 0; k < 5; k++) { c.fillStyle = mix(S, '#000000', .2); c.beginPath(); c.arc(pX - (pw - 70) / 2 * u + k * (pw - 70) / 4 * u, pY - ph * .52 * u, 4 * u, 0, 7); c.fill(); }
      c.fillStyle = noche ? '#1d1418' : '#5a3a26'; c.fillRect(pX - (pw - 52) / 2 * u, pY - ph * .45 * u, (pw - 52) * u, ph * .45 * u); c.strokeRect(pX - (pw - 52) / 2 * u, pY - ph * .45 * u, (pw - 52) * u, ph * .45 * u);
      c.strokeStyle = '#2a1a10'; c.lineWidth = 2; for (const hy of [.12, .32]) { c.beginPath(); c.moveTo(pX - (pw - 56) / 2 * u, pY - ph * hy * u); c.lineTo(pX + (pw - 56) / 2 * u, pY - ph * hy * u); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 3;
      if (e.puertasAbiertas) { c.fillStyle = '#ffdc8a'; c.fillRect(pX - (pw - 64) / 2 * u, pY - ph * .43 * u, (pw - 64) * u, ph * .43 * u); } };
    portal(90, 116, 168); portal(280, 146, 198); portal(470, 116, 168);
    // estatua de la Virgen ante el rosetón
    c.fillStyle = P; c.beginPath(); c.ellipse(cx, Y(296), 8 * u, 18 * u, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(cx, Y(320), 6 * u, 0, 7); c.fill(); c.stroke();
    // suciedad y hierbas con la edad; churretes
    if (edad > 0) { c.fillStyle = `rgba(40,35,30,${.28 * edad})`; for (let k = 0; k < 40; k++) { const sx = X(rnd(k) * FW), sy = Y(rnd(k + 9) * 600); c.fillRect(sx, sy, 3 * u, (20 + rnd(k + 3) * 70) * u); }
      c.fillStyle = `rgba(95,120,60,${.8 * edad})`; for (let k = 0; k < 18; k++) { const sx = X(rnd(k + 30) * FW), sy = Y([250, 424, 482, HT][k % 4]); c.beginPath(); c.ellipse(sx, sy - 4 * u, 9 * u, 6 * u, 0, 0, 7); c.fill(); } }
    if (fuegoL) { const g = c.createLinearGradient(0, Y(HT), 0, base); g.addColorStop(0, 'rgba(255,120,40,.35)'); g.addColorStop(1, 'rgba(255,120,40,.05)'); c.fillStyle = g; c.fillRect(X(0), Y(HT + 30), FW * u, (HT + 30) * u); }
    if (noche && e.antorchas) { const g = c.createLinearGradient(0, Y(300), 0, base); g.addColorStop(0, 'rgba(255,150,60,0)'); g.addColorStop(1, 'rgba(255,150,60,.35)'); c.fillStyle = g; c.fillRect(X(0), Y(300), FW * u, 300 * u); }
    c.restore();
    if (e.bosque > 0) { // rayos X del tejado: "el bosque" de vigas de roble
      const rx0 = X(120), rx1 = X(440), ry0 = Y(470), ryT = Y(660), alto = k => ry0 - (ry0 - ryT) * (1 - Math.abs(k - cx) / (cx - rx0));
      c.save(); c.globalAlpha = e.bosque; c.fillStyle = 'rgba(28,20,14,.88)'; c.beginPath(); c.moveTo(rx0, ry0); c.lineTo(cx, ryT); c.lineTo(rx1, ry0); c.closePath(); c.fill();
      c.strokeStyle = e.bosqueNuevo ? '#f0d8a0' : '#d0904a'; c.lineWidth = 4; c.beginPath();
      for (let i = 1; i < 12; i++) { const x = lerp(rx0, rx1, i / 12); c.moveTo(x, ry0); c.lineTo(x, alto(x)); }
      for (let i = 0; i < 12; i++) { const xa = lerp(rx0, rx1, i / 12), xb = lerp(rx0, rx1, (i + 1) / 12); c.moveTo(xa, ry0); c.lineTo(xb, Math.min(alto(xa), alto(xb)) + 4); c.moveTo(xb, ry0); c.lineTo(xa, Math.min(alto(xa), alto(xb)) + 4); }
      for (const f of [.35, .65]) { const y = lerp(ry0, ryT, f), w = (cx - rx0) * (1 - f); c.moveTo(cx - w, y); c.lineTo(cx + w, y); } c.stroke();
      c.strokeStyle = '#ffd23f'; c.lineWidth = 5; c.beginPath(); c.moveTo(rx0, ry0); c.lineTo(cx, ryT); c.lineTo(rx1, ry0); c.closePath(); c.stroke(); c.restore(); }
    // borde de obra: piedras sueltas arriba
    if (obra < 1) { const yy = topVis; c.fillStyle = mix(P, '#000000', .1); for (let k = 0; k < 14; k++) { const sx = X(rnd(k + 70) * FW); c.fillRect(sx, yy - (6 + rnd(k) * 16) * u, (18 + rnd(k + 1) * 20) * u, (8 + rnd(k) * 16) * u); } }
    // andamios
    if (e.andamio === 'madera') { const top = obra < 1 ? topVis - 130 * u : Y(HT + 40); andamio(c, X(-30), X(FW + 30), top, Math.min(base, topVis + 260 * u), { alpha: e.andamioA ?? 1 }); }
    if (e.andamio === 'metal') { andamio(c, cx - 60 * u, cx + 60 * u, Y(HT + 60), Y(520), { metal: true, alpha: e.andamioA ?? 1 }); }
    if (e.andamio === 'todo') { andamio(c, X(-30), X(FW + 30), Y(HT + 40), base, { metal: !!e.andamioMetal, alpha: e.andamioA ?? 1, lona: e.andamioMetal }); }
    // fuego y humo
    if (e.fuego > 0) fuego(c, cx, Y(500), u, t, e.fuego);
    return { topVis, x0, x1: X(FW), torreY: Y(HT) };
  }
  function fuego(c, cx, y, u, t, k) {
    // columna de humo
    for (let i = 0; i < 26; i++) { const f = (t * .18 + i / 26) % 1, x = cx + (rnd(i) - .5) * 120 * u + f * f * 520 * u, yy = y - 40 * u - f * 900 * u, r = (30 + f * 160) * u * (.6 + .4 * k);
      c.fillStyle = `rgba(${70 + f * 60},${60 + f * 50},${55 + f * 45},${.55 * (1 - f) * clamp(k * 2)})`; c.beginPath(); c.arc(x, yy, r, 0, 7); c.fill(); }
    // llamas
    const g = c.createRadialGradient(cx, y, 10, cx, y, 280 * u); g.addColorStop(0, `rgba(255,170,60,${.55 * k})`); g.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = g; c.beginPath(); c.arc(cx, y, 280 * u, 0, 7); c.fill();
    for (let i = 0; i < 16; i++) { const fx = cx + (i - 7.5) * 12 * u, h = (60 + rnd(i) * 90 + Math.sin(t * 13 + i * 2) * 22) * u * k, w = 16 * u;
      for (const [col, sc] of [['#e8452a', 1], ['#ff9a2a', .72], ['#ffe06a', .4]]) { c.fillStyle = col; c.beginPath(); c.moveTo(fx - w * sc, y); c.quadraticCurveTo(fx - w * sc * 1.2, y - h * sc * .5, fx + Math.sin(t * 9 + i) * 6 * u, y - h * sc); c.quadraticCurveTo(fx + w * sc * 1.2, y - h * sc * .5, fx + w * sc, y); c.fill(); } }
    // chispas
    c.fillStyle = '#ffd36a'; for (let i = 0; i < 30; i++) { const f = (t * .7 + i / 30) % 1; c.fillRect(cx + (rnd(i + 3) - .5) * 260 * u + f * 60 * u, y - f * 380 * u, 3, 3); }
  }
  function camionBomberos(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 3;
    c.fillStyle = '#c8282d'; c.fillRect(-150, -90, 300, 76); c.strokeRect(-150, -90, 300, 76); c.fillRect(90, -120, 60, 30); c.strokeRect(90, -120, 60, 30);
    c.fillStyle = '#bfe0ee'; c.fillRect(100, -112, 42, 20); c.fillStyle = '#e8e8e8'; c.fillRect(-140, -60, 220, 6);
    c.strokeStyle = '#c9cdd2'; c.lineWidth = 5; c.beginPath(); c.moveTo(-140, -96); c.lineTo(60, -150); c.stroke(); c.lineWidth = 2; for (let k = 0; k < 10; k++) { c.beginPath(); c.moveTo(-140 + k * 20, -96 - k * 5.4); c.lineTo(-136 + k * 20, -86 - k * 5.4); c.stroke(); }
    c.fillStyle = (Math.floor(t * 4) % 2) ? '#3a7aff' : '#a8c8ff'; c.fillRect(100, -130, 18, 10); c.fillStyle = (Math.floor(t * 4) % 2) ? '#a8c8ff' : '#3a7aff'; c.fillRect(124, -130, 18, 10);
    c.fillStyle = '#222'; for (const wx of [-100, 90]) { c.beginPath(); c.arc(wx, -10, 20, 0, 7); c.fill(); } c.restore(); }
  function chorroAgua(c, x0, y0, x1, y1, t, a = 1) { c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(200,230,255,.8)'; c.lineWidth = 6; c.setLineDash([18, 10]); c.lineDashOffset = -t * 300;
    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, Math.min(y0, y1) - 220, x1, y1); c.stroke(); c.restore(); }

  G.Paris = { cielo, lluvia, ciudad, casaMedieval, casa18, casaH, sena, barcaza, bateau, suelo, farolaParis, platano, gallina, puesto, cuervo,
    andamio, grua, notreDame, fuego, camionBomberos, chorroAgua, mix, FW, HT };
})(typeof window !== 'undefined' ? window : globalThis);
