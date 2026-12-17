// Short 036 · El ketchup como medicina, años 1830 (reglas 19-21b, voz C3).
// escenas: gancho | doctor | pildoras | guerra | dentro | bob | bob2 | final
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
  // ---------- reparto y decorados (nuevos: EE. UU., años 1830; botica) ----------
  const DOCTOR = S.nuevo({ cuerpo: '#2a2a3a', cuello: '#f4f1ea', cinto: '#f4f1ea', pelo: 'corto', colorPelo: '#8a8a8a' });
  const VENDEDOR = S.nuevo({ cuerpo: '#8a2a2a', cuello: '#f4f1ea', franja: '#e8b830', cinto: '#e8b830', pelo: 'despeinado', colorPelo: '#5a3a1a' });
  const RIVAL = S.nuevo({ cuerpo: '#2a5a8a', cuello: '#f4f1ea', franja: '#f4f1ea', pelo: 'corto', colorPelo: '#2a1a10' });
  const QUIMICO = S.nuevo({ cuerpo: '#f4f1ea', cuello: '#3a3a3a', cinto: '#c8c0b0', pelo: 'despeinado', colorPelo: '#c8c8c8' });
  const CLIENTE = [S.nuevo({ cuerpo: '#6a7a4a', cuello: '#e8e2d2', pelo: 'corto', colorPelo: '#5a3a1a' }), S.nuevo({ cuerpo: '#7a4a6a', cuello: '#e8e2d2', pelo: 'despeinado', colorPelo: '#a07040' })];
  const BOB = { ...S.BOB, cuerpo: '#5a6a8a', cuello: '#e8e2d2' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const KET = '#c8281e';
  function botica(t) { c.fillStyle = '#6a4a2a'; c.fillRect(0, 0, W, SUELO); c.strokeStyle = 'rgba(30,15,5,.4)'; c.lineWidth = 4; for (let x = 0; x < W; x += 90) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, SUELO); c.stroke(); }
    const cols = ['#3a7a4a', '#2a5a9a', '#c8a03a', '#8a2a6a', '#c8281e', '#e8e2d2']; for (const sy of [640, 860, 1080]) { c.fillStyle = '#4a2a10'; c.fillRect(0, sy, W, 22); for (let i = 0; i < 11; i++) { const x = 30 + i * 95; c.fillStyle = cols[(i + sy) % cols.length]; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.roundRect(x, sy - 110, 60, 110, 10); c.fill(); c.stroke(); c.fillStyle = '#f4f1ea'; c.fillRect(x + 8, sy - 70, 44, 28); } }
    c.fillStyle = '#8a5a2a'; c.fillRect(0, SUELO, W, H - SUELO); c.strokeStyle = 'rgba(40,20,5,.4)'; for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(0, SUELO + i * 55); c.lineTo(W, SUELO + i * 55); c.stroke(); } }
  function botellaK(x, y, s, txt = 'MEDICINE', rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = KET; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-50, 0); c.lineTo(-50, -160); c.quadraticCurveTo(-50, -200, -20, -220); c.lineTo(-20, -280); c.lineTo(20, -280); c.lineTo(20, -220); c.quadraticCurveTo(50, -200, 50, -160); c.lineTo(50, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#2a2a2a'; c.fillRect(-24, -300, 48, 24); c.fillStyle = '#f4ecd8'; c.fillRect(-46, -140, 92, 90); c.strokeRect(-46, -140, 92, 90); c.fillStyle = INK; c.font = '900 16px Inter'; c.textAlign = 'center'; c.fillText('TOMATO', 0, -112); c.fillStyle = KET; c.font = '900 15px Inter'; c.fillText(txt, 0, -88); c.fillStyle = INK; c.font = '700 11px Inter'; c.fillText('CURES ALL', 0, -66); c.restore(); }
  function cajaP(x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#f4ecd8'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-90, -60, 180, 120); c.strokeRect(-90, -60, 180, 120); c.fillStyle = KET; c.fillRect(-90, -60, 180, 34); c.fillStyle = '#fff'; c.font = '900 20px Inter'; c.textAlign = 'center'; c.fillText('TOMATO PILLS', 0, -36); c.fillStyle = INK; c.font = '700 16px Inter'; c.fillText("DR. MILES'", 0, 2); c.fillStyle = KET; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(-45 + i * 30, 34, 9, 0, 7); c.fill(); } c.restore(); }
  function tomate(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e8321e'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 0, 60, 50, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#3a8a3a'; for (let i = 0; i < 5; i++) { c.save(); c.rotate(i * 1.26); c.beginPath(); c.ellipse(0, -48, 8, 20, 0, 0, 7); c.fill(); c.restore(); } c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-22, -18, 12, 7, -.5, 0, 7); c.fill(); c.restore(); }
  function periodico(x, y, s, l1, l2, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#f0ead8'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-200, -260, 400, 520); c.strokeRect(-200, -260, 400, 520); c.fillStyle = INK; c.font = '900 30px Inter'; c.textAlign = 'center'; c.fillText('THE DAILY NEWS', 0, -215); c.fillRect(-180, -200, 360, 4);
    c.font = '900 34px Inter'; c.fillStyle = KET; c.fillText(l1, 0, -140); c.fillText(l2, 0, -90); c.fillStyle = 'rgba(0,0,0,.3)'; for (let i = 0; i < 9; i++) c.fillRect(-180, -40 + i * 30, i % 3 == 2 ? 220 : 360, 10); c.restore(); }
  function letrina(x, y, s, t, tiembla = 0) { c.save(); c.translate(x + (tiembla ? Math.sin(t * 40) * 4 : 0), y); c.scale(s, s); c.fillStyle = '#8a5a2a'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-130, 0); c.lineTo(-130, -420); c.lineTo(0, -480); c.lineTo(130, -420); c.lineTo(130, 0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(40,20,5,.5)'; c.lineWidth = 4; for (let px = -100; px < 130; px += 40) { c.beginPath(); c.moveTo(px, -10); c.lineTo(px, -400); c.stroke(); } c.fillStyle = '#f4e6b0'; c.beginPath(); c.arc(0, -330, 30, -1.2, 1.2, true); c.arc(12, -330, 24, 1.1, -1.1); c.closePath(); c.fill(); c.restore(); }
  function campo(t, cieloN = 0) { const g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, cieloN ? '#1a2040' : '#8ec0e8'); g.addColorStop(1, cieloN ? '#5a4a6a' : '#eef4e0'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO); c.fillStyle = '#6a9a3a'; c.fillRect(0, SUELO - 100, W, H); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: botica, botella de ketchup "MEDICINE" y caja de pastillas; sello CURE? ----------
  const ledger0 = () => [T('PRODUCT', 'KETCHUP', ROJO), T('SOLD AS', 'MEDICINE', ORO), T('YEAR', '~1830s')];
  const gancho0 = (t, k = 1) => { botica(t); c.fillStyle = '#5a3a1a'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(380, 1280, 700, 60); c.strokeRect(380, 1280, 700, 60); botellaK(620, 1280, 2.2, 'MEDICINE', Math.sin(t * 2) * .03); cajaP(880, 1220, 1.1, .05);
    S.dibujar(c, 230, SUELO + 170, 2.2, { ...DOCTOR, t, cara: 'pillo', mira: .6, chistera: true, gafas: true, manoD: [160, -230], codoD: 1 }); if (k != null) R.sello(c, 560, 640, 'CURE?', ROJO, k, -.08, 0, 120); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('pop', 0, .7); } gancho0(t, .1 + lt / .5); big('AMERICA, 1830s', TX, 1.1, '#ffffff'); return ledger0(); },
    // el médico de 1834
    doctor(t, lt, d, l) { const k = lt / d; botica(t); S.dibujar(c, 340, SUELO + 170, 2.4, { ...DOCTOR, t, cara: 'orgulloso', mira: .4, gafas: true, manoD: [150, -330], codoD: 1 }); tomate(340 + .78 * 150 * 2.4, SUELO + 170 - .91 * 330 * 2.4 - 40, 1.3);
      c.fillStyle = '#f4ecd8'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(650, 640, 400, 460); c.strokeRect(650, 640, 400, 460); c.fillStyle = INK; c.textAlign = 'center'; c.font = '900 52px Inter'; c.fillText('CURES:', 850, 720);
      c.font = '800 40px Inter'; const it = ['DIARRHEA', 'INDIGESTION', '…EVERYTHING?']; for (let i = 0; i < 3; i++) if (k > .2 + i * .2) { c.fillStyle = i == 2 ? KET : INK; c.fillText(it[i], 850, 810 + i * 90); if (Math.abs(k - .2 - i * .2) < .03) sfx('tic', t, .8); }
      big('A DOCTOR SAID', TX, 1.1, '#ffffff'); return [T('YEAR', '1834'), T('CLAIM', 'TOMATO CURES', ORO), T('PROOF', 'NONE', ROJO)]; },
    // pastillas de tomate por todas partes
    pildoras(t, lt, d, l) { const k = lt / d; botica(t); const n = Math.floor(clamp(k / .7) * 9); for (let i = 0; i < n; i++) cajaP(160 + (i % 3) * 380, 760 + Math.floor(i / 3) * 170, .9, (i % 2 ? .08 : -.08)); if (n > 0 && (t * 6) % 1 < .1 && k < .7) sfx('pop', t, .4);
      S.dibujar(c, 540, SUELO + 260, 2.3, { ...VENDEDOR, t, cara: 'contento', mira: 0, chistera: true, manoD: [190, -300], codoD: 1, manoT: [-190, -300], codoT: 1 }); for (let i = 0; i < 2; i++) S.dibujar(c, 120 + i * 840, SUELO + 260, 1.6, { ...CLIENTE[i], t: t + i, cara: 'sorpresa', mira: i ? -.6 : .6, salto: Math.abs(Math.sin(t * 5 + i)) * 15 });
      big('TOMATO PILLS', TX, 1.15, KET); return [T('PILLS', 'EVERYWHERE', ORO), T('TOMATO', '?', ROJO), T('SALES', 'BOOMING', VERDE)]; },
    // la guerra de las pastillas en la prensa
    guerra(t, lt, d, l) { const k = lt / d; c.fillStyle = '#3a3040'; c.fillRect(0, 0, W, H); const ch = Math.sin(clamp(k * 3) * Math.PI);
      periodico(330 + ch * 40, 1060, 1.1, 'MILES: MINE', 'IS THE REAL ONE!', -.08); periodico(750 - ch * 40, 1100, 1.1, 'PHELPS: HIS', 'IS A FAKE!', .08); if ((k * 3) % 1 < .05) sfx('golpe', t, .8);
      etq(540, 1360, 'PILL WAR', ROJO, 100, -.04); big('NEWSPAPER WAR', TX, 1.05, '#ffffff'); return [T('MAKERS', 'FIGHTING', ROJO), T('WEAPON', 'ADS'), T('YEARS', '~1837-39')]; },
    // el análisis: sin tomate
    dentro(t, lt, d, l) { const k = lt / d; c.fillStyle = '#e8eef0'; c.fillRect(0, 0, W, SUELO); c.fillStyle = '#8a8a8a'; c.fillRect(0, SUELO, W, H - SUELO); c.fillStyle = '#5a3a1a'; c.fillRect(0, 1200, W, 50);
      S.dibujar(c, 280, SUELO + 170, 2.2, { ...QUIMICO, t, cara: k > .5 ? 'sorpresa' : 'serio', mira: .6, gafas: true, manoD: [150, -260], codoD: 1 }); c.fillStyle = 'rgba(120,220,140,.7)'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(590, 1000); c.lineTo(590, 1080); c.lineTo(530, 1190); c.lineTo(690, 1190); c.lineTo(630, 1080); c.lineTo(630, 1000); c.closePath(); c.fill(); c.stroke();
      c.save(); c.translate(820, 900); c.strokeStyle = INK; c.lineWidth = 14; c.beginPath(); c.arc(0, 0, 120, 0, 7); c.stroke(); c.fillStyle = 'rgba(220,240,255,.6)'; c.fill(); c.beginPath(); c.moveTo(85, 85); c.lineTo(170, 190); c.stroke(); c.fillStyle = '#7a5a2a'; c.beginPath(); c.arc(-15, 0, 50, 0, 7); c.fill(); c.restore();
      if (k > .35) { etq(820, 1110, 'ALOE · RHUBARB', ORO, 44, 0); } if (k > .5) { R.sello(c, 540, 700, 'NO TOMATO', ROJO, (k - .5) / .15, -.08, 0, 110); if (k < .53) sfx('golpe', t, 1); }
      big('THE TEST', TX, 1.2, '#ffffff'); return [T('TOMATO', k > .5 ? 'NONE' : '?', ROJO), T('INSIDE', 'LAXATIVES', ORO), T('PATIENTS', 'FOOLED', ROJO)]; },
    bob(t, lt, d, l) { const k = lt / d; botica(t); bob(540, SUELO + 200, 2.4, { cara: 'contento', mira: 0, manoD: [130, -300], codoD: 1 }); cajaP(800, 1200, 1.0, .1); for (let i = 0; i < 3; i++) { const q = ((t * 1.5 + i / 3) % 1); c.fillStyle = KET; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(lerp(720, 560, q), 1150 - Math.sin(q * Math.PI) * 200, 12, 0, 7); c.fill(); c.stroke(); }
      const sint = ['HEADACHE?', 'COLD?', 'BORED?']; etq(540, 720, sint[Math.floor(k * 2.99)] + ' PILL.', ORO, 64, -.05); if ((t * 4.5) % 1 < .08) sfx('pop', t, .4);
      big('BOB TOOK THEM', TX, 1.1, ORO); return [T('BOB', 'MEDICATED', ORO), T('PILLS', 'DOZENS', ROJO), T('DOCTOR', 'BOB', ORO)]; },
    bob2(t, lt, d, l) { const k = lt / d; const noche = k > .3 && k < .55; campo(t, noche); if (noche) { c.fillStyle = '#f4f1ea'; c.beginPath(); c.arc(850, 400, 60, 0, 7); c.fill(); } else { c.fillStyle = '#ffd24a'; c.beginPath(); c.arc(850, 400, 70, 0, 7); c.fill(); }
      letrina(540, SUELO + 60, 1.6, t, k < .6 ? 1 : 0); if (k < .6) { etq(800, 860, ['DAY 1', 'DAY 2', 'DAY 3'][Math.min(2, Math.floor(k / .2))], ORO, 70, .06); if ((t * 2) % 1 < .05) sfx('temblor', t, .4); }
      if (k > .6) { S.fantasma(c, 540, SUELO - 380, 1.5, clamp((k - .6) / .3), t); R.sello(c, W / 2, 1730, 'RIP BOB', ROJO, (k - .62) / .12, -.06, 0, 90); if (k < .63) sfx('campana', t, .6); }
      big('LAXATIVES', TX, 1.15, ROJO); return [T('BOB', k > .6 ? 'GHOST' : 'BUSY', k > .6 ? '#c9c4ff' : ROJO), T('PILLS', 'LAXATIVE', ROJO), T('OUTHOUSE', 'OCCUPIED', ORO)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); botica(t); c.fillStyle = '#5a3a1a'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(200, 1280, 680, 60); c.strokeRect(200, 1280, 680, 60); botellaK(440, 1280, 2.2, 'MEDICINE'); cajaP(720, 1220, 1.1, -.05);
      big('WEIRDEST CURE?', TX, 1.05, ORO); caja('WEIRDEST MEDICINE YOU KNOW? ↓'); return [T('KETCHUP', 'MEDICINE?', ROJO), T('TOMATO', 'NONE', ROJO), T('YOU', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], doctor: [], pildoras: [], guerra: [0], dentro: [.5], bob: [], bob2: [.6], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'KETCHUP WAS', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'MEDICINE', 1, 1.0, KET); c.restore();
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
