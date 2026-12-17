// Short 025 · Napoleón pierde una batalla contra conejos, 1807 (reglas 19-21b, voz C3).
// escenas: gancho | caza | granja | carga | huida | bob | bob2 | final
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

  // ---------- reparto y decorados (nuevos: la cacería de 1807) ----------
  const NAPO = S.nuevo({ cuerpo: '#1e2a5a', cuello: '#f4f1ea', cinto: '#f4f1ea', pelo: 'corto', colorPelo: '#3a2a1a' });
  const BERTHIER = S.nuevo({ cuerpo: '#2a3a6a', cuello: '#d9b44a', cinto: '#d9b44a', pelo: 'corto', colorPelo: '#8a7a6a' });
  const GRANJERO = S.nuevo({ cuerpo: '#8a6a3a', cuello: '#e8dcc0', pelo: 'despeinado', colorPelo: '#6a4a2a' });
  const BOB = { ...S.BOB, cuerpo: '#5a7a4a', cuello: '#e8e2d2' };
  const HEAD = -220, HR = 52;
  function bicornio(x, y, s) { const r = HR * s; c.save(); c.translate(x, y + HEAD * s); c.fillStyle = '#16151c'; c.strokeStyle = INK; c.lineWidth = r * .06;
    c.beginPath(); c.moveTo(-r * 1.55, -r * .45); c.quadraticCurveTo(0, -r * 1.75, r * 1.55, -r * .45); c.quadraticCurveTo(0, -r * .85, -r * 1.55, -r * .45); c.closePath(); c.fill(); c.stroke();
    for (const [rr, col] of [[r * .2, '#2a4a9b'], [r * .14, '#f4f1ea'], [r * .08, '#c8282d']]) { c.fillStyle = col; c.beginPath(); c.arc(r * .5, -r * .95, rr, 0, 7); c.fill(); }
    c.strokeStyle = '#d9b44a'; c.lineWidth = r * .05; c.beginPath(); c.moveTo(-r * 1.4, -r * .5); c.quadraticCurveTo(0, -r * .95, r * 1.4, -r * .5); c.stroke(); c.restore(); }
  const napo = (x, y, s, o = {}) => { S.dibujar(c, x, y, s, { ...NAPO, t: NOW, manoD: [14, -150], codoD: 1, ...o }); bicornio(x, y - (o.salto || 0) * s, s); };
  const bob = (x, y, s, o = {}) => S.dibujar(c, x, y, s, { ...BOB, t: NOW, ...o });
  function prado(t) { const g = c.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, '#8ac8f0'); g.addColorStop(1, '#e8f4f0'); c.fillStyle = g; c.fillRect(0, 0, W, 1150);
    c.fillStyle = '#5a9a4a'; c.beginPath(); c.moveTo(0, 1100); c.quadraticCurveTo(300, 1000, 600, 1080); c.quadraticCurveTo(850, 1140, W, 1060); c.lineTo(W, 1200); c.lineTo(0, 1200); c.fill();
    for (let i = 0; i < 5; i++) { const x = 80 + i * 240; c.fillStyle = '#3a6a2a'; c.beginPath(); c.arc(x, 1000 - (i % 2) * 30, 70, 0, 7); c.fill(); c.fillStyle = '#5a3a1a'; c.fillRect(x - 10, 1040 - (i % 2) * 30, 20, 60); }
    c.fillStyle = '#7ab85a'; c.fillRect(0, 1180, W, H); c.strokeStyle = '#5a9a3a'; c.lineWidth = 4; for (let i = 0; i < 50; i++) { const x = rnd(i) * W, y = 1220 + rnd(i + 3) * 680; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 6, y - 20); c.moveTo(x, y); c.lineTo(x + 6, y - 22); c.stroke(); } }
  // conejo: cuerpo redondo, orejas largas, salta con fase; ojos fijos en la "comida"
  function conejo(x, y, s, t, o = {}) { const sal = o.salta ? Math.abs(Math.sin(t * 9 + (o.fase || 0))) * 40 : 0; c.save(); c.translate(x, y - sal); c.scale(s * (o.dir || 1), s);
    const col = o.col || '#e8e0d4'; c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(0, -50, 62, 48, 0, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.arc(48, -90, 34, 0, 7); c.fill(); c.stroke(); for (const [ex, rot] of [[36, -.25], [60, .15]]) { c.save(); c.translate(ex, -118); c.rotate(rot + Math.sin(t * 6 + (o.fase || 0)) * .08); c.beginPath(); c.ellipse(0, -40, 12, 44, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#f0b0b8'; c.beginPath(); c.ellipse(0, -40, 5, 32, 0, 0, 7); c.fill(); c.fillStyle = col; c.restore(); }
    c.fillStyle = INK; c.beginPath(); c.arc(60, -96, 6, 0, 7); c.fill(); if (o.malo) { c.lineWidth = 4; c.beginPath(); c.moveTo(50, -110); c.lineTo(70, -104); c.stroke(); } c.fillStyle = '#f08a9a'; c.beginPath(); c.arc(80, -86, 6, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(-60, -56, 16, 0, 7); c.fill(); c.stroke(); c.restore(); }
  // marea de conejos que avanza desde la derecha; k: cuánto ha avanzado (0..1)
  function marea(t, k, y0 = 1300, n = 46, desde = 1250, hasta = 300) { const cols = ['#e8e0d4', '#b89a7a', '#8a6a4a', '#f4f0ea', '#6a5a4a'];
    for (let i = 0; i < n; i++) { const fila = i % 6, x = lerp(desde, hasta, k) + Math.floor(i / 6) * 120 + rnd(i) * 60, y = y0 + fila * 85; conejo(x, y, .55 + fila * .05, t, { dir: -1, salta: true, fase: i, col: cols[i % 5], malo: o_malo }); } }
  let o_malo = false;
  function carroza(x, y, s, t, mueve = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#1e2a5a'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.roundRect(-200, -330, 400, 230, 30); c.fill(); c.stroke();
    c.fillStyle = '#bcd8ec'; c.fillRect(-140, -290, 120, 100); c.fillRect(20, -290, 120, 100); c.strokeRect(-140, -290, 120, 100); c.strokeRect(20, -290, 120, 100); c.fillStyle = '#d9b44a'; c.fillRect(-200, -120, 400, 18);
    for (const wx of [-140, 140]) { c.save(); c.translate(wx, -40); c.rotate(t * 6 * mueve); c.fillStyle = '#5a3a1a'; c.beginPath(); c.arc(0, 0, 70, 0, 7); c.fill(); c.stroke(); c.strokeStyle = '#d9b44a'; c.lineWidth = 6; for (let a = 0; a < 6; a++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 64, Math.sin(a) * 64); c.stroke(); } c.restore(); c.strokeStyle = INK; c.lineWidth = 6; } c.restore(); }
  function zanahoria(x, y, s, rot = -.4) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#f08a2a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-14, 0); c.lineTo(14, 0); c.lineTo(0, 110); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#4a9a3a'; for (const a of [-.4, 0, .4]) { c.save(); c.rotate(a); c.beginPath(); c.ellipse(0, -26, 8, 26, 0, 0, 7); c.fill(); c.restore(); } c.restore(); }

  window.setTimeline = tl => { TL = tl; R.musica(sfx, [[0, ini(esc('carga')) - .1], [ini(esc('carga')) + .15, ini(esc('bob2')) - .15], [ini(esc('final')) + .1, tl.total + .2]]); };

  // ---------- fotograma 0: Napoleón, mano en el chaleco, ante un muro de conejos que le mira; sello DEFEATED?! ----------
  const ledger0 = () => [T('WHO', 'NAPOLEON'), T('ENEMY', 'RABBITS', ROJO), T('RESULT', '?', ORO)];
  const gancho0 = (t, k = 1) => { prado(t); o_malo = true; marea(t, 1, 1280, 36, 1000, 560); o_malo = false; napo(260, SUELO + 140, 2.2, { cara: 'miedo', mira: .7 }); if (k != null) R.sello(c, 620, 700, 'DEFEATED?!', ROJO, k, -.1, 0, 100); };
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); } gancho0(t, .1 + lt / .4); big('NAPOLEON VS RABBITS', TX, .9, '#ffffff'); return ledger0(); },
    // frase 2: abren las jaulas: cientos de conejos al prado
    caza(t, lt, d, l) { const k = lt / d; prado(t); for (let i = 0; i < 4; i++) { const x = 200 + i * 230; c.fillStyle = '#9a7a4a'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(x - 90, 1240, 180, 120); c.strokeRect(x - 90, 1240, 180, 120);
        c.save(); c.translate(x - 90, 1240); c.rotate(-ease(clamp(k / .3)) * 1.2); c.fillStyle = '#b89a6a'; c.fillRect(0, -10, 180, 14); c.restore(); }
      const n = Math.floor(clamp((k - .15) / .6) * 40); for (let i = 0; i < n; i++) conejo(200 + (i % 4) * 230 + (rnd(i) - .5) * 200, 1500 + Math.floor(i / 4) * 40 - Math.abs(Math.sin(t * 3 + i)) * 60, .5, t, { salta: true, fase: i, col: ['#e8e0d4', '#b89a7a', '#8a6a4a'][i % 3] });
      S.dibujar(c, 140, 1180, 1.2, { ...BERTHIER, t, cara: 'orgulloso', mira: .6 }); bicornio(140, 1180, 1.2); if (n > 0 && n < 40 && (t * 8) % 1 < .2) sfx('pop', t, .4);
      if (k > .5) R.sello(c, W / 2, 1720, 'HUNDREDS', ORO, (k - .5) / .2, -.06, 0, 100); big('THE ROYAL HUNT', TX, 1, '#ffffff'); return [T('YEAR', '1807'), T('ORGANISER', 'BERTHIER'), T('RABBITS', 'HUNDREDS', ORO)]; },
    // eran conejos de granja: creen que Napoleón trae comida
    granja(t, lt, d, l) { const k = lt / d; c.fillStyle = '#e8d8b0'; c.fillRect(0, 0, W, H); c.fillStyle = '#9a6a3a'; c.fillRect(0, SUELO, W, H); c.fillStyle = '#c8a46a'; for (let i = 0; i < 6; i++) c.fillRect(i * 190, 500, 20, SUELO - 500);
      S.dibujar(c, 250, SUELO + 40, 1.8, { ...GRANJERO, t, cara: 'contento', manoD: [120, -150], codoD: 1 }); c.fillStyle = '#c8a03a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(250 + 130 * 1.8, SUELO + 40 - 150 * 1.8, 70, 26, 0, 0, 7); c.fill(); c.stroke();
      for (let i = 0; i < 6; i++) conejo(560 + (i % 3) * 150, SUELO + 40 - Math.floor(i / 3) * 90, .8, t, { dir: -1, salta: true, fase: i }); if (k > .45) { for (let i = 0; i < 3; i++) etq(620 + i * 150, 960 - Math.abs(Math.sin(t * 5 + i)) * 20, '♥', ROJO, 60); }
      if (k > .5) R.sello(c, W / 2, 1720, 'TAME', VERDE, (k - .5) / .2, -.06, 0, 100); big('FARM RABBITS', TX, 1.05, '#ffffff'); return [T('RABBITS', 'TAME', VERDE), T('THEY THINK', 'FOOD!', ORO), T('FEAR', 'ZERO', ROJO)]; },
    // no huyen: cargan contra el emperador
    carga(t, lt, d, l) { const k = lt / d; if (lt < .05) { sfx('temblor', t, .8, d); sfx('golpe', t, 1); } prado(t); o_malo = true; marea(t, ease(clamp(k / .8)), 1240, 48, 1300, 520); o_malo = false;
      napo(280, SUELO + 140, 2.2, { cara: 'miedo', mira: .7, inclina: -.1 }); etq(700, 900, 'CHARGE!', ROJO, 100, -.08); big('THEY CHARGED', TX, 1.1, ROJO); return [T('RABBITS', 'CHARGING', ROJO), T('NAPOLEON', 'SHOCKED', ORO), T('ARMY', 'LAUGHING')]; },
    // retirada a la carroza; los conejos detrás
    huida(t, lt, d, l) { const k = lt / d; prado(t); const cx = lerp(560, 300, ease(clamp((k - .5) / .5))); carroza(cx, SUELO + 140, 1.3, t, k > .5 ? 1 : 0);
      const nx = lerp(900, cx + 40, ease(clamp(k / .5))); if (k < .5) napo(nx, SUELO + 140, 1.9, { cara: 'miedo', anda: t * 2, mira: -.7, dir: -1 }); else etq(cx, 960, 'GO! GO!', '#fff', 70, -.05);
      o_malo = true; marea(t, ease(clamp(k / .9)), 1300, 30, 1400, 700); o_malo = false; if (k > .55) R.sello(c, W / 2, 640, 'RETREAT', ROJO, (k - .55) / .2, -.06, 0, 100);
      big('RETREAT!', TX, 1.1, '#ffffff'); return [T('NAPOLEON', 'RETREATING', ROJO), T('ESCAPE', 'CARRIAGE'), T('WINNER', k > .55 ? 'RABBITS' : '…', ORO)]; },
    bob(t, lt, d, l) { const k = lt / d; prado(t); o_malo = true; marea(t, ease(clamp(k / .9)), 1300, 30, 1300, 760); o_malo = false;
      bob(380, SUELO + 140, 2.3, { cara: 'orgulloso', mira: .7, manoD: [140, -260], codoD: -1 }); zanahoria(380 + 140 * 2.3, SUELO + 140 - 260 * 2.3, 1.4, -.6); if (k > .5) etq(700, 760, 'COME AT ME', '#fff', 64, -.06);
      big('BOB STAYED', TX, 1.05, ORO); return [T('BOB', 'STAYING', ORO), T('WEAPON', 'CARROT', ORO), T('ODDS', 'BAD', ROJO)]; },
    bob2(t, lt, d, l) { if (lt < .05) { sfx('golpe', t, 1.2); sfx('derrumbe', t, .7); } const fl = .3; prado(t);
      if (lt < fl) { o_malo = true; marea(t, clamp(lt / fl), 1240, 54, 1100, 300); o_malo = false; bob(380, SUELO + 140, 2.3, { cara: 'miedo' }); etq(540, 760, 'NOM NOM', ROJO, 110, -.1); return [T('BOB', 'SWARMED', ROJO), T('CARROT', 'GONE', ROJO), T('RABBITS', 'HAPPY', VERDE)]; }
      const q = lt - fl; o_malo = true; marea(t, 1, 1240, 54, 1100, 200 - q * 300); o_malo = false; S.aplastado(c, 520, SUELO + 140, 1.6, BOB);
      if (q > .3) { S.fantasma(c, 480, SUELO - 160, 1.6, clamp((q - .3) / 1.2), t); R.sello(c, W / 2, 700, 'RIP BOB', ROJO, (q - .4) / .35, -.06, 0, 90); }
      big('NO MORE BOB', TX, 1.1, ROJO); return [T('BOB', 'GHOST', '#c9c4ff'), T('CARROT', 'EATEN', ROJO), T('RABBITS', 'FULL', VERDE)]; },
    final(t, lt, d, l) { if (lt < .05) sfx('ding', t, 1.1); c.fillStyle = '#20222c'; c.fillRect(0, 0, W, H); c.fillStyle = '#1e2a5a'; c.fillRect(0, 800, W / 2, 800); c.fillStyle = '#4a6a3a'; c.fillRect(W / 2, 800, W / 2, 800);
      napo(270, 1420, 1.7, { cara: 'serio' }); for (let i = 0; i < 9; i++) conejo(640 + (i % 3) * 120, 1420 - Math.floor(i / 3) * 90, .55, t, { dir: -1, salta: true, fase: i, malo: true }); etq(540, 1000, 'VS', ORO, 110); etq(270, 760, 'NAPOLEON', '#fff', 60); etq(800, 760, 'BUNNIES', '#fff', 60);
      big('WHO WINS?', TX, 1.2, ORO); caja('NAPOLEON OR BUNNIES? ↓');
      return [T('EUROPE', 'CONQUERED', VERDE), T('RABBITS', 'UNDEFEATED', ROJO), T('YOU', '?', ORO)]; },
  };
  const GOLPES = { gancho: [0], caza: [], granja: [.5], carga: [0], huida: [.55], bob: [], bob2: [0], final: [0] };

  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save(); const t = 1.3; NOW = t;
    const dib = () => { gancho0(t, null); };
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -700); c.scale(.9, .9); dib(); c.restore(); } else { c.scale(MW / W, MH / H); dib(); }
    c.save(); if (v) c.translate(-300, -120); C.grande(c, 1080, 330, 'NAPOLEON LOST', 1, 1.0, '#ffffff'); C.grande(c, 1080, 480, 'TO RABBITS', 1, .9, ORO); c.restore();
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
