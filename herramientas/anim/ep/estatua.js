// Short 009: la Estatua de la Libertad no era verde (1886 cobre brillante → ~1906 verde). Regla 17: contexto claro en 5 s.
// Estilo de recompensas (Recompensas): quiz A/B/C, números que ruedan, WAIT, música que calla, golpes de zoom, subtítulos que saltan.
// escenas: gancho | quiz | cobre | regalo | aire | verde | pintar | wait | bob | bob2 | final  (+ bucle al fotograma 0)
(function () {
  const W = 1080, H = 1920, S = Stickman, C = Capa, R = Recompensas;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((x, i) => Math.round(x + (B[i] - x) * clamp(k)).toString(16).padStart(2, '0')).join(''); };
  const INK = '#1d1b26', ORO = R.ORO, ROJO = R.ROJO, VERDE = R.VERDE, TX = 430;

  // ---------- personajes (nuevos: Nueva York 1886-1906) ----------
  const BOB = { ...S.BOB, cuerpo: '#3a5a8a', cuello: '#f4efe2' };
  const NY = [S.nuevo({ cuerpo: '#2a2a32', cuello: '#f4efe2', chistera: true, barba: '#3b2414' }), S.nuevo({ cuerpo: '#6a3a5a', cuello: '#f4efe2', cofia: '#8a3a5a', pelo: 'mono', colorPelo: '#3b2414' }),
    S.nuevo({ cuerpo: '#4a4a3a', cuello: '#f4efe2', gorra: '#2a2a22', pelo: 'corto', barba: '#5a3a20' }), S.nuevo({ cuerpo: '#3a4a6a', cuello: '#f4efe2', cofia: '#d9c9a4', pelo: 'mono', colorPelo: '#c9a23a' }),
    S.nuevo({ cuerpo: '#5a3a2a', cuello: '#f4efe2', gorro: '#1e1c22', pelo: 'corto', gafas: true }), S.nuevo({ cuerpo: '#2a3a2a', cuello: '#f4efe2', gorra: '#5a4a3a', pelo: 'corto', barba: '#1a1a1a' })];
  const MARINERO = S.nuevo({ cuerpo: '#1e2a5a', cuello: '#f4efe2', gorro: '#f4efe2', pelo: 'corto', barba: '#3b2414' });

  // ---------- sonido ----------
  let TL = null; const SFX = [], vistos = new Set(); window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  const ini = l => l.inicio - .05;
  const esc = n => TL.lineas.find(l => l.escena === n);
  window.setTimeline = tl => { TL = tl;
    R.musica(sfx, [[0, esc('quiz').fin + .15], [ini(esc('cobre')), ini(esc('wait'))], [ini(esc('bob')), ini(esc('bob2'))], [ini(esc('final')), tl.total + .2]]);
    sfx('rio', ini(esc('aire')), .35, ini(esc('pintar')) - ini(esc('aire'))); sfx('lluvia', ini(esc('aire')), .4, ini(esc('verde')) - ini(esc('aire'))); };
  const T = (k, v, color) => ({ k, v, color });

  // ---------- la estatua ----------
  // color: 0 cobre nuevo, ~.4 marrón oscuro, 1 verde (pátina)
  const tono = (k, luz) => { const a = luz ? ['#e0894a', '#7a4a2a', '#7fc7b0'] : ['#b8652e', '#5a3622', '#4f9a86']; return k < .4 ? mix(a[0], a[1], k / .4) : mix(a[1], a[2], (k - .4) / .6); };
  function estatua(cx, base, sc, k, o = {}) { // base = pies de la estatua; 1000 unidades = de los pies a la llama
    c.save(); c.translate(cx, base); c.scale(sc, sc); const col = tono(k), luz = tono(k, true); c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 6 / Math.max(.5, sc) * .6 + 3;
    const g = c.createLinearGradient(-160, 0, 160, 0); g.addColorStop(0, luz); g.addColorStop(.55, col); g.addColorStop(1, mix(col, '#000000', .3));
    // brazo levantado (detrás de la cabeza) y la antorcha
    c.fillStyle = g; c.beginPath(); c.moveTo(60, -560); c.lineTo(110, -560); c.lineTo(170, -880); c.lineTo(128, -890); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(126, -880); c.lineTo(174, -872); c.lineTo(170, -930); c.lineTo(132, -936); c.closePath(); c.fill(); c.stroke(); // la mano
    c.fillStyle = mix(col, '#000000', .15); c.beginPath(); c.moveTo(128, -930); c.lineTo(178, -926); c.lineTo(186, -960); c.lineTo(124, -966); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = k < .2 ? '#ffd23f' : '#f2c230'; c.beginPath(); c.moveTo(130, -966); c.quadraticCurveTo(120, -1010, 156, -1060); c.quadraticCurveTo(192, -1010, 182, -962); c.closePath(); c.fill(); c.stroke();
    if (o.brillo !== false) { const fg = c.createRadialGradient(156, -1010, 4, 156, -1010, 90); fg.addColorStop(0, 'rgba(255,230,120,.6)'); fg.addColorStop(1, 'rgba(255,230,120,0)'); c.fillStyle = fg; c.fillRect(60, -1110, 200, 200); }
    // la túnica
    c.fillStyle = g; c.beginPath(); c.moveTo(-170, 0); c.quadraticCurveTo(-150, -300, -120, -520); c.quadraticCurveTo(-60, -585, 0, -580); c.quadraticCurveTo(80, -585, 115, -540); c.quadraticCurveTo(140, -300, 165, 0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = mix(col, '#000000', .35); c.lineWidth = 5; for (const [x0, x1] of [[-110, -60], [-40, -20], [30, 20], [90, 70], [-140, -100]]) { c.beginPath(); c.moveTo(x0, -40); c.quadraticCurveTo((x0 + x1) / 2 + 15, -260, x1, -470); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 6 / Math.max(.5, sc) * .6 + 3;
    c.fillStyle = mix(col, '#ffffff', .12); c.beginPath(); c.moveTo(-125, -520); c.quadraticCurveTo(0, -470, 110, -545); c.quadraticCurveTo(10, -430, -110, -420); c.closePath(); c.fill(); c.stroke(); // la capa en diagonal
    // la tabla en el brazo izquierdo
    c.save(); c.translate(-120, -420); c.rotate(-.25); c.fillStyle = mix(col, '#ffffff', .08); c.fillRect(-55, -95, 110, 190); c.strokeRect(-55, -95, 110, 190);
    c.fillStyle = mix(col, '#000000', .4); c.font = '900 22px Georgia'; c.textAlign = 'center'; c.fillText('JULY IV', 0, -20); c.fillText('MDCCLXXVI', 0, 14); c.restore();
    c.fillStyle = g; c.beginPath(); c.ellipse(-100, -400, 30, 60, .4, 0, 7); c.fill(); c.stroke(); // el antebrazo
    // la cabeza y la corona de 7 rayos
    c.fillStyle = col; c.fillRect(-26, -610, 52, 40); c.strokeRect(-26, -610, 52, 40);
    c.fillStyle = luz; c.beginPath(); c.ellipse(0, -650, 46, 56, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = mix(col, '#000000', .3); c.fillRect(-20, -660, 12, 5); c.fillRect(8, -660, 12, 5); c.fillRect(-10, -628, 20, 4);
    c.fillStyle = col; c.beginPath(); c.ellipse(0, -688, 52, 18, 0, 0, 7); c.fill(); c.stroke();
    for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .36; c.beginPath(); c.moveTo(Math.cos(a - .1) * 46, -690 + Math.sin(a - .1) * 16); c.lineTo(Math.cos(a) * 130, -700 + Math.sin(a) * 110); c.lineTo(Math.cos(a + .1) * 46, -690 + Math.sin(a + .1) * 16); c.closePath(); c.fill(); c.stroke(); }
    if (o.brillo !== false && k < .15) for (let i = 0; i < 6; i++) { const x = -120 + rnd(i) * 260, y = -80 - rnd(i + 3) * 850, f = Math.max(0, Math.sin((o.t || 0) * 3 + i * 1.7)); c.fillStyle = `rgba(255,255,230,${f})`;
      c.beginPath(); c.moveTo(x, y - 26 * f); c.lineTo(x + 6, y); c.lineTo(x, y + 26 * f); c.lineTo(x - 6, y); c.closePath(); c.fill(); c.beginPath(); c.moveTo(x - 26 * f, y); c.lineTo(x, y + 6); c.lineTo(x + 26 * f, y); c.lineTo(x, y - 6); c.closePath(); c.fill(); }
    if (o.rayosX) { c.globalAlpha = o.rayosX; c.fillStyle = 'rgba(16,30,60,.85)'; c.beginPath(); c.moveTo(-170, 0); c.quadraticCurveTo(-150, -300, -120, -520); c.lineTo(115, -540); c.quadraticCurveTo(140, -300, 165, 0); c.closePath(); c.fill();
      c.strokeStyle = '#ffb070'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -600); c.moveTo(-60, 0); c.lineTo(-30, -560); c.moveTo(60, 0); c.lineTo(30, -560); for (let y = -40; y > -560; y -= 60) { c.moveTo(-60 + (-y / 560) * 30, y); c.lineTo(60 - (-y / 560) * 30, y); c.moveTo(-60 + (-y / 560) * 30, y); c.lineTo(60 - (-(y - 60) / 560) * 30, y - 60); } c.stroke();
      c.lineWidth = 3; c.strokeStyle = '#ffd9a8'; c.beginPath(); for (let i = 0; i < 9; i++) { const y = -60 - i * 55; c.moveTo(-40, y); c.lineTo(-140 + i * 4, y - 30); c.moveTo(40, y); c.lineTo(130 - i * 3, y - 30); } c.moveTo(30, -560); c.lineTo(140, -880); c.stroke(); c.globalAlpha = 1; }
    c.restore(); }
  function pedestal(cx, base, sc) { c.save(); c.translate(cx, base); c.scale(sc, sc); c.strokeStyle = INK; c.lineWidth = 4;
    c.fillStyle = '#b9ad98'; c.beginPath(); c.moveTo(-330, 520); c.lineTo(330, 520); c.lineTo(250, 260); c.lineTo(-250, 260); c.closePath(); c.fill(); c.stroke(); // la base en estrella (vista de lado)
    c.fillStyle = '#d6c9b0'; c.fillRect(-190, 0, 380, 270); c.strokeRect(-190, 0, 380, 270); c.fillStyle = '#c9bc9e'; c.fillRect(-215, -10, 430, 30); c.strokeRect(-215, -10, 430, 30);
    c.fillStyle = 'rgba(0,0,0,.15)'; for (let i = 0; i < 3; i++) c.fillRect(-150 + i * 110, 60, 70, 150); c.restore(); }
  function puerto(t, o = {}) { const hz = 1330, n = o.noche, tarde = o.tarde;
    const g = c.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, n ? '#1a2240' : tarde ? '#4a3a6a' : o.gris ? '#7d8794' : '#5ea0dc'); g.addColorStop(1, n ? '#3a3a5a' : tarde ? '#f2a060' : o.gris ? '#b9bcc2' : '#d8ecf6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 5; i++) { const x = ((i * 300 + t * (10 + i * 3)) % (W + 400)) - 200, y = 300 + i * 90; c.fillStyle = o.gris ? 'rgba(150,152,160,.9)' : 'rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(x, y, 100, 28, 0, 0, 7); c.ellipse(x + 50, y - 16, 60, 26, 0, 0, 7); c.fill(); }
    c.fillStyle = n ? '#22283a' : '#8a96a8'; for (let i = 0; i < 16; i++) { const h = 40 + rnd(i) * 90; c.fillRect(i * 70, hz - h, 52, h); } // Manhattan al fondo (1886: bajo)
    const ag = c.createLinearGradient(0, hz, 0, H); ag.addColorStop(0, n ? '#1e3050' : '#3f7fa8'); ag.addColorStop(1, n ? '#101a30' : '#1e4a6a'); c.fillStyle = ag; c.fillRect(0, hz, W, H - hz);
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 3; for (let i = 0; i < 30; i++) { const y = hz + 10 + (i * 47) % (H - hz - 20), x = ((i * 173 + t * (25 + (i % 3) * 10)) % (W + 80)) - 40; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 24 + (i % 4) * 8, y); c.stroke(); }
    c.fillStyle = '#6a8a5a'; c.beginPath(); c.ellipse(W / 2, 1480, 520, 90, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); } // la isla
  // vista general: puerto + pedestal + estatua. k = color
  function vista(t, k, o = {}) { puerto(t, o); pedestal(W / 2, 1180, .62); estatua(W / 2 + 10, 1180, .66, k, { t, ...o });
    if (o.barco) barco(lerp(-300, 330, ease(o.barco)), 1600, .9, t); }
  function barco(x, y, s, t) { c.save(); c.translate(x, y + Math.sin(t * 2) * 4); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 4;
    c.fillStyle = '#2a2a32'; c.beginPath(); c.moveTo(-260, -40); c.lineTo(260, -40); c.lineTo(220, 40); c.lineTo(-230, 40); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#e8e0cf'; c.fillRect(-180, -110, 300, 70); c.strokeRect(-180, -110, 300, 70); c.fillStyle = '#c94a3a'; c.fillRect(-20, -210, 46, 100); c.strokeRect(-20, -210, 46, 100);
    c.fillStyle = 'rgba(80,80,90,.5)'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(0 - i * 40, -240 - i * 35 - (t * 30) % 35, 26 + i * 8, 0, 7); c.fill(); }
    for (let i = 0; i < 4; i++) { c.fillStyle = '#c9a46a'; c.fillRect(-150 + i * 60, -160, 50, 50); c.strokeRect(-150 + i * 60, -160, 50, 50); } // las cajas con la estatua desmontada
    c.fillStyle = '#2a4aa8'; c.fillRect(160, -200, 18, 30); c.fillStyle = '#fff'; c.fillRect(178, -200, 18, 30); c.fillStyle = '#d4342a'; c.fillRect(196, -200, 18, 30); c.fillStyle = INK; c.fillRect(156, -200, 4, 160);
    c.restore(); }
  const moneda = (x, y, r, k = 0) => { c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .3, -r * .3, 2, 0, 0, r); g.addColorStop(0, '#f6b07a'); g.addColorStop(1, '#b8652e'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
    c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.strokeStyle = 'rgba(90,40,10,.6)'; c.beginPath(); c.arc(0, 0, r * .8, 0, 7); c.stroke(); c.fillStyle = 'rgba(90,40,10,.7)'; c.font = `900 ${r * .5}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1¢', 0, 4); c.restore(); };

  // ---------- escenas ----------
  function frame0(t) { // mitad verde (hoy) / mitad cobre (1886): lo que no sabías, a la vista en el fotograma 0
    puerto(t); pedestal(W / 2, 1180, .62);
    c.save(); c.beginPath(); c.rect(0, 0, W / 2 + 10, H); c.clip(); estatua(W / 2 + 10, 1180, .66, 1, { t, brillo: false }); c.restore();
    c.save(); c.beginPath(); c.rect(W / 2 + 10, 0, W, H); c.clip(); estatua(W / 2 + 10, 1180, .66, 0, { t }); c.restore();
    c.strokeStyle = '#fff'; c.lineWidth = 6; c.setLineDash([20, 14]); c.beginPath(); c.moveTo(W / 2 + 10, 560); c.lineTo(W / 2 + 10, 1200); c.stroke(); c.setLineDash([]);
    for (const [x, txt, col] of [[250, 'TODAY', VERDE], [830, '1886', ORO]]) { c.fillStyle = 'rgba(16,15,22,.85)'; c.beginPath(); c.roundRect(x - 110, 1240, 220, 70, 16); c.fill(); c.fillStyle = col; c.font = '900 50px Inter'; c.textAlign = 'center'; c.fillText(txt, x, 1293); }
    c.fillStyle = '#fff'; c.font = '900 150px Inter'; c.textAlign = 'center'; c.lineWidth = 14; c.strokeStyle = INK; c.strokeText('?', 900, 900 + Math.sin(t * 4) * 8); c.fillStyle = ORO; c.fillText('?', 900, 900 + Math.sin(t * 4) * 8); }
  const ledger0 = () => [T('YEAR', '1886'), T('STATUE', 'NEW YORK'), T('COLOR', '???', ORO)];
  const ESC = {
    gancho(t, lt, d, l) { if (t < .05) { sfx('golpe', 0, 1); sfx('boom', 0, .6); }
      frame0(t); C.grande(c, W, TX, 'IT WASN\'T GREEN', 1, .95 + .03 * Math.sin(t * 6), ORO); return ledger0(); },
    quiz(t, lt, d, l) { enCapa(() => { puerto(t); pedestal(W / 2, 1180, .62); estatua(W / 2 + 10, 1180, .66, .4, { t, brillo: false }); }); c.filter = 'blur(6px) brightness(.5) grayscale(1)'; c.drawImage(oc, 0, 0); c.filter = 'none';
      C.grande(c, W, TX, 'WHAT COLOR? (1886)', 1, .85, ORO);
      R.quiz(c, W, [['A', 'WHITE'], ['B', 'SHINY BROWN'], ['C', 'SILVER']], t - l.inicio, t - (l.fin + .2), (s, v) => sfx(s, t, v));
      return ledger0(); },
    cobre(t, lt, d, l) { const k = clamp(lt / d); vista(t, 0);
      const kc = clamp((lt - .1) / .25); if (kc > 0 && kc < .15) sfx('ding', t, 1);
      R.tarjeta(c, W, 640, 'B', 'SHINY BROWN', kc, 'ok'); R.chispas(c, W / 2, 640, (lt - .15) / .9, 30, [R.VERDE, '#fff', ORO]);
      if (k > .45) { moneda(860, 980, 90); c.fillStyle = '#fff'; c.font = '900 46px Inter'; c.textAlign = 'center'; c.lineWidth = 8; c.strokeStyle = INK; c.strokeText('= COPPER', 860, 1120); c.fillText('= COPPER', 860, 1120); }
      C.grande(c, W, TX, k > .45 ? 'LIKE A NEW PENNY' : 'COPPER!', 1, 1, '#ffb070');
      return [T('YEAR', '1886'), T('COLOR', 'SHINY BROWN', '#ffb070'), T('SKIN', 'COPPER', ORO)]; },
    regalo(t, lt, d, l) { const k = clamp(lt / d);
      if (k < .45) { puerto(t); barco(lerp(-200, 520, ease(k / .45)), 1560, 1.15, t); c.fillStyle = '#fff'; c.font = '900 54px Inter'; c.textAlign = 'center'; c.lineWidth = 10; c.strokeStyle = INK; c.strokeText('FRANCE → AMERICA', W / 2, 1180); c.fillText('FRANCE → AMERICA', W / 2, 1180);
        C.grande(c, W, TX, 'A GIFT FROM FRANCE', 1, .9, ORO); return [T('YEAR', '1885'), T('FROM', 'FRANCE', '#9ad0ff'), T('BOXES', '~214', ORO)]; }
      const x = ease(clamp((k - .45) / .2)); vista(t, 0, { rayosX: x });
      if (x > .5) { c.fillStyle = 'rgba(16,15,22,.88)'; c.beginPath(); c.roundRect(600, 820, 440, 150, 20); c.fill(); c.strokeStyle = ORO; c.lineWidth = 4; c.stroke(); c.fillStyle = ORO; c.font = '900 40px Inter'; c.textAlign = 'center';
        c.fillText('GUSTAVE EIFFEL', 820, 880); c.fillStyle = '#fff'; c.font = '800 32px Inter'; c.fillText('(yes, the tower guy)', 820, 930); }
      C.grande(c, W, TX, 'IRON SKELETON', 1, 1, ORO); return [T('YEAR', '1886'), T('SKELETON', 'EIFFEL', ORO), T('SKIN', 'COPPER', '#ffb070')]; },
    aire(t, lt, d, l) { const k = clamp(lt / d); vista(t, lerp(0, .4, k), { gris: true, brillo: false }); P_lluvia(t);
      for (let i = 0; i < 6; i++) { const f = (t * .8 + i / 6) % 1, y = 600 + i * 110; c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(lerp(-100, 420, f), y); c.lineTo(lerp(-100, 420, f) + 80, y); c.stroke();
        c.fillStyle = '#fff'; c.font = '900 30px Inter'; c.textAlign = 'left'; if (i % 2) c.fillText('SALT', lerp(-100, 420, f), y - 14); }
      C.grande(c, W, TX, 'SALT + RAIN', 1, 1, '#9ad0ff'); return [T('YEAR', '~1890'), T('COLOR', 'DARKER', '#c98a5a'), T('AIR', 'SALTY', '#9ad0ff')]; },
    verde(t, lt, d, l) { const k = clamp(lt / d), r = clamp(k / .75); vista(t, lerp(.4, 1, ease(r)), { brillo: false });
      if (lt < .05) sfx('tics', t, .5, .75 * d); if (r >= 1 && k < .78) sfx('ding', t, 1);
      R.rueda(c, W / 2, 700, Math.round(lerp(1886, 1906, ease(r))), r, { año: true, etiqueta: r >= 1 ? '~20 YEARS LATER' : '', desde: (k - .75) * d });
      R.chispas(c, W / 2, 700, (k - .75) * d / .9, 30, [VERDE, '#fff', '#7fc7b0']);
      C.grande(c, W, TX, r >= 1 ? 'ALL GREEN' : 'TURNING…', 1, 1, VERDE); return [T('YEAR', String(Math.round(lerp(1886, 1906, ease(r))))), T('COLOR', r >= 1 ? 'GREEN' : 'CHANGING', VERDE), T('AIR', 'SALTY', '#9ad0ff')]; },
    pintar(t, lt, d, l) { const k = clamp(lt / d), r = clamp((k - .05) / .4); vista(t, 1, { brillo: false });
      if (Math.abs(k - .05) < .02) sfx('tics', t, .5, .4 * d); if (r >= 1 && k < .48) sfx('ding', t, .8);
      c.save(); c.translate(W / 2, 760); c.rotate(-.04); c.fillStyle = '#f2ece0'; c.fillRect(-380, -170, 760, 300); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-380, -170, 760, 300);
      c.fillStyle = INK; c.font = '900 46px serif'; c.textAlign = 'center'; c.fillText('THE EVENING NEWS · 1906', 0, -115); c.fillRect(-350, -95, 700, 4); c.font = '900 54px Inter'; c.fillText('PAINT THE STATUE?', 0, -30); c.restore();
      R.rueda(c, W / 2, 900, 62800, r, { prefijo: '$', size: 90, desde: (k - .45) * d });
      if (k > .5) { if (k < .53) sfx('gritos', t, .6, 2);
        NY.forEach((P, i) => S.dibujar(c, 120 + i * 170, 1800, 1.25, { ...P, cara: 'enfadado', t: t + i, salto: Math.abs(Math.sin(t * 6 + i)) * 12, manoD: [60, -320 + Math.sin(t * 9 + i) * 20], manoT: [-40, -120], codoD: -1 }));
        for (let i = 0; i < 3; i++) { const x = 200 + i * 340; c.save(); c.translate(x, 1330 + Math.sin(t * 6 + i) * 8); c.rotate((i - 1) * .08); c.fillStyle = '#fff'; c.fillRect(-90, -45, 180, 90); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-90, -45, 180, 90);
          c.fillStyle = ROJO; c.font = '900 56px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('NO!', 0, 4); c.restore(); } }
      C.grande(c, W, TX, k > .5 ? 'PEOPLE: NO WAY' : 'THE PLAN: PAINT', 1, .95, k > .5 ? '#ff9a8a' : ORO);
      return [T('YEAR', '1906'), T('PAINT BUDGET', r >= 1 ? '~$62,800' : '…', ORO), T('PEOPLE', k > .5 ? 'FURIOUS' : '?', '#ff9a8a')]; },
    wait(t, lt, d, l) { const k = clamp(lt / d); if (lt < .05) sfx('rayado', t, 1);
      if (k < .25) { enCapa(() => vista(t, 1, { brillo: false })); R.wait(c, W, H, oc, lt); return [T('YEAR', '1906'), T('PAINT BUDGET', '~$62,800', ORO), T('PEOPLE', 'FURIOUS', '#ff9a8a')]; }
      // el corte de la piel: la capa verde encima del cobre y la lluvia que rebota
      c.fillStyle = '#2a3040'; c.fillRect(0, 0, W, H); const y0 = 1000; c.fillStyle = '#b8652e'; c.fillRect(0, y0, W, 260); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-5, y0, W + 10, 260);
      const g = ease(clamp((k - .3) / .25)); c.fillStyle = '#4f9a86'; c.fillRect(0, y0 - 60 * g, W, 60 * g); c.strokeRect(-5, y0 - 60 * g, W + 10, 60 * g);
      c.fillStyle = '#fff'; c.font = '900 48px Inter'; c.textAlign = 'left'; c.fillText('COPPER', 60, y0 + 150); if (g > .5) { c.fillStyle = '#0f3a30'; c.fillText('PATINA', 60, y0 - 14); }
      for (let i = 0; i < 14; i++) { const f = (t * 1.3 + i / 14) % 1, x = 60 + i * 72; const yb = y0 - 60 * g; const y = f < .6 ? lerp(300, yb, f / .6) : yb - (f - .6) * 300; c.strokeStyle = '#9ad0ff'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y - 30); c.lineTo(x, y); c.stroke(); }
      if (g >= 1) { c.fillStyle = VERDE; c.font = '900 70px Inter'; c.textAlign = 'center'; c.fillText('🛡', W / 2 + 300, y0 - 120); }
      C.grande(c, W, TX, g > .5 ? 'GREEN = SHIELD' : 'HOLD ON', 1, 1, g > .5 ? VERDE : '#fff');
      return [T('YEAR', '1906'), T('GREEN', 'PROTECTS', VERDE), T('PAINT', 'CANCELLED', VERDE)]; },
    bobDibujo(t, lt, d, l, tc, insulto) { const tf = lt - tc; // Bob pinta la túnica de marrón con una brocha; resbala en la pátina y cae
      const z = 2.3, fy = 520; c.save(); c.translate(W / 2, 960); c.scale(z, z); c.translate(-W / 2 - 40, -fy); vista(t, 1, { brillo: false });
      c.restore(); const mancha = clamp(lt / 3); c.fillStyle = '#7a4a2a'; c.beginPath(); c.ellipse(655, 1180, 40 * mancha + 4, 70 * mancha + 4, .2, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; if (mancha > .1) c.stroke();
      const bx = 470, by = 1345;
      if (tf < 0) { S.dibujar(c, bx, by, 1.5, { ...BOB, cara: 'feliz', t, mira: .5, manoD: [110, -250 + Math.sin(t * 9) * 40], manoT: [-40, -150], codoD: -1 });
        { const hx = bx + 110 * 1.5, hy = by - (250 - Math.sin(t * 9) * 40) * 1.5; c.save(); c.translate(hx, hy); c.rotate(.5); c.fillStyle = '#c9a46a'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-6, -10, 12, 70); c.strokeRect(-6, -10, 12, 70);
          c.fillStyle = '#9a9aa2'; c.fillRect(-16, -26, 32, 18); c.strokeRect(-16, -26, 32, 18); c.fillStyle = '#7a4a2a'; c.fillRect(-16, -62, 32, 38); c.strokeRect(-16, -62, 32, 38); c.restore(); }
        c.fillStyle = '#6a6a72'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(bx - 120, by - 130); c.lineTo(bx - 60, by - 130); c.lineTo(bx - 66, by - 60); c.lineTo(bx - 114, by - 60); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#7a4a2a'; c.fillRect(bx - 118, by - 132, 56, 12); } // el cubo de pintura marrón
      else { const caida = clamp(tf / .7), y = by + caida * caida * 1500, rot = caida * 3;
        if (tf < .15) { c.fillStyle = '#fff'; c.font = '900 90px Inter'; c.textAlign = 'center'; c.lineWidth = 12; c.strokeStyle = INK; c.strokeText('SLIP!', bx + 160, by - 360); c.fillStyle = ORO; c.fillText('SLIP!', bx + 160, by - 360); }
        if (caida < 1) { c.save(); c.translate(bx, y - 150); c.rotate(rot); S.dibujar(c, 0, 150, 1.5, { ...BOB, cara: 'miedo', t, manoD: [80, -330], manoT: [-80, -330], codoD: -1, codoT: 1 }); c.restore();
          c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 5; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(bx - 80 + i * 50, y - 500); c.lineTo(bx - 80 + i * 50, y - 700); c.stroke(); } }
        else { const g = clamp((tf - .8) / 1.4); if (g > 0) S.fantasma(c, bx, 1700, 1.4, g, t); c.fillStyle = '#7a4a2a'; c.beginPath(); c.ellipse(bx, 1880, 260, 50, 0, 0, 7); c.fill(); }
        if (tf > .68 && tf < .8) { c.fillStyle = `rgba(255,255,255,${1 - (tf - .68) / .12})`; c.fillRect(0, 0, W, H); } }
      C.grande(c, W, TX, insulto ? 'BOB, YOU IDIOT.' : 'MAKE HER BROWN', 1, .95, insulto ? '#ff9a8a' : '#ffb070');
      return [T('YEAR', 'LATER'), T('BOB', tf < 0 ? 'PAINTING' : tf < .8 ? 'FALLING' : 'GHOST', tf < .8 ? ORO : '#c9c4ff'), T('GREEN', 'SLIPPERY', VERDE)]; },
    bob(t, lt, d, l) { return ESC.bobDibujo(t, lt, d, l, 99, false); },
    bob2(t, lt, d, l) { if (Math.abs(lt - .9) < .02) { sfx('golpe', t, 1); sfx('boom', t, .8); } if (lt < .05) sfx('whoosh', t, .8);
      return ESC.bobDibujo(t, lt + 3, d, l, 3.2, true); },
    final(t, lt, d, l) { vista(t, 1, { tarde: true, brillo: false }); C.grande(c, W, TX, 'STILL STANDING', 1, 1, VERDE);
      return [T('YEAR', 'TODAY'), T('COLOR', 'GREEN', VERDE), T('AGE', '~140 YRS', ORO)]; },
  };
  function P_lluvia(t) { Paris.lluvia(c, W, H, t, 1); }
  const GOLPES = { gancho: [0], cobre: [.05], regalo: [.45], verde: [.75], pintar: [.45, .5], wait: [0, .3], bob2: [-.9] };
  const CHIP_NO = new Set(), CHIP_OK = new Set(['regalo', 'aire']);

  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total, kk = clamp(k / .8); if (k < .03) sfx('whoosh', v0, .5);
    const f0 = () => { frame0(tf); C.grande(c, W, TX, 'IT WASN\'T GREEN', 1, .95 + .03 * Math.sin(tf * 6), ORO); };
    if (kk < 1) { enCapa(f0); ESC.final(t, lt, d, l); c.globalAlpha = ease(kk); c.drawImage(oc, 0, 0); c.globalAlpha = 1; return ledger0(); } f0(); return ledger0(); }
  window.miniatura = function (cx, MW, MH) { const prev = c; c = cx; const v = MW > MH; c.save();
    if (v) { c.scale(MW / 1280, MH / 720); c.save(); c.translate(400, -380); c.scale(.62, .62); frame0(1); c.restore(); } else { c.scale(MW / W, MH / H); frame0(1); }
    c.save(); if (v) c.translate(-250, 0); C.grande(c, 1080, v ? 140 : 330, 'NOT GREEN?!', 1, v ? 1 : 1.2, ORO); c.restore(); c.restore(); c = prev; };

  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    const L = TL.lineas; let i = 0; for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const z = R.zoom(GOLPES[l.escena], lt, d, s0, sfx); c.save(); if (z > 1.001) { c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45); }
    const v0 = L[L.length - 1].fin + .35;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.gancho)(t, lt, d, l);
    c.restore();
    if (CHIP_OK.has(l.escena)) R.chip(c, W, t, 'B ✓ COPPER', true);
    if (i > 0 && L[i - 1].escena !== l.escena && l.escena !== 'bob2' && lt < .12) { c.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .4); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^(\d{4}|…)$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, null, { pop: true });
  };
  window.__ready = true;
})();
