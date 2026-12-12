// Short 028 · Barbanegra se prendía fuego a la barba a propósito (reglas 19-21b, voz C3).
// escenas: gancho | mechas | humo | rendicion | final_bb | bob | bob2 | final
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

  // ---------- reparto y decorados (nuevos: piratas, 1718) ----------
  const TEACH = S.nuevo({ cuerpo: '#5a1a1a', cuello: '#2a1a10', cinto: '#c8a03a' });
  const MARINO = S.nuevo({ cuerpo: '#e8e0d0', cuello: '#3a5a8a', franja: '#3a5a8a', pelo: 'despeinado', colorPelo: '#6a4a2a' });
  const MAYNARD = S.nuevo({ cuerpo: '#1e2a5a', cuello: '#f4f1ea', cinto: '#f4f1ea', pelo: 'corto', colorPelo: '#8a6a4a' });
  const BOB = { ...S.BOB, cuerpo: '#3a3a4a', cuello: '#e8e2d2' };
  const HEAD = -220, HR = 52;
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  // barba negra larga y trenzada + tricornio con mechas humeantes; humo 0..1
  function barba(x, y, s, col = '#121014', dir = 1) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.scale(dir, 1); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = r * .05;
    c.beginPath(); c.moveTo(-r * .85, r * .1); c.quadraticCurveTo(-r * .9, r * 1.4, -r * .3, r * 1.9); c.lineTo(0, r * 1.5); c.lineTo(r * .3, r * 1.9); c.quadraticCurveTo(r * .9, r * 1.4, r * .85, r * .1); c.quadraticCurveTo(r * .4, r * .7, 0, r * .62); c.quadraticCurveTo(-r * .4, r * .7, -r * .85, r * .1); c.fill(); c.stroke();
    c.fillStyle = '#c8282d'; for (const bx of [-r * .3, r * .3]) { c.beginPath(); c.arc(bx, r * 1.5, r * .1, 0, 7); c.fill(); } c.restore(); }
  function tricornio(x, y, s, t, humo = 0, mechas = true) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.fillStyle = '#16141a'; c.strokeStyle = INK; c.lineWidth = r * .06;
    c.beginPath(); c.moveTo(-r * 1.5, -r * .5); c.quadraticCurveTo(0, -r * 1.9, r * 1.5, -r * .5); c.quadraticCurveTo(0, -r * .8, -r * 1.5, -r * .5); c.fill(); c.stroke(); c.strokeStyle = '#c8a03a'; c.lineWidth = r * .06; c.beginPath(); c.moveTo(-r * 1.4, -r * .55); c.quadraticCurveTo(0, -r * .9, r * 1.4, -r * .55); c.stroke();
    if (mechas) for (const mx of [-1.1, -.6, .6, 1.1]) { c.strokeStyle = '#8a6a3a'; c.lineWidth = r * .08; c.beginPath(); c.moveTo(mx * r, -r * .55); c.lineTo(mx * r * 1.1, -r * .1); c.stroke(); c.fillStyle = (t * 9 + mx) % 1 < .5 ? '#ffb02a' : '#ff5a1a'; c.beginPath(); c.arc(mx * r * 1.1, -r * .1, r * .1, 0, 7); c.fill();
      if (humo > 0) { for (let i = 0; i < 4; i++) { const q = (((t * .8 + i / 4 + mx) % 1) + 1) % 1; c.fillStyle = `rgba(200,200,210,${.55 * humo * (1 - q)})`; c.beginPath(); c.arc(mx * r * 1.1 + Math.sin(q * 6 + mx) * r * .5, -r * .1 - q * r * 3, r * (.3 + q * .6), 0, 7); c.fill(); } } }
    c.restore(); }
  const blackbeard = (x, y, s, o = {}) => { S.dibujar(c, x, y, s, { ...TEACH, t: NOW, ...o }); barba(x, y, s, '#121014', o.dir || 1); tricornio(x, y, s, NOW, o.humo ?? 1, o.mechas ?? true); };
  function mar(t, noche = 0) { const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, noche ? '#2a2a4a' : '#7ab8e0'); g.addColorStop(1, noche ? '#6a5a7a' : '#e0f0f4'); c.fillStyle = g; c.fillRect(0, 0, W, 1100);
    c.fillStyle = '#2a5a8a'; c.fillRect(0, 1100, W, H); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 4; for (let i = 0; i < 12; i++) { const y = 1130 + i * 70, o = (t * 60 + i * 40) % 160; c.beginPath(); for (let x = -160; x < W + 160; x += 40) c.lineTo(x + o, y + Math.sin(x * .03 + t * 2) * 8); c.stroke(); } }
  function cubierta(t) { c.fillStyle = '#8a5a2a'; c.fillRect(0, SUELO, W, H); c.strokeStyle = 'rgba(40,20,10,.4)'; c.lineWidth = 4; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(0, SUELO + i * 50); c.lineTo(W, SUELO + i * 50); c.stroke(); }
    c.fillStyle = '#6a4220'; c.fillRect(0, SUELO - 80, W, 80); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(0, SUELO - 80, W, 80); c.fillStyle = '#4a2a10'; c.fillRect(840, 200, 40, SUELO - 280); c.fillStyle = '#f0e6d0'; c.beginPath(); c.moveTo(880, 260); c.quadraticCurveTo(1060, 400, 880, 720); c.fill(); c.stroke(); }
  function barco(x, y, s, t, bandera = 0) { c.save(); c.translate(x, y + Math.sin(t * 2) * 6); c.scale(s, s); c.fillStyle = '#5a3a1a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-200, -60); c.lineTo(200, -60); c.lineTo(160, 20); c.lineTo(-170, 20); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#3a2410'; c.fillRect(-8, -340, 16, 280); c.fillStyle = '#f0e6d0'; c.beginPath(); c.moveTo(8, -320); c.quadraticCurveTo(140, -220, 8, -90); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-8, -300); c.quadraticCurveTo(-120, -220, -8, -110); c.fill(); c.stroke();
    if (bandera) { c.fillStyle = '#fff'; c.fillRect(-8, -390, 90, 60); c.strokeRect(-8, -390, 90, 60); } else { c.fillStyle = '#111'; c.fillRect(8, -390, 90, 60); c.fillStyle = '#fff'; c.beginPath(); c.arc(52, -366, 12, 0, 7); c.fill(); c.fillRect(38, -350, 28, 6); } c.restore(); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('rendicion')) - .1], [ini(esc('rendicion')) + .15, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: Barbanegra en cubierta envuelto en humo; sello ON PURPOSE ----------
  const ledger0 = () => [T('WHO', 'BLACKBEARD'), T('JOB', 'PIRATE'), T('BEARD', 'SMOKING', ROJO)];
  const gancho0 = (t, k = 1) => { mar(t); cubierta(t); blackbeard(470, SUELO + 140, 2.8, { cara: 'enfadado', mira: .4 }); if (k != null) R.sello(c, 600, 560, 'ON PURPOSE', ROJO, k, -.1, 0, 100); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('fuego', 0, .5, 2); } gancho0(t, .1 + lt / .5); big('BLACKBEARD', TX, 1.15, '#ffffff'); return ledger0(); },
    // frase 2: se coloca las mechas encendidas bajo el sombrero (primer plano)
    mechas(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a1e1a'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(540, 900, 40, 540, 900, 700); g.addColorStop(0, 'rgba(255,170,80,.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      S.dibujar(c, 540, 2100, 4.2, { ...TEACH, t, cara: 'pillo', mira: .3 }); barba(540, 2100, 4.2); tricornio(540, 2100, 4.2, t, clamp((k - .3) / .4), k > .25);
      if (lt < .05) sfx('chispazo', t, .8); if (k > .25 && k < .3) sfx('fuego', t, .6, d); etq(800, 1500, 'LIT FUSES', ORO, 70, -.06); big('STEP 1: LIGHT FUSES', TX, .9, ORO); return [T('FUSES', k > .25 ? 'LIT' : 'READY', ROJO), T('WHERE', 'UNDER HAT'), T('SAFETY', 'NONE', ROJO)]; },
    humo(t, lt, d, l) { const k = lt / d; mar(t, 1); cubierta(t); blackbeard(320, SUELO + 140, 2.3, { cara: 'enfadado', mira: .7, manoD: [140, -200], codoD: -1 }); for (let i = 0; i < 3; i++) S.dibujar(c, 650 + i * 140, SUELO + 140, 1.4, { ...MARINO, t: t + i, cara: 'miedo', mira: -.7, inclina: .15 });
      if (k > .4) { c.save(); c.translate(780, 700); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(-250, -70, 500, 130, 30); c.fill(); c.stroke(); c.fillStyle = ROJO; c.font = '900 56px Inter'; c.textAlign = 'center'; c.fillText('THE DEVIL!', 0, 16); c.restore(); if (k < .45) sfx('gritos', t, .6); }
      big('THE DEVIL?', TX, 1.15, ROJO); return [T('FACE', 'IN SMOKE', ROJO), T('CREW', 'TERRIFIED', ROJO), T('IMAGE', 'ON PURPOSE', ORO)]; },
    // muchos barcos se rendían: bandera blanca
    rendicion(t, lt, d, l) { const k = lt / d; mar(t); barco(300, 1250, 1.3, t, 0); const n = Math.floor(clamp(k / .6) * 3); for (let i = 0; i < 3; i++) barco(620 + i * 170, 1150 + i * 40, .7, t + i, i < n ? 1 : 0); if (n > 0 && (t * 3) % 1 < .05) sfx('ding', t, .5);
      etq(740, 840, 'WHITE FLAGS', '#fff', 60); if (k > .6) R.sello(c, W / 2, 1720, 'NO FIGHT', VERDE, (k - .6) / .2, -.06, 0, 100);
      big('IT WORKED', TX, 1.15, VERDE); return [T('SHIPS', 'SURRENDERING', VERDE), T('SHOTS', '0'), T('BLACKBEARD', 'SMUG', ORO)]; },
    // la última batalla (1718): 5 disparos, ~20 cortes
    final_bb(t, lt, d, l) { const k = lt / d; if (lt < .05) { sfx('boom', t, .8); sfx('golpe', t, .8); } mar(t, 1); cubierta(t); S.dibujar(c, 780, SUELO + 140, 2.0, { ...MAYNARD, t, cara: 'enfadado', mira: -.7, manoD: [-160, -200], codoD: -1, dir: -1 }); c.strokeStyle = '#c8ccd4'; c.lineWidth = 10; c.beginPath(); c.moveTo(780 - 160 * 2, SUELO + 140 - 400); c.lineTo(780 - 160 * 2 - 140, SUELO + 140 - 500); c.stroke();
      blackbeard(300, SUELO + 140, 2.2, { cara: k > .5 ? 'esfuerzo' : 'enfadado', mira: .7, inclina: -.1 * k, humo: .5 });
      R.rueda(c, 300, 1720, 5, clamp(k / .4), { etiqueta: 'SHOTS', size: 100 }); R.rueda(c, 780, 1720, 20, clamp((k - .3) / .4), { prefijo: '~', etiqueta: 'CUTS', size: 100 }); if (Math.abs(k - .7) < .03) sfx('ding', t, 1);
      big('HIS LAST FIGHT', TX, 1.05, '#ffffff'); return [T('YEAR', '1718'), T('SHOTS', '5', ROJO), T('CUTS', k > .7 ? '~20' : '…', ROJO)]; },
    bob(t, lt, d, l) { const k = lt / d; mar(t); cubierta(t); bob(520, SUELO + 140, 2.5, { cara: 'orgulloso', mira: .3 }); barba(520, SUELO + 140, 2.5, '#d8b04a'); tricornio(520, SUELO + 140, 2.5, t, clamp(k * 2), true);
      etq(820, 1000, 'STRAW', ORO, 70, .08); c.strokeStyle = ORO; c.lineWidth = 10; c.beginPath(); c.moveTo(790, 1040); c.lineTo(660, 1130); c.stroke(); big('BOB COPIED THE LOOK', TX, .95, ORO); return [T('BOB', 'PIRATE', ORO), T('BEARD', 'STRAW', ROJO), T('FUSES', 'LIT', ROJO)]; },
    bob2(t, lt, d, l) { if (lt < .05) { sfx('fuego', t, 1, 1.5); sfx('golpe', t, 1); } const k = lt / d; mar(t); cubierta(t);
      if (k < .5) { bob(520, SUELO + 140, 2.5, { cara: 'miedo', mira: .3, anda: t * 3 }); barba(520, SUELO + 140, 2.5, '#d8b04a'); tricornio(520, SUELO + 140, 2.5, t, 1, true); for (let i = 0; i < 4; i++) { const fx = 520 + (i - 1.5) * 50, fy = SUELO + 140 - 220 * 2.5 + 140 - Math.abs(Math.sin(t * 10 + i)) * 40; c.fillStyle = i % 2 ? '#ff9a2a' : '#ff5a1a'; c.beginPath(); c.ellipse(fx, fy, 30, 70, 0, 0, 7); c.fill(); } etq(540, 680, 'FWOOSH!', ROJO, 110, -.08); return [T('BOB', 'ON FIRE', ROJO), T('BEARD', 'GONE', ROJO), T('WATER', 'TOO FAR', ROJO)]; }
      S.dibujar(c, 520, SUELO + 140, 2.5, { ...BOB, t, cuerpo: '#2a2a2a', cara: 'muerto', inclina: .6 * clamp((k - .5) / .2) }); c.fillStyle = 'rgba(80,80,90,.5)'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(520 + (i - 1.5) * 60, 700 - ((t * 60 + i * 40) % 200), 50, 0, 7); c.fill(); }
      if (k > .6) { S.fantasma(c, 520, SUELO - 160, 1.6, clamp((k - .6) / .35), t); R.sello(c, W / 2, 1720, 'RIP BOB', ROJO, (k - .62) / .12, -.06, 0, 90); }
      big('STRAW BURNS', TX, 1.1, ROJO); return [T('BOB', 'GHOST', '#c9c4ff'), T('BEARD', 'ASH', ROJO), T('LOOK', 'ICONIC', ORO)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); c.fillStyle = '#1a1618'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(540, 1000, 40, 540, 1000, 600); g.addColorStop(0, 'rgba(255,140,60,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      blackbeard(540, 1650, 3.0, { cara: 'enfadado' }); big('SURRENDER?', TX, 1.2, ORO); caja('WOULD YOU SURRENDER? ↓'); return [T('BEARD', 'SMOKING', ROJO), T('SHIPS', 'SURRENDERED', VERDE), T('YOU', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], mechas: [.25], humo: [.4], rendicion: [.6], final_bb: [0], bob: [], bob2: [0], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'HE SET HIS BEARD', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'ON FIRE', 1, 1.0, ROJO); c.restore();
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
