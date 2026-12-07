// Short 008 (PRUEBA de recompensas / "dopamina"): la Torre Eiffel iba a morir en 1909 y la salvó un cable (la antena de radio).
// Novedades que se prueban aquí (ver docs/06-retencion.md, regla 16):
//   · barra BOB DANGER (sube todo el vídeo: se queda la gente para ver cómo muere)   · quiz A/B/C con cuenta atrás (se paga en WAIT)
//   · números que ruedan como una tragaperras (tics + ding + golpe de zoom)          · música sintetizada que corta antes de cada revelación
//   · freeze WAIT con disco rayado                                                   · subtítulos que saltan en las palabras clave
// escenas: gancho | quiz | obra | odio | alto | permiso | wait | radio | bob | bob2 | final  (+ bucle al fotograma 0)
(function () {
  const W = 1080, H = 1920, S = Stickman, P = Paris, C = Capa;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const back = k => { k = clamp(k); const s = 1.7; return 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); }; // entra pasándose un poco
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', HZ = 1450, ORO = '#ffd23f', ROJO = '#ff3b30', VERDE = '#5ee87a';

  // ---------- personajes (nuevos de este guion: París 1887-1910) ----------
  const BOB = { ...S.BOB, cuerpo: '#5a8a3a', cuello: '#f4efe2' };
  const OBREROS = [S.nuevo({ cuerpo: '#3a4a6a', cuello: '#f4efe2', gorra: '#2a2a32', pelo: 'corto', barba: '#3b2414' }), S.nuevo({ cuerpo: '#6a4a3a', cuello: '#e8e0cf', gorro: '#1e1c22', pelo: 'corto', barba: '#1a1a1a' }),
    S.nuevo({ cuerpo: '#4a5a4a', cuello: '#f4efe2', gorra: '#5a4a3a', pelo: 'corto' }), S.nuevo({ cuerpo: '#2a3a5a', cuello: '#d9c9a4', gorro: '#8a2a2a', pelo: 'corto', barba: '#5a3a20' })];
  const FORJADOR = S.nuevo({ cuerpo: '#5a3a2a', cuello: '#3a2a1a', gorro: '#1e1c22', pelo: 'corto', barba: '#1a1a1a', cinto: '#2a1a10' });
  const ARTISTAS = [S.nuevo({ cuerpo: '#1e1c22', cuello: '#f4efe2', chistera: true, barba: '#8a8a8a' }), S.nuevo({ cuerpo: '#3a2a3a', cuello: '#f4efe2', chistera: true, barba: '#3b2414', gafas: true }),
    S.nuevo({ cuerpo: '#2a2a3a', cuello: '#f4efe2', gorro: '#1e1c22', pelo: 'corto', barba: '#c9c9c9' })];
  const SOLDADO = S.nuevo({ cuerpo: '#1e2a5a', cuello: '#c9a23a', gorra: '#b02a2a', pelo: 'corto', barba: '#3b2414', cinto: '#1a1a1a' });

  // ---------- sonido ----------
  let TL = null; const SFX = [], vistos = new Set();
  window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  const ini = l => l.inicio - .05; // las pausas son de la escena de antes (cuenta atrás del quiz, fantasma de Bob)
  const esc = n => TL.lineas.find(l => l.escena === n);
  window.setTimeline = tl => { TL = tl; // la música: suena a trozos y CALLA justo antes de cada revelación
    const q = esc('quiz'), o = esc('obra'), w = esc('wait'), r = esc('radio'), b = esc('bob'), f = esc('final'), M = .2;
    sfx('ritmo', 0, M, q.fin + .15); sfx('subida', ini(o) - 1.5, .5); sfx('ritmo', ini(o), M, ini(w) - ini(o));
    sfx('subida', ini(w) - 1.5, .5); sfx('ritmo', ini(r) + .1, M, ini(b) - ini(r) - .1); sfx('lluvia', ini(b), .5, f.inicio - ini(b)); sfx('ritmo', ini(f), M, tl.total - ini(f) + .2); };
  const T = (k, v, color) => ({ k, v, color });

  // ---------- la torre ----------
  // unidades: 1000 = 300 m. Medio ancho del perfil (curva de las patas): hw(h)
  const hw = h => 8 + 242 * Math.exp(-h / 260);
  function silueta(cx, base, sc) { const Y = h => base - h * sc, p = new Path2D();
    p.moveTo(cx - hw(0) * sc, Y(0)); for (let h = 20; h <= 960; h += 20) p.lineTo(cx - hw(h) * sc, Y(h));
    p.lineTo(cx - 12 * sc, Y(1000)); p.lineTo(cx + 12 * sc, Y(1000)); for (let h = 960; h >= 0; h -= 20) p.lineTo(cx + hw(h) * sc, Y(h)); p.closePath();
    p.moveTo(cx - 150 * sc, Y(0)); for (let a = 0; a <= 1.0001; a += .05) { const an = Math.PI * (1 - a); p.lineTo(cx + Math.cos(an) * 150 * sc, Y(Math.sin(an) * 150)); } p.closePath();
    return p; }
  function torre(cx, base, sc, o = {}) {
    const k = o.k ?? 1, Y = h => base - h * sc, p = silueta(cx, base, sc), gris = o.noche;
    c.save(); if (k < 1) { c.beginPath(); c.rect(0, Y(k * 1000), W, H); c.clip(); }
    c.fillStyle = gris ? '#2a2630' : '#7a5236'; c.fill(p, 'evenodd');
    c.save(); c.clip(p, 'evenodd'); c.strokeStyle = gris ? 'rgba(150,150,190,.25)' : 'rgba(255,214,170,.38)'; c.lineWidth = Math.max(1.5, 2.2 * sc);
    const paso = 30 * sc; c.beginPath(); for (let x = -1100; x < 1100; x += paso) { c.moveTo(cx + x, Y(0)); c.lineTo(cx + x + 1000 * sc, Y(1000)); c.moveTo(cx + x, Y(0)); c.lineTo(cx + x - 1000 * sc, Y(1000)); } c.stroke();
    c.strokeStyle = gris ? 'rgba(0,0,0,.4)' : 'rgba(60,30,15,.45)'; c.lineWidth = Math.max(1, 1.6 * sc); c.beginPath(); for (let h = 40; h < 1000; h += 40) { c.moveTo(cx - 300 * sc, Y(h)); c.lineTo(cx + 300 * sc, Y(h)); } c.stroke();
    c.restore(); c.lineWidth = Math.max(2, 3 * sc); c.strokeStyle = INK; c.stroke(p);
    for (const [h, ex, g] of [[190, 26, 20], [383, 16, 15], [900, 12, 10]]) { if (h > k * 1000) continue; const w = (hw(h) + ex) * sc; c.fillStyle = gris ? '#1e1a22' : '#5a3a26'; c.fillRect(cx - w, Y(h) - g * sc, 2 * w, g * sc); c.strokeRect(cx - w, Y(h) - g * sc, 2 * w, g * sc);
      c.fillStyle = gris ? 'rgba(255,220,150,.5)' : 'rgba(255,230,180,.6)'; for (let x = -w + 8 * sc; x < w; x += 16 * sc) c.fillRect(cx + x, Y(h) - g * sc * .7, 5 * sc, g * sc * .35); }
    if (k >= 1) { c.fillStyle = gris ? '#2a2630' : '#6a4630'; c.fillRect(cx - 14 * sc, Y(1000) - 4 * sc, 28 * sc, 22 * sc); c.strokeRect(cx - 14 * sc, Y(1000) - 4 * sc, 28 * sc, 22 * sc);
      c.lineWidth = Math.max(2, 4 * sc); c.beginPath(); c.moveTo(cx, Y(1000)); c.lineTo(cx, Y(1045)); c.stroke();
      if (!o.sinBandera) { c.fillStyle = '#2a4aa8'; c.fillRect(cx, Y(1045), 11 * sc, 14 * sc); c.fillStyle = '#fff'; c.fillRect(cx + 11 * sc, Y(1045), 11 * sc, 14 * sc); c.fillStyle = '#d4342a'; c.fillRect(cx + 22 * sc, Y(1045), 11 * sc, 14 * sc); } }
    c.restore();
    if (k < 1 && k > .02) { // el frente de obra: grúas de las patas y chispas de los remaches
      const y = Y(k * 1000), w = hw(k * 1000) * sc; c.strokeStyle = INK; c.lineWidth = 4;
      for (const s of [-1, 1]) { const x = cx + s * w * .8; c.beginPath(); c.moveTo(x, y + 30); c.lineTo(x, y - 70); c.lineTo(x + s * 90, y - 70); c.moveTo(x + s * 80, y - 70); c.lineTo(x + s * 80, y - 20 + Math.sin(o.t * 2 + s) * 8); c.stroke(); }
      for (let i = 0; i < 10; i++) { const a = rnd(i + Math.floor(o.t * 12) * 3) * 6.28, r = 10 + rnd(i * 3 + Math.floor(o.t * 12)) * 40; c.fillStyle = i % 2 ? ORO : '#ff8a3a'; c.fillRect(cx + (rnd(i * 7) - .5) * 2 * w + Math.cos(a) * r, y + Math.sin(a) * r, 5, 5); } }
    if (o.antena) { const a = o.antena, top = [cx, Y(1040)]; c.strokeStyle = o.noche ? 'rgba(200,210,255,.8)' : '#2a2a2a'; c.lineWidth = 3;
      for (const [gx, gy] of [[cx - 520, base + 120], [cx - 380, base + 200], [cx + 380, base + 200], [cx + 520, base + 120]]) { c.beginPath(); c.moveTo(...top); c.lineTo(lerp(top[0], gx, a), lerp(top[1], gy, a)); c.stroke(); }
      if (o.ondas) for (let i = 0; i < 4; i++) { const f = ((o.t * .9 + i / 4) % 1); c.strokeStyle = `rgba(120,220,255,${.8 * (1 - f)})`; c.lineWidth = 8 * (1 - f) + 2; c.beginPath(); c.arc(top[0], top[1], 40 + f * 420, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); } }
    return { top: Y(1000), Y };
  }
  function sello(x, y, txt, col, k = 1, rot = -.16, tachado = 0) { // el sello de goma: entra grande y se estampa
    if (k <= 0) return; const s = lerp(1.6, 1, back(clamp(k / .35))); c.save(); c.globalAlpha = clamp(k / .1); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    c.font = '900 92px Inter'; const w = c.measureText(txt).width + 70; c.strokeStyle = col; c.lineWidth = 12; c.beginPath(); c.roundRect(-w / 2, -70, w, 140, 18); c.stroke();
    c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 6);
    if (tachado) { c.strokeStyle = INK; c.lineWidth = 18; c.beginPath(); c.moveTo(-w / 2 - 10, 0); c.lineTo(-w / 2 - 10 + (w + 20) * clamp(tachado), 0); c.stroke(); }
    c.restore(); }
  function grua(x, base, ang, t) { // grúa de derribo con la bola (1909)
    c.strokeStyle = INK; c.lineWidth = 6; c.fillStyle = '#d9a42a'; c.fillRect(x - 60, base - 90, 160, 90); c.strokeRect(x - 60, base - 90, 160, 90);
    c.fillStyle = '#2a2a2a'; for (const dx of [-40, 0, 40, 80]) { c.beginPath(); c.arc(x + dx, base, 18, 0, 7); c.fill(); }
    const tx = x - 380, ty = base - 760; c.strokeStyle = '#c98a1a'; c.lineWidth = 14; c.beginPath(); c.moveTo(x + 20, base - 90); c.lineTo(tx, ty); c.stroke(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
    const L = 420, bx = tx + Math.sin(ang) * L, by = ty + Math.cos(ang) * L; c.strokeStyle = '#3a3a3a'; c.lineWidth = 4; c.beginPath(); c.moveTo(tx, ty); c.lineTo(bx, by); c.stroke();
    const g = c.createRadialGradient(bx - 20, by - 20, 5, bx, by, 75); g.addColorStop(0, '#8a8a92'); g.addColorStop(1, '#2a2a30'); c.fillStyle = g; c.beginPath(); c.arc(bx, by, 72, 0, 7); c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
    return [bx, by]; }
  // ---------- París ----------
  function paris(t, o = {}) { P.cielo(c, W, H, t, { horizonte: HZ, noche: o.noche, gris: o.gris, sinPajaros: o.noche });
    P.ciudad(c, W, HZ, 'moderna', t, { noche: o.noche, gris: o.gris });
    c.fillStyle = o.noche ? '#26302a' : '#9cb36a'; c.fillRect(0, HZ, W, H - HZ); c.fillStyle = o.noche ? '#3a3830' : '#d9c79a'; c.beginPath(); c.moveTo(W / 2 - 130, HZ); c.lineTo(W / 2 + 130, HZ); c.lineTo(W / 2 + 420, H); c.lineTo(W / 2 - 420, H); c.fill(); // el Campo de Marte
    for (let i = 0; i < 6; i++) { const s = i < 3 ? -1 : 1, j = i % 3; P.platano(c, W / 2 + s * (330 + j * 130), HZ + 30 + j * 40, .55 + j * .15, false); } }
  // ---------- recompensas ----------
  function rueda(cx, cy, valor, k, o = {}) { // contador de tragaperras: cada cifra gira y se para, de izquierda a derecha
    const txt = o.año ? String(valor) : valor.toLocaleString('en-US'), n = txt.length, size = o.size || 130, cw = size * .62, w = n * cw + 60, h = size * 1.25;
    c.save(); c.translate(cx, cy); const pop = k >= 1 ? 1 + .12 * Math.max(0, 1 - (o.desde || 0) * 4) : 1; c.scale(pop, pop);
    c.fillStyle = 'rgba(16,15,22,.88)'; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 26); c.fill(); c.strokeStyle = k >= 1 ? ORO : 'rgba(232,193,90,.7)'; c.lineWidth = 6; c.stroke();
    c.font = `900 ${size}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; let dig = 0; const nd = txt.replace(/\D/g, '').length;
    for (let i = 0; i < n; i++) { const x = -w / 2 + 30 + cw * (i + .5), ch = txt[i];
      if (!/\d/.test(ch)) { c.fillStyle = '#fff'; c.fillText(ch, x, 6); continue; }
      const para = .25 + .75 * (dig + 1) / nd; dig++;
      c.save(); c.beginPath(); c.rect(x - cw / 2, -h / 2 + 8, cw, h - 16); c.clip();
      if (k >= para) { c.fillStyle = k >= 1 ? ORO : '#fff'; c.fillText(ch, x, 6); }
      else { const v = k * 38 + i * 1.7, d0 = Math.floor(v) % 10, fr = v - Math.floor(v); c.fillStyle = 'rgba(255,255,255,.85)';
        c.fillText(String(d0), x, 6 - fr * size); c.fillText(String((d0 + 1) % 10), x, 6 + (1 - fr) * size); }
      c.restore(); }
    if (o.etiqueta) { c.fillStyle = '#fff'; c.font = '900 46px Inter'; c.fillText(o.etiqueta, 0, h / 2 + 46); }
    c.restore(); }
  function chispas(x, y, k, n = 26, col = [ORO, '#ffffff', '#ff8a3a']) { if (k <= 0 || k >= 1) return; // estallido al acertar / al completar
    for (let i = 0; i < n; i++) { const a = rnd(i) * 6.28, v = 260 + rnd(i + 9) * 420, r = v * k; c.fillStyle = col[i % col.length]; c.globalAlpha = 1 - k;
      c.save(); c.translate(x + Math.cos(a) * r, y + Math.sin(a) * r + 300 * k * k); c.rotate(a + k * 6); c.fillRect(-9, -4, 18, 8); c.restore(); } c.globalAlpha = 1; }
  function medidor(nivel, t) { // BOB DANGER: termómetro a la izquierda; parpadea y tiembla al final
    const x = 30, y0 = 600, y1 = 1180, w = 58, alto = nivel > .85, sx = alto ? Math.sin(t * 40) * 3 : 0;
    c.save(); c.translate(sx, 0); c.fillStyle = 'rgba(16,15,22,.8)'; c.beginPath(); c.roundRect(x - 6, y0 - 6, w + 12, y1 - y0 + 12, 18); c.fill();
    const hh = (y1 - y0) * clamp(nivel), g = c.createLinearGradient(0, y1, 0, y0); g.addColorStop(0, '#5ee87a'); g.addColorStop(.5, ORO); g.addColorStop(1, ROJO);
    c.fillStyle = g; c.beginPath(); c.roundRect(x, y1 - hh, w, hh, 12); c.fill();
    if (alto && Math.sin(t * 9) > 0) { c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.roundRect(x, y1 - hh, w, hh, 12); c.fill(); }
    c.strokeStyle = 'rgba(232,193,90,.8)'; c.lineWidth = 3; c.beginPath(); c.roundRect(x - 6, y0 - 6, w + 12, y1 - y0 + 12, 18); c.stroke();
    c.save(); c.translate(x + w / 2, (y0 + y1) / 2); c.rotate(-Math.PI / 2); c.font = '900 30px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText(nivel >= 1 ? 'R.I.P.' : 'BOB DANGER', 0, 2); c.restore();
    // la cabeza de Bob arriba, con su gorro rojo
    const hx = x + w / 2, hy = y0 - 56; c.fillStyle = '#f6efe4'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(hx, hy, 30, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#d9322b'; c.beginPath(); c.moveTo(hx - 29, hy - 8); c.quadraticCurveTo(hx, hy - 50, hx + 29, hy - 8); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#f4efe2'; c.beginPath(); c.arc(hx + 3, hy - 40, 7, 0, 7); c.fill(); c.stroke();
    c.fillStyle = INK; if (nivel >= 1) { c.lineWidth = 3; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(hx + s * 10 - 5, hy - 2); c.lineTo(hx + s * 10 + 5, hy + 8); c.moveTo(hx + s * 10 + 5, hy - 2); c.lineTo(hx + s * 10 - 5, hy + 8); c.stroke(); } }
    else { const big = nivel > .6; for (const s of [-1, 1]) { c.beginPath(); c.arc(hx + s * 10, hy + 2, big ? 5 : 3, 0, 7); c.fill(); } c.beginPath(); if (big) c.arc(hx, hy + 16, 5, 0, 7); else c.arc(hx, hy + 10, 8, .2, Math.PI - .2); big ? c.fill() : c.stroke(); }
    c.restore(); }
  const OPC = [['A', 'TOURISTS'], ['B', 'A RICH BUYER'], ['C', 'A WIRE']];
  function tarjeta(y, i, k, estado) { if (k <= 0) return; const s = back(k), [L, txt] = OPC[i], ok = estado === 'ok', no = estado === 'no';
    c.save(); c.translate(W / 2, y); c.scale(s, s); c.globalAlpha = no ? .45 : 1; c.fillStyle = ok ? '#1f6a35' : 'rgba(16,15,22,.9)'; c.beginPath(); c.roundRect(-400, -72, 800, 144, 30); c.fill();
    c.strokeStyle = ok ? VERDE : ORO; c.lineWidth = 7; c.stroke(); c.fillStyle = ok ? VERDE : ORO; c.beginPath(); c.arc(-320, 0, 50, 0, 7); c.fill();
    c.fillStyle = INK; c.font = '900 64px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(L, -320, 4);
    c.fillStyle = '#fff'; c.textAlign = 'left'; c.font = '900 62px Inter'; c.fillText(txt, -240, 4); if (ok) { c.fillStyle = VERDE; c.font = '900 80px Inter'; c.fillText('✓', 300, 4); }
    c.restore(); }
  function chip(t, resuelto) { // recordatorio del quiz arriba a la derecha (el bucle abierto sigue a la vista)
    c.save(); const x = W - 300, y = 290, w = 260; c.fillStyle = resuelto ? 'rgba(31,106,53,.92)' : 'rgba(16,15,22,.85)'; c.beginPath(); c.roundRect(x, y, w, 50, 14); c.fill();
    c.strokeStyle = resuelto ? VERDE : ORO; c.lineWidth = 3; c.stroke(); c.fillStyle = resuelto ? '#fff' : ORO; c.font = '900 30px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(resuelto ? 'C ✓ A WIRE' : 'A?  B?  C?', x + w / 2, y + 27 + (resuelto ? 0 : Math.sin(t * 5) * 2)); c.restore(); }
  function rayo(x0, y0, x1, y1, sem, a = 1) { const pts = [[x0, y0]]; for (let i = 1; i < 9; i++) pts.push([lerp(x0, x1, i / 9) + (rnd(sem + i) - .5) * 110, lerp(y0, y1, i / 9)]); pts.push([x1, y1]);
    c.save(); c.globalAlpha = a; c.lineJoin = 'round'; c.strokeStyle = 'rgba(160,190,255,.5)'; c.lineWidth = 34; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke();
    c.strokeStyle = '#fff'; c.lineWidth = 10; c.stroke(); c.restore(); }
  function nubes(t, a = 1) { c.fillStyle = `rgba(20,22,36,${.95 * a})`; for (let i = 0; i < 9; i++) { const x = ((i * 170 + t * 30) % (W + 300)) - 150, y = 140 + (i % 3) * 70; c.beginPath(); c.ellipse(x, y, 190, 80, 0, 0, 7); c.fill(); } }
  function esqueleto(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#fff'; c.fillStyle = '#fff'; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath(); c.arc(0, -220, 48, 0, 7); c.fill(); c.fillStyle = '#10143a'; for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 17, -224, 12, 0, 7); c.fill(); } c.fillRect(-14, -196, 28, 6);
    c.beginPath(); c.moveTo(0, -170); c.lineTo(0, -80); for (let i = 0; i < 4; i++) { c.moveTo(-34, -160 + i * 20); c.quadraticCurveTo(0, -150 + i * 20, 34, -160 + i * 20); }
    c.moveTo(0, -150); c.lineTo(70, -250); c.lineTo(80, -320); c.moveTo(0, -150); c.lineTo(-70, -110); c.lineTo(-80, -40); c.moveTo(0, -80); c.lineTo(-30, 0); c.moveTo(0, -80); c.lineTo(30, 0); c.stroke();
    c.fillStyle = '#d9322b'; c.beginPath(); c.moveTo(-46, -238); c.quadraticCurveTo(0, -300, 46, -238); c.closePath(); c.fill(); c.restore(); }

  // ---------- escenas ----------
  const TX = 450; // altura de los textos grandes
  const torreBase = (t, o = {}) => torre(W / 2, HZ - 10, .92, { t, ...o });
  const ledger0 = () => [T('YEAR', '1889'), T('EIFFEL TOWER', 'BRAND NEW', VERDE), T('DEMOLISH', '1909', '#ff9a8a')];
  function frame0(t, lt = 0, d = 3) { paris(t); torreBase(t); const [bx, by] = grua(W + 120, 1760, -.5 + Math.sin(t * 1.6) * .25, t);
    sello(W / 2, 980, 'DEMOLISH · 1909', ROJO, 1 + lt, -.16); }
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); }
      frame0(t, lt, d); C.grande(c, W, TX, lt < d * .55 ? 'DEAD BY 1909?' : 'WHAT SAVED IT?', 1, .95 + .03 * Math.sin(t * 6), ORO);
      return ledger0(); },
    quiz(t, lt, d, l) { const tl = t - l.inicio;
      enCapa(() => frame0(t, 9)); c.filter = 'blur(6px) brightness(.55)'; c.drawImage(oc, 0, 0); c.filter = 'none';
      C.grande(c, W, TX, 'WHAT SAVED IT?', 1, .95, ORO);
      OPC.forEach((_, i) => { const f = clamp((tl - .15 - i * .45) / .3); if (f > 0 && f < .1) sfx('pop', t, .6); tarjeta(700 + i * 190, i, f); });
      const tc = t - (l.fin + .2); // cuenta atrás 3-2-1 en la pausa (sin música: solo tics)
      if (tc > 0) { const n = 3 - Math.floor(tc / .8), f = (tc % .8) / .8; if (n >= 1) { if (f < .05) sfx('tic', t, 1);
        c.save(); c.translate(W / 2, 1270); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 16; c.beginPath(); c.arc(0, 0, 100, 0, 7); c.stroke();
        c.strokeStyle = n === 1 ? ROJO : ORO; c.beginPath(); c.arc(0, 0, 100, -Math.PI / 2, -Math.PI / 2 + 6.283 * (1 - f)); c.stroke();
        const s = 1 + .35 * Math.max(0, 1 - f * 5); c.scale(s, s); c.fillStyle = '#fff'; c.font = '900 130px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(n), 0, 8); c.restore();
        c.fillStyle = '#fff'; c.font = '900 44px Inter'; c.textAlign = 'center'; c.fillText('COMMENT YOUR GUESS', W / 2, 1430); } }
      return [T('YEAR', '1889'), T('DEMOLISH', '1909', '#ff9a8a'), T('SAVED BY', '???', ORO)]; },
    obra(t, lt, d, l) { const k = clamp(lt / d), kt = ease(clamp(lt / (d * .92)));
      if (lt < .05) { sfx('golpe', t, .8); }
      paris(t); torreBase(t, { k: kt });
      // primer plano: el forjador calienta remaches y los lanza al rojo; Bob los caza con las manos
      const fx = 170, fy = 1800; c.fillStyle = '#3a3a3a'; c.fillRect(fx + 70, fy - 150, 120, 150); c.fillStyle = '#ff7a2a'; c.beginPath(); c.ellipse(fx + 130, fy - 150, 60, 18, 0, 0, 7); c.fill();
      c.fillStyle = `rgba(255,150,60,${.35 + .2 * Math.sin(t * 20)})`; c.beginPath(); c.arc(fx + 130, fy - 170, 70, 0, 7); c.fill();
      const ciclo = 1.1, fase = (lt % ciclo) / ciclo, n = Math.floor(lt / ciclo), fallo = n === 2; // el 3.º remache le da en la cabeza
      S.dibujar(c, fx, fy, 1.7, { ...FORJADOR, cara: 'esfuerzo', t, manoD: fase < .2 ? [lerp(60, 130, fase * 5), lerp(-120, -260, fase * 5)] : [130, -260], manoT: [60, -150], codoD: -1 });
      const bx = 860, by = 1800, a0 = [fx + 130, fy - 1.7 * 260], a1 = [bx - 40, by - (fallo ? 1.7 * 330 : 1.7 * 200)];
      if (fase > .15) { const q = clamp((fase - .15) / .7), x = lerp(a0[0], a1[0], q), y = lerp(a0[1], a1[1], q) - Math.sin(q * Math.PI) * 420;
        c.fillStyle = 'rgba(255,120,40,.35)'; c.beginPath(); c.arc(x, y, 30, 0, 7); c.fill(); c.fillStyle = '#ffdd55'; c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill();
        if (Math.abs(q - 1) < .03) sfx(fallo ? 'golpe' : 'clink', t, fallo ? .8 : .5); }
      const duele = fallo && fase > .85 || (n === 3 && fase < .4);
      S.dibujar(c, bx, by, 1.7, { ...BOB, cara: duele ? 'miedo' : 'feliz', t, mira: -.6, dir: -1, salto: duele ? 12 : 0, manoD: duele ? [30, -330] : [70, -200], manoT: duele ? [-30, -330] : [20, -200], codoD: -1, codoT: 1 });
      if (duele) { c.fillStyle = ORO; c.font = '900 64px Inter'; c.textAlign = 'center'; c.fillText('OW!', bx, by - 1.7 * 360); }
      // los números ruedan
      const r1 = clamp((k - .08) / .32), r2 = clamp((k - .52) / .36);
      if (Math.abs(k - .08) < .02) sfx('tics', t, .5, .32 * d); if (Math.abs(k - .52) < .02) sfx('tics', t, .5, .36 * d);
      if (r1 >= 1 && k < .42) sfx('ding', t, .8); if (r2 >= 1 && k < .9) sfx('ding', t, .8);
      if (k < .5) rueda(W / 2, 690, 18038, r1, { etiqueta: 'IRON PARTS', desde: (k - .4) * d });
      else rueda(W / 2, 690, 2500000, r2, { etiqueta: 'RIVETS', desde: (k - .88) * d });
      chispas(W / 2, 690, (k - .4) * d / .9); chispas(W / 2, 690, (k - .88) * d / .9);
      const yr = Math.floor(lerp(1887, 1889.99, kt));
      return [T('YEAR', String(yr)), T('PARTS', r1 >= 1 ? '~18,038' : '…', ORO), T('RIVETS', r2 >= 1 ? '~2.5M' : '…', ORO)]; },
    odio(t, lt, d, l) { const k = clamp(lt / d); paris(t, { gris: .5 }); torreBase(t, { k: .55 });
      // los artistas, furiosos, con el periódico (Le Temps, 14-2-1887)
      c.save(); c.translate(W / 2, 760); c.rotate(-.04); c.fillStyle = '#f2ece0'; c.fillRect(-330, -190, 660, 380); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-330, -190, 660, 380);
      c.fillStyle = INK; c.font = '900 60px serif'; c.textAlign = 'center'; c.fillText('LE TEMPS', 0, -120); c.fillRect(-300, -95, 600, 4); c.font = '900 40px Inter'; c.fillText('PROTEST AGAINST', 0, -40); c.fillText('THE EIFFEL TOWER', 0, 10);
      c.fillStyle = '#8a8478'; for (let r = 0; r < 4; r++) c.fillRect(-290, 50 + r * 30, r % 2 ? 380 : 580, 12); c.restore();
      ARTISTAS.forEach((A, i) => S.dibujar(c, 200 + i * 230, 1780, 1.6, { ...A, cara: 'enfadado', t: t + i, salto: Math.abs(Math.sin(t * 5 + i)) * 10, manoD: [70, -330 + Math.sin(t * 10 + i) * 30], manoT: [-40, -120], codoD: -1, mira: .3 }));
      S.dibujar(c, 900, 1780, 1.6, { ...BOB, cara: 'feliz', t, mira: -.4, dir: -1, manoD: [40, -300], manoT: [-20, -300], codoD: -1, codoT: 1 }); // Bob, el único fan
      c.save(); c.translate(900 - 1.6 * 10, 1780 - 1.6 * 370); c.rotate(.06); c.fillStyle = '#fff'; c.fillRect(-110, -55, 220, 100); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-110, -55, 220, 100);
      c.fillStyle = '#d4342a'; c.font = '900 46px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('I ♥ IT', 0, 0); c.restore();
      sello(W / 2 - 90, 1020, 'USELESS', ROJO, (k - .35) * d / .4, -.12); sello(W / 2 - 70, 1160, 'MONSTROUS', ROJO, (k - .62) * d / .4, .08);
      C.grande(c, W, TX, 'PARIS HATED IT', 1, 1, '#ff9a8a');
      return [T('YEAR', '1887'), T('ARTISTS', 'FURIOUS', '#ff9a8a'), T('BOB', 'A FAN', ORO)]; },
    alto(t, lt, d, l) { const k = clamp(lt / d), m = ease(clamp(k / .75)); paris(t); const tw = torreBase(t);
      // comparación: la Gran Pirámide (~139 m entonces) y el monumento a Washington (~169 m)
      const Y = tw.Y; c.fillStyle = '#e0c088'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(70, Y(0)); c.lineTo(190, Y(463)); c.lineTo(310, Y(0)); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#efe9dc'; c.beginPath(); c.moveTo(860, Y(0)); c.lineTo(872, Y(530)); c.lineTo(884, Y(563)); c.lineTo(896, Y(530)); c.lineTo(908, Y(0)); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#fff'; c.font = '800 30px Inter'; c.textAlign = 'center'; c.fillText('PYRAMID', 190, Y(0) + 40); c.fillText('WASHINGTON', 884, Y(0) + 40); c.fillText('MONUMENT', 884, Y(0) + 74);
      const hy = Y(1000 * m); c.strokeStyle = ORO; c.lineWidth = 8; c.setLineDash([24, 12]); c.beginPath(); c.moveTo(W / 2 + 290, Y(0)); c.lineTo(W / 2 + 290, hy); c.stroke(); c.setLineDash([]);
      c.fillStyle = ORO; c.beginPath(); c.moveTo(W / 2 + 270, hy); c.lineTo(W / 2 + 310, hy); c.lineTo(W / 2 + 290, hy - 26); c.fill();
      if (Math.abs(k - .02) < .02) sfx('tics', t, .5, .73 * d); if (m >= 1 && k < .8) { sfx('ding', t, .9); }
      rueda(W / 2 + 120, Math.max(640, hy + 10), Math.round(984 * m), m, { size: 90, etiqueta: 'FEET', desde: (k - .75) * d });
      chispas(W / 2, Y(1000), (k - .75) * d / .9);
      if (m >= 1) { c.fillStyle = ORO; c.strokeStyle = INK; c.lineWidth = 4; const cx = W / 2, cy = Y(1060) - 30 - Math.sin(t * 4) * 6; c.beginPath(); c.moveTo(cx - 50, cy + 30); c.lineTo(cx - 50, cy - 10); c.lineTo(cx - 25, cy + 10); c.lineTo(cx, cy - 30); c.lineTo(cx + 25, cy + 10); c.lineTo(cx + 50, cy - 10); c.lineTo(cx + 50, cy + 30); c.closePath(); c.fill(); c.stroke(); }
      // Bob, asomado en la 2.ª planta, saludando (el medidor sube)
      S.dibujar(c, W / 2 + 70, Y(383) - 14, .42, { ...BOB, cara: 'feliz', t, manoD: [60, -300 + Math.sin(t * 9) * 40], manoT: [-40, -120], codoD: -1, inclina: .3 });
      C.grande(c, W, TX, m >= 1 ? '#1 ON EARTH' : 'THE TALLEST?', 1, 1, ORO);
      return [T('YEAR', '1889'), T('HEIGHT', m >= 1 ? '~984 FT' : '…', ORO), T('RANK', m >= 1 ? '#1 ON EARTH' : '?', m >= 1 ? VERDE : '#fff')]; },
    permiso(t, lt, d, l) { const k = clamp(lt / d), r = clamp((k - .05) / .45); paris(t); torreBase(t);
      if (Math.abs(k - .05) < .02) sfx('tics', t, .5, .45 * d);
      const ang = -.15 + Math.sin(t * 2.2) * .35 * clamp((k - .5) * 4); const [bx, by] = grua(W + 60, 1780, ang, t);
      // Bob come una baguette justo debajo de la bola
      S.dibujar(c, 820, 1780, 1.6, { ...BOB, cara: 'feliz', t, mira: -.3, manoD: [40, -250], manoT: [-20, -160], codoD: -1, prop: null });
      c.save(); c.translate(820 + 1.6 * 40, 1780 - 1.6 * 250); c.rotate(-.9); c.fillStyle = '#d9a45a'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.roundRect(-14, -90, 28, 180, 14); c.fill(); c.stroke(); c.restore();
      if (k > .55) { c.fillStyle = ROJO; c.font = '900 120px Inter'; c.textAlign = 'center'; c.fillText('!', 820, 1780 - 1.6 * 420 + Math.sin(t * 12) * 8); }
      rueda(W / 2, 700, 1889 + Math.round(20 * ease(r)), r, { size: 120, año: true, etiqueta: r >= 1 ? 'PERMIT EXPIRES' : '20-YEAR PERMIT', desde: (k - .5) * d });
      if (r >= 1 && k < .53) sfx('golpe', t, .9);
      sello(W / 2, 1000, 'DEMOLITION', ROJO, (k - .5) * d / .4, -.1);
      C.grande(c, W, TX, r >= 1 ? 'THEN: GONE?' : 'ONLY 20 YEARS', 1, 1, r >= 1 ? '#ff9a8a' : ORO);
      return [T('YEAR', String(1889 + Math.round(20 * ease(r)))), T('PERMIT', '~20 YRS', ORO), T('THEN', r >= 1 ? 'DEMOLISH' : '…', '#ff9a8a')]; },
    wait(t, lt, d, l) { const k = clamp(lt / d); if (lt < .05) { sfx('rayado', t, 1); }
      // 1) congelado en gris  2) zoom a la cima: ¡el cable!  3) la tarjeta C se pone verde (el quiz se paga)
      const z = lerp(1, 2.3, ease(clamp((k - .22) / .35))), ty = 470;
      enCapa(() => { c.save(); c.translate(W / 2, ty); c.scale(z, z); c.translate(-W / 2, -ty); paris(9); torreBase(9, { antena: ease(clamp((k - .3) / .3)) }); c.restore(); });
      c.filter = k < .3 ? 'grayscale(1) contrast(1.2)' : 'none'; c.drawImage(oc, 0, 0); c.filter = 'none';
      if (k < .3) { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 0, W, H); C.grande(c, W, 900, 'WAIT.', 1, 1.6 + .2 * Math.max(0, 1 - lt * 5), '#ffffff'); }
      else { const a = clamp((k - .45) * 6); c.strokeStyle = ROJO; c.lineWidth = 12; c.globalAlpha = a; c.beginPath(); c.ellipse(W / 2, 560, 330, 260, 0, -1.4, -1.4 + 6.283 * a); c.stroke(); c.globalAlpha = 1;
        if (a > 0) { c.fillStyle = '#fff'; c.font = '900 60px Inter'; c.textAlign = 'center'; c.fillText('RADIO ANTENNA', W / 2, 930); } }
      const kc = clamp((k - .7) / .1); if (kc > 0 && kc < .2) sfx('ding', t, 1);
      if (k > .66) { tarjeta(1130, 0, 1, 'no'); tarjeta(1270, 2, clamp((k - .66) / .06), kc > 0 ? 'ok' : null); chispas(W / 2, 1270, (k - .7) * d / .9, 30, [VERDE, '#fff', ORO]); }
      C.grande(c, W, TX, k < .3 ? 'HOLD ON' : 'THE ANSWER: C', 1, 1, k < .3 ? '#fff' : VERDE);
      return [T('YEAR', '1909'), T('ON TOP', k < .3 ? '?' : 'ANTENNA', ORO), T('SAVED BY', kc > 0 ? 'A WIRE' : '???', kc > 0 ? VERDE : ORO)]; },
    radio(t, lt, d, l) { const k = clamp(lt / d); paris(t); torreBase(t, { antena: 1, ondas: true });
      sello(W / 2, 980, 'DEMOLISH · 1909', ROJO, 9, -.16, ease(clamp((k - .15) / .2))); sello(W / 2, 1190, 'SAVED', VERDE, (k - .4) * d / .4, .06);
      if (Math.abs(k - .4) < .02) sfx('ding', t, .9); chispas(W / 2, 1190, (k - .42) * d / .9, 30, [VERDE, '#fff', ORO]);
      // el telegrafista del ejército, en primer plano
      c.fillStyle = '#6b4a2b'; c.fillRect(640, 1640, 360, 30); c.fillRect(660, 1670, 20, 120); c.fillRect(960, 1670, 20, 120); c.fillStyle = '#2a2a2a'; c.fillRect(760, 1610, 90, 30); c.fillStyle = '#c9a23a'; c.fillRect(800, 1592 + (Math.sin(t * 30) > .3 ? 6 : 0), 40, 10);
      S.dibujar(c, 600, 1800, 1.6, { ...SOLDADO, cara: 'serio', t, mira: .5, manoD: [130, -150 + (Math.sin(t * 30) > .3 ? 6 : 0)], manoT: [60, -130], codoD: -1 });
      c.fillStyle = '#9ad0ff'; c.font = '900 50px Inter'; c.textAlign = 'center'; c.fillText('· · · — — — · · ·'.slice(0, 1 + Math.floor((t * 8) % 18)), 820, 1530);
      C.grande(c, W, TX, k < .4 ? 'THE ARMY NEEDED IT' : 'SAVED BY RADIO', 1, k < .4 ? .9 : 1, k < .4 ? '#fff' : VERDE);
      return [T('YEAR', '~1910'), T('TOWER', k < .4 ? 'RADIO STATION' : 'SAVED', VERDE), T('PERMIT', '+~70 YRS', ORO)]; },
    bob(t, lt, d, l) { const k = clamp(lt / d); if (lt < .05) sfx('trueno', t, .5);
      paris(t, { noche: true }); nubes(t); const top = 820, sc = 3.2; torre(W / 2, top + 1000 * sc, sc, { t, noche: true, antena: 1, sinBandera: true }); P.lluvia(c, W, H, t, 1);
      const fl = [.35, .75].some(x => Math.abs(k - x) < .025); if (fl) { c.fillStyle = 'rgba(200,210,255,.35)'; c.fillRect(0, 0, W, H); }
      const sube = ease(clamp(k / .6)), bx = W / 2 - 40, by = lerp(1250, 900, sube);
      S.dibujar(c, bx, by, .95, { ...BOB, cara: k > .6 ? 'feliz' : 'esfuerzo', t, manoD: k > .6 ? [70, -330] : [40, -260 + Math.sin(t * 8) * 30], manoT: [80, -200], codoD: -1, prop: k > .6 ? null : 'martillo', salto: 0, mira: .3 });
      if (k > .6) { c.fillStyle = '#fff'; c.font = '900 80px Inter'; c.textAlign = 'center'; c.fillText('👍', bx + 120, by - 380); }
      C.grande(c, W, TX + 40, 'IN A THUNDERSTORM?', 1, .95, ORO);
      return [T('YEAR', '~1910'), T('WEATHER', 'STORM', '#9ad0ff'), T('BOB', 'ON TOP', ORO)]; },
    bob2(t, lt, d, l) { const tf = lt, golpe = .25;
      paris(t, { noche: true }); nubes(t); const top = 820, sc = 3.2; torre(W / 2, top + 1000 * sc, sc, { t, noche: true, antena: 1, sinBandera: true }); P.lluvia(c, W, H, t, 1);
      const bx = W / 2 - 40, by = 900;
      if (Math.abs(tf - golpe) < .02) { sfx('trueno', t, 1); sfx('chispazo', t, .7); sfx('boom', t, .8); }
      if (tf < golpe) S.dibujar(c, bx, by, .95, { ...BOB, cara: 'feliz', t, manoD: [70, -330], manoT: [80, -200], codoD: -1, mira: .3 });
      else if (tf < golpe + .35) { c.fillStyle = '#10143a'; c.fillRect(0, 0, W, H); rayo(bx + 300, 0, bx + 66, by - 330, 3); esqueleto(bx, by, .95); } // rayos X (un solo destello)
      else { const q = clamp((tf - golpe - .35) / 1.2);
        enCapa(() => { S.dibujar(c, bx, by, .95, { ...BOB, cara: 'muerto', t, manoD: [70, -330], manoT: [80, -200], codoD: -1, inclina: .15 * q }); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(25,18,12,.78)'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; });
        c.drawImage(oc, 0, 0); for (let i = 0; i < 4; i++) { const f = (tf * .8 + i / 4) % 1; c.fillStyle = `rgba(120,120,130,${.5 * (1 - f)})`; c.beginPath(); c.arc(bx + Math.sin(i + tf * 3) * 30, by - 300 - f * 260, 30 + f * 40, 0, 7); c.fill(); }
        const g = clamp((tf - golpe - .7) / 1.2); if (g > 0) S.fantasma(c, bx, by - 40, .95, g, t); }
      if (tf >= golpe && tf < golpe + .12) { c.fillStyle = `rgba(255,255,255,${1 - (tf - golpe) / .12})`; c.fillRect(0, 0, W, H); }
      C.grande(c, W, TX + 40, 'BOB, BUDDY. NO.', 1, 1, '#ff9a8a');
      return [T('YEAR', '~1910'), T('WEATHER', 'STORM', '#9ad0ff'), T('BOB', tf < golpe ? 'ON TOP' : 'GHOST', tf < golpe ? ORO : '#c9c4ff')]; },
    final(t, lt, d, l) { paris(t); torreBase(t, { antena: 1, ondas: true }); sello(W / 2, 1000, 'SAVED BY A WIRE', VERDE, 9, -.08);
      C.grande(c, W, TX, 'STILL STANDING', 1, 1, ORO); return [T('YEAR', 'TODAY'), T('EIFFEL TOWER', 'STILL HERE', VERDE), T('AGE', '~137 YRS', ORO)]; },
  };
  // golpes de zoom (fracción de la escena o, si es negativo, segundos desde el inicio) → boom
  const GOLPES = { gancho: [0], obra: [.40, .88], odio: [.35, .62], alto: [.75], permiso: [.5], wait: [0, .7], radio: [.4] };
  // nivel del medidor BOB DANGER por escena: [desde, hasta]
  const NIVEL = { gancho: [.08, .08], quiz: [.08, .08], obra: [.08, .3], odio: [.3, .3], alto: [.3, .5], permiso: [.5, .72], wait: [.72, .72], radio: [.72, .72], bob: [.72, .96], bob2: [.96, 1], final: [.08, .08] };
  const CHIP = new Set(['obra', 'odio', 'alto', 'permiso']), CHIP_OK = new Set(['radio']);

  function vuelta(t, k, l, lt, d, v0) { // vuelta al fotograma 0: la torre con el sello DEMOLISH 1909
    const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5);
    const f0 = () => { frame0(tf, 0); C.grande(c, W, TX, 'DEAD BY 1909?', 1, .95 + .03 * Math.sin(tf * 6), ORO); };
    if (kk < 1) { enCapa(f0); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); }
    f0(); return ledger0(); }
  window.miniatura = function (cx, MW, MH) { // la torre con el sello DEMOLISH 1909 y Bob asustado
    const prev = c; c = cx; const v = MW > MH; c.save();
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(380, -330); c.scale(.55, .55); paris(1); torreBase(1); sello(W / 2, 980, 'DEMOLISH · 1909', ROJO, 9, -.16); c.restore(); }
    else { c.scale(MW / W, MH / H); paris(1); torreBase(1); sello(W / 2, 980, 'DEMOLISH · 1909', ROJO, 9, -.16); }
    S.dibujar(c, v ? 230 : 300, v ? 700 : 1800, v ? 1.9 : 2.4, { ...BOB, cara: 'miedo', mira: 1, t: 1, manoD: [70, -300], manoT: [-70, -300], codoD: -1, codoT: 1 });
    c.save(); if (v) c.translate(860 - 540, 0); C.grande(c, 1080, v ? 110 : 330, 'DEAD BY 1909?', 1, v ? 1 : 1.2, ORO); c.restore();
    c.restore(); c = prev; };

  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    const L = TL.lineas; let i = 0;
    for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    let z = 1; for (const g of GOLPES[l.escena] || []) { const tp = g < 0 ? -g : g * d; if (lt >= tp) { z += .09 * Math.exp(-(lt - tp) * 7); if (lt - tp < .04) sfx('boom', s0 + tp, .45); } }
    c.save(); if (z > 1.001) { c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45); }
    const v0 = L[L.length - 1].fin + .35;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.gancho)(t, lt, d, l);
    c.restore();
    if (i > 0 && L[i - 1].escena !== l.escena && lt < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .4); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(\d{4}|…)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    const nv = NIVEL[l.escena] || [.08, .08]; medidor(lerp(nv[0], nv[1], ease(clamp(lt / Math.max(.1, d * .8)))), t);
    if (CHIP.has(l.escena)) chip(t, false); if (CHIP_OK.has(l.escena)) chip(t, true);
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, null, { pop: true });
  };
  window.__ready = true;
})();
