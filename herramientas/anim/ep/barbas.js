// Short 035 · El impuesto a las barbas de Pedro el Grande (reglas 19-21b, voz C3).
// escenas: gancho | tsar | impuesto | ficha | fin | bob | bob2 | final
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
  // ---------- reparto y decorados (nuevos: Rusia de Pedro I, ~1698) ----------
  const PEDRO = S.nuevo({ cuerpo: '#1e4a2e', cuello: '#c8282d', cinto: '#c8a03a', franja: '#c8a03a', pelo: 'despeinado', colorPelo: '#2a1a10' });
  const BOYARDO = S.nuevo({ cuerpo: '#8a2a2a', cuello: '#e8b830', cinto: '#e8b830', franja: '#e8b830' });
  const BOYARDO2 = S.nuevo({ cuerpo: '#2a4a8a', cuello: '#e8b830', cinto: '#e8b830' });
  const EUROPEO = S.nuevo({ cuerpo: '#4a3a6a', cuello: '#f4f1ea', cinto: '#f4f1ea', pelo: 'corto', colorPelo: '#e8e2d2' });
  const RECAUDADOR = S.nuevo({ cuerpo: '#3a3a3a', cuello: '#c8282d', pelo: 'corto', colorPelo: '#5a3a1a' });
  const BOB = { ...S.BOB, cuerpo: '#6a5a3a', cuello: '#e8e2d2' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const HEAD = -220, HR = 52;
  // barba larga desde la barbilla; largo en radios de cabeza
  function barbaLarga(x, y, s, col, largo = 2.2, ondea = 0) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = r * .05;
    c.beginPath(); c.moveTo(-r * .8, r * .2); c.quadraticCurveTo(-r * .9, r * (largo * .6), -r * .2 + ondea, r * largo); c.lineTo(r * .2 + ondea, r * largo); c.quadraticCurveTo(r * .9, r * (largo * .6), r * .8, r * .2); c.quadraticCurveTo(0, r * .85, -r * .8, r * .2); c.fill(); c.stroke(); c.restore(); }
  function gorroBoyardo(x, y, s, col = '#5a3a1a') { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = r * .05; c.beginPath(); c.moveTo(-r * .85, -r * .55); c.lineTo(-r * .7, -r * 2.0); c.quadraticCurveTo(0, -r * 2.3, r * .7, -r * 2.0); c.lineTo(r * .85, -r * .55); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function bigote(x, y, s) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.strokeStyle = '#2a1a10'; c.lineWidth = r * .1; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r * .35, r * .42); c.quadraticCurveTo(0, r * .3, r * .35, r * .42); c.stroke(); c.restore(); }
  function navaja(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#5a3a1a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(-110, -14, 120, 28, 10); c.fill(); c.stroke(); c.fillStyle = '#d8dce4'; c.beginPath(); c.moveTo(10, -14); c.lineTo(140, -22); c.quadraticCurveTo(160, 0, 140, 16); c.lineTo(10, 14); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.fillRect(30, -12, 100, 5); c.restore(); }
  const pedro = (x, y, s, o = {}) => { S.dibujar(c, x, y, s, { ...PEDRO, t: NOW, ...o }); bigote(x, y, s); };
  const boyardo = (x, y, s, o = {}, largo = 2.4, col = '#6a4a2a', quien = BOYARDO) => { S.dibujar(c, x, y, s, { ...quien, t: NOW, ...o }); if (largo > 0) barbaLarga(x, y, s, col, largo); gorroBoyardo(x, y, s); };
  function palacio(t) { c.fillStyle = '#8a2a2a'; c.fillRect(0, 0, W, SUELO); c.strokeStyle = '#e8b830'; c.lineWidth = 10; for (let x = 90; x < W; x += 300) { c.beginPath(); c.moveTo(x, SUELO); c.lineTo(x, 760); c.arc(x + 120, 760, 120, Math.PI, 0); c.lineTo(x + 240, SUELO); c.stroke(); }
    c.fillStyle = '#c8a03a'; c.fillRect(0, 560, W, 20); c.fillStyle = '#5a3a2a'; c.fillRect(0, SUELO, W, H - SUELO); c.fillStyle = 'rgba(0,0,0,.15)'; for (let i = 0; i < 12; i++) c.fillRect((i * 140) % W + (Math.floor(i / 8) * 70), SUELO + Math.floor(i / 8) * 120 + 40, 120, 8); }
  function ficha(x, y, s, col, t, txt = true) { c.save(); c.translate(x, y); c.scale(s * (.85 + .15 * Math.abs(Math.cos(t))), s); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 150, 0, 7); c.fill(); c.stroke(); c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 125, 0, 7); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-50, -30); c.quadraticCurveTo(0, -50, 50, -30); c.stroke(); c.beginPath(); c.moveTo(-60, -20); c.quadraticCurveTo(-60, 60, 0, 80); c.quadraticCurveTo(60, 60, 60, -20); c.stroke(); c.beginPath(); c.arc(-25, -60, 6, 0, 7); c.arc(25, -60, 6, 0, 7); c.fill();
    if (txt) { c.fillStyle = INK; c.font = '800 26px Inter'; c.textAlign = 'center'; c.fillText('ДЕНГИ ВЗЯТЫ', 0, 115); } c.restore(); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: Pedro I con navaja gigante y un boyardo barbudo aterrado; sello SHAVED ----------
  const ledger0 = () => [T('WHO', 'PETER I'), T('TOOL', 'RAZOR', ROJO), T('NOBLES', 'SHOCKED', ROJO)];
  const gancho0 = (t, k = 1) => { palacio(t); pedro(340, SUELO + 170, 2.5, { cara: 'pillo', mira: .6, manoD: [170, -260], codoD: 1 }); navaja(340 + .78 * 170 * 2.5, SUELO + 170 - .91 * 260 * 2.5, 1.6, -.5 + Math.sin(t * 6) * .15);
    boyardo(860, SUELO + 170, 2.2, { cara: 'miedo', mira: -.7, dir: -1 }, 2.4); if (k != null) R.sello(c, 540, 660, 'SHAVED', ROJO, k, -.08, 0, 120); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('rayado', 0, .7); } gancho0(t, .1 + lt / .5); big('RUSSIA, 1698', TX, 1.15, '#ffffff'); return ledger0(); },
    // Europa afeitada / Rusia con barbas
    tsar(t, lt, d, l) { const k = lt / d; c.fillStyle = '#c8d8e8'; c.fillRect(0, 0, W / 2, H); c.fillStyle = '#e8c8a8'; c.fillRect(W / 2, 0, W / 2, H); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(W / 2, 520); c.lineTo(W / 2, H); c.stroke();
      etq(270, 640, 'EUROPE', '#2a4a8a', 70, 0); etq(810, 640, 'RUSSIA', '#8a2a2a', 70, 0); S.dibujar(c, 270, SUELO + 170, 2.0, { ...EUROPEO, t, cara: 'orgulloso', mira: .3 }); boyardo(810, SUELO + 170, 2.0, { cara: 'serio', mira: -.3 }, 2.6, '#8a8a8a', BOYARDO2);
      if (k > .5) { R.sello(c, 760, 1730, 'BACKWARD?', ROJO, (k - .5) / .15, -.06, 0, 90); if (k < .53) sfx('golpe', t, .8); }
      big('PETER THE GREAT', TX, 1.0, '#ffffff'); return [T('TSAR', 'PETER I', ORO), T('STYLE', 'EUROPEAN'), T('BEARDS', 'OUT', ROJO)]; },
    // el impuesto: paga cada año
    impuesto(t, lt, d, l) { const k = lt / d; palacio(t); c.fillStyle = '#f4ecd8'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(300, 600, 480, 420); c.strokeRect(300, 600, 480, 420); c.fillStyle = INK; c.textAlign = 'center'; c.font = '900 56px Inter'; c.fillText('BEARD TAX', 540, 690); c.font = '700 38px Inter'; c.fillText('KEEP IT?', 540, 790); c.fillText('PAY EVERY', 540, 860); c.fillText('YEAR.', 540, 920);
      boyardo(240, SUELO + 170, 1.9, { cara: 'triste', mira: .6, manoD: [150, -200], codoD: 1 }, 2.3); S.dibujar(c, 840, SUELO + 170, 1.9, { ...RECAUDADOR, t, cara: 'pillo', mira: -.6, dir: -1, manoD: [-150, -200], codoD: -1 });
      for (let i = 0; i < 3; i++) { const q = ((t * 1.1 + i / 3) % 1); c.fillStyle = '#e8b830'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(lerp(400, 700, q), 1250 - Math.sin(q * Math.PI) * 120, 22, 0, 7); c.fill(); c.stroke(); } if ((t * 3.3) % 1 < .08) sfx('clink', t, .5);
      big('THE BEARD TAX', TX, 1.1, ORO); return [T('TAX', 'YEARLY', ROJO), T('TARGET', 'BEARDS', ROJO), T('SHAVED MEN', 'FREE', VERDE)]; },
    // la ficha: "dinero recibido"
    ficha(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a2420'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(540, 1000, 40, 540, 1000, 600); g.addColorStop(0, 'rgba(255,210,120,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      ficha(540, 1000, 2.0, '#c87a3a', t * .7); if (k > .45) etq(540, 1300, '"MONEY TAKEN"', ORO, 80, -.04); if (Math.abs(k - .45) < .03) sfx('ding', t, 1);
      big('THE BEARD TOKEN', TX, 1.0, '#ffffff'); return [T('TOKEN', 'CARRY IT', ORO), T('SAYS', k > .45 ? 'MONEY TAKEN' : '…', ORO), T('NO TOKEN', 'TROUBLE', ROJO)]; },
    // los ricos pagaban más; hasta 1772
    fin(t, lt, d, l) { const k = lt / d; c.fillStyle = '#2a2420'; c.fillRect(0, 0, W, H); ficha(300, 900, 1.2, '#d8dce4', t, false); ficha(780, 900, 1.0, '#c87a3a', t + 1, false); etq(290, 1150, 'SILVER: RICH', '#d8dce4', 48, 0); etq(790, 1150, 'COPPER: COMMON', '#e89a5a', 48, 0);
      if (k > .5) { R.sello(c, 540, 1730, 'UNTIL 1772', VERDE, (k - .5) / .15, -.06, 0, 100); if (k < .53) sfx('golpe', t, .8); }
      big('RICH PAID MORE', TX, 1.05, ORO); return [T('RICH', 'PAID MORE', ROJO), T('ENDED', k > .5 ? '1772' : '…', VERDE), T('BY', 'CATHERINE')]; },
    bob(t, lt, d, l) { const k = lt / d; palacio(t); bob(380, SUELO + 170, 2.2, { cara: 'enfadado', mira: .6 }); barbaLarga(380, SUELO + 170, 2.2, '#c86a2a', 2.2); S.dibujar(c, 820, SUELO + 170, 1.9, { ...RECAUDADOR, t, cara: 'serio', mira: -.6, dir: -1, manoD: [-150, -200], codoD: -1 });
      c.save(); c.translate(380, 720); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(-150, -70, 300, 130, 30); c.fill(); c.stroke(); c.fillStyle = INK; c.font = '900 64px Inter'; c.textAlign = 'center'; c.fillText('NO.', 0, 20); c.restore();
      big('BOB REFUSED', TX, 1.15, ORO); return [T('BOB', 'STUBBORN', ORO), T('TAX', 'UNPAID', ROJO), T('RAZOR', 'REFUSED', ROJO)]; },
    bob2(t, lt, d, l) { const k = lt / d; palacio(t);
      if (k < .45) { const lg = 2.2 + k / .45 * 6.5; bob(lerp(300, 620, k / .45), SUELO + 170, 2.2, { cara: 'orgulloso', mira: .4, anda: t * 4 }); barbaLarga(lerp(300, 620, k / .45), SUELO + 170, 2.2, '#c86a2a', Math.min(lg, 5.2), Math.sin(t * 4) * 10);
        if (lg > 5.2) { c.fillStyle = '#c86a2a'; c.strokeStyle = INK; c.lineWidth = 5; const bx = lerp(300, 620, k / .45); c.beginPath(); c.moveTo(bx - 20, SUELO + 140); c.lineTo(bx - 20 - (lg - 5.2) * 110, SUELO + 150); c.lineTo(bx - 20 - (lg - 5.2) * 110, SUELO + 180); c.lineTo(bx + 20, SUELO + 175); c.closePath(); c.fill(); c.stroke(); }
        etq(800, 760, 'GROWING…', ORO, 64, .06); return [T('BOB', 'PROTESTING', ORO), T('BEARD', 'LONG', ORO), T('FLOOR', 'COVERED', ROJO)]; }
      if (lt < d * .45 + .05) { sfx('golpe', t, 1.2); sfx('temblor', t, .5); } S.dibujar(c, 640, SUELO + 210, 2.2, { ...BOB, t, cara: 'muerto', inclina: -1.5 * clamp((k - .45) / .1) }); c.fillStyle = '#c86a2a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(80, SUELO + 150); c.quadraticCurveTo(300, SUELO + 120, 560, SUELO + 160); c.lineTo(560, SUELO + 190); c.quadraticCurveTo(300, SUELO + 170, 80, SUELO + 185); c.closePath(); c.fill(); c.stroke();
      etq(400, 1180, 'TRIP!', ROJO, 90, -.06); if (k > .6) { S.fantasma(c, 640, SUELO - 220, 1.5, clamp((k - .6) / .3), t); R.sello(c, W / 2, 1730, 'RIP BOB', ROJO, (k - .62) / .12, -.06, 0, 90); }
      big('PROTEST BEARD', TX, 1.05, ROJO); return [T('BOB', k > .6 ? 'GHOST' : 'DOWN', k > .6 ? '#c9c4ff' : ROJO), T('BEARD', 'WON', ORO), T('TAX', 'STILL DUE', ROJO)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); palacio(t); pedro(540, SUELO + 200, 2.7, { cara: 'pillo', mira: 0, manoD: [170, -260], codoD: 1 }); navaja(540 + .78 * 170 * 2.7, SUELO + 200 - .91 * 260 * 2.7, 1.6, -.5 + Math.sin(t * 6) * .15);
      big('PAY OR SHAVE?', TX, 1.1, ORO); caja('WOULD YOU PAY TO KEEP IT? ↓'); return [T('TSAR', 'WAITING', ORO), T('RAZOR', 'READY', ROJO), T('YOU', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], tsar: [.5], impuesto: [0], ficha: [.45], fin: [.5], bob: [], bob2: [.45], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'RUSSIA TAXED', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'BEARDS', 1, 1.0, ROJO); c.restore();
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
