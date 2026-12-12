// Short 026 · La plaga del baile, Estrasburgo 1518 (reglas 19-21b, voz C3).
// escenas: gancho | semana | mes | cura | colapso | bob | bob2 | final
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
  const caja = (txt, y = 1730, col = ORO, w = 900) => { const p = 1 + .05 * Math.sin(NOW * 8); c.save(); c.translate(W / 2, y); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.9)'; c.beginPath(); c.roundRect(-w / 2, -55, w, 110, 30); c.fill(); c.strokeStyle = col; c.lineWidth = 5; c.stroke(); c.fillStyle = col; c.font = '900 50px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 4, w - 40); c.restore(); };

  // ---------- reparto y decorados (nuevos: Estrasburgo, 1518) ----------
  const TROFFEA = S.nuevo({ cuerpo: '#8a3a3a', cuello: '#f0e6d6', cinto: '#5a2a1a', cofia: '#d9a23a' });
  const VECINOS = [S.nuevo({ cuerpo: '#4a5a3a', cuello: '#e0d8c8', pelo: 'corto', colorPelo: '#5a3a1a' }), S.nuevo({ cuerpo: '#6a4a6a', cuello: '#f0e6d6', cofia: '#2a6a8a' }), S.nuevo({ cuerpo: '#7a6a3a', cuello: '#e0d8c8', pelo: 'despeinado', colorPelo: '#3a2a1a' }), S.nuevo({ cuerpo: '#3a4a6a', cuello: '#f0e6d6', cofia: '#c9a26a' })];
  const MUSICO = S.nuevo({ cuerpo: '#c8a03a', cuello: '#8a2a2a', pelo: 'corto', colorPelo: '#2a1a10' });
  const BOB = { ...S.BOB, cuerpo: '#6a5a8a', cuello: '#e8e2d2' };
  const HEAD = -220, HR = 52;
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  // pose de baile: brazos arriba alternando, salto; v = intensidad (0..1), f = fase
  const baila = (t, f = 0, v = 1) => { const a = Math.sin(t * 7 * v + f), b = Math.cos(t * 7 * v + f); return { manoD: [90 + 30 * a, -330 - 30 * b], codoD: -1, manoT: [-90 + 30 * b, -320 - 30 * a], codoT: 1, salto: Math.abs(a) * 30 * v, inclina: .15 * a * v }; };
  const bailarin = (ropa, x, y, s, t, f, v = 1, cara = 'sorpresa') => { const p = baila(t, f, v); S.dibujar(c, x, y - p.salto * s, s, { ...ropa, t, cara, ...p }); };
  function ciudad(t, tarde = 0) { const g = c.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, tarde ? '#e88a5a' : '#9ac8e8'); g.addColorStop(1, tarde ? '#f8d0a0' : '#eaf2f4'); c.fillStyle = g; c.fillRect(0, 0, W, 1200);
    c.fillStyle = '#c87a6a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(770, 1000); c.lineTo(770, 520); c.lineTo(810, 300); c.lineTo(850, 520); c.lineTo(850, 1000); c.fill(); c.stroke();
    for (let i = 0; i < 6; i++) { const x = i * 190 - 20, h = 520 + (i % 3) * 60; c.fillStyle = '#f0e2c8'; c.fillRect(x, 1200 - h, 190, h); c.strokeRect(x, 1200 - h, 190, h); c.fillStyle = '#8a3a2a'; c.beginPath(); c.moveTo(x - 10, 1200 - h); c.lineTo(x + 95, 1200 - h - 130); c.lineTo(x + 200, 1200 - h); c.fill(); c.stroke();
      c.strokeStyle = '#5a3a2a'; c.lineWidth = 10; c.beginPath(); c.moveTo(x, 1200 - h + 140); c.lineTo(x + 190, 1200 - h + 140); c.moveTo(x + 10, 1200 - h + 10); c.lineTo(x + 180, 1200 - h + 140); c.moveTo(x + 180, 1200 - h + 10); c.lineTo(x + 10, 1200 - h + 140); c.stroke(); c.strokeStyle = INK; c.lineWidth = 5;
      c.fillStyle = '#4a5a6a'; c.fillRect(x + 60, 1200 - h + 200, 70, 90); c.strokeRect(x + 60, 1200 - h + 200, 70, 90); }
    c.fillStyle = '#a89878'; c.fillRect(0, 1200, W, H); c.strokeStyle = 'rgba(60,50,40,.3)'; c.lineWidth = 3; for (let f = 0; f < 10; f++) for (let i = 0; i < 8; i++) c.strokeRect(i * 140 + (f % 2) * 70 - 70, 1200 + f * 72, 140, 72); }
  function flauta(x, y, s, t) { c.save(); c.translate(x, y); c.rotate(-.5); c.fillStyle = '#7a5a2a'; c.fillRect(0, -6 * s, 120 * s, 12 * s); c.restore(); for (let i = 0; i < 3; i++) { const q = (t * 1.2 + i / 3) % 1; c.globalAlpha = 1 - q; etq(x + 120 + q * 140, y - 120 - q * 180 + Math.sin(q * 9) * 20, '♪', ORO, 60); c.globalAlpha = 1; } }
  function tambor(x, y, s, t) { c.fillStyle = '#c84a3a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(x, y, 70 * s, 26 * s, 0, 0, 7); c.fill(); c.stroke(); c.fillRect(x - 70 * s, y, 140 * s, 90 * s); c.strokeRect(x - 70 * s, y, 140 * s, 90 * s); c.fillStyle = '#f0e6d0'; c.beginPath(); c.ellipse(x, y, 70 * s, 26 * s, 0, 0, 7); c.fill(); c.stroke(); }
  function sudor(x, y, t) { c.fillStyle = '#7ac8f0'; for (let i = 0; i < 4; i++) { const q = (t * 2 + i / 4) % 1; c.beginPath(); c.arc(x + (i - 1.5) * 40, y + q * 120, 8, 0, 7); c.fill(); } }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('cura')) - .1], [ini(esc('cura')) + .15, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: la plaza; una mujer baila sola y los vecinos la miran; sello CAN'T STOP ----------
  const ledger0 = () => [T('WHERE', 'STRASBOURG'), T('WHEN', '1518'), T('DANCERS', '1', ORO)];
  const gancho0 = (t, k = 1) => { ciudad(t); S.dibujar(c, 140, SUELO + 60, 1.2, { ...VECINOS[0], t, cara: 'sorpresa', mira: .7 }); S.dibujar(c, 930, SUELO + 60, 1.2, { ...VECINOS[1], t, cara: 'miedo', mira: -.7 });
    bailarin(TROFFEA, 540, SUELO + 120, 2.3, t, 0, 1, 'miedo'); sudor(540, 900, t); if (k != null) R.sello(c, 540, 640, 'CAN\'T STOP', ROJO, k, -.08, 0, 100); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('ritmo', 0, .5, 1.5); } gancho0(t, .1 + lt / .5); big('STRASBOURG · 1518', TX, .95, '#ffffff'); return ledger0(); },
    // frase 2: una semana después, decenas bailan con ella
    semana(t, lt, d, l) { const k = lt / d; ciudad(t); const n = Math.floor(clamp(k / .6) * 12); for (let i = 0; i < n; i++) bailarin(VECINOS[i % 4], 120 + (i % 6) * 170, SUELO - 60 + Math.floor(i / 6) * 200, 1.0 + Math.floor(i / 6) * .2, t, i * 1.3, 1);
      bailarin(TROFFEA, 540, SUELO + 160, 1.8, t, 0, 1, 'miedo'); if (n > 0 && n < 12 && (t * 4) % 1 < .1) sfx('pop', t, .4); R.rueda(c, W / 2, 1740, 34, clamp(k / .6), { prefijo: '~', etiqueta: 'DANCERS AFTER 1 WEEK', size: 100 }); if (Math.abs(k - .6) < .03) sfx('ding', t, 1);
      big('ONE WEEK LATER', TX, 1, '#ffffff'); return [T('DAY', '7'), T('DANCERS', k > .6 ? '~34' : '…', ROJO), T('STOPPED', '0', ROJO)]; },
    // un mes: una multitud
    mes(t, lt, d, l) { const k = lt / d; ciudad(t, 1); for (let f = 0; f < 4; f++) for (let i = 0; i < 9; i++) { const s = .55 + f * .18; bailarin(VECINOS[(i + f) % 4], 60 + i * 120 + (f % 2) * 60, 1220 + f * 110, s, t, i + f * 2, 1, f === 3 ? 'cansado' : 'sorpresa'); }
      R.rueda(c, W / 2, 1760, 400, clamp(k / .6), { prefijo: 'UP TO ', etiqueta: 'DANCERS IN A MONTH', size: 100 }); if (Math.abs(k - .6) < .03) sfx('ding', t, 1.1);
      big('ONE MONTH LATER', TX, 1, '#ffffff'); return [T('DAY', '~30'), T('DANCERS', k > .6 ? 'UP TO ~400' : '…', ROJO), T('CITY', 'PANICKING', ORO)]; },
    // la cura: más baile, con escenario y músicos
    cura(t, lt, d, l) { const k = lt / d; ciudad(t, 1); c.fillStyle = '#8a5a2a'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(120, 1180, 840, 70); c.strokeRect(120, 1180, 840, 70); for (const x of [150, 930]) { c.fillRect(x - 15, 1250, 30, 200); }
      S.dibujar(c, 260, 1180, 1.2, { ...MUSICO, t, cara: 'feliz', manoD: [80, -190], codoD: -1 }); flauta(320, 960, 1, t); S.dibujar(c, 820, 1180, 1.2, { ...MUSICO, t, cara: 'feliz', manoD: [60, -100 + Math.sin(t * 14) * 30], codoD: 1 }); tambor(880, 1080, .8, t);
      for (let i = 0; i < 5; i++) bailarin(VECINOS[i % 4], 160 + i * 190, SUELO + 260, 1.1, t, i, 1, 'cansado'); if (lt < .05) sfx('ritmo', t, .8, d);
      if (k > .4) R.sello(c, W / 2, 640, 'MORE DANCING', VERDE, (k - .4) / .2, -.06, 0, 90); big('THE CURE?', TX, 1.1, ORO); return [T('CURE', 'MORE DANCING', VERDE), T('MUSICIANS', 'HIRED', ORO), T('IDEA', 'BAD', ROJO)]; },
    colapso(t, lt, d, l) { const k = lt / d; ciudad(t, 1); for (let i = 0; i < 5; i++) { const cae = clamp((k - i * .1) / .3); if (cae < 1) bailarin(VECINOS[i % 4], 140 + i * 200, SUELO + 140, 1.3, t, i, 1 - cae * .7, 'cansado'); else S.dibujar(c, 140 + i * 200, SUELO + 140, 1.3, { ...VECINOS[i % 4], t, cara: 'muerto', inclina: 1.4 }); }
      if (k > .5 && (t * 3) % 1 < .05) sfx('golpe', t, .4); big('UNTIL THEY DROPPED', TX, .95, ROJO); return [T('DANCERS', 'COLLAPSING', ROJO), T('DEATHS', 'REPORTED?', ORO), T('PROOF', 'UNCLEAR')]; },
    bob(t, lt, d, l) { const k = lt / d; ciudad(t); for (let i = 0; i < 4; i++) bailarin(VECINOS[i], 120 + i * 280, SUELO - 40, .9, t, i, 1); const bx = lerp(-100, 540, ease(clamp(k / .5)));
      if (k < .5) bob(bx, SUELO + 160, 2.2, { cara: 'feliz', anda: t * 1.6 }); else bailarin(BOB, 540, SUELO + 160, 2.2, t, 0, 1, 'feliz'); if (k > .5) etq(780, 760, 'JUST ONE SONG', '#fff', 60, -.06);
      big('BOB JOINED IN', TX, 1.05, ORO); return [T('BOB', 'DANCING', ORO), T('PLAN', '1 SONG'), T('DANCERS', '~400')]; },
    bob2(t, lt, d, l) { const k = lt / d; ciudad(t, 1); const dia = Math.min(3, 1 + Math.floor(k * 4)); const cae = clamp((k - .65) / .15);
      if (cae < 1) { bailarin(BOB, 540, SUELO + 160, 2.2, t * (1 - k * .6), 0, 1 - k * .5, k > .4 ? 'cansado' : 'esfuerzo'); sudor(540, 880, t); }
      else S.dibujar(c, 540, SUELO + 160, 2.2, { ...BOB, t, cara: 'muerto', inclina: 1.4 }); etq(820, 700, `DAY ${dia}`, ORO, 80);
      if (k > .75) { if (k < .78) { sfx('golpe', t, 1.1); sfx('boom', t, .6); } S.fantasma(c, 540, SUELO - 120, 1.6, clamp((k - .75) / .25 * 1.2), t); R.sello(c, W / 2, 1720, 'RIP BOB', ROJO, (k - .78) / .1, -.06, 0, 90); }
      big('THREE DAYS', TX, 1.1, ROJO); return [T('BOB', k > .75 ? 'GHOST' : 'DANCING', k > .75 ? '#c9c4ff' : ORO), T('DAYS', String(dia), ROJO), T('LEGS', k > .65 ? 'QUIT' : 'TIRED', ROJO)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); c.fillStyle = '#20222c'; c.fillRect(0, 0, W, H); bailarin(TROFFEA, 540, 1300, 2.0, t, 0, .8, 'miedo');
      ['STRESS?', 'MOULDY BREAD?', 'A CURSE?'].forEach((s, i) => etq(220 + i * 320, 800 + (i % 2) * 120, s, [ORO, VERDE, ROJO][i], 50, (i - 1) * .08));
      big('WHAT CAUSED IT?', TX, 1.05, ORO); caja('YOUR THEORY? ↓'); return [T('DANCERS', 'UP TO ~400'), T('CAUSE', 'UNKNOWN', ROJO), T('YOU', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], semana: [.6], mes: [.6], cura: [.4], colapso: [], bob: [.5], bob2: [.75], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, '1518: 400 PEOPLE', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'COULDN\'T STOP DANCING', 1, .75, ORO); c.restore();
    c.restore(); c = prev; };

  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => gancho0(tf, 1)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); } gancho0(tf, 1); return ledger0(); }
  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    NOW = t; const L = TL.lineas; let i = 0; for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx) * (1 + .06 * clamp(lt / d)); c.save(); if (z > 1.001) { c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45); }
    const v0 = L[L.length - 1].fin + .3;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.gancho)(t, lt, d, l);
    c.restore();
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .4); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(\d[\d,]*|…)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, null, { pop: true });
  };
  window.__ready = true;
})();
