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
  const caja = (txt, y = 1700, col = ORO) => { const p = 1 + .06 * Math.sin(NOW * 8); c.save(); c.translate(W / 2, y); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.9)'; c.beginPath(); c.roundRect(-300, -55, 600, 110, 30); c.fill(); c.strokeStyle = col; c.lineWidth = 5; c.stroke(); c.fillStyle = col; c.font = '900 54px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 4); c.restore(); };
  const cuenta = (n, k, sfxOn = true) => { const r = clamp(k); return r; };
  const fmt = n => Math.round(n).toLocaleString('en-US');
  // Short 016 · serie Bob wakes up in… (Gran Bretaña 1939) · el apagón mataba más que las bombas (sept. 1939). Escenas propias (9:16).
  const BOB = { ...S.BOB, cuerpo: '#4f5d6e', cuello: '#e8e2d2' };
  const PINTOR = S.nuevo({ cuerpo: '#efe6d2', cuello: '#c9b88e', pelo: 'corto', colorPelo: '#3a2414', gorra: '#efe6d2' });
  const GENTE = [0, 1].map(i => S.nuevo({ cuerpo: ['#7a3a3a', '#3e5a4a'][i], cuello: '#e0d8c8', pelo: ['mono', 'corto'][i], colorPelo: ['#6b3e1f', '#2a1a10'][i] }));
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('respuesta')) - .2], [ini(esc('respuesta')) + .15, ini(esc('bob2'))], [ini(esc('final')), tl.total + .2]]); };
  function calle(t, luz = 0, o = {}) { const g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, '#0a0e24'); g.addColorStop(1, '#2a2c48'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO); c.fillStyle = '#e8ecf8'; c.beginPath(); c.arc(980, 500, 42, 0, 7); c.fill(); c.fillStyle = '#1a1e3a'; c.beginPath(); c.arc(998, 490, 38, 0, 7); c.fill();
    c.fillStyle = '#2e2a38'; c.fillRect(0, 520, W, 700); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const on = luz > (i * 3 + j) / 12; c.fillStyle = on ? '#ffd98a' : '#0c0c12'; c.fillRect(70 + i * 260, 590 + j * 200, 140, 130); }
    c.fillStyle = '#26242c'; c.fillRect(0, 1220, W, 60); if (o.bordillo) { for (let x = 0; x < W * o.bordillo; x += 80) { c.fillStyle = (x / 80) % 2 ? '#f4f4f4' : '#26242c'; c.fillRect(x, 1220, 80, 24); } }
    c.fillStyle = '#1e1e28'; c.fillRect(0, 1280, W, H - 1280); }
  function farola(x, on) { c.fillStyle = '#2a2a34'; c.fillRect(x - 8, 700, 16, 520); c.fillRect(x - 40, 690, 80, 20); c.fillStyle = on ? '#ffe9a8' : '#3a3a44'; c.beginPath(); c.moveTo(x - 30, 710); c.lineTo(x + 30, 710); c.lineTo(x + 20, 770); c.lineTo(x - 20, 770); c.fill();
    if (on) { c.fillStyle = 'rgba(255,233,168,.16)'; c.beginPath(); c.moveTo(x - 20, 770); c.lineTo(x + 20, 770); c.lineTo(x + 200, 1280); c.lineTo(x - 200, 1280); c.fill(); } }
  function coche(x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s); c.fillStyle = o.col || '#22222a'; c.strokeStyle = '#3a3a48'; c.lineWidth = 4; c.beginPath(); c.roundRect(-200, -100, 400, 90, 26); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-110, -170, 200, 80, 26); c.fill(); c.stroke();
    if (o.blanco) { c.fillStyle = '#f4f4f4'; c.fillRect(170, -60, 36, 40); c.fillRect(-206, -60, 36, 40); } c.fillStyle = '#0a0a0a'; for (const wx of [-120, 120]) { c.beginPath(); c.arc(wx, -8, 36, 0, 7); c.fill(); }
    c.fillStyle = '#ffe9a8'; c.fillRect(186, -78, 16, 5); c.fillStyle = 'rgba(255,233,168,.12)'; c.beginPath(); c.moveTo(202, -78); c.lineTo(520, -40); c.lineTo(520, -10); c.fill(); c.restore(); }
  function bus(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#5a1414'; c.strokeStyle = '#3a0a0a'; c.lineWidth = 5; c.beginPath(); c.roundRect(-330, -420, 660, 400, 30); c.fill(); c.stroke(); c.fillStyle = '#14141c'; for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) c.fillRect(-300 + i * 124, -390 + r * 180, 100, 110);
    c.fillStyle = '#0a0a0a'; for (const wx of [-220, 220]) { c.beginPath(); c.arc(wx, -10, 50, 0, 7); c.fill(); } c.fillStyle = '#ffe9a8'; c.fillRect(-330, -70, 18, 5); c.restore(); }
  function arbol(x, y, pint) { c.fillStyle = '#2a1e16'; c.fillRect(x - 24, y - 400, 48, 400); if (pint) { c.fillStyle = '#f4f4f4'; c.fillRect(x - 24, y - 140 * pint, 48, 140 * pint); } c.fillStyle = '#14200f'; c.beginPath(); c.arc(x, y - 460, 150, 0, 7); c.fill(); }
  const ledger0 = () => [T('WHERE', 'BRITAIN'), T('WHEN', 'SEPT 1939'), T('KILLER', '???', ROJO)];
  const gancho0 = t => { calle(t, 0); farola(820, false); for (let i = 0; i < 2; i++) S.dibujar(c, 240 + i * 260, 1270, 1.2, { ...GENTE[i], t, anda: t * 1.5, cara: 'miedo', manoD: [70, -220], manoT: [-40, -200], codoD: 1 });
    c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, 0, W, H); c.font = '900 260px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = ROJO; c.fillText('?', 820, 980 + Math.sin(t * 4) * 12); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); } gancho0(t); big('BRITAIN, 1939', TX, 1, '#ffffff'); etq(540, 560, 'WAR · NO BOMBS YET', ORO, 54);
      if (lt > d * .55) R.sello(c, 540, 1680, 'WHAT KILLED THEM?', ROJO, (lt - d * .55) / .35, -.06, 0, 66); return ledger0(); },
    pista(t, lt, d, l) { const k = lt / d; calle(t, 1 - clamp(k / .7)); farola(820, k < .35); if (Math.floor(k * 12) !== Math.floor((k - 1 / 30 / d) * 12) && k < .72) sfx('tic', t, .6);
      bob(300, 1270, 1.4, { cara: k > .6 ? 'miedo' : 'neutral', mira: .5, manoD: [70, -150] }); big('CLUE: THE LIGHTS', TX, .95, ORO); if (k > .7) R.sello(c, 540, 1680, 'ALL OFF', ROJO, (k - .7) / .2, .05, 0, 90);
      return [T('WHEN', 'SEPT 1939'), T('LIGHTS', k > .7 ? 'OFF' : 'ON', k > .7 ? ROJO : ORO), T('WHY', 'BOMBERS')]; },
    respuesta(t, lt, d, l) { const k = lt / d; if (lt < .05) { sfx('ding', t, 1.3); sfx('boom', t, .5); } calle(t, 0); farola(200, false);
      const cx = lerp(1300, 380, clamp(k / .6)); coche(cx, 1280, 1, { dir: -1 }); const px = 360; const golpe = k > .6;
      if (!golpe) S.dibujar(c, px, 1270, 1.3, { ...GENTE[1], t, anda: t * 1.5, cara: 'neutral', manoD: [40, -120] });
      else { c.save(); c.translate(px - 80, 1270); c.rotate(-.9); S.dibujar(c, 0, 0, 1.3, { ...GENTE[1], t, cara: 'sorpresa', manoD: [80, -300], manoT: [-80, -300], codoD: -1, codoT: 1 }); c.restore(); etq(380, 900, 'BONK', '#fff', 80, -.1); if (k < .63) sfx('golpe', t, 1); }
      etq(760, 1110, 'COVERED LIGHTS', ORO, 40); big('THE BLACKOUT', TX, 1.05, ORO); return [T('WHEN', 'SEPT 1939'), T('KILLER', 'THE BLACKOUT', ROJO), T('STREETS', 'PITCH BLACK')]; },
    cifra(t, lt, d, l) { const k = lt / d; c.fillStyle = '#10101a'; c.fillRect(0, 0, W, H); const bar = (x, v, kk, lab, col) => { const h = 620 * v / 1130 * ease(kk); c.fillStyle = col; c.fillRect(x - 130, 1300 - h, 260, h); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(x - 130, 1300 - h, 260, h); etq(x, 1360, lab, '#fff', 44); };
      bar(300, 554, clamp(k / .3), 'SEPT 1938', '#7a8a9a'); bar(780, 1130, clamp((k - .3) / .4), 'SEPT 1939', ROJO);
      R.rueda(c, 300, 560, 554, clamp(k / .3), { prefijo: '~', size: 80 }); if (k > .3) R.rueda(c, 780, 560, 1130, clamp((k - .3) / .4), { prefijo: '~', size: 80 }); if (Math.abs(k - .7) < .02) sfx('ding', t, 1.2);
      if (k > .72) R.sello(c, 540, 1680, '× 2', ROJO, (k - .72) / .15, -.08, 0, 130); big('ROAD DEATHS', TX, 1, '#ffffff'); return [T('SEPT 1938', '~554'), T('SEPT 1939', k > .7 ? '~1,130' : '…', ROJO), T('SOURCE', 'HANSARD')]; },
    pintura(t, lt, d, l) { const k = lt / d; calle(t, 0, { bordillo: clamp(k / .4) }); arbol(820, 1220, clamp((k - .35) / .3)); coche(360, 1280, .8, { blanco: k > .7, col: '#2a2a34' });
      const px = k < .4 ? lerp(100, 900, k / .4) : k < .7 ? 700 : 560; S.dibujar(c, px, 1270, 1.3, { ...PINTOR, t, cara: 'esfuerzo', anda: k < .4 ? t * 2 : 0, manoD: [110, -100 + Math.sin(t * 12) * 20], codoD: 1 });
      etq(540, 1150, k < .4 ? 'KERBS' : k < .7 ? 'TREES' : 'BUMPERS', '#fff', 60); big('PAINT IT WHITE', TX, 1, '#ffffff'); return [T('KERBS', 'WHITE', '#fff'), T('TREES', k > .4 ? 'WHITE' : '…', '#fff'), T('BUMPERS', k > .7 ? 'WHITE' : '…', '#fff')]; },
    bobDib(t, lt, tb) { const tf = lt - tb; calle(t, 0, { bordillo: 1 });
      if (tf < 0) { const k = lt / (esc('bob2').inicio - esc('bob').inicio); const luz = k > .3; if (luz) { const g = c.createRadialGradient(560, 900, 10, 560, 900, 360); g.addColorStop(0, 'rgba(255,190,90,.45)'); g.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = g; c.fillRect(0, 400, W, 1000); }
        bob(420, 1270, 1.5, { cara: luz ? 'feliz' : 'pillo', mira: .8, cabeza: .1, manoD: [100, -260], codoD: -1 }); const mx = 420 + 100 * 1.5, my = 1270 - 260 * 1.5; c.strokeStyle = '#c9a46a'; c.lineWidth = 5; c.beginPath(); c.moveTo(mx, my); c.lineTo(mx + 10, my - 50); c.stroke(); if (luz) { c.fillStyle = '#ffb02a'; c.beginPath(); c.ellipse(mx + 10, my - 66, 10 + Math.sin(t * 20) * 2, 20, 0, 0, 7); c.fill(); }
        if (k > .55) { bus(lerp(1500, 1260, (k - .55) / .45), 1280, .8); etq(900, 700, '!', ROJO, 120); } if (Math.abs(k - .3) < .03) sfx('chispazo', t, .4);
        big('A BETTER IDEA', TX, .95, ORO); return [T('BOB', 'GENIUS?', ORO), T('LIGHT', luz ? 'A MATCH' : 'NONE', ORO), T('BUS', k > .55 ? 'COMING' : '…', ROJO)]; }
      if (tf < .35) { const q = tf / .35; bus(lerp(1260, 380, q), 1280, .8); c.fillStyle = `rgba(255,255,255,${q})`; c.fillRect(0, 0, W, H); return [T('BOB', '…', ROJO), T('LIGHT', 'A MATCH'), T('BUS', 'HERE', ROJO)]; }
      const q = tf - .35; bus(lerp(380, -500, clamp(q / .8)), 1280, .8); S.fantasma(c, 560, 1250, 1.3, clamp((q - .3) / 1.5), t); c.strokeStyle = '#c9a46a'; c.lineWidth = 5; c.beginPath(); c.moveTo(560, 1260); c.lineTo(600, 1250); c.stroke();
      R.sello(c, 540, 1680, 'WRONG LIGHT', ROJO, (q - .5) / .35, -.06, 0, 84); big('EYES ON THE MATCH', TX, .85, '#ff9a8a'); return [T('BOB', 'GHOST', '#c9c4ff'), T('MATCH', 'OUT', ROJO), T('BUS', 'GONE')]; },
    bob(t, lt, d, l) { return ESC.bobDib(t, lt, 99); },
    bob2(t, lt, d, l) { if (lt < .05) { sfx('golpe', t, 1); sfx('boom', t, .9); } if (Math.abs(lt - 1.2) < .02) sfx('rayado', t, .5); return ESC.bobDib(t, lt, 0); },
    final(t, lt, d, l) { calle(t, 0, { bordillo: 1 }); farola(820, false); arbol(200, 1220, 1); S.dibujar(c, 560, 1270, 1.4, { ...GENTE[0], t, cara: 'miedo', mira: .3, manoD: [70, -200], manoT: [-60, -180] });
      big('WALK HOME IN THIS?', TX, 1.0 + .03 * Math.sin(t * 6), ORO); caja('YES / NO ↓'); return [T('WHEN', 'SEPT 1939'), T('ROAD DEATHS', '×2', ROJO), T('YOUR VOTE', '↓', VERDE)]; },
  };
  const GOLPES = { gancho: [0], pista: [.7], respuesta: [0, .6], cifra: [.7], pintura: [.4, .7], bob: [.55], bob2: [0], final: [0] };
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { const flecha = (x0, y0, x1, y1) => { c.strokeStyle = ROJO; c.fillStyle = ROJO; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 + 80, (y0 + y1) / 2, x1, y1); c.stroke(); const a = Math.atan2(y1 - (y0 + y1) / 2, x1 - (x0 + x1) / 2 - 80); c.save(); c.translate(x1, y1); c.rotate(a); c.beginPath(); c.moveTo(30, 0); c.lineTo(-30, -40); c.lineTo(-30, 40); c.closePath(); c.fill(); c.restore(); };
    const sudor = (x, y, r) => { c.fillStyle = '#bfe4ff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y - r * 1.8); c.quadraticCurveTo(x + r, y, x, y + r); c.quadraticCurveTo(x - r, y, x, y - r * 1.8); c.fill(); c.stroke(); };
      calle(t, 0, { bordillo: 1 }); bus(900, 1290, .9); c.fillStyle = 'rgba(255,233,168,.25)'; c.beginPath(); c.moveTo(600, 1220); c.lineTo(0, 1100); c.lineTo(0, 1300); c.fill();
      etq(860, 820, 'BUS', '#fff', 70); flecha(960, 640, 900, 900);
      const SB = 3.2, bx = 330, by = 1960 + 60, hy = by - 220 * SB; const gl = c.createRadialGradient(bx + 230, hy + 20, 10, bx + 230, hy + 20, 420); gl.addColorStop(0, 'rgba(255,190,90,.55)'); gl.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = gl; c.fillRect(0, 600, W, 1400);
      S.dibujar(c, bx, by, SB, { ...BOB, t, cara: 'feliz', mira: .9, cabeza: .15, manoD: [80, -230], manoT: [-100, -120], codoD: -1 });
      const mx = bx + 80 * SB, my = by - 230 * SB; c.strokeStyle = '#c9a46a'; c.lineWidth = 10; c.beginPath(); c.moveTo(mx, my); c.lineTo(mx + 20, my - 120); c.stroke(); c.fillStyle = '#ffb02a'; c.beginPath(); c.ellipse(mx + 20, my - 160, 22, 46, 0, 0, 7); c.fill(); c.fillStyle = '#fff3c0'; c.beginPath(); c.ellipse(mx + 20, my - 150, 10, 22, 0, 0, 7); c.fill(); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'DEADLIER', 1, 1.1, '#ffffff'); C.grande(c, 1080, 470, 'THAN BOMBS', 1, 1.05, ROJO); c.restore();
    const vg = c.createRadialGradient(MW / 2, MH * .55, Math.min(MW, MH) * .3, MW / 2, MH * .55, Math.max(MW, MH) * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.6)'); c.fillStyle = vg; c.fillRect(0, 0, MW, MH);
    c.restore(); c = prev; };
  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => gancho0(tf)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); } gancho0(tf); return ledger0(); }
  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    NOW = t; const L = TL.lineas; let i = 0; for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx) * (1 + .06 * clamp(lt / d)); c.save(); if (z > 1.001) { c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45); }
    const v0 = L[L.length - 1].fin + .35;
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
