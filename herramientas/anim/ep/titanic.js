// Short 004: el Titanic, 14-15 de abril de 1912. Formato CORTE TRANSVERSAL: el barco cortado como una casa de muñecas,
// compartimento a compartimento, mientras el agua entra y pasa por encima de los mamparos.
// escenas: gancho | rebobina | vigia | compartimentos | agua | botes | bob | panadero | parte | final  (+ ▶▶ al fotograma 0)
(function () {
  const W = 1080, H = 1920, S = Stickman, C = Capa;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', SEA = 1150;

  const PJ = { LOOKOUT: { nombre: 'LOOKOUT · 1912', color: '#9ad0ff', ropa: S.nuevo({ cuerpo: '#1e2a44', cuello: '#f4efe2', gorro: '#1e2a44', pelo: 'corto' }) } };
  const BOB = { ...S.BOB, cuerpo: '#3a4a6a', cuello: '#f4efe2' }; // Bob, fogonero de tercera
  const BAKER = S.nuevo({ cuerpo: '#f4efe2', cuello: '#e8e0cf', gorro: '#f4efe2', pelo: 'corto', barba: '#5a3d26' });

  let TL = null; const SFX = [], vistos = new Set();
  window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  window.setTimeline = tl => { TL = tl; };
  const hablaDe = (l, t) => { if (!l || !l.env || t < l.inicio || t > l.fin) return 0; const j = Math.floor((t - l.inicio) * 30); return l.env[Math.min(j, l.env.length - 1)] || 0; };
  const ini = l => l.inicio - (l.escena === 'panadero' ? 0 : (l.pausa_antes || 0)) - .05; // la pausa antes del panadero es de Bob
  const T = (k, v, color) => ({ k, v, color });

  // ---------- el reloj del hundimiento: p 0 = 11:40 PM (choque) … 1 = 2:20 AM (160 minutos) ----------
  const hora = p => { const m = Math.round(23 * 60 + 40 + p * 160) % (24 * 60), h = Math.floor(m / 60), mm = String(m % 60).padStart(2, '0'); return (h % 12 || 12) + ':' + mm + (h < 12 ? ' AM' : ' PM'); };
  const ledgerP = (p, extra) => [T('DATE', p < .125 ? 'APR 14, 1912' : 'APR 15, 1912'), T('TIME', hora(p), p > .9 ? '#ff9a7a' : '#fff'), extra || T('COMPARTMENTS', p <= 0 ? 'DRY' : p < .5 ? '5 FLOODING' : 'ALL FORWARD', p <= 0 ? '#9dff9d' : '#ff9a7a')];

  // ---------- el barco en corte (coordenadas locales: proa a la derecha, quilla y = 0) ----------
  const X0 = -480, X1 = 480, NC = 16, CW = (X1 - X0 - 20) / NC, XS = -95; // XS: donde se partió (entre las chimeneas 3 y 4)
  const cx = i => X0 + 10 + i * CW; // borde de popa del compartimento i (0 = popa, 15 = proa)
  function casco() { c.beginPath(); c.moveTo(X0, -112); c.lineTo(X0 + 6, -60); c.quadraticCurveTo(X0 + 20, -4, X0 + 70, 0); c.lineTo(X1 - 40, 0); c.quadraticCurveTo(X1 - 4, -30, X1 + 8, -118); c.closePath(); }
  const nivel = (p, i) => { const j = NC - 1 - i; return clamp((p * 1.7 - j * .13) / .32); }; // los de proa se llenan primero
  function barco(t, o = {}) {
    const p = o.p || 0, luz = o.luces ?? 1;
    // superestructura, chimeneas, mástiles y botes
    c.fillStyle = '#f4f1ea'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-330, -152, 640, 40); c.strokeRect(-330, -152, 640, 40);
    for (let x = -320; x < 300; x += 16) { c.fillStyle = luz > .5 ? '#ffd35a' : '#3a3a44'; c.fillRect(x, -140, 8, 10); }
    c.fillStyle = '#f4f1ea'; c.fillRect(240, -176, 60, 24); c.strokeRect(240, -176, 60, 24); // puente
    for (const fx of [190, 80, -30, -140]) { c.save(); c.translate(fx, -152); c.transform(1, 0, -.12, 1, 0, 0); c.fillStyle = '#d9a441'; c.fillRect(-17, -110, 34, 110); c.strokeRect(-17, -110, 34, 110); c.fillStyle = '#1d1b26'; c.fillRect(-17, -110, 34, 22); c.restore(); }
    c.strokeStyle = INK; c.lineWidth = 4; for (const mx of [380, -400]) { c.beginPath(); c.moveTo(mx, -112); c.lineTo(mx - 14, -300); c.stroke(); }
    c.fillStyle = '#e8e0cf'; c.fillRect(352, -262, 26, 14); // la cofa del vigía
    for (let k = 0; k < 8; k++) { const bx = -300 + k * 75; if (o.botes && o.botes[k]) continue; c.fillStyle = '#f4f1ea'; c.beginPath(); c.ellipse(bx, -158, 26, 7, 0, 0, 7); c.fill(); c.stroke(); }
    // interior: cubiertas, camarotes, calderas y agua
    c.save(); casco(); c.clip();
    c.fillStyle = '#efe4cc'; c.fillRect(X0, -130, X1 - X0 + 20, 140);
    for (let i = 0; i < NC; i++) { const x = cx(i);
      for (let dk = 0; dk < 5; dk++) { const y = -110 + dk * 22; c.fillStyle = ['#e8d9b8', '#d9c9a4', '#c9b48a', '#b9a07a', '#8a7a64'][dk]; c.fillRect(x + 2, y, CW - 4, 20);
        if (dk < 3 && luz > .3) { c.fillStyle = `rgba(255,214,110,${.8 * luz})`; c.fillRect(x + 8, y + 6, 8, 8); c.fillRect(x + CW - 18, y + 6, 8, 8); } }
      if (i >= 5 && i <= 10) { c.fillStyle = '#3a3438'; c.fillRect(x + 2, -42, CW - 4, 42); c.fillStyle = '#7a2a1a'; c.beginPath(); c.arc(x + CW / 2, -20, 15, 0, 7); c.fill(); c.fillStyle = `rgba(255,120,40,${.8 * luz})`; c.fillRect(x + CW / 2 - 6, -18, 12, 8); }
      const a = o.agua ? o.agua[i] : nivel(p, i); if (a > 0) { c.fillStyle = 'rgba(40,110,175,.88)'; c.fillRect(x, -a * 115, CW, a * 115); c.strokeStyle = 'rgba(200,235,255,.8)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, -a * 115 + Math.sin(t * 4 + i) * 2); c.lineTo(x + CW, -a * 115 - Math.sin(t * 4 + i) * 2); c.stroke(); } }
    c.strokeStyle = 'rgba(29,27,38,.45)'; c.lineWidth = 2; for (let dk = 1; dk < 6; dk++) { c.beginPath(); c.moveTo(X0, -110 + dk * 22); c.lineTo(X1, -110 + dk * 22); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 4; for (let i = 1; i < NC; i++) { c.beginPath(); c.moveTo(cx(i), 0); c.lineTo(cx(i), -66); c.stroke(); } // mamparos: NO llegan arriba
    c.restore();
    c.lineWidth = 6; c.strokeStyle = INK; casco(); c.stroke(); c.strokeStyle = '#a8282a'; c.lineWidth = 5; c.beginPath(); c.moveTo(X0 + 60, 2); c.lineTo(X1 - 40, 2); c.stroke();
    if (luz < .3) { c.fillStyle = `rgba(5,8,20,${.5 * (1 - luz / .3)})`; c.fillRect(X0 - 20, -320, X1 - X0 + 50, 340); }
  }
  // dibuja el barco entero o en dos trozos, cada uno con su transformación
  function colocar(t, o, trozo, x, y, ang, s, ox = 0, oy = 0) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); c.translate(-ox, -oy);
    if (trozo) { c.beginPath(); if (trozo === 'popa') c.rect(-700, -500, 700 + XS, 700); else c.rect(XS, -500, 900, 700); c.clip(); } barco(t, o);
    if (trozo) { c.fillStyle = '#2a2224'; for (let k = 0; k < 9; k++) c.fillRect(XS - 6 + (rnd(k) - .5) * 14, -120 + k * 14, 12, 10); } c.restore(); }
  function nocheMar(t, o = {}) {
    const g = c.createLinearGradient(0, 0, 0, SEA); g.addColorStop(0, '#05081a'); g.addColorStop(1, '#16224a'); c.fillStyle = g; c.fillRect(0, 0, W, SEA);
    for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(255,255,240,${.35 + .5 * rnd(i) * (.6 + .4 * Math.sin(t * 2 + i))})`; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * SEA * .95, 2.5, 2.5); } // sin luna (es verdad)
  }
  function marEncima(t, a = .62) { c.fillStyle = `rgba(8,22,48,${a})`; c.fillRect(0, SEA, W, H - SEA); c.strokeStyle = 'rgba(160,200,255,.35)'; c.lineWidth = 2;
    for (let i = 0; i < 14; i++) { const x = (rnd(i) * W + t * 20) % W; c.beginPath(); c.moveTo(x, SEA + 6 + (i % 4) * 14); c.lineTo(x + 50, SEA + 6 + (i % 4) * 14); c.stroke(); }
    c.fillStyle = 'rgba(160,200,255,.5)'; c.fillRect(0, SEA - 1, W, 3); }
  function iceberg(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e6f2fa'; c.strokeStyle = INK; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-90, 0); c.lineTo(-60, -90); c.lineTo(-20, -60); c.lineTo(10, -140); c.lineTo(50, -70); c.lineTo(90, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(180,220,240,.55)'; c.beginPath(); c.moveTo(-90, 0); c.lineTo(-160, 160); c.lineTo(-40, 300); c.lineTo(120, 260); c.lineTo(170, 120); c.lineTo(90, 0); c.closePath(); c.fill(); c.restore(); }
  // el barco entero según p: escora de proa y, al final, se parte
  function hundimiento(t, p, o = {}) {
    const sp = clamp((p - .88) / .12), luces = o.luces ?? (p < .9 ? 1 : .2);
    if (sp <= 0) { const ang = .02 + p * .2 + Math.pow(clamp((p - .7) / .2), 2) * .25; colocar(t, { p, luces, botes: o.botes }, null, 540, SEA - 20 + p * 70, ang, o.s || 1); }
    else { const e = ease(sp), sc = o.s || 1, px = o.px ?? 540, py = (o.py ?? SEA + 30);
      colocar(t, { p, luces: luces * (1 - e * .6) }, 'proa', px + 10 + e * 40 * sc, py + e * 140 * sc, lerp(.4, .75, e), sc, XS, -50);
      colocar(t, { p: Math.max(p, .9), luces: luces * (1 - e * .6) }, 'popa', px, py, lerp(.4, 1.25, e), sc, XS, -50);
      if (e > .3) for (let i = 0; i < 16; i++) { const f = (t * .6 + rnd(i)) % 1; c.fillStyle = '#f4efe2'; c.fillRect(px - 380 * sc * .5 + rnd(i + 3) * 200 * sc, py - 520 * sc + f * 500 * sc, 4, 9); } } // gente cayendo
  }
  function climax(t, lt) {
    const z = 1.1 + .06 * clamp(lt / 5); c.save(); c.translate(W / 2, H * .55); c.scale(z, z); c.translate(-W / 2, -H * .55);
    nocheMar(t); hundimiento(t, 1, { luces: .55 + .45 * (Math.sin(t * 23) > -.2 ? 1 : 0), s: 1.45, px: 600 }); marEncima(t); c.restore();
    for (let i = 0; i < 30; i++) { const f = (t * .5 + rnd(i)) % 1; c.fillStyle = `rgba(255,255,255,${.7 * (1 - f)})`; c.fillRect(rnd(i + 7) * W, SEA - f * 300, 4, 4); }
    C.grande(c, W, 430, 'SNAPPED IN 2', 1, 1.1 + .03 * Math.sin(t * 6), '#ffd23f'); C.grande(c, W, 560, '2 H 40 MIN', 1, .75, '#ffffff');
  }
  const ledgerClimax = () => [T('DATE', 'APR 15, 1912'), T('TIME', '2:18 AM', '#ff9a7a'), T('SHIP', 'SPLIT', '#ff9a7a')];

  const ESC = {
    gancho(t, lt, d, l) {
      if (t < .05) { sfx('golpe', 0, .9); sfx('whoosh', 0, .6); sfx('derrumbe', .1, .8); sfx('gritos', .3, .3, 3); sfx('rio', 0, .4, d + 1); }
      climax(t, lt);
      if (lt > d * .75) C.grande(c, W, 690, 'WATCH THE WATER', clamp((lt - d * .75) * 5), .7, '#9ad0ff');
      return ledgerClimax();
    },
    rebobina(t, lt, d, l) {
      const k = clamp(lt / Math.min(d * .6, 2.2)), p = lerp(1, 0, ease(k));
      if (lt < .05) sfx('rebobina', ini(l), .6, 1.6);
      nocheMar(t); if (k >= 1) iceberg(960, SEA, 1); hundimiento(t, p); marEncima(t);
      if (k < 1) { c.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2); C.grande(c, W, 430, '◀◀ REWIND', 1, 1, '#ffffff'); }
      else C.grande(c, W, 430, '11:40 PM', clamp((lt - d * .6) * 5), 1, '#ffd23f');
      return ledgerP(p);
    },
    vigia(t, lt, d, l) { // la cofa: "Iceberg, right ahead!" (y tres campanadas)
      if (lt < .05) { for (let k = 0; k < 3; k++) sfx('campana', ini(l) + .1 + k * .35, .25, 1.2); }
      nocheMar(t); c.fillStyle = '#0a1430'; c.fillRect(0, SEA, W, H - SEA);
      iceberg(800, SEA + 60, 3.2 + lt * .25);
      c.strokeStyle = '#3a2a1a'; c.lineWidth = 26; c.beginPath(); c.moveTo(330, H); c.lineTo(300, 700); c.stroke();
      const hb = hablaDe(l, t); S.dibujar(c, 330, 1250, 2.1, { ...PJ.LOOKOUT.ropa, manoD: [140, -230], manoT: [-60, -260], codoT: 1, cara: 'miedo', mira: 1, habla: hb, t });
      c.fillStyle = '#e8e0cf'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(110, 1180, 440, 180); c.strokeRect(110, 1180, 440, 180); // la cofa
      c.fillStyle = '#c9a23a'; c.beginPath(); c.arc(500, 1130, 34, Math.PI, 0); c.lineTo(534, 1150); c.lineTo(466, 1150); c.fill(); c.stroke(); // la campana
      C.grande(c, W, 430, 'NO BINOCULARS', clamp(lt * 4), .85, '#ffd23f');
      return ledgerP(0, T('ICEBERG', 'DEAD AHEAD', '#ff9a7a'));
    },
    compartimentos(t, lt, d, l) { // el hielo raja los 5 primeros compartimentos (vista ampliada de la proa)
      const k = clamp(lt / (d * .8)), p = k * .1;
      if (lt < .05) { sfx('derrumbe', ini(l) + .2, .5, 2); sfx('temblor', ini(l), .5, d); }
      nocheMar(t);
      const ZX = -1264, ZY = -1193, ZS = 2.05; c.save(); c.translate(ZX, ZY); c.scale(ZS, ZS);
      colocar(t, { agua: Array.from({ length: NC }, (_, i) => i >= 11 ? clamp(k * 1.4 - (15 - i) * .12) * .45 : 0) }, null, 540, SEA - 20, .02, 1);
      const ix = lerp(1150, 760, k); iceberg(ix, SEA, .9); c.restore();
      // las rajas y el chorro de agua, numeradas 1-5
      for (let j = 0; j < 5; j++) { const vis = clamp(k * 6 - j); if (vis <= 0) continue; const x = ZX + ZS * (540 + cx(15 - j) + CW / 2), y = ZY + ZS * (SEA - 20 - 22);
        c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(x, y - 260, 34, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.font = '900 40px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(j + 1), x, y - 258);
        c.strokeStyle = 'rgba(200,235,255,.9)'; c.lineWidth = 6; for (let m = 0; m < 3; m++) { c.beginPath(); c.moveTo(x - 30 + m * 25, y + 20); c.quadraticCurveTo(x - 20 + m * 25, y - 30 - 20 * Math.sin(t * 9 + m), x - 10 + m * 25, y - 50); c.stroke(); } }
      marEncima(t, .5);
      C.grande(c, W, 430, k > .55 ? 'BUILT FOR 4' : '5 OPEN', 1, 1.1, k > .55 ? '#ffffff' : '#ff9a7a');
      return ledgerP(p, T('OPEN', Math.min(5, Math.ceil(k * 6)) + ' / SAFE: 4', '#ff9a7a'));
    },
    agua(t, lt, d, l) { // el agua pasa por encima de los mamparos, uno a uno: la bandeja de cubitos
      const k = clamp(lt / d), p = lerp(.15, .62, k);
      if (lt < .05) sfx('rio', ini(l), .6, d + .5);
      nocheMar(t); c.save(); c.translate(-495, -800); c.scale(1.5, 1.5); hundimiento(t, p); marEncima(t, .45); c.restore();
      // flechas de rebose
      for (let i = 11; i >= 4; i--) { const a = nivel(p, i), b = nivel(p, i - 1); if (a > .5 && b < .98 && b > 0) { const x = -495 + 1.5 * (540 + cx(i)), y = -800 + 1.5 * (SEA - 20 + p * 70 - 72 + (cx(i)) * (.02 + p * .2));
          c.strokeStyle = '#9ad0ff'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 30, y); c.quadraticCurveTo(x, y - 50, x - 40, y + 10); c.stroke(); } }
      // la bandeja de cubitos, en pequeño
      c.save(); c.translate(540, 1280); c.fillStyle = '#e6f2fa'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-260, -60, 520, 90); c.strokeRect(-260, -60, 520, 90);
      for (let i = 0; i < 6; i++) { const lv = clamp(k * 3 - (5 - i) * .4); c.fillStyle = 'rgba(40,110,175,.9)'; c.fillRect(-258 + i * 86, 28 - lv * 80, 84, lv * 80); if (i) { c.fillStyle = INK; c.fillRect(-262 + i * 86, -30, 6, 60); } } c.restore();
      C.grande(c, W, 430, 'LIKE AN ICE CUBE TRAY', 1, 1, '#9ad0ff');
      return ledgerP(p);
    },
    botes(t, lt, d, l) { // botes para la mitad; el primero sale medio vacío
      const k = clamp(lt / d), p = lerp(.62, .75, k);
      if (lt < .05) { sfx('gritos', ini(l) + .3, .3, 3); }
      nocheMar(t); c.save(); c.translate(-702, -1546); c.scale(2.3, 2.3); hundimiento(t, p, { botes: [0, 1, 0, 0, 1, 0, 1, 1] }); marEncima(t, .5); c.restore();
      // el bote 7 en el agua: 28 personas en un bote de 65
      c.save(); c.translate(560, 1330); c.fillStyle = '#f4f1ea'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-260, -40); c.quadraticCurveTo(0, 60, 260, -40); c.closePath(); c.fill(); c.stroke();
      for (let i = 0; i < 9; i++) { c.fillStyle = '#f6e2c8'; c.beginPath(); c.arc(-210 + i * 22, -60, 13, 0, 7); c.fill(); c.stroke(); }
      for (let i = 0; i < 10; i++) { c.setLineDash([8, 8]); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.beginPath(); c.arc(-10 + i * 24, -60, 13, 0, 7); c.stroke(); c.setLineDash([]); } c.restore();
      C.grande(c, W, 430, 'SEATS FOR HALF', 1, 1, '#ffd23f'); if (k > .45) C.grande(c, W, 560, 'BOAT 7: 28 OF 65', clamp((k - .45) * 5), .6, '#ffffff');
      return ledgerP(p, T('SEATS / ABOARD', '~1,178 / ~2,224', '#ffd23f'));
    },
    bob(t, lt, d, l) { // Bob achica con un cubo... por el ojo de buey
      const tb = d * .45, tf = lt - tb, lv = lt < tb ? lerp(.15, .55, lt / tb) : lerp(.55, 1.1, clamp(tf / .5));
      if (Math.abs(tf) < .02) { sfx('whoosh', t, .8); sfx('rio', t, .8, 3); }
      c.fillStyle = '#d9c9a4'; c.fillRect(0, 0, W, H); c.fillStyle = '#b9a07a'; for (let y = 300; y < H; y += 160) c.fillRect(0, y, W, 6); // camarote de tercera, en corte
      c.strokeStyle = INK; c.lineWidth = 10; c.strokeRect(20, 280, W - 40, 1520);
      c.fillStyle = '#16224a'; c.beginPath(); c.arc(860, 720, 80, 0, 7); c.fill(); c.strokeStyle = '#c9a23a'; c.lineWidth = 14; c.stroke(); // ojo de buey
      const nivelY = 1800 - lv * 1500, bx = 460, by = 1700;
      if (tf < .2) { const k = (lt * 1.6) % 1, sube = Math.sin(k * Math.PI);
        S.dibujar(c, bx, by, 2.2, { ...BOB, cara: lt > tb * .6 ? 'esfuerzo' : 'feliz', manoD: [lerp(60, 160, sube), lerp(-60, -330, sube)], manoT: [lerp(30, 130, sube), lerp(-60, -320, sube)], codoD: -1, codoT: -1, t, inclina: -.1 * sube });
        const hx = bx + 2.2 * lerp(70, 150, sube), hy = by - 2.2 * lerp(60, 330, sube); c.fillStyle = '#8a8f96'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(hx - 40, hy - 40); c.lineTo(hx + 40, hy - 40); c.lineTo(hx + 30, hy + 30); c.lineTo(hx - 30, hy + 30); c.closePath(); c.fill(); c.stroke();
        if (sube > .8) { c.fillStyle = 'rgba(60,140,210,.9)'; for (let i = 0; i < 6; i++) c.fillRect(hx + 40 + i * 30, hy - 20 + i * i * 6, 18, 12); } } // el agua sale... y vuelve a entrar
      else { S.dibujar(c, bx, by - Math.min(tf, 2) * 60, 2.2, { ...BOB, cara: 'muerto', t, manoD: [60, -260], manoT: [-60, -260], codoD: -1, codoT: 1 });
        for (let i = 0; i < 12; i++) { const f = (t * .8 + rnd(i)) % 1; c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3; c.beginPath(); c.arc(bx + (rnd(i) - .5) * 200, by - 500 - f * 700, 8 + rnd(i + 1) * 10, 0, 7); c.stroke(); } }
      c.fillStyle = 'rgba(40,110,175,.8)'; c.fillRect(20, nivelY, W - 40, 1800 - nivelY); c.strokeStyle = 'rgba(200,235,255,.9)'; c.lineWidth = 5; c.beginPath(); for (let x = 20; x < W - 20; x += 20) c.lineTo(x, nivelY + Math.sin(x * .03 + t * 5) * 8); c.stroke();
      if (lt < tb) { c.strokeStyle = 'rgba(200,235,255,.9)'; c.lineWidth = 10; c.beginPath(); c.moveTo(860, 760); c.quadraticCurveTo(800, 900, 780, nivelY); c.stroke(); } // el chorro por el ojo de buey
      if (tf > .9) S.fantasma(c, bx, by - 200, 1.7, clamp((tf - .9) / 2.6), t);
      const insulto = t > lerp(l.inicio, l.fin, .5);
      C.grande(c, W, 430, insulto ? 'BOB, YOU IDIOT.' : 'WITH A BUCKET.', 1, 1, insulto ? '#ff9a8a' : '#ffd23f');
      return ledgerP(.78, T('BOB', tf > 1 ? 'GHOST' : 'BAILING', tf > 1 ? '#c9c4ff' : '#fff'));
    },
    panadero(t, lt, d, l) { // Charles Joughin: whisky, la popa como un ascensor, 2 horas en el agua helada
      const k = clamp(lt / d), p = lerp(.86, .9, k);
      nocheMar(t); c.save(); c.translate(-180, -300); c.scale(1.45, 1.45); hundimiento(t, p); marEncima(t); c.restore();
      const px = 300, py = 1500 - k * 200; S.dibujar(c, px, py, 1.6, { ...BAKER, cara: 'alivio', manoD: [70, -230], manoT: [-40, -120], codoD: -1, t, inclina: Math.sin(t * 2) * .06, parpadeo: Math.sin(t * 1.3) > .7 ? 1 : 0 });
      c.save(); c.translate(px + 1.6 * 70, py - 1.6 * 235); c.rotate(-.5); c.fillStyle = '#8a5a22'; c.fillRect(-12, -40, 24, 56); c.fillRect(-5, -60, 10, 22); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-12, -40, 24, 56); c.restore();
      C.grande(c, W, 430, 'THE BAKER SURVIVED', 1, 1, '#9dff9d'); if (k > .5) C.grande(c, W, 555, '(WHISKY)', clamp((k - .5) * 5), .6, '#ffd23f');
      return ledgerP(p, T('BAKER', 'CALM', '#9dff9d'));
    },
    parte(t, lt, d, l) { // 2:20: se apagan las luces, se parte y desaparece
      const k = clamp(lt / d), p = lerp(.88, 1, k), luces = k < .3 ? 1 : (Math.sin(t * 40) > .3 && k < .4 ? 1 : 0);
      if (Math.abs(k - .35) < .02) { sfx('derrumbe', t, 1); sfx('golpe', t, .8); }
      nocheMar(t); c.save(); c.translate(W / 2, H * .55); c.scale(1.1, 1.1); c.translate(-W / 2, -H * .55); hundimiento(t, p, { luces }); marEncima(t); c.restore();
      C.grande(c, W, 430, '2:20 AM', 1, 1.1, '#ffffff');
      return ledgerP(p, T('LIGHTS', luces ? 'ON' : 'OUT', luces ? '#ffd23f' : '#ff9a7a'));
    },
    final(t, lt, d, l) { // el pecio, en dos trozos, a ~12.500 pies
      const k = clamp(lt / d);
      c.fillStyle = '#04070f'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(540, 1300, 30, 540, 1300, 600); g.addColorStop(0, 'rgba(60,90,120,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = '#2a2a2e'; c.fillRect(0, 1500, W, H - 1500);
      c.save(); c.translate(330, 1490); c.rotate(-.06); c.scale(.95, .95); c.beginPath(); c.rect(XS, -400, 900, 600); c.clip(); barco(t, { p: 1, luces: 0 }); c.restore();
      c.save(); c.translate(1010, 1510); c.rotate(.12); c.scale(.8, .8); c.beginPath(); c.rect(-700, -400, 700 + XS, 600); c.clip(); barco(t, { p: 1, luces: 0 }); c.restore();
      c.fillStyle = 'rgba(4,7,15,.45)'; c.fillRect(0, 0, W, H);
      C.grande(c, W, 430, '~1,500 DIED', 1, 1, '#ff9a8a'); if (k > .45) C.grande(c, W, 560, 'FOUND IN 1985', clamp((k - .45) * 5), .75, '#ffffff');
      return [T('YEAR', k > .45 ? '1985' : '1912'), T('DEPTH', '~12,500 FT'), T('PIECES', '2', '#ff9a7a')];
    },
  };

  function vuelta(t, k, l, lt, d, v0) { // ▶▶ del fondo del mar a la popa vertical (el último fotograma es el primero)
    const tf = t - TL.total, kk = clamp(k / .8);
    if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => climax(tf, 0)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1;
      c.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2); if (kk < .75) C.grande(c, W, 430, '▶▶ 1912', 1 - kk / .75, 1, '#ffffff'); return ledgerClimax(); }
    climax(tf, 0); return ledgerClimax();
  }

  window.miniatura = function (cx2, MW, MH) { // Bob con su cubo delante del barco partido; texto corto; flecha a la rotura
    const prev = c; c = cx2; const v = MW > MH; c.save();
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(180, -640); c.scale(.82, .82); nocheMar(1.3); hundimiento(1.3, 1, { luces: 1, s: 1.45, px: 700 }); marEncima(1.3); c.restore(); }
    else { c.scale(MW / W, MH / H); nocheMar(1.3); hundimiento(1.3, 1, { luces: 1, s: 1.45, px: 600 }); marEncima(1.3); }
    const bx = v ? 250 : 330, by = v ? 780 : 1820, bs = v ? 2.2 : 2.6;
    S.dibujar(c, bx, by, bs, { ...BOB, cara: 'miedo', mira: 1, t: 1, manoD: [90, -190], manoT: [40, -200], codoD: 1, codoT: 1 });
    const hx = bx + bs * 80, hy = by - bs * 195; c.fillStyle = '#8a8f96'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(hx - 45, hy - 45); c.lineTo(hx + 45, hy - 45); c.lineTo(hx + 34, hy + 34); c.lineTo(hx - 34, hy + 34); c.closePath(); c.fill(); c.stroke();
    c.save(); if (v) c.translate(820 - 540, 0); C.grande(c, 1080, v ? 120 : 420, 'SNAPPED IN 2', 1, v ? .8 : 1.1, '#ffd23f'); c.restore();
    c.strokeStyle = '#ff3b30'; c.lineWidth = 16; c.lineCap = 'round'; const [ax, ay, ex, ey] = v ? [1160, 250, 860, 440] : [940, 700, 640, 1080];
    c.beginPath(); c.moveTo(ax, ay); c.lineTo(ex, ey); c.stroke(); const an = Math.atan2(ey - ay, ex - ax); c.fillStyle = '#ff3b30'; c.beginPath(); c.moveTo(ex + Math.cos(an) * 20, ey + Math.sin(an) * 20); c.lineTo(ex + Math.cos(an + 2.5) * 50, ey + Math.sin(an + 2.5) * 50); c.lineTo(ex + Math.cos(an - 2.5) * 50, ey + Math.sin(an - 2.5) * 50); c.fill();
    c.restore(); c = prev;
  };

  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    const L = TL.lineas; let i = 0;
    for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const v0 = L[L.length - 1].fin + .35;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.gancho)(t, lt, d, l);
    if (i > 0 && L[i - 1].escena !== l.escena && lt < .15) { c.fillStyle = `rgba(255,255,255,${.6 * (1 - lt / .15)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .5); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(\d+:\d+ [AP]M|~[\d,]+.*|\d{4})$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    const q = PJ[l.quien];
    if (q) C.etiqueta(c, W, H, q.nombre, q.color, clamp((t - l.inicio + .1) * 5) * clamp((l.fin + .2 - t) * 5));
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, q ? q.color : null);
  };
  window.__ready = true;
})();
