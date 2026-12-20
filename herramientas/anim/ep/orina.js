// Short 034 · El impuesto romano sobre la orina, Vespasiano (reglas 19-21b, voz C3).
// escenas: gancho | lavanderia | impuesto | moneda | frase | bob | bob2 | final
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
  // ---------- reparto y decorados (nuevos: Roma, ~70 d. C.) ----------
  const VESP = S.nuevo({ cuerpo: '#6a2a6a', cuello: '#e8c84a', cinto: '#e8c84a', franja: '#e8c84a', pelo: 'corto', colorPelo: '#9a9a9a' });
  const TITO = S.nuevo({ cuerpo: '#f4f1ea', cuello: '#8a2a2a', franja: '#8a2a2a', pelo: 'corto', colorPelo: '#3a2a1a' });
  const FULLO = S.nuevo({ cuerpo: '#b08a5a', cuello: '#e8e2d2', pelo: 'despeinado', colorPelo: '#2a1a10' });
  const BOB = { ...S.BOB, cuerpo: '#c8a070', cuello: '#e8e2d2' };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  const HEAD = -220, HR = 52, PIS = '#e8c84a';
  function laurel(x, y, s) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.fillStyle = '#4a8a3a'; c.strokeStyle = INK; c.lineWidth = r * .03; for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i * .105); c.save(); c.translate(Math.cos(a) * r * 1.02, Math.sin(a) * r * 1.02); c.rotate(a + Math.PI / 2); c.beginPath(); c.ellipse(0, 0, r * .12, r * .26, .4, 0, 7); c.fill(); c.stroke(); c.restore(); } c.restore(); }
  const vesp = (x, y, s, o = {}) => { S.dibujar(c, x, y, s, { ...VESP, t: NOW, ...o }); laurel(x, y, s); };
  function roma(t) { const g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, '#f0b870'); g.addColorStop(1, '#fbe6c0'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO);
    c.fillStyle = '#e8dcc0'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-20, 620, W + 40, 110); c.strokeRect(-20, 620, W + 40, 110); c.fillStyle = '#b8483a'; c.beginPath(); c.moveTo(-40, 620); c.lineTo(540, 520); c.lineTo(W + 40, 620); c.closePath(); c.fill(); c.stroke();
    for (let x = 60; x < W; x += 190) { c.fillStyle = '#f4ecd8'; c.fillRect(x, 730, 70, SUELO - 730); c.strokeRect(x, 730, 70, SUELO - 730); c.fillRect(x - 15, 730, 100, 30); c.strokeRect(x - 15, 730, 100, 30); c.strokeStyle = 'rgba(0,0,0,.15)'; c.lineWidth = 3; for (let f = 1; f < 4; f++) { c.beginPath(); c.moveTo(x + f * 17, 760); c.lineTo(x + f * 17, SUELO); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 5; }
    c.fillStyle = '#d8c8a8'; c.fillRect(0, SUELO, W, H - SUELO); c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(0, SUELO + i * 60); c.lineTo(W, SUELO + i * 60); c.stroke(); } }
  function rizos(x, y, s, t, col = 'rgba(150,170,40,') { c.save(); c.lineWidth = 8 * s; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const q = ((t * .6 + i / 3) % 1 + 1) % 1; c.strokeStyle = col + (.8 * (1 - q)) + ')'; c.beginPath(); for (let k = 0; k <= 12; k++) c.lineTo(x + (i - 1) * 30 * s + Math.sin(k * .8 + t * 4 + i) * 16 * s, y - q * 180 * s - k * 10 * s); c.stroke(); } c.restore(); }
  function anfora(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#c8683a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-25, -180); c.quadraticCurveTo(-90, -120, -50, -20); c.lineTo(0, 30); c.lineTo(50, -20); c.quadraticCurveTo(90, -120, 25, -180); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = PIS; c.beginPath(); c.ellipse(0, -180, 26, 9, 0, 0, 7); c.fill(); c.stroke(); c.strokeStyle = INK; c.beginPath(); c.moveTo(-25, -170); c.quadraticCurveTo(-60, -170, -50, -130); c.moveTo(25, -170); c.quadraticCurveTo(60, -170, 50, -130); c.stroke(); c.restore(); }
  // tina de batanero: (x, y) = centro de la boca
  function tina(x, y, w, h, t, fondo = true) { c.strokeStyle = INK; c.lineWidth = 6; if (fondo) { c.fillStyle = PIS; c.beginPath(); c.ellipse(x, y, w / 2, 30, 0, 0, 7); c.fill(); c.stroke(); for (let i = 0; i < 3; i++) { c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.beginPath(); c.ellipse(x + Math.sin(t * 3 + i) * 30, y, 30 + i * 20, 6, 0, 0, 7); c.stroke(); } return; }
    c.fillStyle = '#8a5a2a'; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2 + 20, y + h); c.lineTo(x + w / 2 - 20, y + h); c.lineTo(x + w / 2, y); c.ellipse(x, y, w / 2, 30, 0, 0, Math.PI); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = '#3a3a3a'; c.lineWidth = 8; for (const fy of [.3, .75]) { c.beginPath(); c.moveTo(x - w / 2 + 6, y + h * fy); c.lineTo(x + w / 2 - 6, y + h * fy); c.stroke(); } }
  // persona pisando dentro de una tina
  function pisador(x, y, s, t, dib) { tina(x, y, 300 * s / 1.5, 0, t, true); dib(x, y + 70 * s + Math.abs(Math.sin(t * 6)) * -20, s); tina(x, y, 300 * s / 1.5, 160 * s / 1.5, t, false); }
  function moneda(x, y, s, t) { c.save(); c.translate(x, y); c.scale(Math.abs(Math.cos(t * 2)) * .3 + .7, 1); c.fillStyle = '#e8b830'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 40 * s, 0, 7); c.fill(); c.stroke(); c.strokeStyle = '#a07818'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 30 * s, 0, 7); c.stroke(); c.beginPath(); c.arc(-4 * s, -4 * s, 12 * s, 0, 7); c.stroke(); c.restore(); }
  function togas(t) { c.strokeStyle = '#5a3a1a'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 780); c.lineTo(W, 760); c.stroke(); for (let i = 0; i < 4; i++) { const x = 120 + i * 260; c.fillStyle = '#f8f6f0'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 80, 776 - i * 5); c.lineTo(x + 80, 772 - i * 5); c.lineTo(x + 70 + Math.sin(t * 2 + i) * 10, 960); c.lineTo(x - 70 + Math.sin(t * 2 + i) * 10, 960); c.closePath(); c.fill(); c.stroke(); } }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: Vespasiano con moneda junto a un ánfora de orina; Tito asqueado; sello PEE TAX ----------
  const ledger0 = () => [T('WHERE', 'ROME'), T('TAX ON', 'PEE', ROJO), T('SON', 'DISGUSTED', ROJO)];
  const gancho0 = (t, k = 1) => { roma(t); anfora(170, SUELO + 140, 1.5); rizos(170, SUELO - 130, 1.2, t); vesp(470, SUELO + 170, 2.3, { cara: 'pillo', mira: .5, manoD: [150, -260], codoD: 1 }); moneda(470 + .78 * 150 * 2.3, SUELO + 170 - .91 * 260 * 2.3 - 30, 1.1, t);
    S.dibujar(c, 860, SUELO + 170, 2.0, { ...TITO, t, cara: 'enfadado', mira: -.6, dir: -1, manoD: [-62, -185], codoD: -1 }); if (k != null) R.sello(c, 560, 640, 'PEE TAX', ROJO, k, -.08, 0, 120); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('clink', 0, .8); } gancho0(t, .1 + lt / .5); big('ANCIENT ROME', TX, 1.15, '#ffffff'); return ledger0(); },
    // las lavanderías usaban orina
    lavanderia(t, lt, d, l) { const k = lt / d; roma(t); togas(t); pisador(330, 1240, 1.7, t, (x, y, s) => S.dibujar(c, x, y, s, { ...FULLO, t, cara: 'esfuerzo', mira: .2, manoD: [140, -330], manoT: [-140, -330] })); pisador(780, 1270, 1.5, t + .5, (x, y, s) => S.dibujar(c, x, y, s, { ...FULLO, t: t + 1, cara: 'cansado', mira: -.2, manoD: [140, -330], manoT: [-140, -330] }));
      rizos(330, 1160, 1.1, t); rizos(780, 1190, 1.0, t + .5); if ((t * 3) % 1 < .06) sfx('rio', t, .3, .3); etq(540, 620, 'AMMONIA', ORO, 70, -.05);
      big('THE LAUNDRY', TX, 1.15, '#ffffff'); return [T('CLEANER', 'URINE', ORO), T('CLOTHES', 'TOGAS'), T('SMELL', 'STRONG', ROJO)]; },
    // Vespasiano lo grava
    impuesto(t, lt, d, l) { const k = lt / d; roma(t); for (let i = 0; i < 4; i++) { anfora(110 + i * 120, SUELO + 140, 1.0); rizos(110 + i * 120, SUELO - 60, .7, t + i); }
      vesp(820, SUELO + 170, 2.3, { cara: 'orgulloso', mira: -.6, dir: -1, manoD: [-150, -260], codoD: -1 }); c.fillStyle = '#6a4a2a'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(560, 1480, 200, 120); c.strokeRect(560, 1480, 200, 120);
      for (let i = 0; i < 4; i++) { const q = ((t * 1.2 + i / 4) % 1); moneda(660 + Math.sin(i * 2) * 30, 1000 + q * 470, .6, t + i); } if ((t * 4.8) % 1 < .08) sfx('clink', t, .4);
      if (k > .55) R.sello(c, 330, 760, 'TAXED', ROJO, (k - .55) / .15, -.08, 0, 110); if (Math.abs(k - .55) < .03) sfx('golpe', t, 1);
      big('EMPEROR VESPASIAN', TX, .95, ORO); return [T('EMPEROR', 'VESPASIAN', ORO), T('TAX', 'URINE', ROJO), T('YEAR', '~70 AD')]; },
    // la moneda en la nariz de Tito
    moneda(t, lt, d, l) { const k = lt / d; roma(t); vesp(330, SUELO + 260, 2.6, { cara: 'pillo', mira: .6, manoD: [190, -280], codoD: 1 }); moneda(330 + .78 * 190 * 2.6 + 10, SUELO + 260 - .91 * 280 * 2.6, 1.3, k > .3 ? 0 : t);
      S.dibujar(c, 800, SUELO + 260, 2.4, { ...TITO, t, cara: k < .3 ? 'enfadado' : 'sorpresa', mira: -.7, dir: -1 });
      c.save(); c.translate(540, 700); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.roundRect(-300, -70, 600, 130, 30); c.fill(); c.stroke(); c.fillStyle = INK; c.font = '900 56px Inter'; c.textAlign = 'center'; c.fillText(k < .55 ? 'DOES IT SMELL?' : '…NO.', 0, 18); c.restore(); if (Math.abs(k - .55) < .03) sfx('pop', t, .8);
      big('SNIFF TEST', TX, 1.15, '#ffffff'); return [T('SON', 'TITUS'), T('COIN', 'GOLD', ORO), T('SMELL', k > .55 ? 'NONE' : '?', VERDE)]; },
    // pecunia non olet + vespasiennes
    frase(t, lt, d, l) { const k = lt / d; if (k < .5) { roma(t); c.fillStyle = '#e8e0cc'; c.strokeStyle = INK; c.lineWidth = 8; c.fillRect(120, 700, 840, 420); c.strokeRect(120, 700, 840, 420); c.fillStyle = '#3a3428'; c.textAlign = 'center'; c.font = '900 92px Inter'; c.fillText('PECUNIA', 540, 840); c.fillText('NON OLET', 540, 960); c.font = '700 48px Inter'; c.fillText('"MONEY DOESN\'T STINK"', 540, 1060);
        if (lt < .05) sfx('golpe', t, 1); big("MONEY DOESN'T STINK", TX, .85, ORO); return [T('SAYING', 'FAMOUS', ORO), T('LANGUAGE', 'LATIN'), T('SMELL', 'NONE', VERDE)]; }
      const g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, '#9ab8d8'); g.addColorStop(1, '#e8eef0'); c.fillStyle = g; c.fillRect(0, 0, W, SUELO); c.fillStyle = '#9a9a9a'; c.fillRect(0, SUELO, W, H - SUELO);
      c.fillStyle = '#2a5a3a'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(340, 760, 400, SUELO - 760); c.strokeRect(340, 760, 400, SUELO - 760); c.beginPath(); c.moveTo(320, 760); c.quadraticCurveTo(540, 600, 760, 760); c.closePath(); c.fill(); c.stroke(); for (let x = 370; x < 720; x += 60) { c.fillStyle = '#1e4a2e'; c.fillRect(x, 820, 36, 320); }
      c.fillStyle = '#f4f1ea'; c.fillRect(380, 1160, 320, 70); c.strokeRect(380, 1160, 320, 70); c.fillStyle = INK; c.font = '900 40px Inter'; c.textAlign = 'center'; c.fillText('VESPASIENNE', 540, 1208); etq(540, 1320, 'PARIS', '#fff', 60, -.04); if (lt < d * .5 + .05) sfx('ding', t, .8);
      big('NAMED AFTER HIM', TX, 1.0, ORO); return [T('URINAL', 'VESPASIENNE', ORO), T('WHERE', 'FRANCE'), T('LEGACY', 'TOILETS', VERDE)]; },
    bob(t, lt, d, l) { const k = lt / d; roma(t); togas(t); pisador(540, 1250, 2.0, t, (x, y, s) => bob(x, y, s, { cara: 'contento', mira: 0, manoD: [140, -330], manoT: [-140, -330] })); rizos(540, 1150, 1.2, t);
      etq(820, 900, 'NEW JOB', ORO, 72, -.05); big('BOB GOT A JOB', TX, 1.1, ORO); return [T('BOB', 'FULLER', ORO), T('TUB', 'PEE', ROJO), T('PAY', 'LOW', ROJO)]; },
    bob2(t, lt, d, l) { const k = lt / d; roma(t); togas(t);
      if (k < .35) { pisador(540, 1250, 2.0, t * 1.6, (x, y, s) => bob(x, y, s, { cara: 'miedo', mira: 0, inclina: Math.sin(t * 9) * .3, manoD: [200, -300], manoT: [-200, -260] })); etq(820, 1050, 'SLIPPERY', ROJO, 64, .06); return [T('BOB', 'WOBBLING', ROJO), T('FLOOR', 'WET', ROJO), T('TOGAS', 'CLEAN', VERDE)]; }
      if (lt < d * .35 + .05) { sfx('rio', t, 1, 1); sfx('golpe', t, .8); } tina(540, 1250, 400, 0, t, true); tina(540, 1250, 400, 213, t, false);
      c.fillStyle = PIS; c.strokeStyle = INK; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .35, q = clamp((k - .35) / .15); c.beginPath(); c.ellipse(540 + Math.cos(a) * 200 * q, 1250 + Math.sin(a) * 260 * q, 16, 28, a, 0, 7); c.fill(); c.stroke(); }
      for (let i = 0; i < 4; i++) { const q = ((t * 1.1 + i / 4) % 1); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3; c.beginPath(); c.arc(520 + i * 15, 1250 - q * 60, 9, 0, 7); c.stroke(); }
      if (k > .6) { S.fantasma(c, 540, SUELO - 260, 1.5, clamp((k - .6) / .3), t); R.sello(c, W / 2, 1730, 'RIP BOB', ROJO, (k - .62) / .12, -.06, 0, 90); }
      big('HE SLIPPED', TX, 1.15, ROJO); return [T('BOB', k > .6 ? 'GHOST' : 'SUBMERGED', k > .6 ? '#c9c4ff' : ROJO), T('TUB', 'PEE', ROJO), T('TAX', 'STILL DUE', ORO)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); roma(t); togas(t); pisador(540, 1250, 2.0, t, (x, y, s) => S.dibujar(c, x, y, s, { ...FULLO, t, cara: 'cansado', mira: 0, manoD: [140, -330], manoT: [-140, -330] })); rizos(540, 1150, 1.2, t);
      big('WOULD YOU?', TX, 1.2, ORO); caja('WOULD YOU WORK HERE? ↓'); return [T('JOB', 'FULLER'), T('TOOL', 'PEE', ROJO), T('YOU', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], lavanderia: [], impuesto: [.55], moneda: [.55], frase: [0, .5], bob: [], bob2: [.35], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'ROME TAXED', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'PEE', 1, 1.0, PIS); c.restore();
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
