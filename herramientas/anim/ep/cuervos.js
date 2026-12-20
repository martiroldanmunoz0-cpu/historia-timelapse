// Short 032 · Los cuervos de la Torre de Londres; George, despedido en 1986 (reglas 19-21b, voz C3).
// escenas: gancho | leyenda | seis | george | zoo | bob | bob2 | final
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
  // ---------- reparto y decorados (nuevos: Torre de Londres; cuervos) ----------
  const WARDER = S.nuevo({ cuerpo: '#1a1a3a', cuello: '#c8282d', franja: '#c8282d', cinto: '#c8282d', pelo: 'corto', colorPelo: '#8a8a8a' });
  const BOB = { ...S.BOB, cuerpo: '#1a1a1e', cuello: '#3a3a44' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  // cuervo: x,y = patas; o.antena (antena de TV en el pico), o.aleteo (0..1), o.dir, o.maleta
  function cuervo(x, y, s, t, o = {}) { const d = o.dir || 1, al = o.aleteo || 0; c.save(); c.translate(x, y); c.scale(d * s, s); c.strokeStyle = INK; c.lineWidth = 4;
    c.strokeStyle = '#3a3a3a'; c.lineWidth = 5; for (const lx of [-10, 10]) { c.beginPath(); c.moveTo(lx, -50); c.lineTo(lx, 0); c.lineTo(lx + 12, 0); c.stroke(); }
    c.fillStyle = '#14141c'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-40, -80); c.lineTo(-95, -60); c.lineTo(-90, -45); c.lineTo(-35, -60); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0, -85, 52, 40, -.25, 0, 7); c.fill(); c.stroke();
    c.save(); c.translate(-5, -95); c.rotate(-al * 1.2 + Math.sin(t * 3) * .03); c.fillStyle = '#22222c'; c.beginPath(); c.ellipse(-20, 0, 45, 20, -.3, 0, 7); c.fill(); c.stroke(); c.restore();
    c.fillStyle = '#14141c'; c.beginPath(); c.arc(40, -130, 28, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#4a4a52'; c.beginPath(); c.moveTo(60, -140); c.lineTo(100, -128); c.lineTo(60, -118); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(46, -138, 6, 0, 7); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(48, -138, 3, 0, 7); c.fill();
    if (o.antena) { c.strokeStyle = '#b8bcc4'; c.lineWidth = 6; c.beginPath(); c.moveTo(80, -130); c.lineTo(150, -200); c.moveTo(100, -150); c.lineTo(80, -180); c.moveTo(120, -170); c.lineTo(100, -200); c.moveTo(140, -190); c.lineTo(125, -215); c.stroke(); }
    if (o.maleta) { c.fillStyle = '#8a5a2a'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(70, -110, 50, 36); c.strokeRect(70, -110, 50, 36); c.beginPath(); c.moveTo(85, -110); c.lineTo(85, -122); c.lineTo(105, -122); c.lineTo(105, -110); c.stroke(); }
    c.restore(); }
  function torre(x, base, s, cae = 0) { c.save(); c.translate(x, base); c.rotate(cae * .25); c.scale(s, s); c.fillStyle = '#e8e0cc'; c.strokeStyle = INK; c.lineWidth = 5;
    c.fillRect(-260, -420, 520, 420); c.strokeRect(-260, -420, 520, 420); for (let bx = -260; bx < 260; bx += 40) { c.fillRect(bx, -445, 22, 25); c.strokeRect(bx, -445, 22, 25); }
    for (const tx of [-260, 230]) { c.fillStyle = '#e8e0cc'; c.fillRect(tx - 10, -520, 50, 100); c.strokeRect(tx - 10, -520, 50, 100); c.fillStyle = '#6a7a8a'; c.beginPath(); c.moveTo(tx - 16, -520); c.quadraticCurveTo(tx + 15, -600, tx + 46, -520); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle = '#3a3a44'; for (let wy = -360; wy < -60; wy += 110) for (let wx = -200; wx < 200; wx += 100) { c.beginPath(); c.moveTo(wx, wy + 60); c.lineTo(wx, wy + 15); c.arc(wx + 15, wy + 15, 15, Math.PI, 0); c.lineTo(wx + 30, wy + 60); c.closePath(); c.fill(); }
    c.restore(); }
  function cesped(t, tarde = 0) { const g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, tarde ? '#4a4a6a' : '#9ab8d8'); g.addColorStop(1, tarde ? '#c89a7a' : '#e8eef0'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO);
    torre(540, 1150, 1.25); c.fillStyle = '#5a8a3a'; c.fillRect(0, 1150, W, H - 1150); c.fillStyle = '#4a7a2e'; for (let i = 0; i < 40; i++) c.fillRect((i * 97) % W, 1180 + (i * 53) % (H - 1200), 26, 6); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: cuervo con una antena de TV rota en el pico ante la Torre; sello FIRED ----------
  const ledger0 = () => [T('WHO', 'RAVEN GEORGE'), T('YEAR', '1986'), T('STATUS', 'FIRED', ROJO)];
  const gancho0 = (t, k = 1) => { cesped(t); cuervo(470, SUELO + 160, 3.0, t, { antena: true }); if (k != null) R.sello(c, 560, 640, 'FIRED', ROJO, k, -.1, 0, 120); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('cuervo', 0, 1); sfx('golpe', 0, .8); } gancho0(t, .1 + lt / .5); big('TOWER OF LONDON', TX, .95, '#ffffff'); return ledger0(); },
    // leyenda: si se van, cae el reino
    leyenda(t, lt, d, l) { const k = lt / d, g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, '#2a2a3a'); g.addColorStop(1, '#7a6a7a'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO);
      const cae = clamp((k - .55) / .35); c.save(); if (cae > 0 && cae < 1) c.translate(rnd(-6, 6), 0); torre(540, 1150, 1.25, cae * .4); c.restore(); c.fillStyle = '#3a5a2a'; c.fillRect(0, 1150, W, H - 1150);
      for (let i = 0; i < 6; i++) { const q = clamp((k - .15 - i * .04) / .4); cuervo(200 + i * 130 + q * 600, 600 - q * 500 + (i % 2) * 40, .9, t + i, { aleteo: q > 0 ? .5 + .5 * Math.sin(t * 14 + i) : 0 }); }
      if (k > .2 && k < .25) sfx('cuervo', t, .8); if (Math.abs(k - .55) < .03) sfx('derrumbe', t, 1);
      if (cae > 0) { c.save(); c.translate(540, 900 + cae * 500); c.rotate(cae * 2); c.fillStyle = '#e8b830'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-70, 40); c.lineTo(-70, -20); c.lineTo(-35, 10); c.lineTo(0, -40); c.lineTo(35, 10); c.lineTo(70, -20); c.lineTo(70, 40); c.closePath(); c.fill(); c.stroke(); c.restore(); }
      etq(540, 1290, 'IF THEY LEAVE…', '#fff', 70, -.04);
      big('THE LEGEND', TX, 1.15, ORO); return [T('RAVENS', k > .2 ? 'LEAVING' : 'HOME', ROJO), T('KINGDOM', cae > 0 ? 'FALLS' : 'OK', ROJO), T('PROOF', 'NONE')]; },
    // al menos 6 + 1 de repuesto
    seis(t, lt, d, l) { const k = lt / d; cesped(t); const n = Math.floor(clamp(k / .55) * 7); for (let i = 0; i < n; i++) cuervo(110 + i * 145, 1330 + (i % 2) * 30, 1.0, t + i, { dir: i % 2 ? -1 : 1 }); if (n > 0 && (t * 8) % 1 < .1 && k < .6) sfx('pop', t, .4);
      if (n >= 7) etq(930, 1150, 'SPARE', ORO, 60, .08); S.dibujar(c, 960, SUELO + 300, 1.5, { ...WARDER, t, cara: 'serio', mira: -.5 });
      R.rueda(c, 360, 1730, 6, clamp(k / .5), { etiqueta: 'AT LEAST', size: 100 }); if (k > .6) etq(640, 1730, '+1', ORO, 110, 0);
      big('AT LEAST SIX', TX, 1.1, '#ffffff'); return [T('RAVENS', '~6 MIN', ORO), T('SPARE', k > .6 ? '+1' : '…', ORO), T('KEEPER', 'RAVENMASTER')]; },
    // George destroza antenas de TV
    george(t, lt, d, l) { const k = lt / d; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9ab8d8'); g.addColorStop(1, '#e8eef0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = '#7a3a2a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-20, 1500); c.lineTo(540, 1050); c.lineTo(1100, 1500); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#8a8a8a'; c.fillRect(0, 1500, W, H);
      for (let i = 0; i < 3; i++) { const ax = 300 + i * 240, rota = k > .2 + i * .2; c.save(); c.translate(ax, 1200 + Math.abs(ax - 540) * .7); if (rota) c.rotate(.9 + i * .3); c.strokeStyle = '#b8bcc4'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -260); for (let j = 0; j < 4; j++) { c.moveTo(-70 + j * 8, -240 + j * 40); c.lineTo(70 - j * 8, -240 + j * 40); } c.stroke(); c.restore(); if (Math.abs(k - .2 - i * .2) < .03) sfx('rayado', t, .8); }
      const ia = Math.min(2, Math.floor(k / .2 - 1)); cuervo(300 + Math.max(0, ia) * 240 + 40, 1100 + Math.abs(300 + Math.max(0, ia) * 240 - 540) * .7, 1.5, t, { antena: k > .3, aleteo: .5 + .5 * Math.sin(t * 10) });
      if (k > .75) R.sello(c, W / 2, 1730, 'UNSATISFACTORY', ROJO, (k - .75) / .12, -.06, 0, 80);
      big('RAVEN GEORGE', TX, 1.1, '#ffffff'); return [T('TARGET', 'TV AERIALS', ROJO), T('BROKEN', String(Math.max(0, Math.min(3, Math.floor(k / .2)))), ROJO), T('CONDUCT', k > .75 ? 'BAD' : '…', ROJO)]; },
    // la notificación: destinado a un zoo de Gales
    zoo(t, lt, d, l) { const k = lt / d; c.fillStyle = '#3a3040'; c.fillRect(0, 0, W, H); c.save(); c.translate(540, 1000); c.rotate(-.03); c.fillStyle = '#f4ecd8'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(-380, -380, 760, 640); c.strokeRect(-380, -380, 760, 640);
      c.fillStyle = INK; c.textAlign = 'center'; c.font = '900 50px Inter'; c.fillText('NOTICE', 0, -300); c.font = '700 38px Inter'; c.fillText('13 SEPTEMBER 1986', 0, -230); c.fillText('RAVEN GEORGE', 0, -170); c.fillText('POSTED TO:', 0, -90); c.font = '800 40px Inter'; c.fillText('WELSH MOUNTAIN ZOO', 0, -40);
      c.font = '700 36px Inter'; c.fillStyle = ROJO; c.fillText('CONDUCT UNSATISFACTORY.', 0, 60); c.fillText('SERVICE NO LONGER', 0, 120); c.fillText('REQUIRED.', 0, 170); c.restore();
      if (k > .55) R.sello(c, 760, 1260, 'DISMISSED', ROJO, (k - .55) / .12, -.12, 0, 90); if (Math.abs(k - .55) < .03) sfx('golpe', t, 1);
      cuervo(lerp(180, 0, clamp((k - .6) / .4)), 1640, 1.2, t, { maleta: true, dir: -1 });
      big('SENT TO WALES', TX, 1.1, ORO); return [T('GEORGE', 'DISMISSED', ROJO), T('NEW HOME', 'ZOO'), T('YEAR', '1986')]; },
    bob(t, lt, d, l) { const k = lt / d; cesped(t); bob(560, SUELO + 260, 2.3, { cara: 'orgulloso', mira: -.3, manoD: [190, -200], codoD: 1, manoT: [-190, -200], codoT: 1 });
      c.fillStyle = '#e8b830'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(600, SUELO + 260 - 2.3 * 220); c.lineTo(720, SUELO + 260 - 2.3 * 215); c.lineTo(600, SUELO + 260 - 2.3 * 200); c.closePath(); c.fill(); c.stroke();
      for (let i = 0; i < 3; i++) cuervo(120 + i * 120, 1330, .9, t + i, { dir: 1 }); etq(560, 760, 'NEW RAVEN?', ORO, 72, -.05);
      big('BOB APPLIED', TX, 1.15, ORO); return [T('BOB', 'APPLYING', ORO), T('BEAK', 'PAPER', ROJO), T('RAVENS', 'SUSPICIOUS', ROJO)]; },
    bob2(t, lt, d, l) { const k = lt / d; cesped(t);
      if (k < .5) { bob(560, SUELO + 260, 2.3, { cara: 'miedo', mira: 0, salto: Math.abs(Math.sin(t * 12)) * 30, manoD: [120, -380], manoT: [-120, -380] }); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28 + t * 3; cuervo(560 + Math.cos(a) * 260, SUELO - 200 + Math.sin(a) * 200, .8, t + i, { dir: Math.cos(a) > 0 ? -1 : 1, aleteo: .5 + .5 * Math.sin(t * 16 + i) }); }
        if ((t * 4) % 1 < .08) sfx('cuervo', t, .6); c.fillStyle = INK; for (let i = 0; i < 6; i++) { const q = (t * 1.3 + i / 6) % 1; c.save(); c.translate(500 + i * 25, 900 + q * 600); c.rotate(q * 6); c.beginPath(); c.ellipse(0, 0, 8, 22, 0, 0, 7); c.fill(); c.restore(); }
        etq(560, 760, 'PECK PECK', ROJO, 80, -.05); return [T('RAVENS', '7', ROJO), T('BOB', '1'), T('MOOD', 'ANGRY', ROJO)]; }
      if (lt < d * .5 + .05) sfx('golpe', t, 1); S.dibujar(c, 560, SUELO + 260, 2.3, { ...BOB, t, cara: 'muerto', inclina: 1.5 * clamp((k - .5) / .15) }); for (let i = 0; i < 7; i++) cuervo(180 + i * 115, 1330 + (i % 2) * 24, .9, t + i, { dir: i < 4 ? 1 : -1 });
      if (k > .62) { S.fantasma(c, 560, SUELO - 200, 1.5, clamp((k - .62) / .3), t); R.sello(c, W / 2, 1730, 'RIP BOB', ROJO, (k - .64) / .12, -.06, 0, 90); }
      big('7 vs 1', TX, 1.2, ROJO); return [T('BOB', k > .62 ? 'GHOST' : 'PECKED', k > .62 ? '#c9c4ff' : ROJO), T('RAVENS', 'WINNERS', ORO), T('JOB', 'NOT YOURS', ROJO)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); cesped(t, 1); for (let i = 0; i < 6; i++) cuervo(290 + i * 100, 1150 - 1.25 * 445, .6, t + i, { dir: i % 2 ? -1 : 1 });
      cuervo(540, SUELO + 260, 2.6, t, {}); big('BELIEVE IT?', TX, 1.2, ORO); caja('DO YOU BELIEVE THE LEGEND? ↓'); return [T('RAVENS', '~6+1'), T('KINGDOM', 'STANDING', VERDE), T('YOU', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], leyenda: [.55], seis: [.55], george: [.75], zoo: [.55], bob: [], bob2: [.5], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'THIS RAVEN', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'GOT FIRED', 1, 1.0, ROJO); c.restore();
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
