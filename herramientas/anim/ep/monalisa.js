// Short 005: el robo de la Mona Lisa (1911). Formato SIGUE AL OBJETO: el cuadro siempre en el centro, el mundo pasa por detrás
// (pared del Louvre → escalera → calle → baúl → Florencia → la sala de hoy).
// escenas: gancho | rebobina | ladron | robo | nadie | guardia | periodicos | baul | florencia | hoy | bob | final  (+ bucle a la multitud)
(function () {
  const W = 1080, H = 1920, S = Stickman, P = Paris, C = Capa;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', B = 1420;

  const PJ = { GUARD: { nombre: 'LOUVRE GUARD · 1911', color: '#9ad0ff', ropa: S.nuevo({ cuerpo: '#1e2a5a', cuello: '#c9a23a', gorro: '#1e2a5a', pelo: 'corto', barba: '#3a2a20' }) } };
  const PERUGGIA = S.nuevo({ cuerpo: '#f4f1ea', cuello: '#e8e0cf', gorro: '#5a4a3a', pelo: 'corto', colorPelo: '#1a1a1a', barba: '#1a1a1a' });
  const POLI = S.nuevo({ cuerpo: '#1a1a2a', cuello: '#c9a23a', gorro: '#1a1a2a', pelo: 'corto' });
  const TURISTAS = ['#d4342a', '#3a6ad8', '#2a8a5a', '#ffd23f', '#8a3a8a', '#f08a4a'].map((col, i) => S.nuevo({ cuerpo: col, cuello: '#f4efe2', pelo: ['corto', 'mono', 'despeinado'][i % 3], colorPelo: ['#3b2414', '#1a1a1a', '#c9a23a'][i % 3] }));
  const BOB = { ...S.BOB, cuerpo: '#5a8a3a', cuello: '#f4efe2' };

  let TL = null; const SFX = [], vistos = new Set();
  window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  window.setTimeline = tl => { TL = tl; };
  const hablaDe = (l, t) => { if (!l || !l.env || t < l.inicio || t > l.fin) return 0; const j = Math.floor((t - l.inicio) * 30); return l.env[Math.min(j, l.env.length - 1)] || 0; };
  const ini = l => l.inicio - (l.escena === 'final' ? 0 : (l.pausa_antes || 0)) - .05; // la pausa antes del final es del fantasma de Bob
  const T = (k, v, color) => ({ k, v, color });

  // ---------- el cuadro ----------
  function mona(x, y, s, o = {}) { // centro (x, y); 77 × 53 cm
    c.save(); c.translate(x, y); c.scale(s, s); const w = 212, h = 308;
    if (o.marco !== false) { c.fillStyle = '#b8862a'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-w / 2 - 26, -h / 2 - 26, w + 52, h + 52); c.strokeRect(-w / 2 - 26, -h / 2 - 26, w + 52, h + 52); c.strokeStyle = '#e8c15a'; c.lineWidth = 3; c.strokeRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28); }
    const g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#7a8a6a'); g.addColorStop(.45, '#5a6a4a'); g.addColorStop(1, '#3a3a28'); c.fillStyle = g; c.fillRect(-w / 2, -h / 2, w, h);
    c.strokeStyle = 'rgba(160,170,140,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-w / 2, -40); c.quadraticCurveTo(-60, -70, -40, -30); c.moveTo(w / 2, -60); c.quadraticCurveTo(50, -40, 60, -10); c.stroke(); // el paisaje
    c.fillStyle = '#2a2018'; c.beginPath(); c.ellipse(0, -40, 62, 92, 0, 0, 7); c.fill(); // pelo
    c.fillStyle = '#d9b47a'; c.beginPath(); c.ellipse(0, -52, 40, 54, 0, 0, 7); c.fill(); // cara
    c.fillStyle = '#2a2018'; c.fillRect(-24, -64, 12, 4); c.fillRect(10, -64, 12, 4); c.strokeStyle = '#6a4a2a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-12, -28); c.quadraticCurveTo(0, -22, 13, -29); c.stroke(); // la sonrisa
    c.fillStyle = '#2e2a1e'; c.beginPath(); c.moveTo(-90, h / 2); c.quadraticCurveTo(-80, 10, 0, 6); c.quadraticCurveTo(80, 10, 90, h / 2); c.closePath(); c.fill(); c.fillStyle = '#c99a62'; c.beginPath(); c.ellipse(0, 18, 28, 20, 0, 0, 7); c.fill();
    c.fillStyle = '#d9b47a'; c.beginPath(); c.ellipse(-20, 110, 40, 18, -.2, 0, 7); c.ellipse(24, 116, 40, 18, .2, 0, 7); c.fill(); // manos
    c.fillStyle = 'rgba(120,90,40,.18)'; c.fillRect(-w / 2, -h / 2, w, h);
    if (o.cristal) { c.fillStyle = 'rgba(200,230,255,.18)'; c.fillRect(-w / 2 - 60, -h / 2 - 60, w + 120, h + 120); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 6; c.beginPath(); c.moveTo(-w / 2 - 30, -h / 2 + 20); c.lineTo(-w / 2 + 40, -h / 2 - 50); c.stroke(); }
    c.restore(); }
  // ---------- fondos ----------
  function louvre(t, o = {}) { // el Salón Carré: pared roja, cuadros, y los cuatro ganchos
    c.fillStyle = '#7a2a28'; c.fillRect(0, 0, W, B); c.fillStyle = 'rgba(0,0,0,.12)'; for (let x = 0; x < W; x += 40) c.fillRect(x, 0, 2, B);
    c.fillStyle = '#d9c9a4'; c.fillRect(0, 0, W, 120); c.fillStyle = '#b8862a'; c.fillRect(0, 120, W, 16);
    [[80, 360, 200, 260], [860, 330, 200, 300], [60, 820, 240, 180], [800, 860, 260, 200]].forEach(([x, y, w, h], i) => { c.fillStyle = '#b8862a'; c.fillRect(x - 14, y - 14, w + 28, h + 28); c.fillStyle = ['#5a4a3a', '#3a4a5a', '#6a5a3a', '#4a3a2a'][i]; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(255,220,160,.25)'; c.beginPath(); c.arc(x + w / 2, y + h / 2, w / 3, 0, 7); c.fill(); });
    c.fillStyle = '#5a3a2a'; c.fillRect(0, B, W, H - B); c.fillStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < 12; i++) c.fillRect(0, B + i * 44, W, 2);
    if (o.vacia) { c.fillStyle = '#5a1e1c'; c.fillRect(W / 2 - 145, 640 - 196, 290, 392); c.fillStyle = '#2a2a2a'; for (const [x, y] of [[-110, -170], [110, -170], [-110, 170], [110, 170]]) { c.beginPath(); c.arc(W / 2 + x, 640 + y, 9, 0, 7); c.fill(); c.fillRect(W / 2 + x - 3, 640 + y, 6, 18); } }
  }
  function salaHoy(t, o = {}) { // la sala de hoy: pared gris, el cristal y la multitud con móviles
    c.fillStyle = '#6a6e74'; c.fillRect(0, 0, W, B); c.fillStyle = '#5a5e64'; c.fillRect(W / 2 - 260, 300, 520, 700);
    mona(W / 2, 640, .95, { cristal: true }); c.fillStyle = '#3a3a40'; c.fillRect(0, 1060, W, 14); // la barrera
    c.fillStyle = '#c9c0b0'; c.fillRect(0, B, W, H - B);
  }
  function multitud(t, k = 1, bob) { // filas de turistas de espaldas con los móviles en alto y flashes
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = 90 + i * 180 + (r % 2) * 90 + Math.sin(t * 2 + i + r) * 10, y = 1300 + r * 170, s = .9 + r * .15;
      if (bob && r === 2 && i === 2) continue;
      S.dibujar(c, x, y, s, { ...TURISTAS[(i + r) % 6], manoD: [40, -300], manoT: [-20, -120], codoD: -1, cara: 'neutral', t, salto: Math.abs(Math.sin(t * 3 + i * 2 + r)) * 6 });
      const px = x + s * 40, py = y - s * 305; c.fillStyle = '#1a1a1a'; c.fillRect(px - 16, py - 26, 32, 50); c.fillStyle = '#9ad0ff'; c.fillRect(px - 12, py - 22, 24, 40);
      if (rnd(i * 7 + r * 13 + Math.floor(t * 4)) > .93 * (2 - k)) { const g = c.createRadialGradient(px, py, 2, px, py, 90); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(px - 90, py - 90, 180, 180); } }
  }
  function climax(t, lt) { const z = 1.05 + .04 * clamp(lt / 5); c.save(); c.translate(W / 2, 700); c.scale(z, z); c.translate(-W / 2, -700); salaHoy(t); multitud(t, 1.3); c.restore();
    C.grande(c, W, 360, 'FAMOUS BECAUSE', 1, .85, '#ffffff'); C.grande(c, W, 480, 'IT WAS STOLEN', 1, 1.1 + .03 * Math.sin(t * 6), '#ffd23f'); }
  const ledgerHoy = () => [T('YEAR', 'TODAY'), T('MONA LISA', 'LOUVRE', '#9dff9d'), T('VISITORS', '~20,000/DAY', '#ffd23f')];
  const ledger11 = (fecha, donde, col, extra) => [T('DATE', fecha), T('MONA LISA', donde, col), extra || T('THIEF', 'PERUGGIA')];

  const ESC = {
    gancho(t, lt, d, l) {
      if (t < .05) { sfx('golpe', 0, .9); sfx('whoosh', 0, .6); sfx('publico', 0, .5, d + 1); }
      climax(t, lt);
      if (lt > d * .65) C.grande(c, W, 620, 'NOBODY NOTICED?', clamp((lt - d * .65) * 5), .8, '#ff9a8a');
      return ledgerHoy();
    },
    rebobina(t, lt, d, l) { const k = clamp(lt / Math.min(d * .6, 1.8));
      if (lt < .05) sfx('rebobina', ini(l), .6, 1.6);
      if (k < 1) { enCapa(() => { louvre(t); mona(W / 2, 640, .95); }); salaHoy(t); multitud(t, 1); c.globalAlpha = ease(k); c.drawImage(oc, 0, 0); c.globalAlpha = 1;
        c.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2); C.grande(c, W, 400, '◀◀ 1911', 1, 1.2, '#ffffff'); }
      else { louvre(t); mona(W / 2, 640, .95); C.grande(c, W, 400, 'MONDAY · CLOSED', clamp((lt - d * .6) * 5), .9, '#ffd23f'); }
      return ledger11('AUG 21, 1911', 'ON THE WALL', '#9dff9d', T('LOUVRE', 'CLOSED'));
    },
    ladron(t, lt, d, l) { const k = clamp(lt / d); louvre(t); mona(W / 2, 640, .95);
      S.dibujar(c, lerp(-80, 330, ease(k)), 1760, 1.9, { ...PERUGGIA, anda: k < 1 ? t * 1.4 : null, cara: 'pillo', mira: .6, t });
      c.fillStyle = '#ffd23f'; c.font = '900 40px Inter'; c.textAlign = 'center'; if (k > .5) { c.fillText('VINCENZO PERUGGIA', 330, 1180); }
      C.grande(c, W, 420, k > .55 ? 'HE BUILT ITS GLASS CASE' : 'A HANDYMAN', 1, .85, '#ffd23f');
      return ledger11('AUG 21, 1911', 'ON THE WALL', '#9dff9d', T('THIEF', 'HANDYMAN'));
    },
    robo(t, lt, d, l) { const k = clamp(lt / d); // la descuelga, tira el marco en la escalera y se va con el cuadro bajo la bata
      if (Math.abs(k - .42) < .02) sfx('derrumbe', t, .35);
      if (k < .35) { louvre(t, { vacia: k > .18 }); const sube = ease(clamp(k / .18)); mona(W / 2, lerp(640, 1000, ease(clamp((k - .18) / .17))), .95);
        S.dibujar(c, W / 2 - 40, 1760, 1.9, { ...PERUGGIA, manoD: [80, -lerp(420, 330, sube)], manoT: [-80, -lerp(420, 330, sube)], codoD: -1, codoT: 1, cara: 'esfuerzo', t }); }
      else { // la escalera de servicio: el marco tirado y él bajando
        c.fillStyle = '#d9cdb0'; c.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#c9bc9e' : '#b8ab8c'; c.fillRect(0, 700 + i * 110, W, 110); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 700 + i * 110); c.lineTo(W, 700 + i * 110); c.stroke(); }
        c.save(); c.translate(260, 1680); c.rotate(-.25); c.strokeStyle = '#b8862a'; c.lineWidth = 26; c.strokeRect(-130, -170, 260, 340); c.restore();
        const bx = lerp(700, 900, clamp((k - .35) / .65)); S.dibujar(c, bx, lerp(1300, 1620, clamp((k - .35) / .65)), 1.9, { ...PERUGGIA, anda: t * 1.6, manoD: [50, -170], manoT: [40, -150], codoD: 1, codoT: 1, cara: 'pillo', t, mira: -.6 });
        c.save(); c.translate(bx + 10, lerp(1300, 1620, clamp((k - .35) / .65)) - 1.9 * 150); c.fillStyle = '#e8e0cf'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.roundRect(-70, -80, 140, 150, 30); c.fill(); c.stroke(); c.restore(); // el bulto bajo la bata
        c.strokeStyle = '#ff3b30'; c.lineWidth = 10; c.beginPath(); c.ellipse(bx + 10, lerp(1300, 1620, clamp((k - .35) / .65)) - 1.9 * 150, 120, 120, 0, 0, 7); c.stroke(); }
      C.grande(c, W, 420, k < .35 ? 'OFF THE WALL' : 'UNDER HIS SMOCK', 1, 1, '#ffd23f');
      return ledger11('AUG 21, 1911', k < .35 ? 'OFF THE WALL' : 'UNDER A SMOCK', '#ff9a7a');
    },
    nadie(t, lt, d, l) { louvre(t, { vacia: true }); const k = clamp(lt / d);
      for (let i = 0; i < 2; i++) S.dibujar(c, 250 + i * 580, 1760, 1.7, { ...PJ.GUARD.ropa, cara: 'neutral', mira: i ? -.6 : .6, t, manoD: [60, -100], manoT: [-60, -100], dir: i ? -1 : 1, cabeza: Math.sin(t * 2 + i) * .1 });
      c.fillStyle = '#ffffff'; c.font = '900 120px Inter'; c.textAlign = 'center'; c.fillText('?', 250, 1180 - Math.sin(t * 4) * 10); c.fillText('?', 830, 1180 + Math.sin(t * 4) * 10);
      C.grande(c, W, 420, '~26 HOURS LATER', 1, 1, '#ffd23f');
      return ledger11('AUG 22, 1911', 'MISSING', '#ff9a7a', T('NOTICED', 'NEXT DAY', '#ff9a7a'));
    },
    guardia(t, lt, d, l) { louvre(t, { vacia: true }); const hb = hablaDe(l, t);
      S.dibujar(c, 560, 1780, 2.2, { ...PJ.GUARD.ropa, cara: 'pillo', mira: .3, habla: hb, t, manoD: [120, -160], manoT: [-60, -100], codoD: -1 });
      c.save(); c.translate(860, 1100); c.rotate(.1); c.fillStyle = '#3a3030'; c.fillRect(-90, -60, 180, 120); c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.fillStyle = '#5a5a60'; c.beginPath(); c.arc(0, 0, 22, 0, 7); c.fill(); c.restore(); // cámara de fuelle
      C.grande(c, W, 420, 'AT THE PHOTOGRAPHER?', 1, .9, '#ffd23f');
      return ledger11('AUG 22, 1911', 'MISSING', '#ff9a7a', T('GUARDS', 'RELAXED', '#ffd23f'));
    },
    periodicos(t, lt, d, l) { const k = clamp(lt / d); if (lt < .05) sfx('escribe', ini(l), .3, 2);
      c.fillStyle = '#2a2a30'; c.fillRect(0, 0, W, H);
      const tit = ['LA JOCONDE A DISPARU!', 'MONA LISA STOLEN!', 'WHO TOOK HER?', 'LOUVRE CLOSED A WEEK', 'GIOCONDA RUBATA!', 'NO CLUES'];
      for (let i = 0; i < 9; i++) { const f = clamp(lt * 1.6 - i * .2); if (f <= 0) continue; c.save(); c.translate(160 + (i % 3) * 380, 520 + Math.floor(i / 3) * 360 + (1 - ease(f)) * 600); c.rotate((rnd(i) - .5) * .4);
        c.fillStyle = '#f2ece0'; c.fillRect(-170, -150, 340, 300); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-170, -150, 340, 300); c.fillStyle = INK; c.font = '900 30px Inter'; c.textAlign = 'center'; c.fillText(tit[i % 6], 0, -100, 320);
        c.fillStyle = '#8a8478'; for (let r = 0; r < 6; r++) c.fillRect(-150, -60 + r * 30, r % 2 ? 140 : 300, 10); mona(90, 60, .28, { marco: false }); c.restore(); }
      if (k > .55) { S.dibujar(c, 540, 1800, 1.6, { ...S.nuevo({ cuerpo: '#f4f1ea', franja: '#1e2a5a', cuello: '#1e2a5a', pelo: 'corto', colorPelo: '#1a1a1a' }), cara: 'sorpresa', t, manoD: [60, -280], manoT: [-60, -280], codoD: -1, codoT: 1 });
        c.fillStyle = '#ffd23f'; c.font = '900 44px Inter'; c.textAlign = 'center'; c.fillText('PABLO PICASSO, 29', 540, 1340); }
      C.grande(c, W, 420, k > .55 ? 'QUESTIONED: PICASSO' : 'WORLD PANIC', 1, 1, '#ff9a8a');
      return ledger11('SEP 1911', 'MISSING', '#ff9a7a', T('SUSPECTS', k > .55 ? 'PICASSO?!' : '?', '#ffd23f'));
    },
    baul(t, lt, d, l) { const k = clamp(lt / d); // el cuarto de Peruggia en París: el baúl y el calendario que pasa
      c.fillStyle = '#8a7a5a'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(0,0,0,.08)'; for (let x = 0; x < W; x += 60) c.fillRect(x, 0, 30, B);
      c.fillStyle = '#5a3a2a'; c.fillRect(0, B, W, H - B);
      c.fillStyle = '#9ac2e0'; c.fillRect(120, 300, 260, 340); c.strokeStyle = '#5a3d26'; c.lineWidth = 12; c.strokeRect(120, 300, 260, 340); // ventana con tejados de París
      c.fillStyle = '#f4efe2'; c.fillRect(700, 300, 240, 260); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(700, 300, 240, 260); const meses = Math.floor(lerp(0, 27, k)), m = (7 + meses) % 12, a = 1911 + Math.floor((7 + meses) / 12);
      c.fillStyle = '#d4342a'; c.fillRect(700, 300, 240, 70); c.fillStyle = '#fff'; c.font = '900 40px Inter'; c.textAlign = 'center'; c.fillText(['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][m], 820, 350); c.fillStyle = INK; c.font = '900 90px Inter'; c.fillText(String(a), 820, 490);
      const bx = 540, by = 1500; c.fillStyle = '#6b4a2b'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(bx - 300, by - 200, 600, 260); c.strokeRect(bx - 300, by - 200, 600, 260); c.fillStyle = '#3a2a1a'; c.fillRect(bx - 300, by - 120, 600, 14);
      c.save(); c.translate(bx, by - 200); c.rotate(-.9 * ease(clamp(k * 3))); c.fillStyle = '#7a5a3a'; c.fillRect(0, -16, -600, 32); c.strokeRect(0, -16, -600, 32); c.restore(); // la tapa abierta
      c.save(); c.beginPath(); c.rect(bx - 290, by - 600, 580, 420); c.clip(); mona(bx, by - 300 + (1 - ease(clamp(k * 3))) * 200, .7, { marco: false }); c.restore();
      C.grande(c, W, 420, '2 YEARS IN A TRUNK', 1, 1, '#ffd23f');
      return ledger11(['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][m] + ' ' + a, 'A TRUNK, PARIS', '#ffd23f');
    },
    florencia(t, lt, d, l) { const k = clamp(lt / d); // Florencia, 1913: el marchante llama a la policía
      c.fillStyle = '#e8c9a0'; c.fillRect(0, 0, W, H); c.fillStyle = '#c96a3a'; c.beginPath(); c.arc(820, 620, 160, Math.PI, 0); c.fill(); c.fillRect(660, 620, 320, 120); c.fillStyle = '#efe6d2'; c.fillRect(640, 740, 360, 260); // la cúpula de Florencia
      c.fillStyle = '#7a5a3a'; c.fillRect(0, B, W, H - B); mona(W / 2, 900, .8);
      S.dibujar(c, 220, 1780, 1.7, { ...PERUGGIA, cara: k > .5 ? 'miedo' : 'orgulloso', t, manoD: [100, -200], manoT: [-40, -100], codoD: -1 });
      S.dibujar(c, 860, 1780, 1.7, { ...S.nuevo({ cuerpo: '#2a2a32', cuello: '#f4efe2', pelo: 'corto', barba: '#8a8a8a' }), cara: 'pillo', t, mira: -.6, manoD: [60, -110], manoT: [-60, -110], dir: -1 });
      if (k > .5) for (let i = 0; i < 2; i++) S.dibujar(c, lerp(1250, 620 + i * 130, ease(clamp((k - .5) * 3))), 1780, 1.5, { ...POLI, anda: t * 1.5, dir: -1, cara: 'enfadado', t });
      C.grande(c, W, 420, k > .5 ? 'ARRESTED' : 'FLORENCE, 1913', 1, 1, k > .5 ? '#ff9a8a' : '#ffd23f');
      return ledger11('DEC 1913', k > .5 ? 'FOUND!' : 'FLORENCE', k > .5 ? '#9dff9d' : '#ffd23f', T('THIEF', k > .5 ? 'ARRESTED' : 'SELLING', k > .5 ? '#9dff9d' : '#fff'));
    },
    hoy(t, lt, d, l) { const k = clamp(lt / d); salaHoy(t); multitud(t, 1);
      if (k > .5) { c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.beginPath(); c.moveTo(W / 2 + 160, 486); c.lineTo(W / 2 + 160, 794); c.stroke(); c.fillStyle = '#ffd23f'; c.font = '900 50px Inter'; c.textAlign = 'left'; c.fillText('30 IN', W / 2 + 180, 660); }
      C.grande(c, W, 420, k > .5 ? 'ONLY 30 INCHES' : '~20,000 A DAY', 1, 1, '#ffd23f');
      return ledgerHoy();
    },
    bob(t, lt, d, l) { const tb = d * .42, tf = lt - tb; // Bob se cuela para el selfie... y la multitud se le echa encima
      if (Math.abs(tf) < .02) { sfx('gritos', t, .6, 2); sfx('golpe', t, .9); sfx('temblor', t, .5); }
      salaHoy(t);
      if (tf < 0) { multitud(t, 1, true); const bx = lerp(200, 540, clamp(lt / tb)); S.dibujar(c, bx, 1640, 1.5, { ...BOB, cara: 'feliz', t, manoD: [-60, -320], manoT: [-20, -120], codoD: 1, anda: t * 1.4 });
        c.fillStyle = '#1a1a1a'; c.fillRect(bx - 1.5 * 60 - 18, 1640 - 1.5 * 325 - 28, 36, 56); c.fillStyle = '#9ad0ff'; c.fillRect(bx - 1.5 * 60 - 14, 1640 - 1.5 * 325 - 24, 28, 46); }
      else { const ola = ease(clamp(tf / .5)); for (let i = 0; i < 8; i++) S.dibujar(c, lerp(-200 + i * 160, 300 + i * 70, ola), 1660 + (i % 2) * 40, 1.3, { ...TURISTAS[i % 6], anda: t * 2 + i, inclina: .3, manoD: [60, -300], cara: 'sorpresa', t });
        if (ola >= 1) { S.aplastado(c, 540, 1800, 1.4, BOB); c.fillStyle = '#1a1a1a'; c.fillRect(720, 1780, 40, 64); }
        if (tf > .8) { S.fantasma(c, 540, 1700, 1.5, clamp((tf - .8) / 2.6), t); }
        if (tf < .15) { c.fillStyle = `rgba(255,255,255,${1 - tf / .15})`; c.fillRect(0, 0, W, H); } }
      const insulto = t > lerp(l.inicio, l.fin, .5);
      C.grande(c, W, 420, insulto ? 'BOB, YOU IDIOT.' : 'SELFIE TIME', 1, 1, insulto ? '#ff9a8a' : '#ffd23f');
      return [T('YEAR', 'TODAY'), T('MONA LISA', 'FINE', '#9dff9d'), T('BOB', tf > 1 ? 'GHOST' : tf > 0 ? '!!!' : 'SELFIE', tf > 1 ? '#c9c4ff' : '#fff')];
    },
    final(t, lt, d, l) { louvre(t); mona(W / 2, 640, .95); S.dibujar(c, 330 + Math.sin(t) * 10, 1760, 1.9, { ...PERUGGIA, cara: 'pillo', mira: .6, t, manoD: [50, -170], manoT: [40, -150], codoD: 1, codoT: 1 });
      C.grande(c, W, 420, 'ONE HANDYMAN', 1, 1, '#ffd23f'); return ledger11('AUG 21, 1911', 'ON THE WALL', '#9dff9d'); },
  };

  function vuelta(t, k, l, lt, d, v0) { // ▶▶ de 1911 a la multitud de hoy (el último fotograma es el primero)
    const tf = t - TL.total, kk = clamp(k / .8);
    if (k < .03) sfx('whoosh', v0, .5);
    if (kk < 1) { enCapa(() => climax(tf, 0)); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1;
      c.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2); if (kk < .75) C.grande(c, W, 700, '▶▶ TODAY', 1 - kk / .75, 1, '#ffffff'); return ledgerHoy(); }
    climax(tf, 0); return ledgerHoy();
  }

  window.miniatura = function (cx, MW, MH) { // Bob aterrado delante de la pared vacía con los cuatro ganchos
    const prev = c; c = cx; const v = MW > MH; c.save();
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(100, -300); c.scale(.66, .66); louvre(1, { vacia: true }); c.restore(); }
    else { c.scale(MW / W, MH / H); louvre(1, { vacia: true }); }
    const bx = v ? 250 : 330, by = v ? 780 : 1820, bs = v ? 2.1 : 2.5;
    S.dibujar(c, bx, by, bs, { ...BOB, cara: 'miedo', mira: 1, t: 1, manoD: [70, -300], manoT: [-70, -300], codoD: -1, codoT: 1 });
    c.save(); if (v) c.translate(860 - 540, 0); C.grande(c, 1080, v ? 120 : 330, 'STOLEN', 1, v ? 1 : 1.3, '#ffd23f'); C.grande(c, 1080, v ? 230 : 470, 'NOBODY NOTICED', 1, v ? .6 : .8, '#ffffff'); c.restore();
    c.strokeStyle = '#ff3b30'; c.lineWidth = 16; c.lineCap = 'round'; const [ax, ay, ex, ey] = v ? [1050, 320, 820, 380] : [960, 1250, 760, 900];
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
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^([A-Z]{3} \d{4}|~[\d,]+.*)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    const q = PJ[l.quien];
    if (q) C.etiqueta(c, W, H, q.nombre, q.color, clamp((t - l.inicio + .1) * 5) * clamp((l.fin + .2 - t) * 5));
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, q ? q.color : null);
  };
  window.__ready = true;
})();
