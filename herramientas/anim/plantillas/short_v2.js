// Plantilla de Short con las reglas 25-30 (20-12-2026): las escenas van en el marcador DEFS (armar_v2.sh) (ver docs/11-analisis-techo-1000.md).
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
  // ---------- reglas 25-30 (20-12-2026, docs/11): primer plano, sello de serie los 2 primeros segundos, pregunta hablada ----------
  const caja2 = (txt, y = 1735, col = ORO, w = 940, sz = 46) => { const p = 1 + .04 * Math.sin(NOW * 8); c.save(); c.translate(W / 2, y); c.scale(p, p); c.fillStyle = 'rgba(16,15,22,.92)'; c.beginPath(); c.roundRect(-w / 2, -52, w, 104, 28); c.fill(); c.strokeStyle = col; c.lineWidth = 5; c.stroke(); c.fillStyle = col; c.font = `900 ${sz}px Inter`; const mw = c.measureText(txt).width; if (mw > w - 60) c.font = `900 ${Math.floor(sz * (w - 60) / mw)}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, 4); c.restore(); };
  const sig = txt => { c.save(); c.font = '800 34px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(txt).width + 50; c.fillStyle = ROJO; c.beginPath(); c.roundRect(W / 2 - w / 2, 1830 - 30, w, 60, 18); c.fill(); c.fillStyle = '#fff'; c.fillText(txt, W / 2, 1832); c.restore(); };
  const ghost = (x, y, k, s = 1.4) => { S.fantasma(c, x, y, s, clamp(k), NOW); };
  const flecha = (x1, y1, x2, y2, col = ROJO) => { c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); const a = Math.atan2(y2 - y1, x2 - x1); c.beginPath(); c.moveTo(x2 + Math.cos(a) * 24, y2 + Math.sin(a) * 24); c.lineTo(x2 + Math.cos(a + 2.5) * 46, y2 + Math.sin(a + 2.5) * 46); c.lineTo(x2 + Math.cos(a - 2.5) * 46, y2 + Math.sin(a - 2.5) * 46); c.fill(); c.restore(); };
  const B = (txt, col = '#ffffff', y = TX) => C.grande(c, W, y, txt, 1, (txt.length <= 8 ? 1.2 : 1), col);
  const rect = (x, y, w, h, f, lw = 6) => { c.fillStyle = f; c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); c.rect(x, y, w, h); c.fill(); c.stroke(); };
  const poly = (pts, f, lw = 6) => { c.fillStyle = f; c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); if (lw) c.stroke(); };
  const circ = (x, y, r, f, lw = 6) => { c.fillStyle = f; c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); if (lw) c.stroke(); };
  const temblor = (k, a = 14) => { if (k > 0) c.translate((rnd(Math.floor(NOW * 30)) - .5) * a * k, (rnd(Math.floor(NOW * 30) + 7) - .5) * a * k); };
  const destello = (k, col = '255,240,200') => { if (k > 0 && k < 1) { c.fillStyle = `rgba(${col},${(1 - k) * .85})`; c.fillRect(0, 0, W, H); } };
  const humo = (x, y, k, n = 10, col = '90,90,100') => { for (let i = 0; i < n; i++) { const a = rnd(i) * 6.28, r = 40 + k * (120 + rnd(i + 3) * 260); c.fillStyle = `rgba(${col},${.5 * (1 - k)})`; c.beginPath(); c.arc(x + Math.cos(a) * r, y + Math.sin(a) * r * .6 - k * 120, 40 + k * 90, 0, 7); c.fill(); } };
  const SELLO = 'BOB DIES IN EVERY VIDEO';
  function selloSerie(a) { if (a <= 0) return; c.save(); c.globalAlpha = clamp(a); c.font = '900 50px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(SELLO).width + 90, y = 190;
    c.translate(W / 2, y); c.rotate(-.02 + .01 * Math.sin(NOW * 6)); c.fillStyle = ROJO; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.roundRect(-w / 2, -50, w, 100, 26); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.fillText(SELLO, 0, 4); c.restore(); }
//@@DEFS@@
  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => gancho0(tf)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); } gancho0(tf); return ledger0(); }
  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    NOW = t; const L = TL.lineas; let i = 0; for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx) * (1 + (i === 0 ? .14 * ease(clamp(t / 2.2)) : .06 * clamp(lt / d))); c.save(); if (i === 0) temblor(1 - clamp(t / 1.5), 12); if (z > 1.001) { c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45); }
    const v0 = L[L.length - 1].fin + .35;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.gancho)(t, lt, d, l);
    c.restore();
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .4); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(\d[\d,]*|…)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    if (t < 2.3) selloSerie(t < 2 ? 1 : 1 - (t - 2) / .3); if (t > 2) C.ledger(c, W, campos, clamp((t - 2) / .3), camb);
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, null, { pop: true });
  };
  window.__ready = true;
})();
