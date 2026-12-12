// Short 031 · Lincoln luchador (reglas 19-21b, voz C3).
// escenas: gancho | record | armstrong | reto | fama | bob | bob2 | final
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
  // ---------- reparto y decorados (nuevos: frontera de Illinois, ~1831; Lincoln presidente) ----------
  const ABE = S.nuevo({ cuerpo: '#1a1a22', cuello: '#f4f1ea', cinto: '#f4f1ea', pelo: 'corto', colorPelo: '#1a1410' });
  const ABE_JOVEN = S.nuevo({ cuerpo: '#ece4d0', cuello: '#6a4a2a', cinto: '#6a4a2a', pelo: 'despeinado', colorPelo: '#1a1410' });
  const JACK = S.nuevo({ cuerpo: '#8a3a2a', cuello: '#3a2a1a', cinto: '#3a2a1a', pelo: 'despeinado', colorPelo: '#8a5a2a' });
  const PUEBLO = [S.nuevo({ cuerpo: '#6a7a4a', cuello: '#e8e2d2', pelo: 'corto', colorPelo: '#5a3a1a' }), S.nuevo({ cuerpo: '#4a5a7a', cuello: '#e8e2d2', pelo: 'despeinado', colorPelo: '#2a1a10' }), S.nuevo({ cuerpo: '#7a5a3a', cuello: '#e8e2d2', pelo: 'corto', colorPelo: '#a07040' })];
  const BOB = { ...S.BOB, cuerpo: '#2a6ad0', cuello: '#f4f1ea' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const HEAD = -220, HR = 52;
  // barba de Lincoln: collar bajo la barbilla, sin bigote
  function barbaAbe(x, y, s) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.fillStyle = '#1a1410'; c.strokeStyle = INK; c.lineWidth = r * .05;
    c.beginPath(); c.moveTo(-r * .93, r * .25); c.quadraticCurveTo(-r * .95, r * 1.2, 0, r * 1.42); c.quadraticCurveTo(r * .95, r * 1.2, r * .93, r * .25); c.quadraticCurveTo(r * .7, r * .95, 0, r * 1.02); c.quadraticCurveTo(-r * .7, r * .95, -r * .93, r * .25); c.fill(); c.stroke(); c.restore(); }
  const presidente = (x, y, s, o = {}) => { S.dibujar(c, x, y, s, { ...ABE, t: NOW, chistera: true, ...o }); barbaAbe(x, y, s); };
  const joven = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...ABE_JOVEN, t: NOW, ...o });
  function campo(t, tarde = 0) { const g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, tarde ? '#e89a5a' : '#8ec0e8'); g.addColorStop(1, tarde ? '#f8d8a0' : '#eef4e0'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO);
    for (const [x, w, h] of [[-40, 300, 300], [780, 340, 330]]) { c.fillStyle = '#8a5a32'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(x, SUELO - h, w, h); c.strokeRect(x, SUELO - h, w, h); c.strokeStyle = 'rgba(40,20,5,.5)'; c.lineWidth = 4; for (let yy = SUELO - h + 30; yy < SUELO; yy += 34) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); }
      c.fillStyle = '#5a3a1a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 20, SUELO - h); c.lineTo(x + w / 2, SUELO - h - 130); c.lineTo(x + w + 20, SUELO - h); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle = '#9a7a4a'; c.fillRect(0, SUELO, W, H - SUELO); c.strokeStyle = 'rgba(80,50,20,.6)'; c.lineWidth = 8; c.beginPath(); c.ellipse(540, SUELO + 170, 470, 110, 0, 0, 7); c.stroke(); }
  // público alrededor del círculo
  function publico(t, cara = 'sorpresa', n = 4) { for (let i = 0; i < n; i++) { const x = i < n / 2 ? 70 + i * 120 : W - 70 - (i - n / 2) * 120; S.dibujar(c, x, SUELO + 60, 1.05, { ...PUEBLO[i % 3], t: t + i, cara, mira: x < 540 ? .6 : -.6, salto: Math.abs(Math.sin(t * 5 + i)) * 12, manoD: [60, -300], codoD: -1 }); } }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: Lincoln presidente sacando músculo en el círculo de lucha; sello WRESTLER ----------
  const ledger0 = () => [T('WHO', 'LINCOLN'), T('JOB', 'PRESIDENT'), T('HOBBY', 'WRESTLING', ROJO)];
  const gancho0 = (t, k = 1) => { campo(t); publico(t, 'sorpresa'); presidente(540, SUELO + 170, 2.5, { cara: 'orgulloso', mira: 0, manoD: [150, -300], codoD: 1, manoT: [-150, -300], codoT: 1 });
    if (k != null) R.sello(c, 540, 650, 'WRESTLER', ROJO, k, -.08, 0, 110); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('campana', 0, 1); sfx('publico', 0, .5, 2); } gancho0(t, .1 + lt / .5); big('ABRAHAM LINCOLN', TX, 1.0, '#ffffff'); return ledger0(); },
    // ~300 combates, 1 derrota (pizarra con palotes)
    record(t, lt, d, l) { const k = lt / d; c.fillStyle = '#3a2a1a'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a3a2a'; c.strokeStyle = '#8a6a3a'; c.lineWidth = 18; c.fillRect(90, 560, 900, 720); c.strokeRect(90, 560, 900, 720);
      const n = Math.floor(clamp(k / .7) * 60); c.strokeStyle = '#f4f1ea'; c.lineWidth = 6; for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), j = i % 5, gx = 140 + (g % 6) * 140, gy = 620 + Math.floor(g / 6) * 150; if (j < 4) { c.beginPath(); c.moveTo(gx + j * 22, gy); c.lineTo(gx + j * 22, gy + 100); c.stroke(); } else { c.beginPath(); c.moveTo(gx - 10, gy + 80); c.lineTo(gx + 80, gy + 20); c.stroke(); } }
      if (n > 0 && (t * 6) % 1 < .1) sfx('tic', t, .3);
      R.rueda(c, 300, 1730, 300, clamp(k / .6), { prefijo: '~', etiqueta: 'MATCHES', size: 100 }); if (k > .65) { R.rueda(c, 780, 1730, 1, 1, { etiqueta: 'LOSS', size: 100 }); if (k < .7) sfx('ding', t, 1); }
      big('THE RECORD', TX, 1.15, ORO); return [T('MATCHES', '~300', ORO), T('LOSSES', k > .65 ? '1' : '…', ROJO), T('SOURCE', 'LEGEND')]; },
    // New Salem, ~1831: contra Jack Armstrong
    armstrong(t, lt, d, l) { const k = lt / d; campo(t, 1); publico(t, 'sorpresa'); const em = Math.sin(t * 7) * 20;
      joven(430 + em, SUELO + 170, 2.4, { cara: 'esfuerzo', mira: .7, inclina: .2, manoD: [170, -260], codoD: 1, manoT: [150, -180], codoT: 1 });
      S.dibujar(c, 680 + em, SUELO + 170, 2.3, { ...JACK, t, cara: 'enfadado', mira: -.7, dir: -1, inclina: -.2, manoD: [-170, -260], codoD: -1, manoT: [-150, -180], codoT: -1 });
      if ((t * 2) % 1 < .05) sfx('golpe', t, .5); etq(780, 660, 'JACK ARMSTRONG', ROJO, 64, .06); etq(270, 800, 'YOUNG ABE', ORO, 64, -.06);
      big('NEW SALEM', TX, 1.15, '#ffffff'); return [T('YEAR', '~1831'), T('RIVAL', 'GANG LEADER', ROJO), T('ABE', 'CALM', ORO)]; },
    // reta al público entero
    reto(t, lt, d, l) { const k = lt / d; campo(t, 1); publico(t, k > .4 ? 'miedo' : 'sorpresa', 6);
      joven(500, SUELO + 170, 2.5, { cara: 'pillo', mira: .3, manoD: [190, -240], codoD: 1 });
      if (k > .3) { c.save(); c.translate(560, 760); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(-200, -70, 400, 130, 30); c.fill(); c.stroke(); c.fillStyle = INK; c.font = '900 64px Inter'; c.textAlign = 'center'; c.fillText('NEXT?', 0, 20); c.restore(); if (k < .35) sfx('pop', t, .8); }
      big('ANYONE ELSE?', TX, 1.1, ORO); return [T('ARMSTRONG', 'DOWN', ROJO), T('CROWD', k > .4 ? 'NERVOUS' : 'SHOCKED', ROJO), T('ABE', 'READY', ORO)]; },
    // Hall of Fame de la lucha, ~1992
    fama(t, lt, d, l) { const k = lt / d; c.fillStyle = '#1a1e2e'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(540, 900, 40, 540, 900, 700); g.addColorStop(0, 'rgba(255,210,90,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = '#c8a03a'; c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.roundRect(170, 560, 740, 470, 30); c.fill(); c.stroke(); c.fillStyle = '#2a1e0e'; c.textAlign = 'center'; c.font = '900 64px Inter'; c.fillText('WRESTLING', 540, 660); c.fillText('HALL OF FAME', 540, 740); c.font = '800 44px Inter'; c.fillText('ABRAHAM LINCOLN', 540, 840); c.fillText('OUTSTANDING AMERICAN', 540, 900); c.font = '900 54px Inter'; c.fillText('1992', 540, 985);
      presidente(540, SUELO + 360, 2.0, { cara: 'orgulloso', mira: 0 }); if (k > .5) R.sello(c, 540, 1730, 'INDUCTED', VERDE, (k - .5) / .15, -.06, 0, 100); if (Math.abs(k - .5) < .03) sfx('publico', t, .8, 1.5);
      big('HALL OF FAME', TX, 1.15, ORO); return [T('YEAR', '~1992'), T('HONOR', 'OUTSTANDING', ORO), T('SPORT', 'WRESTLING')]; },
    bob(t, lt, d, l) { const k = lt / d; campo(t); publico(t, 'sorpresa'); presidente(720, SUELO + 170, 2.6, { cara: 'serio', mira: -.6, dir: -1 }); bob(330, SUELO + 170, 2.0, { cara: 'enfadado', mira: .7, manoD: [120, -240], codoD: 1, manoT: [100, -200], codoT: 1, salto: Math.abs(Math.sin(t * 6)) * 20 });
      etq(330, 760, 'COME ON!', ORO, 70, -.06); big('BOB vs LINCOLN', TX, 1.0, ORO); return [T('BOB', 'CONFIDENT', ORO), T('LINCOLN', 'BORED'), T('ODDS', 'BAD', ROJO)]; },
    bob2(t, lt, d, l) { const k = lt / d; campo(t); publico(t, k > .4 ? 'miedo' : 'sorpresa');
      if (k < .4) { const q = k / .4; presidente(600, SUELO + 170, 2.6, { cara: 'esfuerzo', mira: 0, manoD: [60, -420], codoD: 1, manoT: [-60, -420], codoT: 1 }); bob(600, SUELO + 170 - 2.6 * 330 - Math.sin(q * Math.PI) * 40, 1.6, { cara: 'miedo', inclina: Math.PI / 2 }); etq(800, 900, "6'4\"", ORO, 90, .06);
        return [T('BOB', 'AIRBORNE', ROJO), T('LINCOLN', "~6'4\"", ORO), T('LANDING', 'SOON', ROJO)]; }
      if (lt < d * .4 + .05) { sfx('golpe', t, 1.2); sfx('temblor', t, .6); } c.save(); if (k < .5) c.translate(rnd(-8, 8), rnd(-8, 8)); presidente(800, SUELO + 170, 2.6, { cara: 'contento', mira: -.6, dir: -1 }); S.aplastado(c, 460, SUELO + 170, 1.8, BOB); c.restore();
      if (k > .55) { S.fantasma(c, 460, SUELO - 200, 1.5, clamp((k - .55) / .3), t); R.sello(c, W / 2, 1730, 'RIP BOB', ROJO, (k - .58) / .12, -.06, 0, 90); }
      big('PANCAKE', TX, 1.2, ROJO); return [T('BOB', k > .55 ? 'GHOST' : 'FLAT', k > .55 ? '#c9c4ff' : ROJO), T('LINCOLN', 'UNBEATEN', ORO), T('SHAPE', 'PANCAKE', ROJO)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); c.fillStyle = '#1a1e2e'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(540, 1000, 40, 540, 1000, 600); g.addColorStop(0, 'rgba(255,210,90,.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      presidente(540, 1650, 2.8, { cara: 'pillo', manoD: [150, -300], codoD: 1, manoT: [-150, -300], codoT: 1 }); big('BEAT HIM?', TX, 1.2, ORO); caja('COULD ANY PRESIDENT BEAT HIM? ↓'); return [T('MATCHES', '~300', ORO), T('LOSSES', '1', ROJO), T('YOU', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], record: [.65], armstrong: [], reto: [.3], fama: [.5], bob: [], bob2: [.4], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'LINCOLN WAS', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'A WRESTLER', 1, 1.0, ROJO); c.restore();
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
