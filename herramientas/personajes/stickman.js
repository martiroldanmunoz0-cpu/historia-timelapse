// Personajes stickman del canal (Canvas 2D): cabeza redonda grande, cuerpo de judía con la ropa,
// brazos y piernas de palo. Se dibujan encima del fondo 3D. Cada oficio añade sus detalles.
// dibujar(ctx, x, y, s, cfg)  → x,y = pies; s = escala (1 ≈ 300 px de alto)
(function (G) {
  const INK = '#2a2622', SKIN = '#f6efe4';
  function line(c, pts, w) { c.beginPath(); c.moveTo(...pts[0]); for (const p of pts.slice(1)) c.lineTo(...p); c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke(); }
  function ell(c, x, y, rx, ry, fill, stroke = INK, w = 3, rot = 0) { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.lineWidth = w; c.strokeStyle = stroke; c.stroke(); } }
  function shade(c, x, y, rx, ry, col) { const g = c.createRadialGradient(x - rx * .4, y - ry * .5, rx * .1, x, y, Math.max(rx, ry) * 1.1); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(.6, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.18)'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); }
  const PROPS = {
    martillo(c, x, y, a) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#8a5a2b'; c.fillRect(-3, -48, 6, 52); c.fillStyle = '#6f6f72'; c.fillRect(-14, -58, 28, 14); c.lineWidth = 2; c.strokeStyle = INK; c.strokeRect(-14, -58, 28, 14); c.restore(); },
    pergamino(c, x, y) { c.fillStyle = '#efe0b8'; c.fillRect(x - 22, y - 30, 44, 50); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(x - 22, y - 30, 44, 50); ell(c, x, y - 30, 24, 5, '#e2cf9e', INK, 2); ell(c, x, y + 20, 24, 5, '#e2cf9e', INK, 2); c.strokeStyle = '#8a6d3b'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(x, y - 6, 6 + i * 4, Math.PI, 0); c.stroke(); } },
    libro(c, x, y) { c.fillStyle = '#3b2a20'; c.fillRect(x - 24, y - 30, 48, 58); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(x - 24, y - 30, 48, 58); c.fillStyle = '#d9b44a'; c.font = '900 11px Inter'; c.textAlign = 'center'; c.fillText('LEDGER', x, y); c.fillRect(x - 16, y + 8, 32, 2); },
    espada(c, x, y, a) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#c9cdd2'; c.beginPath(); c.moveTo(-4, 0); c.lineTo(4, 0); c.lineTo(3, -62); c.lineTo(0, -70); c.lineTo(-3, -62); c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); c.fillStyle = '#a07a2c'; c.fillRect(-12, -2, 24, 6); c.fillRect(-3, 4, 6, 12); c.restore(); },
    escudo(c, x, y) { c.fillStyle = '#9b2a22'; c.beginPath(); c.roundRect(x - 26, y - 44, 52, 88, 10); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); ell(c, x, y, 9, 9, '#d9b44a', INK, 2); },
    bloque(c, x, y) { c.fillStyle = '#e8e0cf'; c.fillRect(x - 34, y - 26, 68, 40); c.strokeStyle = INK; c.lineWidth = 2.5; c.strokeRect(x - 34, y - 26, 68, 40); c.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 9; i++) c.fillRect(x - 30 + (i * 37) % 60, y - 22 + (i * 23) % 32, 3, 3); },
  };
  const ROPA = {
    obrero:     { cuerpo: '#b07a45', cuello: '#8c5c30', cinto: '#5b3a1e', pelo: 'corto', cinta: '#c2412d', prop: 'martillo', cara: 'serio' },
    arquitecto: { cuerpo: '#f3f0e8', cuello: '#e6e0d2', franja: '#9b2a22', pelo: 'calvo', prop: 'pergamino', cara: 'listo' },
    emperador:  { cuerpo: '#5b2a6e', cuello: '#d9b44a', franja: '#d9b44a', pelo: 'corto', laurel: true, cara: 'listo' },
    gladiador:  { cuerpo: '#8f2b22', cuello: '#c9cdd2', cinto: '#a07a2c', casco: true, prop: 'espada', prop2: 'escudo', cara: 'serio' },
    cantero:    { cuerpo: '#6d7a5a', cuello: '#55603f', cinto: '#3d2a1a', pelo: 'despeinado', capucha: '#5a4632', prop: 'bloque', cara: 'pillo' },
    guia:       { cuerpo: '#d9a520', cuello: '#b8861a', pelo: 'lado', gafas: true, prop: 'libro', cara: 'listo', pantalon: true },
  };
  function cara(c, x, y, r, tipo, mira = 0) {
    const ey = y - r * .05, dx = r * .36, pr = r * .085, lx = mira * r * .08;
    for (const s of [-1, 1]) {
      const ex = x + s * dx + lx;
      ell(c, ex, ey, pr, pr * 1.15, INK, null);
      // párpado caído (la mirada del estilo de referencia)
      const cai = tipo === 'serio' ? .55 : tipo === 'pillo' ? .7 : .45;
      c.beginPath(); c.moveTo(ex - pr * 2.1, ey - pr * (1.6 - cai * 2)); c.lineTo(ex + pr * 2.1, ey - pr * (1.6 - cai * 2) - (tipo === 'pillo' ? s * pr * .6 : 0)); c.lineWidth = r * .045; c.strokeStyle = INK; c.lineCap = 'round'; c.stroke();
      // ceja fina
      c.beginPath(); c.moveTo(ex - pr * 2, ey - pr * 3.2 + (tipo === 'serio' ? s * pr * .5 : 0)); c.quadraticCurveTo(ex, ey - pr * 3.8, ex + pr * 2, ey - pr * 3.2 - (tipo === 'serio' ? s * pr * .5 : 0)); c.lineWidth = r * .03; c.stroke();
    }
    c.beginPath(); const my = y + r * .42;
    if (tipo === 'pillo') { c.moveTo(x - r * .14 + lx, my); c.quadraticCurveTo(x + lx, my + r * .07, x + r * .18 + lx, my - r * .05); }
    else { c.moveTo(x - r * .12 + lx, my); c.lineTo(x + r * .12 + lx, my + (tipo === 'serio' ? r * .02 : -r * .02)); }
    c.lineWidth = r * .04; c.stroke();
  }
  function dibujar(c, x, y, s, cfg) {
    const o = typeof cfg === 'string' ? ROPA[cfg] : cfg, t = o.t || 0, mira = o.mira || 0;
    c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s);
    const lw = 5.5, hipY = -92, bodyH = 96, bodyW = 46, headR = 52, headY = hipY - bodyH - headR * .62;
    // sombra
    c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(0, 2, 46, 9, 0, 0, 7); c.fill();
    // piernas (palo) + zapatos
    const paso = Math.sin(t * 8) * (o.anda ? 14 : 0);
    for (const sx of [-1, 1]) { const fx = sx * 14 + sx * paso; line(c, [[sx * 10, hipY + 6], [fx, -4]], lw); ell(c, fx + 7, -3, 11, 5.5, o.pantalon ? '#3a3a40' : '#5b3a1e', INK, 2.5); }
    // brazo de atrás
    const bz = o.brazo ?? .5;
    line(c, [[-bodyW * .72, hipY - bodyH * .7], [-bodyW * 1.25, hipY - bodyH * .32], [-bodyW * 1.2, hipY - bodyH * .05]], lw);
    ell(c, -bodyW * 1.2, hipY - bodyH * .05, 7, 7, SKIN, INK, 2.5);
    if (o.prop2) PROPS[o.prop2](c, -bodyW * 1.25, hipY - bodyH * .2);
    // cuerpo de judía con la ropa
    const by = hipY - bodyH / 2;
    if (o.capucha) ell(c, 0, by - bodyH * .42, bodyW * .95, 22, o.capucha);
    ell(c, 0, by, bodyW, bodyH / 2, o.cuerpo); shade(c, 0, by, bodyW, bodyH / 2);
    if (o.franja) { c.save(); c.beginPath(); c.ellipse(0, by, bodyW, bodyH / 2, 0, 0, 7); c.clip(); c.fillStyle = o.franja; c.beginPath(); c.moveTo(-bodyW, by - bodyH * .2); c.lineTo(bodyW * .2, by - bodyH * .6); c.lineTo(bodyW * .45, by - bodyH * .5); c.lineTo(-bodyW, by + bodyH * .05); c.fill(); c.restore(); ell(c, 0, by, bodyW, bodyH / 2, null); }
    if (o.cinto) { c.save(); c.beginPath(); c.ellipse(0, by, bodyW, bodyH / 2, 0, 0, 7); c.clip(); c.fillStyle = o.cinto; c.fillRect(-bodyW, by + bodyH * .12, bodyW * 2, 9); c.restore(); }
    if (o.gafas === true && o.prop === 'libro') { /* chaleco del guía: bolsillo */ c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(8, by - 4, 18, 14); }
    // cuello de la ropa (como el de la referencia)
    c.fillStyle = o.cuello; c.beginPath(); c.moveTo(-17, by - bodyH * .47); c.lineTo(0, by - bodyH * .2); c.lineTo(17, by - bodyH * .47); c.closePath(); c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
    // brazo de delante
    const ang = -.3 - bz * 1.3, ax = bodyW * .72, ay = hipY - bodyH * .7, ex = ax + Math.cos(ang + 1.2) * 38, ey = ay + Math.sin(ang + 1.2) * 38;
    const hx = ex + Math.cos(ang) * 34 + 10, hy = ey - Math.sin(-ang) * 34;
    line(c, [[ax, ay], [ex, ey], [hx, hy]], lw);
    // los objetos que se sujetan por un lado (libro, pergamino, bloque) van a un lado de la mano; las herramientas, en ella
    const lado = { libro: 30, pergamino: 28, bloque: 40 }[o.prop] || 0;
    if (o.prop && PROPS[o.prop]) PROPS[o.prop](c, hx + lado, hy + (lado ? 8 : 0), .5 - bz * .4);
    ell(c, hx, hy, 7, 7, SKIN, INK, 2.5);
    // cabeza grande
    ell(c, 0, headY, headR, headR * .98, SKIN, INK, 3.2); shade(c, 0, headY, headR, headR);
    if (o.pelo === 'corto') { c.fillStyle = '#3b2a1e'; c.beginPath(); c.ellipse(0, headY - headR * .62, headR * .82, headR * .42, 0, Math.PI, 0); c.fill(); }
    if (o.pelo === 'calvo') { c.fillStyle = '#8a8580'; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * headR * .9, headY - headR * .05, headR * .16, headR * .3, sx * .2, 0, 7); c.fill(); } }
    if (o.pelo === 'despeinado') { c.fillStyle = '#4a3320'; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 12 - 10, headY - headR * .7); c.lineTo(i * 12 + 4, headY - headR * 1.22 + Math.abs(i) * 4); c.lineTo(i * 12 + 12, headY - headR * .7); c.fill(); } }
    if (o.pelo === 'lado') { c.fillStyle = '#3b2a1e'; c.beginPath(); c.moveTo(-headR * .95, headY - headR * .1); c.quadraticCurveTo(-headR * .6, headY - headR * 1.25, headR * .5, headY - headR * .98); c.quadraticCurveTo(headR, headY - headR * .7, headR * .95, headY - headR * .3); c.quadraticCurveTo(0, headY - headR * .7, -headR * .95, headY - headR * .1); c.fill(); }
    if (o.cinta) { c.save(); c.beginPath(); c.arc(0, headY, headR, 0, 7); c.clip(); c.fillStyle = o.cinta; c.fillRect(-headR, headY - headR * .5, headR * 2, 10); c.restore(); }
    if (o.laurel) { c.fillStyle = '#5f8a3a'; for (let i = 0; i < 9; i++) { const a = Math.PI + .25 + i * (Math.PI - .5) / 8; c.beginPath(); c.ellipse(Math.cos(a) * headR * .95, headY + Math.sin(a) * headR * .95, 11, 5, a + Math.PI / 2, 0, 7); c.fill(); } }
    if (o.casco) { c.fillStyle = '#b7bcc2'; c.beginPath(); c.arc(0, headY - 4, headR + 3, Math.PI * 1.05, Math.PI * 1.95); c.lineTo(headR * .6, headY - headR * .15); c.lineTo(-headR * .6, headY - headR * .15); c.closePath(); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#9b2a22'; c.beginPath(); c.ellipse(0, headY - headR * 1.12, 10, 26, 0, 0, 7); c.fill(); c.stroke(); }
    cara(c, 0, headY + (o.casco ? 6 : 0), headR, o.cara || 'listo', mira);
    if (o.gafas) { c.lineWidth = 3; c.strokeStyle = INK; for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * headR * .36 + mira * 4, headY - headR * .05, 13, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(-headR * .36 + 13, headY - headR * .05); c.lineTo(headR * .36 - 13, headY - headR * .05); c.stroke(); }
    c.restore();
  }
  G.Stickman = { dibujar, ROPA, PROPS };
})(typeof window !== 'undefined' ? window : globalThis);
