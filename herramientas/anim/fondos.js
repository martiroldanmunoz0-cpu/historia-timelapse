// Fondos dibujados (Canvas 2D) para los vídeos: cielo, colinas y el Coliseo en cualquier momento de su historia.
// Coliseo.dibujar(c, cx, base, R, H, estado) con estado:
//   obra 0..4 (pisos construidos, fraccional), roto 0..1 (lado sur caído), edad 0..1 (piedra vieja + hierba),
//   gente 0..1 (público), toldo 0..1 (velarium), andamio (bool), caida {t} (bloques cayendo en el terremoto)
(function (G) {
  const INK = '#2a2622';
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b);
    return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };

  function cielo(c, W, H, t, o = {}) {
    const gris = o.gris || 0, tarde = o.tarde || 0;
    const g = c.createLinearGradient(0, 0, 0, o.horizonte || H * .65);
    g.addColorStop(0, mix(mix('#6eaee0', '#8f98a6', gris), '#e98a5a', tarde * .6)); g.addColorStop(.7, mix(mix('#cfe3ef', '#c4c6c9', gris), '#f6c08a', tarde));
    g.addColorStop(1, mix('#f4e3c3', '#ddd6c8', gris)); c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (!gris) { const sg = c.createRadialGradient(W * .78, H * .17, 10, W * .78, H * .17, 260); sg.addColorStop(0, 'rgba(255,248,215,1)'); sg.addColorStop(.25, 'rgba(255,240,190,.6)'); sg.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = sg; c.fillRect(0, 0, W, H * .5); }
    for (let i = 0; i < 5; i++) { const x = ((i * 290 + t * (14 + i * 4)) % (W + 400)) - 200, y = H * .12 + i * 90 + (i % 2) * 30; c.fillStyle = gris ? 'rgba(220,222,226,.9)' : 'rgba(255,255,255,.85)';
      for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(x + k * 55, y - (k % 2) * 22, 70, 34, 0, 0, 7); c.fill(); } }
    c.strokeStyle = '#3a3a48'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { const x = (200 + i * 70 + t * 60) % (W + 200), y = H * .27 + i * 26 + Math.sin(t * 3 + i) * 8, w = Math.sin(t * 10 + i) * 8;
      c.beginPath(); c.moveTo(x - 14, y - w); c.quadraticCurveTo(x - 6, y - 6, x, y); c.quadraticCurveTo(x + 6, y - 6, x + 14, y - w); c.stroke(); }
  }
  function colinas(c, W, y, o = {}) {
    c.fillStyle = o.color || '#b9c89a'; c.beginPath(); c.moveTo(0, y + 60); c.quadraticCurveTo(W * .23, y - 100, W * .52, y); c.quadraticCurveTo(W * .76, y - 110, W, y - 10); c.lineTo(W, y + 120); c.lineTo(0, y + 120); c.fill();
    for (let i = 0; i < 14; i++) { const x = 30 + i * W / 13.8 + (i % 3) * 12, yy = y + 5 + Math.sin(i * 1.7) * 30; c.fillStyle = '#5f7a45'; c.beginPath(); c.ellipse(x, yy, 11, 42, 0, 0, 7); c.fill(); }
    if (o.ciudad === 'moderna') { for (let i = 0; i < 16; i++) { const x = i * W / 15, h = 60 + rnd(i) * 90; c.fillStyle = ['#e8d2b0', '#d9a97a', '#c98b63', '#efe1c6'][i % 4]; c.fillRect(x, y + 40 - h, W / 15 - 6, h + 80); c.fillStyle = 'rgba(0,0,0,.18)'; for (let k = 0; k < 4; k++) c.fillRect(x + 8 + k * 14, y + 50 - h, 7, 10); } }
    else if (o.templos !== false) { const templo = (x, yy, w) => { c.fillStyle = '#efe6d3'; c.fillRect(x, yy, w, 60); c.fillStyle = '#b5523b'; c.beginPath(); c.moveTo(x - 8, yy); c.lineTo(x + w / 2, yy - 30); c.lineTo(x + w + 8, yy); c.fill();
      c.fillStyle = '#d2c3a6'; for (let k = 0; k < 6; k++) c.fillRect(x + 6 + k * (w - 16) / 5, yy + 6, 5, 50); }; templo(W * .08, y - 40, 120); templo(W * .65, y - 55, 150); }
  }
  function suelo(c, W, H, y, o = {}) {
    c.fillStyle = o.color || '#c7ad80'; c.fillRect(0, y, W, H - y);
    for (let i = 0; i < 320; i++) { c.fillStyle = i % 4 ? 'rgba(0,0,0,.07)' : 'rgba(255,255,255,.12)'; c.fillRect((i * 137) % W, y + 10 + (i * 53) % (H - y), 10 + (i % 5) * 6, 4); }
    if (o.asfalto) { c.fillStyle = '#8d8a85'; c.fillRect(0, y + 120, W, 140); c.fillStyle = '#e9e4da'; for (let i = 0; i < 8; i++) c.fillRect(i * 150 + 20, y + 186, 80, 8); }
  }

  // ---------- el Coliseo ----------
  const PISOS = [.23, .24, .23, .30]; // alturas relativas de los 4 pisos (el último = ático)
  function arco(c, x, y, w, h, fill) { c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y - h + w / 2); c.arc(x, y - h + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w / 2, y); c.closePath(); c.fillStyle = fill; c.fill(); }
  function dibujar(c, cx, base, R, H, e = {}) {
    const obra = e.obra ?? 4, roto = e.roto || 0, edad = e.edad || 0, ry = R * .3, N = 26, t = e.t || 0;
    const piedra = mix('#efe4cc', '#cdbb98', edad), sombra = mix('#c9b48a', '#9f8c6b', edad), hueco = mix('#8f7a58', '#6e5c43', edad), cornisa = mix('#e0d0ae', '#b9a57f', edad);
    const yb = th => base + ry * Math.cos(th);           // borde de abajo de la fachada en el ángulo th
    const Hb = H * clamp(obra / 4) * 1, hAcum = k => H * PISOS.slice(0, k).reduce((a, b) => a + b, 0);
    const altoTotal = H * PISOS.reduce((a, b) => a + b, 0) * 0 + (() => { let h = 0; for (let k = 0; k < 4; k++) h += H * PISOS[k] * clamp(obra - k); return h; })();
    const yTop = base - altoTotal;
    // 1) interior: graderío (se ve por encima del muro de delante) — solo cuando hay altura
    if (altoTotal > H * .2) {
      c.save(); c.beginPath(); c.ellipse(cx, yTop, R, ry, 0, Math.PI, 0); c.lineTo(cx + R, yTop + 4); c.ellipse(cx, yTop + 4, R, ry, 0, 0, Math.PI); c.closePath(); c.clip();
      const filas = 9;
      for (let k = 0; k < filas; k++) { const s = 1 - k * .055, dy = k * ry * .14;
        c.fillStyle = e.ruina ? (k % 2 ? '#a5674a' : '#8f5a40') : (k % 2 ? mix('#e6d8bb', '#c2b08c', edad) : mix('#d8c8a6', '#b4a27f', edad));
        c.beginPath(); c.ellipse(cx, yTop + dy, R * s, ry * s, 0, 0, 7); c.fill();
        if (e.gente > 0 && !e.ruina) for (let i = 0; i < 80; i++) { const a = Math.PI + (i + .5) / 80 * Math.PI; if (rnd(i * 7 + k) > e.gente) continue;
          const px = cx + Math.cos(a) * R * s * .97, py = yTop + dy + Math.sin(a) * ry * s * .97 - 3 - Math.abs(Math.sin(t * 6 + i)) * (e.salta || 0) * 5;
          c.fillStyle = ['#c2412d', '#e6e0d2', '#5b2a6e', '#d9a520', '#4f7a8a', '#6d7a5a'][(i + k) % 6]; c.beginPath(); c.arc(px, py, 3.2, 0, 7); c.fill(); }
      }
      // arena (o el hipogeo al aire, en ruinas)
      const ay = yTop + filas * ry * .14;
      if (e.ruina) { c.fillStyle = '#8a6a4c'; c.beginPath(); c.ellipse(cx, ay, R * .5, ry * .5, 0, 0, 7); c.fill(); c.strokeStyle = '#5e4632'; c.lineWidth = 3;
        for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(cx + i * R * .09, ay - ry * .4); c.lineTo(cx + i * R * .09, ay + ry * .4); c.stroke(); } }
      else { c.fillStyle = '#e8d4a6'; c.beginPath(); c.ellipse(cx, ay, R * .5, ry * .5, 0, 0, 7); c.fill(); }
      c.restore();
      // muro de atrás (cara interior, se ve en el borde de arriba)
      c.strokeStyle = sombra; c.lineWidth = 10; c.beginPath(); c.ellipse(cx, yTop, R, ry, 0, Math.PI, 0); c.stroke();
    }
    // 2) anillo interior de ladrillo (se ve donde falta la fachada)
    if (roto > 0) {
      const R2 = R * .9;
      for (let i = 0; i < N; i++) { const th = -Math.PI / 2 + (i + .5) / N * Math.PI; if (Math.sin(th) < .1) continue;
        const x = cx + R2 * Math.sin(th), w = Math.PI * R2 / N * Math.cos(th);
        for (let k = 0; k < 2; k++) { const y0 = base + ry * .9 * Math.cos(th) - hAcum(k); c.fillStyle = '#a5674a'; c.fillRect(x - w / 2, y0 - H * PISOS[k], w + 1, H * PISOS[k]); arco(c, x, y0 - 4, w * .55, H * PISOS[k] * .72, '#5e3a2a'); } }
    }
    // 3) fachada de delante, piso a piso, arco a arco
    const corte = th => { // 0..1: cuánto queda en pie en este ángulo (lado derecho = sur, caído)
      if (!roto) return 1; const s = Math.sin(th); if (s < .05) return 1;
      return clamp(1 - roto * (s > .2 ? .62 + .1 * rnd(Math.round(th * 40)) : (s - .05) / .15 * .62), .25, 1); };
    for (let k = 0; k < 4; k++) {
      const prog = clamp(obra - k); if (prog <= 0) break;
      const hp = H * PISOS[k] * prog;
      for (let i = 0; i < N; i++) {
        const a0 = -Math.PI / 2 + i / N * Math.PI, a1 = a0 + Math.PI / N, th = (a0 + a1) / 2;
        const x0 = cx + R * Math.sin(a0), x1 = cx + R * Math.sin(a1), w = x1 - x0;
        const keep = corte(th) * H, piso0 = hAcum(k); if (piso0 >= keep) continue;
        const hh = Math.min(hp, keep - piso0), yA = yb(a0) - piso0, yB = yb(a1) - piso0;
        // muro
        c.fillStyle = mix(piedra, sombra, Math.abs(Math.sin(th)) * .45); c.beginPath(); c.moveTo(x0, yA); c.lineTo(x1, yB); c.lineTo(x1, yB - hh); c.lineTo(x0, yA - hh); c.closePath(); c.fill();
        // arco o ventana
        const ym = (yA + yB) / 2;
        if (k < 3 && hh > hp * .6) arco(c, (x0 + x1) / 2, ym - 2, w * .56, Math.min(hh, H * PISOS[k]) * .78, hueco);
        if (k === 3 && i % 2 === 0 && hh > hp * .5) { c.fillStyle = hueco; c.fillRect((x0 + x1) / 2 - w * .14, ym - hh * .62, w * .28, hh * .2); }
        // media columna entre arcos
        c.fillStyle = cornisa; c.fillRect(x0 - w * .06, (yA + ym) / 2 - hh, w * .12, hh);
        // hierba y manchas con la edad
        if (edad > .3) { c.fillStyle = `rgba(95,122,69,${(edad - .3) * .9})`; if (rnd(i * 3 + k) > .45) { c.beginPath(); c.ellipse((x0 + x1) / 2, ym - hh + 4, w * .4, 6, 0, 0, 7); c.fill(); }
          c.fillStyle = `rgba(60,50,40,${edad * .18})`; c.fillRect(x0, ym - hh, w, hh * .15); }
        // borde roto: dientes de piedra
        if (keep - piso0 < hp && roto) { c.fillStyle = mix(piedra, sombra, .3); for (let j = 0; j < 3; j++) { const bx = x0 + w * (j + .5) / 3; c.fillRect(bx - 4, ym - hh - rnd(i * 5 + j + k) * 18, 8, 18); } }
      }
      // cornisa curva sobre el piso
      c.strokeStyle = cornisa; c.lineWidth = 7; c.beginPath();
      let dentro = false;
      for (let i = 0; i <= 60; i++) { const th = -Math.PI / 2 + i / 60 * Math.PI, x = cx + R * Math.sin(th), keep = corte(th) * H, y = yb(th) - hAcum(k) - hp;
        if (hAcum(k) + hp > keep) { dentro = false; continue; } if (!dentro) { c.moveTo(x, y); dentro = true; } else c.lineTo(x, y); }
      c.stroke();
    }
    // 4) andamios sobre el piso que se está construyendo
    if (e.andamio && obra < 4) { const k = Math.floor(obra), y0 = hAcum(k); c.strokeStyle = '#8b6a43'; c.lineWidth = 4;
      for (let i = 0; i <= 12; i++) { const th = -Math.PI / 2 + i / 12 * Math.PI, x = cx + R * 1.02 * Math.sin(th), yy = yb(th) + 6;
        c.beginPath(); c.moveTo(x, yy - y0 + 10); c.lineTo(x, yy - y0 - H * PISOS[Math.min(k, 3)] - 30); c.stroke(); }
      for (let j = 0; j < 3; j++) { c.beginPath(); for (let i = 0; i <= 40; i++) { const th = -Math.PI / 2 + i / 40 * Math.PI, x = cx + R * 1.02 * Math.sin(th), y = yb(th) - y0 - j * H * .09; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } }
    // 5) toldo (velarium): gajos de tela desde el borde de arriba hacia dentro
    if (e.toldo > 0 && obra >= 4) {
      const n = 22, k = clamp(e.toldo);
      for (let i = 0; i < n; i++) { const a0 = Math.PI + i / n * Math.PI * 2 * .5 - Math.PI * 0, a1 = a0 + Math.PI / n; if (i >= n) break;
        const p = (a, s) => [cx + Math.cos(a) * R * s, yTop + Math.sin(a) * ry * s];
        const ext = 1 - .45 * k, [x0, y0] = p(a0, 1), [x1, y1] = p(a1, 1), [x2, y2] = p(a1, ext), [x3, y3] = p(a0, ext);
        c.fillStyle = i % 2 ? 'rgba(214,72,52,.92)' : 'rgba(245,236,214,.95)'; c.beginPath(); c.moveTo(x0, y0 - 6); c.lineTo(x1, y1 - 6); c.lineTo(x2, y2 + 6); c.lineTo(x3, y3 + 6); c.closePath(); c.fill(); }
      for (let i = 0; i < 14; i++) { const a = Math.PI + i / 13 * Math.PI, x = cx + Math.cos(a) * R, y = yTop + Math.sin(a) * ry; c.fillStyle = '#6b4a2b'; c.fillRect(x - 3, y - 50, 6, 50); }
    }
  }
  // bloques que caen en el terremoto (deterministas a partir del tiempo desde el inicio)
  function derrumbe(c, cx, base, R, H, dt) {
    if (dt < 0) return; const ry = R * .3;
    for (let i = 0; i < 60; i++) { const th = .25 + rnd(i) * 1.2, x0 = cx + R * Math.sin(th), y0 = base + ry * Math.cos(th) - H * (.35 + rnd(i + 9) * .55);
      const d0 = rnd(i + 3) * .5, tt = dt - d0; if (tt < 0) continue;
      const vx = (rnd(i + 5) - .3) * 160, x = x0 + vx * tt, y = Math.min(y0 + 900 * tt * tt, base + ry * Math.cos(th) + 20 + rnd(i) * 30);
      c.save(); c.translate(x, y); c.rotate(tt * (rnd(i + 7) - .5) * 6); c.fillStyle = '#e2d6bc'; c.fillRect(-14, -9, 28, 18); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(-14, -9, 28, 18); c.restore(); }
    // nube de polvo
    const a = clamp(dt / .6) * clamp((3.5 - dt) / 2); if (a > 0) for (let i = 0; i < 14; i++) { const x = cx + R * (.3 + rnd(i) * .8), y = base - H * (.1 + rnd(i + 2) * .4) - dt * 20;
      c.fillStyle = `rgba(226,214,188,${.55 * a})`; c.beginPath(); c.arc(x, y, 60 + dt * 50 + rnd(i) * 40, 0, 7); c.fill(); }
  }
  // montón de escombros al pie del lado caído (cantera de los siglos siguientes)
  function escombros(c, cx, base, R, cuanto = 1) {
    const ry = R * .3; for (let i = 0; i < Math.round(40 * cuanto); i++) { const th = .35 + rnd(i) * 1.1, x = cx + R * 1.05 * Math.sin(th) + (rnd(i + 1) - .5) * 60, y = base + ry * Math.cos(th) + 25 - rnd(i + 2) * 40;
      c.save(); c.translate(x, y); c.rotate((rnd(i + 3) - .5) * 1.2); c.fillStyle = '#e2d6bc'; c.fillRect(-16, -10, 32, 20); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(-16, -10, 32, 20); c.restore(); }
  }
  function lago(c, cx, base, R, nivel) { // el lago de Nerón: nivel 1 = lleno, 0 = seco (barro)
    const ry = R * .3; c.fillStyle = '#8a7356'; c.beginPath(); c.ellipse(cx, base, R * 1.05, ry * 1.05, 0, 0, 7); c.fill();
    if (nivel > 0) { const g = c.createLinearGradient(0, base - ry, 0, base + ry); g.addColorStop(0, '#5aa6c9'); g.addColorStop(1, '#2f7aa0'); c.fillStyle = g; c.beginPath(); c.ellipse(cx, base, R * nivel, ry * nivel, 0, 0, 7); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(cx + (i - 2) * R * .25 * nivel, base + (i % 2 - .5) * ry * .4 * nivel, 30 * nivel, 5, 0, 0, Math.PI); c.stroke(); } }
  }
  G.Fondos = { cielo, colinas, suelo, mix, Coliseo: { dibujar, derrumbe, escombros, lago } };
})(typeof window !== 'undefined' ? window : globalThis);
