// Personajes stickman del canal (Canvas 2D), estilo de la referencia del usuario:
// cabeza redonda grande, ojos de punto con párpado caído, cuerpo de judía = la ropa, brazos y piernas de palo.
// Se dibujan encima del fondo. Tienen EXPRESIONES (CARAS) y ACCIONES que interactúan con el entorno (ACCIONES).
//
//   Stickman.dibujar(ctx, x, y, s, pose)        x,y = pies en pantalla; s = escala (1 ≈ 300 px de alto)
//   Stickman.accion('martillar', t, extra)      → pose parcial + eventos (golpes) para un instante t
//   Stickman.nuevo({ cuerpo, pelo, ... })      → personaje nuevo (cada guion crea los suyos; no se reutilizan)
//
// Coordenadas locales: pies en (0,0), arriba es y negativa, mirando a la derecha (dir: -1 para la izquierda).
(function (G) {
  const INK = '#2a2622', SKIN = '#f6efe4';
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  function line(c, pts, w) { c.beginPath(); c.moveTo(...pts[0]); for (const p of pts.slice(1)) c.lineTo(...p); c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke(); }
  function ell(c, x, y, rx, ry, fill, stroke = INK, w = 3, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.lineWidth = w; c.strokeStyle = stroke; c.stroke(); } }
  function shade(c, x, y, rx, ry) { const g = c.createRadialGradient(x - rx * .4, y - ry * .5, rx * .1, x, y, Math.max(rx, ry) * 1.1); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(.6, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.18)'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); }
  // brazo de 2 huesos que llega a un punto (codo hacia abajo/fuera según 'codo')
  function ik(sx, sy, tx, ty, a, b, codo) {
    const dx = tx - sx, dy = ty - sy; let d = Math.hypot(dx, dy); d = clamp(d, Math.abs(a - b) + .5, a + b - .5);
    const base = Math.atan2(dy, dx), ang = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1)), e = base + codo * ang;
    return { ex: sx + Math.cos(e) * a, ey: sy + Math.sin(e) * a, hx: sx + Math.cos(base) * d, hy: sy + Math.sin(base) * d };
  }

  // ---------- objetos ----------
  const PROPS = {
    martillo(c, x, y, a) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#8a5a2b'; c.fillRect(-3, -50, 6, 58); c.fillStyle = '#6f6f72'; c.fillRect(-15, -60, 30, 15); c.lineWidth = 2; c.strokeStyle = INK; c.strokeRect(-15, -60, 30, 15); c.restore(); },
    cincel(c, x, y, a) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#8b9096'; c.fillRect(-3, -6, 6, 40); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(-3, -6, 6, 40); c.restore(); },
    pergamino(c, x, y) { c.fillStyle = '#efe0b8'; c.fillRect(x - 22, y - 30, 44, 50); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(x - 22, y - 30, 44, 50); ell(c, x, y - 30, 24, 5, '#e2cf9e', INK, 2); ell(c, x, y + 20, 24, 5, '#e2cf9e', INK, 2); c.strokeStyle = '#8a6d3b'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(x, y - 6, 6 + i * 4, Math.PI, 0); c.stroke(); } },
    libro(c, x, y) { c.fillStyle = '#3b2a20'; c.fillRect(x - 24, y - 30, 48, 58); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(x - 24, y - 30, 48, 58); c.fillStyle = '#d9b44a'; c.font = '900 11px Inter'; c.textAlign = 'center'; c.fillText('LEDGER', x, y); c.fillRect(x - 16, y + 8, 32, 2); },
    espada(c, x, y, a) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#c9cdd2'; c.beginPath(); c.moveTo(-4, 0); c.lineTo(4, 0); c.lineTo(3, -62); c.lineTo(0, -70); c.lineTo(-3, -62); c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); c.fillStyle = '#a07a2c'; c.fillRect(-12, -2, 24, 6); c.fillRect(-3, 4, 6, 12); c.restore(); },
    escudo(c, x, y) { c.fillStyle = '#9b2a22'; c.beginPath(); c.roundRect(x - 26, y - 44, 52, 88, 10); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); ell(c, x, y, 9, 9, '#d9b44a', INK, 2); },
    bloque(c, x, y, a = 0, w = 76, h = 44) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#e8e0cf'; c.fillRect(-w / 2, -h / 2, w, h); c.strokeStyle = INK; c.lineWidth = 2.5; c.strokeRect(-w / 2, -h / 2, w, h); c.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 9; i++) c.fillRect(-w / 2 + 4 + (i * 37) % (w - 8), -h / 2 + 4 + (i * 23) % (h - 8), 3, 3); c.restore(); },
    // --- objetos de época ---
    baculo(c, x, y, a = 0) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#c9a23a'; c.fillRect(-3, -120, 6, 170); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(-3, -120, 6, 170);
      c.lineWidth = 7; c.strokeStyle = '#c9a23a'; c.beginPath(); c.arc(12, -122, 14, Math.PI, Math.PI * 2.6); c.stroke(); c.lineWidth = 2; c.strokeStyle = INK; c.beginPath(); c.arc(12, -122, 18, Math.PI, Math.PI * 2.6); c.stroke(); c.restore(); },
    antorcha(c, x, y, a = 0, t = 0) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#6b4a2b'; c.fillRect(-4, -10, 8, 60); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(-4, -10, 8, 60);
      const f = 1 + .15 * Math.sin((t || performance.now() / 1000) * 23);
      const g = c.createRadialGradient(0, -24, 2, 0, -24, 70); g.addColorStop(0, 'rgba(255,190,80,.45)'); g.addColorStop(1, 'rgba(255,150,50,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, -24, 70, 0, 7); c.fill();
      c.fillStyle = '#ff8a2a'; c.beginPath(); c.moveTo(-10, -10); c.quadraticCurveTo(-12, -30 * f, 0, -48 * f); c.quadraticCurveTo(12, -30 * f, 10, -10); c.fill();
      c.fillStyle = '#ffd35a'; c.beginPath(); c.moveTo(-5, -10); c.quadraticCurveTo(-6, -24 * f, 0, -34 * f); c.quadraticCurveTo(6, -24 * f, 5, -10); c.fill(); c.restore(); },
    bandera(c, x, y, a = 0, t = 0) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#6b4a2b'; c.fillRect(-3, -130, 6, 150);
      const col = ['#2a4a9b', '#f4f1ea', '#c8282d'], w = 28; for (let i = 0; i < 3; i++) { c.fillStyle = col[i]; c.beginPath(); const x0 = 3 + i * w, o = k => Math.sin(t * 6 + (x0 + k) * .06) * 5;
        c.moveTo(x0, -128 + o(0)); c.lineTo(x0 + w, -128 + o(w)); c.lineTo(x0 + w, -78 + o(w)); c.lineTo(x0, -78 + o(0)); c.fill(); } c.restore(); },
    manguera(c, x, y, a = 0) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#c9cdd2'; c.fillRect(-6, -14, 30, 12); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(-6, -14, 30, 12);
      c.strokeStyle = '#b8322a'; c.lineWidth = 9; c.beginPath(); c.moveTo(-6, -8); c.quadraticCurveTo(-40, 20, -30, 90); c.stroke(); c.restore(); },
    cuerda(c, x, y, a = 0) { c.save(); c.translate(x, y); c.rotate(a); c.strokeStyle = '#b39a6a'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 14, 0, 7); c.stroke(); c.restore(); },
  };

  // ---------- caras: expresiones ----------
  // caida = párpado (0 abierto … 1 cerrado), ceja = ángulo (+ enfadado, - preocupado/triste), alto = cejas subidas
  const CARAS = {
    neutral:   { caida: .45, ceja: 0,   boca: 'linea' },
    listo:     { caida: .45, ceja: 0,   boca: 'linea' },
    serio:     { caida: .55, ceja: .35, boca: 'linea' },
    contento:  { caida: .3,  ceja: -.1, boca: 'sonrisa' },
    pillo:     { caida: .7,  ceja: 0,   boca: 'pillo' },
    orgulloso: { caida: .6,  ceja: -.1, boca: 'pillo' },
    cansado:   { caida: .78, ceja: -.55, boca: 'jadeo', sudor: 3 },
    esfuerzo:  { caida: .7,  ceja: .7,  boca: 'dientes', sudor: 2 },
    enfadado:  { caida: .5,  ceja: .95, boca: 'mueca' },
    sorpresa:  { caida: 0,   ceja: -.25, alto: 1, ojos: 'grandes', boca: 'O' },
    miedo:     { caida: 0,   ceja: -.7, alto: .7, ojos: 'grandes', boca: 'ondulada', sudor: 2 },
    triste:    { caida: .6,  ceja: -.8, boca: 'triste' },
    alivio:    { caida: .85, ceja: -.3, boca: 'sonrisa' },
    muerto:    { caida: 0,   ceja: 0,   ojos: 'x', boca: 'lengua' },
    feliz:     { caida: .15, ceja: -.2, boca: 'sonrisa' },
  };
  function cara(c, x, y, r, nombre, mira, parpadeo, t, habla = 0) {
    const e = CARAS[nombre] || CARAS.neutral, ey = y - r * .05, dx = r * .36, pr = r * .085, lx = mira * r * .08;
    c.strokeStyle = INK; c.lineCap = 'round';
    for (const s of [-1, 1]) {
      const ex = x + s * dx + lx;
      if (parpadeo > .5) { c.beginPath(); c.moveTo(ex - pr * 1.6, ey); c.lineTo(ex + pr * 1.6, ey); c.lineWidth = r * .045; c.stroke(); }
      else if (e.ojos === 'x') { c.lineWidth = r * .05; c.beginPath(); c.moveTo(ex - pr * 1.5, ey - pr * 1.5); c.lineTo(ex + pr * 1.5, ey + pr * 1.5); c.moveTo(ex + pr * 1.5, ey - pr * 1.5); c.lineTo(ex - pr * 1.5, ey + pr * 1.5); c.stroke(); continue; }
      else if (e.ojos === 'grandes') { ell(c, ex, ey, pr * 2, pr * 2.3, '#fff', INK, r * .03); ell(c, ex + lx * .3, ey, pr * .9, pr, INK, null); }
      else {
        ell(c, ex, ey, pr, pr * 1.15, INK, null);
        const yl = ey - pr * (1.6 - e.caida * 2.2);  // párpado caído: tapa la parte de arriba del ojo
        c.save(); c.beginPath(); c.rect(ex - pr * 2.4, yl - pr * 4, pr * 4.8, pr * 4); c.clip(); ell(c, ex, ey, pr * 1.05, pr * 1.2, SKIN, null); c.restore();
        c.beginPath(); c.moveTo(ex - pr * 2.1, yl); c.lineTo(ex + pr * 2.1, yl - (nombre === 'pillo' ? s * pr * .6 : 0)); c.lineWidth = r * .045; c.stroke();
      }
      // ceja: + = el extremo de dentro baja (enfado); - = sube (preocupación)
      const by = ey - pr * (3.3 + (e.alto || 0) * 1.4), inn = e.ceja * pr * 1.3;
      c.beginPath(); c.moveTo(ex - s * pr * 2, by - inn * .2); c.quadraticCurveTo(ex, by - pr * .5, ex + s * pr * 2, by + inn); c.lineWidth = r * .035; c.stroke();
    }
    const my = y + r * .42, mx = x + lx; c.lineWidth = r * .04; c.beginPath();
    if (habla > .06) { // hablando: la boca se abre al ritmo de la voz
      ell(c, mx, my + r * .02, r * (.1 + habla * .05), r * (.03 + habla * .12), '#5a2a2a', INK, r * .03);
      c.fillStyle = '#d9776f'; c.beginPath(); c.ellipse(mx, my + r * (.03 + habla * .08), r * .06, r * .025 * (1 + habla), 0, 0, 7); c.fill();
    } else
    switch (e.boca) {
      case 'sonrisa': c.moveTo(mx - r * .17, my - r * .03); c.quadraticCurveTo(mx, my + r * .14, mx + r * .17, my - r * .03); c.stroke(); break;
      case 'pillo': c.moveTo(mx - r * .14, my); c.quadraticCurveTo(mx, my + r * .07, mx + r * .18, my - r * .05); c.stroke(); break;
      case 'triste': c.moveTo(mx - r * .14, my + r * .05); c.quadraticCurveTo(mx, my - r * .07, mx + r * .14, my + r * .05); c.stroke(); break;
      case 'mueca': c.moveTo(mx - r * .15, my + r * .03); c.lineTo(mx + r * .15, my - r * .01); c.stroke(); break;
      case 'lengua': c.moveTo(mx - r * .16, my); c.lineTo(mx + r * .16, my); c.stroke(); c.fillStyle = '#e0707a'; c.beginPath(); c.ellipse(mx + r * .06, my + r * .07, r * .06, r * .08, 0, 0, Math.PI * 2); c.fill(); c.lineWidth = r * .025; c.stroke(); break;
      case 'O': ell(c, mx, my + r * .02, r * .08, r * .11, '#5a2a2a', INK, r * .03); break;
      case 'jadeo': { const o = .05 + .03 * Math.sin(t * 9); ell(c, mx, my + r * .02, r * .09, r * o, '#5a2a2a', INK, r * .03); break; }
      case 'dientes': c.fillStyle = '#fff'; c.beginPath(); c.roundRect(mx - r * .16, my - r * .05, r * .32, r * .11, r * .03); c.fill(); c.stroke(); c.beginPath(); c.moveTo(mx - r * .16, my); c.lineTo(mx + r * .16, my); c.lineWidth = r * .02; c.stroke(); break;
      case 'ondulada': c.moveTo(mx - r * .16, my); for (let i = 1; i <= 4; i++) c.lineTo(mx - r * .16 + i * r * .08, my + (i % 2 ? -1 : 1) * r * .03); c.stroke(); break;
      default: c.moveTo(mx - r * .12, my); c.lineTo(mx + r * .12, my); c.stroke();
    }
    // gotas de sudor (caen y se repiten)
    const n = e.sudor || 0;
    for (let i = 0; i < n; i++) { const k = (t * .9 + i / n) % 1, sx = (i % 2 ? 1 : -1) * r * (.75 + .1 * i), sy = y - r * .55 + k * r * .9;
      c.globalAlpha = 1 - k * .7; c.fillStyle = '#8fd3ff'; c.beginPath(); c.moveTo(sx, sy - r * .14); c.quadraticCurveTo(sx + r * .08, sy, sx, sy + r * .05); c.quadraticCurveTo(sx - r * .08, sy, sx, sy - r * .14); c.fill(); c.lineWidth = 1.5; c.stroke(); c.globalAlpha = 1; }
  }

  // ---------- reparto base (ejemplos; cada guion crea personajes NUEVOS con nuevo()) ----------
  const ROPA = {
    obrero:     { cuerpo: '#b07a45', cuello: '#8c5c30', cinto: '#5b3a1e', pelo: 'corto', cinta: '#c2412d', prop: 'martillo' },
    arquitecto: { cuerpo: '#f3f0e8', cuello: '#e6e0d2', franja: '#9b2a22', pelo: 'calvo', prop: 'pergamino' },
    emperador:  { cuerpo: '#5b2a6e', cuello: '#d9b44a', franja: '#d9b44a', pelo: 'corto', laurel: true },
    gladiador:  { cuerpo: '#8f2b22', cuello: '#c9cdd2', cinto: '#a07a2c', casco: true, prop: 'espada', propT: 'escudo' },
    cantero:    { cuerpo: '#6d7a5a', cuello: '#55603f', cinto: '#3d2a1a', pelo: 'despeinado', capucha: '#5a4632' },
    guia:       { cuerpo: '#d9a520', cuello: '#b8861a', pelo: 'lado', gafas: true, prop: 'libro', pantalon: true },
  };
  const nuevo = o => ({ cuerpo: '#888', cuello: '#666', ...o });

  // ---------- dibujo ----------
  function dibujar(c, x, y, s, P) {
    const o = typeof P === 'string' ? ROPA[P] : P, t = o.t || 0, mira = o.mira || 0, dir = o.dir || 1;
    c.save(); c.translate(x, y - (o.salto || 0) * s); c.scale(s * dir, s);
    const lw = 5.5, bodyH = 96, bodyW = 46, headR = 52, agacha = o.agacha || 0;
    const anda = o.anda != null, fase = anda ? o.anda * 7 : 0, bob = anda ? Math.abs(Math.sin(fase)) * 5 : Math.sin(t * 2.2) * 1.2;
    const hipY = -92 + agacha * 28 - bob, by = hipY - bodyH / 2, headY = hipY - bodyH - headR * .62 + (o.respira ? Math.sin(t * 2.2) * 1.5 : 0);
    // sombra
    c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(0, 2, 46, 9, 0, 0, 7); c.fill();
    // piernas: palo con rodilla (se dobla al agacharse o al andar) + zapatos
    for (const sx of [-1, 1]) {
      const sw = anda ? Math.sin(fase + (sx > 0 ? 0 : Math.PI)) * 18 : 0, lift = anda ? Math.max(0, Math.cos(fase + (sx > 0 ? 0 : Math.PI))) * 9 : 0;
      const fx = sx * 13 + sw, fy = -4 - lift, kx = (sx * 11 + fx) / 2 + 10 * agacha + (anda ? 4 : 0), ky = (hipY + 6 + fy) / 2;
      line(c, [[sx * 10, hipY + 6], [kx, ky], [fx, fy]], lw); ell(c, fx + 7, fy + 1, 11, 5.5, o.pantalon ? '#3a3a40' : '#5b3a1e', INK, 2.5);
    }
    // el tronco (cuerpo, brazos, cabeza) gira alrededor de la cadera
    const inc = o.inclina || 0; c.translate(0, hipY); c.rotate(inc); c.translate(0, -hipY);
    const local = p => { if (!p) return null; const dx = p[0], dy = p[1] - hipY, cs = Math.cos(-inc), sn = Math.sin(-inc); return [dx * cs - dy * sn, hipY + dx * sn + dy * cs]; };
    const shY = hipY - bodyH * .7, shF = [bodyW * .72, shY], shB = [-bodyW * .72, shY];
    const mF = local(o.manoD) || [bodyW * 1.15, hipY - bodyH * .05], mB = local(o.manoT) || [-bodyW * 1.2, hipY - bodyH * .05];
    const brazo = (sh, m, codo) => ik(sh[0], sh[1], m[0], m[1], 40, 38, codo);
    const aB = brazo(shB, mB, o.codoT ?? -1), aF = brazo(shF, mF, o.codoD ?? 1);
    // brazo de atrás
    line(c, [shB, [aB.ex, aB.ey], [aB.hx, aB.hy]], lw); ell(c, aB.hx, aB.hy, 7, 7, SKIN, INK, 2.5);
    if (o.propT) PROPS[o.propT](c, aB.hx - 5, aB.hy - 10, o.propTAng || 0, t);
    // cuerpo de judía = ropa
    if (o.capucha) ell(c, 0, by - bodyH * .42, bodyW * .95, 22, o.capucha);
    ell(c, 0, by, bodyW, bodyH / 2, o.cuerpo); shade(c, 0, by, bodyW, bodyH / 2);
    const clipBody = f => { c.save(); c.beginPath(); c.ellipse(0, by, bodyW, bodyH / 2, 0, 0, 7); c.clip(); f(); c.restore(); };
    if (o.franja) { clipBody(() => { c.fillStyle = o.franja; c.beginPath(); c.moveTo(-bodyW, by - bodyH * .2); c.lineTo(bodyW * .2, by - bodyH * .6); c.lineTo(bodyW * .45, by - bodyH * .5); c.lineTo(-bodyW, by + bodyH * .05); c.fill(); }); ell(c, 0, by, bodyW, bodyH / 2, null); }
    if (o.cinto) clipBody(() => { c.fillStyle = o.cinto; c.fillRect(-bodyW, by + bodyH * .12, bodyW * 2, 9); });
    if (o.manchas) clipBody(() => { c.fillStyle = 'rgba(70,45,20,.25)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(-30 + rnd(i) * 60, by - 30 + rnd(i + 5) * 60, 4 + rnd(i + 9) * 6, 0, 7); c.fill(); } });
    c.fillStyle = o.cuello; c.beginPath(); c.moveTo(-17, by - bodyH * .47); c.lineTo(0, by - bodyH * .2); c.lineTo(17, by - bodyH * .47); c.closePath(); c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
    // brazo de delante + objeto; la carga con las dos manos va delante del pecho, entre las manos
    line(c, [shF, [aF.ex, aF.ey], [aF.hx, aF.hy]], lw);
    if (o.carga) PROPS[o.carga](c, (aF.hx + aB.hx) / 2 + 6, (aF.hy + aB.hy) / 2 - 10, 0, 84, 50);
    const lado = { libro: 30, pergamino: 28 }[o.prop] || 0;
    if (o.prop && PROPS[o.prop]) PROPS[o.prop](c, aF.hx + lado, aF.hy + (lado ? 8 : 0), o.propAng ?? .2, t);
    ell(c, aF.hx, aF.hy, 7, 7, SKIN, INK, 2.5);
    // cabeza
    c.save(); c.translate(0, headY); c.rotate(o.cabeza || 0); c.translate(0, -headY);
    ell(c, 0, headY, headR, headR * .98, SKIN, INK, 3.2); shade(c, 0, headY, headR, headR);
    if (o.pelo === 'corto') { c.fillStyle = o.colorPelo || '#3b2a1e'; c.beginPath(); c.ellipse(0, headY - headR * .62, headR * .82, headR * .42, 0, Math.PI, 0); c.fill(); }
    if (o.pelo === 'calvo') { c.fillStyle = '#8a8580'; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * headR * .9, headY - headR * .05, headR * .16, headR * .3, sx * .2, 0, 7); c.fill(); } }
    if (o.pelo === 'despeinado') { c.fillStyle = o.colorPelo || '#4a3320'; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 12 - 10, headY - headR * .7); c.lineTo(i * 12 + 4, headY - headR * 1.22 + Math.abs(i) * 4); c.lineTo(i * 12 + 12, headY - headR * .7); c.fill(); } }
    if (o.pelo === 'lado') { c.fillStyle = o.colorPelo || '#3b2a1e'; c.beginPath(); c.moveTo(-headR * .95, headY - headR * .1); c.quadraticCurveTo(-headR * .6, headY - headR * 1.25, headR * .5, headY - headR * .98); c.quadraticCurveTo(headR, headY - headR * .7, headR * .95, headY - headR * .3); c.quadraticCurveTo(0, headY - headR * .7, -headR * .95, headY - headR * .1); c.fill(); }
    if (o.pelo === 'mono') { c.fillStyle = o.colorPelo || '#6b3e1f'; c.beginPath(); c.ellipse(0, headY - headR * .62, headR * .85, headR * .45, 0, Math.PI, 0); c.fill(); ell(c, -headR * .55, headY - headR * .95, headR * .28, headR * .26, o.colorPelo || '#6b3e1f', null); }
    if (o.barba) { c.fillStyle = o.barba; c.beginPath(); c.ellipse(0, headY + headR * .55, headR * .62, headR * .38, 0, 0, Math.PI); c.fill(); }
    if (o.cinta) { c.save(); c.beginPath(); c.arc(0, headY, headR, 0, 7); c.clip(); c.fillStyle = o.cinta; c.fillRect(-headR, headY - headR * .5, headR * 2, 10); c.restore(); }
    if (o.laurel) { c.fillStyle = '#5f8a3a'; for (let i = 0; i < 9; i++) { const a = Math.PI + .25 + i * (Math.PI - .5) / 8; c.beginPath(); c.ellipse(Math.cos(a) * headR * .95, headY + Math.sin(a) * headR * .95, 11, 5, a + Math.PI / 2, 0, 7); c.fill(); } }
    if (o.casco) { c.fillStyle = '#b7bcc2'; c.beginPath(); c.arc(0, headY - 4, headR + 3, Math.PI * 1.05, Math.PI * 1.95); c.lineTo(headR * .6, headY - headR * .15); c.lineTo(-headR * .6, headY - headR * .15); c.closePath(); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#9b2a22'; c.beginPath(); c.ellipse(0, headY - headR * 1.12, 10, 26, 0, 0, 7); c.fill(); c.stroke(); }
    if (o.gorro) { c.fillStyle = o.gorro; c.beginPath(); c.ellipse(0, headY - headR * .7, headR * .95, headR * .5, 0, Math.PI, 0); c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); }
    if (o.mitra) { c.fillStyle = o.mitra; c.beginPath(); c.moveTo(-headR * .62, headY - headR * .62); c.lineTo(-headR * .5, headY - headR * 1.5); c.lineTo(0, headY - headR * 1.95); c.lineTo(headR * .5, headY - headR * 1.5); c.lineTo(headR * .62, headY - headR * .62); c.closePath(); c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
      c.fillStyle = '#d9b44a'; c.fillRect(-4, headY - headR * 1.8, 8, headR * 1.15); c.fillRect(-headR * .58, headY - headR * .78, headR * 1.16, 8); }
    if (o.frigio) { c.fillStyle = o.frigio; c.beginPath(); c.moveTo(-headR * .95, headY - headR * .35); c.quadraticCurveTo(-headR * .9, headY - headR * 1.35, headR * .1, headY - headR * 1.25); c.quadraticCurveTo(headR * .9, headY - headR * 1.2, headR * .7, headY - headR * .7);
      c.quadraticCurveTo(headR * .5, headY - headR * .95, headR * .2, headY - headR * .85); c.quadraticCurveTo(headR * .95, headY - headR * .6, headR * .95, headY - headR * .35); c.closePath(); c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
      if (o.escarapela !== false) { for (const [r, col] of [[13, '#2a4a9b'], [9, '#f4f1ea'], [5, '#c8282d']]) { c.fillStyle = col; c.beginPath(); c.arc(-headR * .55, headY - headR * .62, r, 0, 7); c.fill(); } } }
    if (o.bombero) { c.fillStyle = '#d7dbe0'; c.beginPath(); c.arc(0, headY - 6, headR + 5, Math.PI * 1.02, Math.PI * 1.98); c.lineTo(headR + 5, headY - headR * .1); c.lineTo(-headR - 5, headY - headR * .1); c.closePath(); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
      c.fillStyle = 'rgba(240,200,90,.55)'; c.beginPath(); c.ellipse(0, headY - headR * .02, headR * .85, headR * .28, 0, 0, Math.PI); c.fill(); c.fillStyle = '#b8322a'; c.fillRect(-5, headY - headR - 8, 10, headR * .8); }
    if (o.chistera) { c.fillStyle = '#1e1c22'; c.fillRect(-headR * .62, headY - headR * 1.75, headR * 1.24, headR * 1.05); c.fillRect(-headR * .95, headY - headR * .78, headR * 1.9, 10); c.fillStyle = '#6b2a2a'; c.fillRect(-headR * .62, headY - headR * .98, headR * 1.24, 9); }
    if (o.nemes) { const col = typeof o.nemes === 'string' ? o.nemes : '#2a4a9b'; // tocado de faraón: paño a rayas que cae a los lados
      c.fillStyle = '#d9b44a'; c.beginPath(); c.moveTo(-headR * 1.02, headY - headR * .15); c.quadraticCurveTo(-headR * 1.05, headY - headR * 1.2, 0, headY - headR * 1.22); c.quadraticCurveTo(headR * 1.05, headY - headR * 1.2, headR * 1.02, headY - headR * .15);
      c.lineTo(headR * 1.25, headY + headR * 1.05); c.lineTo(headR * .72, headY + headR * 1.05); c.lineTo(headR * .78, headY - headR * .42); c.lineTo(-headR * .78, headY - headR * .42); c.lineTo(-headR * .72, headY + headR * 1.05); c.lineTo(-headR * 1.25, headY + headR * 1.05); c.closePath(); c.fill();
      c.save(); c.clip(); c.fillStyle = col; for (let k = -6; k <= 8; k++) c.fillRect(-headR * 1.4, headY - headR * 1.3 + k * headR * .19, headR * 2.8, headR * .09); c.restore();
      c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#d9b44a'; c.fillRect(-headR * .8, headY - headR * .5, headR * 1.6, headR * .14); c.strokeRect(-headR * .8, headY - headR * .5, headR * 1.6, headR * .14);
      c.fillStyle = '#d9b44a'; c.beginPath(); c.moveTo(0, headY - headR * .5); c.quadraticCurveTo(headR * .12, headY - headR * .85, 0, headY - headR * 1.0); c.quadraticCurveTo(-headR * .1, headY - headR * .8, 0, headY - headR * .5); c.fill(); c.stroke(); } // la cobra (ureo)
    if (o.turbante) { c.fillStyle = o.turbante; c.beginPath(); c.ellipse(0, headY - headR * .62, headR * 1.02, headR * .6, 0, Math.PI, 0); c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
      c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 4; for (let k = 0; k < 3; k++) { c.beginPath(); c.ellipse(0, headY - headR * (.68 + k * .17), headR * (.98 - k * .12), headR * .16, -.12, Math.PI, 0); c.stroke(); } }
    if (o.gorra) { c.fillStyle = o.gorra; c.beginPath(); c.ellipse(0, headY - headR * .6, headR * .92, headR * .48, 0, Math.PI, 0); c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.ellipse(headR * .75, headY - headR * .6, headR * .55, headR * .12, 0, 0, 7); c.fill(); c.stroke(); }
    if (o.cofia) { c.fillStyle = o.cofia; c.beginPath(); c.ellipse(0, headY - headR * .35, headR * 1.05, headR * .78, 0, Math.PI, 0); c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); }
    if (o.bob) { const col = typeof o.bob === 'string' ? o.bob : '#d9322b';
      c.fillStyle = col; c.beginPath(); c.moveTo(-headR * .98, headY - headR * .42); c.quadraticCurveTo(-headR * .95, headY - headR * 1.32, 0, headY - headR * 1.36); c.quadraticCurveTo(headR * .95, headY - headR * 1.32, headR * .98, headY - headR * .42); c.closePath(); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
      c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 3; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * headR * .24, headY - headR * .5); c.lineTo(i * headR * .2, headY - headR * 1.2); c.stroke(); }
      c.fillStyle = '#f4efe2'; c.beginPath(); c.roundRect(-headR * 1.02, headY - headR * .6, headR * 2.04, headR * .26, 8); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
      c.fillStyle = '#f4efe2'; c.beginPath(); c.arc(headR * .1, headY - headR * 1.42, headR * .2, 0, 7); c.fill(); c.stroke(); }
    const parp = o.parpadeo ?? ((t % 3.3) > 3.18 ? 1 : 0);
    cara(c, 0, headY + (o.casco ? 6 : 0), headR, o.cara || 'neutral', mira, parp, t, o.habla || 0);
    if (o.gafas) { c.lineWidth = 3; c.strokeStyle = INK; for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * headR * .36 + mira * 4, headY - headR * .05, 13, 0, 7); c.stroke(); } }
    c.restore();
    c.restore();
  }

  // ---------- acciones (interacción con el entorno) ----------
  // Cada una devuelve una pose parcial para el instante t (segundos desde que empieza) y, si toca, eventos.
  // Los puntos de las manos están en coordenadas de los pies (x hacia donde mira).
  const ACCIONES = {
    quieto: t => ({ respira: true }),
    // golpe con martillo sobre algo que está delante a la altura 'h' (por defecto un bloque en el suelo)
    martillar(t, x = {}) {
      const P = x.ritmo || .6, p = (t % P) / P, h = x.h ?? -70, d = x.d ?? 92;
      const sube = p < .65 ? ease(p / .65) : 1 - Math.pow((p - .65) / .35, 2); // sube despacio, baja de golpe
      const mano = [lerp(d - 8, 78, sube), lerp(h - 6, -232, sube)];
      return { manoD: mano, manoT: [d - 30, h + 8], propT: 'cincel', propTAng: -.15, prop: 'martillo', propAng: lerp(1.25, -.5, sube),
        inclina: lerp(.28, .05, sube), cara: x.cara || 'esfuerzo', mira: .6, cabeza: .12, agacha: .25,
        golpe: Math.floor(t / P) !== Math.floor((t - 1 / 30) / P) && t > .1 };
    },
    // se quita el sudor de la frente con el antebrazo (dur ≈ 1.6 s) y resopla
    limpiarSudor(t) {
      const k = t / 1.6, ida = ease(clamp(k / .35)), barre = ease(clamp((k - .35) / .4)), vuelve = ease(clamp((k - .8) / .2));
      const frente = [lerp(-28, 34, barre), -262];
      const mano = [lerp(lerp(50, frente[0], ida), 50, vuelve), lerp(lerp(-90, frente[1], ida), -90, vuelve)];
      return { manoD: mano, codoD: -1, cara: k < .8 ? 'cansado' : 'alivio', inclina: -.06, cabeza: -.08 + barre * .1, mira: -.3 };
    },
    // se remanga: una mano tira de la manga del otro brazo
    remangarse(t) {
      const k = (t % .7) / .7;
      return { manoT: [-12, -150], manoD: [lerp(-30, -5, Math.sin(k * Math.PI)), lerp(-148, -158, Math.sin(k * Math.PI))], codoD: 1, cara: 'serio', mira: -.6, cabeza: -.15 };
    },
    // carga un bloque sobre la cabeza mientras anda
    cargar(t, x = {}) { return { anda: t * .8, manoD: [74, -150], manoT: [20, -146], codoD: 1, codoT: 1, carga: 'bloque', cara: 'esfuerzo', inclina: -.08, cabeza: -.06 }; },
    andar: t => ({ anda: t, respira: true }),
    // señala algo con el brazo estirado (enfado o explicación)
    señalar(t, x = {}) { const temb = x.enfadado ? Math.sin(t * 22) * 4 : 0; return { manoD: [120, -168 + temb], cara: x.enfadado ? 'enfadado' : 'serio', inclina: x.enfadado ? .1 : 0, mira: .7 }; },
    sorpresa(t) { const k = clamp(t / .35); return { salto: Math.sin(k * Math.PI) * 30, manoD: [60, -280], manoT: [-60, -280], codoD: -1, codoT: 1, cara: 'sorpresa', inclina: -.12 * Math.sin(k * Math.PI) }; },
    celebrar(t) { const k = Math.abs(Math.sin(t * 6)); return { salto: k * 22, manoD: [55, -300], manoT: [-55, -300], codoD: -1, codoT: 1, cara: 'contento' }; },
    // deja un bloque en el suelo (agachándose)
    dejar(t) { const k = ease(clamp(t / .8)); return { agacha: k * .8, inclina: k * .4, manoD: [lerp(74, 96, k), lerp(-150, -40, k)], manoT: [lerp(20, 44, k), lerp(-146, -36, k)], codoD: 1, codoT: 1, carga: k < 1 ? 'bloque' : null, cara: k < 1 ? 'esfuerzo' : 'alivio' }; },
    estirarse(t) { const k = Math.sin(clamp(t / 1.4) * Math.PI); return { manoD: [-25, -150], manoT: [-60, -120], inclina: -.25 * k, cara: 'alivio', cabeza: -.2 * k }; },
  };
  const accion = (n, t, x) => (ACCIONES[n] || ACCIONES.quieto)(t, x || {});

  // ---------- Bob, el que muere en cada vídeo ----------
  function fantasma(c, x, y, s, k, t = 0) { // k 0..1: cuánto ha subido
    c.save(); c.globalAlpha = .75 * (1 - Math.max(0, k - .7) / .3); c.translate(x + Math.sin(t * 3) * 10 * s, y - k * 420 * s); c.scale(s, s);
    c.fillStyle = 'rgba(240,248,255,.9)'; c.strokeStyle = 'rgba(120,140,170,.9)'; c.lineWidth = 3;
    c.beginPath(); c.arc(0, -150, 46, Math.PI, 0); c.lineTo(46, -60); for (let i = 0; i < 5; i++) c.quadraticCurveTo(46 - i * 23 - 11, -40 + (i % 2) * 12, 46 - (i + 1) * 23, -60 + Math.sin(t * 8 + i) * 6); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#d9322b'; c.beginPath(); c.moveTo(-44, -168); c.quadraticCurveTo(0, -222, 44, -168); c.closePath(); c.fill(); c.fillStyle = '#f4efe2'; c.beginPath(); c.arc(4, -214, 9, 0, 7); c.fill();
    c.fillStyle = INK; c.lineWidth = 4; c.strokeStyle = INK; for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * 16 - 6, -150); c.lineTo(sx * 16 + 6, -138); c.moveTo(sx * 16 + 6, -150); c.lineTo(sx * 16 - 6, -138); c.stroke(); }
    c.strokeStyle = '#f2c230'; c.lineWidth = 6; c.beginPath(); c.ellipse(0, -236, 34, 9, 0, 0, 7); c.stroke(); c.restore(); }
  function aplastado(c, x, y, s, ropa) { // Bob plano como un sello, debajo de lo que le haya caído
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = ropa.cuerpo || '#888'; c.strokeStyle = INK; c.lineWidth = 4;
    c.beginPath(); c.ellipse(0, -8, 90, 14, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = SKIN; c.beginPath(); c.ellipse(-104, -10, 44, 16, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = ropa.bob && typeof ropa.bob === 'string' ? ropa.bob : '#d9322b'; c.beginPath(); c.ellipse(-140, -12, 22, 14, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#f4efe2'; c.beginPath(); c.arc(-160, -12, 8, 0, 7); c.fill(); c.stroke();
    c.lineWidth = 5; c.beginPath(); c.moveTo(60, -6); c.lineTo(130, 4); c.moveTo(50, -2); c.lineTo(120, 14); c.moveTo(-40, -14); c.lineTo(-60, -40); c.moveTo(20, -14); c.lineTo(40, -42); c.stroke(); c.restore(); }
  const BOB = { bob: true, cara: 'feliz' };
  G.Stickman = { fantasma, aplastado, BOB, dibujar, accion, nuevo, ROPA, PROPS, CARAS, ACCIONES };
})(typeof window !== 'undefined' ? window : globalThis);
