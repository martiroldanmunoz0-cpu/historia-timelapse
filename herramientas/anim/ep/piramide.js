// Short 002: la Gran Pirámide por dentro. Formato RECORRIDO POR DENTRO: corte norte-sur y la cámara avanza por los pasajes.
// escenas: entrada | tunel | excavador | tapones | bob | galeria | camara | decepcion | grafiti | vacio | final  (+ bucle)
// Geometría en metros (x: + norte, h: altura sobre la base); 1 m = 10 px de mundo. Aproximada a partir de los planos publicados.
(function () {
  const W = 1080, H = 1920, S = Stickman, C = Capa;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', CY = 980;

  const PJ = { DIGGER: { nombre: "CALIPH'S DIGGER · AD 820", color: '#ffd35a', ropa: S.nuevo({ cuerpo: '#b8925a', cuello: '#8a6a3a', cinto: '#7a2a22', cofia: '#f2ece0', barba: '#3a2a1a', pelo: 'corto', prop: 'martillo' }) } };
  const CAVADORES = [S.nuevo({ cuerpo: '#9a7a4a', cuello: '#7a5f36', cofia: '#efe8da', barba: '#2a2018', prop: 'martillo' }), S.nuevo({ cuerpo: '#7a5a3a', cuello: '#5e4429', cofia: '#e8dcc8', prop: 'antorcha' })];
  const TURISTAS = [S.nuevo({ cuerpo: '#4f8ac9', cuello: '#3a6a9c', pelo: 'lado', pantalon: true, gorro: '#e0b040' }), S.nuevo({ cuerpo: '#e07a9a', cuello: '#b85c78', pelo: 'mono', pantalon: true }), S.nuevo({ cuerpo: '#6fbf73', cuello: '#4f9a53', pelo: 'corto', gafas: true, pantalon: true })];
  const OBRERO = S.nuevo({ cuerpo: '#f4efe2', cuello: '#d9cfb8', pelo: 'corto', cinto: '#c9a23a' });
  const BOB = { ...S.BOB, cuerpo: '#f4efe2', cuello: '#d9cfb8', cinto: '#c9a23a' };
  const CIENTIFICA = S.nuevo({ cuerpo: '#f4f4f4', cuello: '#d0d0d0', pelo: 'mono', colorPelo: '#3a2a1a', gafas: true, pantalon: true });

  let TL = null; const SFX = [], vistos = new Set(); window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  window.setTimeline = tl => { TL = tl; };
  const hablaDe = (l, t) => { if (!l || !l.env || t < l.inicio || t > l.fin) return 0; const j = Math.floor((t - l.inicio) * 30); return l.env[Math.min(j, l.env.length - 1)] || 0; };
  const ini = l => l.inicio - (l.escena === 'galeria' ? 0 : (l.pausa_antes || 0)) - .05; // la pausa antes de la galería es de Bob
  const T = (k, v, color) => ({ k, v, color });

  // ---------- geometría (metros) ----------
  const ENT = [101.6, 17], J = [76.6, 4.5], G0 = [41.6, 21.6], G1 = [0, 42.3], FACE = h => 115 - h * 115 / 146, MAMUN_H = 7;
  const SUB = [-14, -30, 14, 4], QUEEN = [-2.9, 21.6, 5.8, 6.2], KING = [-10.5, 43, 8.5, 5.8], VOID = [[38, 55], [8, 70]];
  // cámara: foco (m) y zoom (px por metro)
  let F = [0, 0], Z = 1;
  const X = m => W / 2 + (m - F[0]) * Z, Y = h => CY - (h - F[1]) * Z;
  function pasaje(a, b, alto, col) { // pasaje inclinado de sección "alto" m (vertical)
    c.fillStyle = col; c.beginPath(); c.moveTo(X(a[0]), Y(a[1])); c.lineTo(X(b[0]), Y(b[1])); c.lineTo(X(b[0]), Y(b[1] + alto)); c.lineTo(X(a[0]), Y(a[1] + alto)); c.closePath(); c.fill(); }
  function rect(x, h, w, alto, col) { c.fillStyle = col; c.fillRect(X(x), Y(h + alto), w * Z, alto * Z); }

  function mundo(t, o = {}) {
    // cielo y desierto
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5fa6dc'); g.addColorStop(.6, '#cfe6f2'); g.addColorStop(1, '#f6e2b8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const sx = X(-260), sy = Y(230); const sg = c.createRadialGradient(sx, sy, 5, sx, sy, 60 * Math.max(1, Z * .5)); sg.addColorStop(0, 'rgba(255,250,220,1)'); sg.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = sg; c.fillRect(0, 0, W, H);
    c.fillStyle = '#e8c88a'; c.fillRect(0, Y(0), W, H); c.fillStyle = '#c9a46a'; c.fillRect(0, Y(-4), W, H);
    for (let i = 0; i < 30; i++) { c.fillStyle = 'rgba(120,90,50,.18)'; const x = X(-300 + rnd(i) * 600), y = Y(-6 - rnd(i + 3) * 60); c.fillRect(x, y, 6 * Z, 2 * Z); }
    // la pirámide en corte: hiladas de bloques
    const piedra = o.sepia ? '#d8c08a' : '#dcc596';
    c.fillStyle = piedra; c.beginPath(); c.moveTo(X(-115), Y(0)); c.lineTo(X(-3.5), Y(139)); c.lineTo(X(3.5), Y(139)); c.lineTo(X(115), Y(0)); c.closePath(); c.fill();
    c.save(); c.clip();
    const fila = 1.4, h0 = Math.max(0, Math.floor((F[1] - (H - CY) / Z) / fila) - 1), h1 = Math.min(104, Math.ceil((F[1] + CY / Z) / fila) + 1);
    c.strokeStyle = 'rgba(120,95,60,.45)'; c.lineWidth = Math.max(1, Z * .08);
    for (let r = h0; r < h1; r++) { const y = Y(r * fila); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
      if (Z > 2.5) { const x0 = Math.floor((F[0] - W / 2 / Z) / 2.1) - 1, x1 = Math.ceil((F[0] + W / 2 / Z) / 2.1) + 1;
        for (let k = x0; k < x1; k++) { const xm = k * 2.1 + (r % 2) * 1.05 + (rnd(k * 7 + r) - .5) * .5; c.beginPath(); c.moveTo(X(xm), y); c.lineTo(X(xm), Y((r + 1) * fila)); c.stroke();
          if (rnd(k + r * 3) > .7) { c.fillStyle = 'rgba(0,0,0,.05)'; c.fillRect(X(xm), Y((r + 1) * fila), 2.1 * Z, fila * Z); } } } }
    c.restore();
    // borde exterior escalonado (el revestimiento blanco se lo llevaron hace siglos)
    c.strokeStyle = INK; c.lineWidth = Math.max(2, Z * .25); c.beginPath(); c.moveTo(X(-115), Y(0)); for (let r = 0; r < 99; r++) { c.lineTo(X(-115 + r * 1.4 * 115 / 146), Y(r * 1.4)); c.lineTo(X(-115 + (r + 1) * 1.4 * 115 / 146), Y(r * 1.4)); } c.lineTo(X(-3.5), Y(139)); c.lineTo(X(3.5), Y(139));
    for (let r = 98; r >= 0; r--) { c.lineTo(X(115 - (r + 1) * 1.4 * 115 / 146), Y(r * 1.4)); c.lineTo(X(115 - r * 1.4 * 115 / 146), Y(r * 1.4)); } c.stroke();
    // pasajes
    const hueco = '#3a2a1e', tun = o.tunel ?? 1;
    pasaje(ENT, [8, -30], 1.2, hueco); rect(SUB[0], SUB[1], SUB[2], SUB[3], hueco);
    pasaje(J, G0, 1.2, hueco); pasaje(G0, G1, 8.6, '#4a3626');
    // ménsulas de la Gran Galería (7 hiladas que se cierran hacia arriba)
    if (Z > 1.2) for (let i = 1; i < 7; i++) { c.strokeStyle = 'rgba(220,190,140,.35)'; c.lineWidth = Math.max(1, Z * .1); c.beginPath(); c.moveTo(X(G0[0]), Y(G0[1] + 1.2 * i + 1.6)); c.lineTo(X(G1[0]), Y(G1[1] + 1.2 * i + 1.6)); c.stroke(); }
    c.fillStyle = hueco; c.fillRect(X(G0[0]) - 0, Y(G0[1] + 1.2), -(G0[0] - QUEEN[0] - QUEEN[2]) * Z, 1.2 * Z); rect(...QUEEN, hueco);
    // antecámara y Cámara del Rey (granito rosa)
    rect(-2.5, 42.3, 2.6, 3.8, hueco);
    c.fillStyle = '#b86a5e'; c.fillRect(X(KING[0] - 1), Y(KING[1] + KING[3] + 16), (KING[2] + 2) * Z, (KING[3] + 17) * Z); // bloques de granito alrededor
    rect(...KING, o.rey || '#5a2e28');
    // cámaras de descarga: 5 huecos entre vigas de granito, la última a dos aguas
    for (let i = 0; i < 5; i++) rect(KING[0], KING[1] + KING[3] + 2 + i * 2.8, KING[2], .9, '#3a201c');
    c.fillStyle = '#c9b089'; c.beginPath(); c.moveTo(X(KING[0] - 1), Y(64)); c.lineTo(X(KING[0] + KING[2] / 2), Y(69)); c.lineTo(X(KING[0] + KING[2] + 1), Y(64)); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = Math.max(1, Z * .1); c.stroke();
    // túnel de los ladrones (al-Ma'mun): horizontal desde la cara norte hasta el pasaje, y un rodeo alrededor de los tapones
    if (tun > 0) { const x0 = FACE(MAMUN_H), x1 = lerp(x0, 79, clamp(tun * 1.2)); c.fillStyle = '#4a3020';
      c.beginPath(); c.moveTo(X(x0 + 1), Y(MAMUN_H)); c.lineTo(X(x1), Y(MAMUN_H - .3)); c.lineTo(X(x1), Y(MAMUN_H + 1.6)); c.lineTo(X(x0 + 1), Y(MAMUN_H + 1.8)); c.closePath(); c.fill();
      if (tun > .85) { const k = clamp((tun - .85) / .15); pasaje([79, 6.4], [lerp(79, 66, k), lerp(6.4, 12.6, k)], 1.6, '#4a3020'); } }
    // los tres tapones de granito
    const tp = o.tapones ?? 1; for (let i = 0; i < 3; i++) { const p = lerp(1.2 + i * 1.7, 30 + i * 1.7, 1 - tp); const a = [J[0] - p * .89, J[1] + p * .45 + .02];
      c.save(); c.translate(X(a[0]), Y(a[1])); c.rotate(Math.atan2(17.1, 35)); c.fillStyle = '#c47a6e'; c.fillRect(-1.6 * Z, -1.18 * Z, 1.6 * Z, 1.16 * Z); c.strokeStyle = INK; c.lineWidth = Math.max(1, Z * .12); c.strokeRect(-1.6 * Z, -1.18 * Z, 1.6 * Z, 1.16 * Z);
      c.fillStyle = 'rgba(255,255,255,.25)'; for (let j = 0; j < 6; j++) c.fillRect((-1.4 + rnd(j + i) * 1.2) * Z, (-1 + rnd(j * 3 + i) * .9) * Z, .1 * Z, .1 * Z); c.restore(); }
    // la entrada original (sellada) y el agujero de los ladrones en la cara
    c.fillStyle = INK; c.font = `800 ${Math.max(14, Math.min(40, Z * 1.6))}px Inter`;
  }
  function sarcofago(x, h, sc = 1) { c.fillStyle = '#7a3a34'; c.strokeStyle = INK; c.lineWidth = Math.max(2, Z * .1); c.fillRect(X(x), Y(h + 1.05), 2.3 * Z, 1.05 * Z); c.strokeRect(X(x), Y(h + 1.05), 2.3 * Z, 1.05 * Z);
    c.fillStyle = '#5a2620'; c.fillRect(X(x + .15), Y(h + 1.05), 2 * Z, .15 * Z); }
  // oscuridad con la luz de las antorchas
  function oscuro(luces, a = .9) { c.save(); const g = enCapa(() => { c.fillStyle = `rgba(8,5,4,${a})`; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'destination-out';
      for (const [x, y, r] of luces) { const rg = c.createRadialGradient(x, y, 10, x, y, r); rg.addColorStop(0, 'rgba(0,0,0,1)'); rg.addColorStop(.6, 'rgba(0,0,0,.7)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = rg; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } });
    c.drawImage(oc, 0, 0); for (const [x, y, r] of luces) { const rg = c.createRadialGradient(x, y, 5, x, y, r * .7); rg.addColorStop(0, 'rgba(255,170,70,.25)'); rg.addColorStop(1, 'rgba(255,170,70,0)'); c.fillStyle = rg; c.fillRect(x - r, y - r, r * 2, r * 2); } c.restore(); }
  // persona dentro del corte: pies en (x,h) metros, escala según el zoom
  const gente = (x, h, o) => S.dibujar(c, X(x), Y(h), Z * .0052 * (o.alto || 1), o);
  const sepia = a => { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(255,200,130,${.45 * a})`; c.fillRect(0, 0, W, H); c.restore(); };
  function camara(f, z) { F = f; Z = z; }
  function turistas(t) { // escalones hasta el agujero y la cola de turistas de hoy
    const x0 = FACE(MAMUN_H); c.fillStyle = '#c9a46a'; c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2;
    for (let i = 0; i < 7; i++) { const sx = x0 + .3 + i * 1.3, sh = MAMUN_H - i; c.fillRect(X(sx), Y(sh), 1.4 * Z, (sh) * Z + 2); c.strokeRect(X(sx), Y(sh), 1.4 * Z, (sh) * Z + 2); }
    for (let i = 0; i < 5; i++) { const sx = x0 + 1 + i * 1.3 + ((t * .25) % 1.3), sh = MAMUN_H - Math.floor(i + (t * .25) % 1.3 / 1.3); gente(sx, Math.max(0, sh), { ...TURISTAS[i % 3], t: t + i, anda: (t + i) * .4, dir: -1, mira: -.4 }); } }

  function vacioBrilla(t, v) { // el Gran Vacío: muones cayendo, contorno a rayas, "?" que late
    c.strokeStyle = 'rgba(120,220,255,.75)'; c.lineWidth = 2; for (let i = 0; i < 30; i++) { const f = (t * 1.3 + rnd(i)) % 1, x = X(-20 + rnd(i + 5) * 70) + f * 200, y = -200 + f * (H + 400); c.beginPath(); c.moveTo(x, y); c.lineTo(x - 30, y - 140); c.stroke(); }
    c.save(); c.globalAlpha = v; const g = c.createRadialGradient(X(23), Y(63), 10, X(23), Y(63), 18 * Z); g.addColorStop(0, `rgba(255,210,63,${.45 + .15 * Math.sin(t * 4)})`); g.addColorStop(1, 'rgba(255,210,63,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.setLineDash([16, 10]); c.lineDashOffset = -t * 40; c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.fillStyle = 'rgba(255,210,63,.22)';
    c.beginPath(); c.moveTo(X(VOID[0][0]), Y(VOID[0][1])); c.lineTo(X(VOID[1][0]), Y(VOID[1][1])); c.lineTo(X(VOID[1][0]), Y(VOID[1][1] + 7)); c.lineTo(X(VOID[0][0]), Y(VOID[0][1] + 7)); c.closePath(); c.fill(); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 8; c.font = `900 ${Math.round(120 * (1 + .06 * Math.sin(t * 5)))}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; const qx = X(23), qy = Y(63.5); c.strokeText('?', qx, qy); c.fillText('?', qx, qy); c.textBaseline = 'alphabetic'; c.restore(); }
  // primer plano (el excavador hablando, con la roca de fondo)
  function primerPlano(t, l, o) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a1a12'); g.addColorStop(1, '#4a3020'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let r = 0; r < 14; r++) for (let k = 0; k < 6; k++) { const x = k * 210 + (r % 2) * 105 - 60, y = r * 150; c.fillStyle = o.granito ? `rgba(196,122,110,${.35 + rnd(r * 9 + k) * .2})` : `rgba(210,180,130,${.18 + rnd(r * 9 + k) * .15})`; c.fillRect(x + 4, y + 4, 202, 142); }
    if (o.sarcofago) { c.fillStyle = '#7a3a34'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(560, 1180, 480, 220); c.strokeRect(560, 1180, 480, 220); c.fillStyle = '#4a1e1a'; c.fillRect(580, 1180, 440, 30); }
    const hb = hablaDe(l, t); S.dibujar(c, 360, 1640, 2.1, { ...PJ.DIGGER.ropa, manoD: o.manoD || [80, -200], manoT: [-60, -120], codoD: 1, cara: o.cara, mira: .4, habla: hb, t, propAng: o.propAng ?? -.6 });
    oscuro([[360, 1100, 900], [760, 1000, 520]], .55); }

  const ESC = {
    gancho(t, lt, d, l) { // apertura en frío: el Gran Vacío brillando dentro de la pirámide, texto grande desde el fotograma 0
      if (t < .05) { sfx('golpe', 0, .9); sfx('whoosh', 0, .6); sfx('temblor', .1, .35); sfx('viento', 0, .3, d + 1); }
      const k = clamp(lt / 5); camara([23, 61.5], lerp(11, 12.5, k)); mundo(t, {}); vacioBrilla(t, 1);
      c.fillStyle = 'rgba(20,10,5,.25)'; c.fillRect(0, 0, W, H);
      C.grande(c, W, 430, 'NOBODY HAS ENTERED', 1, 1.03 + .03 * Math.sin(t * 5), '#ffd23f'); C.grande(c, W, 560, 'THIS ROOM ↓', 1, .8, '#ffffff');
      return [T('WHERE', 'GREAT PYRAMID'), T('ROOM', 'SEALED', '#ff9a8a'), T('VISITORS', '0', '#ffd23f')];
    },
    entrada(t, lt, d, l) { // hoy: turistas haciendo cola ante el agujero de los ladrones; la cámara se aleja y enseña el corte
      const k = ease(clamp((lt - 1.2) / Math.max(1, d - 1.6)));
      camara([lerp(FACE(MAMUN_H) + 4, 30, k), lerp(5.5, 55, k)], Math.exp(lerp(Math.log(70), Math.log(4.4), k)));
      if (lt < .05 && t > .2) sfx('viento', t, .2, d);
      mundo(t, {});
      turistas(t);
      const a = 1 - k; if (a > .05) { c.save(); c.globalAlpha = a; c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 6; c.font = '900 52px Inter'; c.textAlign = 'center'; const lx = X(FACE(MAMUN_H) + 1), ly = Y(MAMUN_H + 3.5);
        c.strokeText("ROBBERS' HOLE ↓", lx, ly); c.fillText("ROBBERS' HOLE ↓", lx, ly); c.restore(); }
      if (k > .3) { c.save(); c.globalAlpha = clamp((k - .3) * 3); C.grande(c, W, 420, 'WATCH WHAT THEY MISSED', 1, .8, '#ffd23f'); c.restore(); }
      return [T('YEAR', 'TODAY'), T('WAY IN', "ROBBERS' HOLE", '#ffd23f'), T('GOLD FOUND', '0')];
    },
    tunel(t, lt, d, l) { // AD 820: los hombres del califa cavan hacia dentro
      const k = clamp(lt / d), tun = lerp(.15, .8, k);
      const fx0 = lerp(FACE(MAMUN_H), 79, clamp(tun * 1.2)); camara([fx0 + 2.5, MAMUN_H + 1.2], 120);
      mundo(t, { tunel: tun });
      const fx = lerp(FACE(MAMUN_H), 79, clamp(tun * 1.2));
      const a1 = S.accion('martillar', t, { ritmo: .55, cara: 'esfuerzo' }); if (a1.golpe) sfx('clink', t, .45);
      gente(fx + .9, MAMUN_H, { ...CAVADORES[0], ...a1, t, dir: -1 }); gente(fx + 2.4, MAMUN_H, { ...CAVADORES[1], t, dir: -1, manoD: [60, -200], codoD: 1, propAng: -.2 });
      oscuro([[X(fx + 2.4), Y(MAMUN_H + 1.6), 520]], .8);
      return [T('YEAR', 'AD 820'), T('WAY IN', 'DIGGING', '#ffd23f'), T('GOLD FOUND', '0')];
    },
    excavador(t, lt, d, l) { const a = S.accion('martillar', t, { ritmo: .9 }); if (lt < d * .4 && a.golpe) sfx('clink', t, .4);
      primerPlano(t, l, { cara: lt > d * .4 ? 'cansado' : 'esfuerzo', manoD: lt > d * .4 ? [70, -150] : a.manoD, propAng: lt > d * .4 ? -1.3 : -.6 });
      C.grande(c, W, 420, 'MORE ROCK', clamp((lt - d * .5) * 4), 1, '#ffd23f');
      return [T('YEAR', 'AD 820'), T('WAY IN', 'DIGGING', '#ffd23f'), T('GOLD FOUND', '0')];
    },
    tapones(t, lt, d, l) { // el túnel choca con los tapones de granito y los rodea
      const k = clamp(lt / d), tun = lerp(.8, 1, ease(clamp((k - .35) / .55)));
      camara([lerp(80, 72, ease(k)), lerp(7, 10, ease(k))], 75); mundo(t, { tunel: tun });
      const a1 = S.accion('martillar', t, { ritmo: .5, cara: k > .6 ? 'contento' : 'enfadado' }); if (a1.golpe) sfx('clink', t, .4);
      const px = k < .35 ? 79.6 : lerp(79.6, 67.6, clamp((tun - .85) / .15)), ph = k < .35 ? MAMUN_H - .3 : lerp(6.4, 12.6, clamp((tun - .85) / .15));
      gente(px + .6, ph, { ...CAVADORES[0], ...a1, t, dir: -1 }); gente(px + 2.4, k < .35 ? MAMUN_H - .3 : ph - 1, { ...CAVADORES[1], t, dir: -1, manoD: [60, -200], codoD: 1, propAng: -.2 });
      oscuro([[X(px + 2.2), Y(ph + 2), 520]], .7);
      c.save(); c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 6; c.font = '900 40px Inter'; c.textAlign = 'center'; const gx = X(J[0] - 3.5), gy = Y(J[1] + 4.5); c.strokeText('GRANITE PLUGS', gx, gy); c.fillText('GRANITE PLUGS', gx, gy); c.restore();
      return [T('YEAR', 'AD 820'), T('PLUGS', '3 GRANITE', '#ff9a8a'), T('GOLD FOUND', '0')];
    },
    bob(t, lt, d, l) { // 2560 a. C.: alguien tuvo que soltar los tapones... y Bob estaba debajo
      const tp = lt < 2 ? 0 : clamp((lt - 2) / 1.1) ** 2; // 0 = arriba (en la galería), 1 = abajo
      const pc = lerp(31, 3, ease(clamp((lt - 1.9) / 1.3))); camara([J[0] - pc * .89 - 1, J[1] + pc * .45 + 1.5], 80);
      mundo(t, { tunel: 0, tapones: tp, sepia: true });
      const aplastado = tp >= 1;
      if (Math.abs(lt - 1.95) < .02) sfx('golpe', t, .6); if (Math.abs(lt - 2.2) < .02) sfx('derrumbe', t, .8, 1.6); if (Math.abs(lt - 3.1) < .02) { sfx('golpe', t, 1); sfx('temblor', t, .6); }
      // el obrero que quita la cuña (arriba) y Bob, tan tranquilo, en el pasaje
      gente(J[0] - 33.5 * .89, J[1] + 33.5 * .45, { ...OBRERO, ...S.accion('martillar', t, { ritmo: .6 }), t, dir: 1 });
      const bx = 74.2, bh = J[1] + (J[0] - bx) * .489;
      if (!aplastado) gente(bx, bh, { ...BOB, t, dir: -1, cara: lt > 2.4 ? 'miedo' : 'feliz', manoD: lt > 2.4 ? [50, -260] : [60, -120], codoD: lt > 2.4 ? -1 : 1, mira: -.5 });
      else { c.save(); c.translate(X(bx), Y(bh)); c.rotate(-Math.atan2(17.1, 35)); S.aplastado(c, 0, 0, Z * .004, BOB); c.restore();
        const gk = clamp((lt - 3.5) / 2.4); if (lt > 3.5) S.fantasma(c, X(bx), Y(bh), Z * .006, gk, t); if (Math.abs(lt - 3.6) < .02) sfx('campana', t, .25); }
      oscuro([[X(bx), Y(bh + 1), 520], [X(J[0] - 33 * .89), Y(J[1] + 33 * .45 + 1), 480]], .6); sepia(1);
      if (lt < .35) { c.fillStyle = `rgba(255,255,255,${1 - lt / .35})`; c.fillRect(0, 0, W, H); }
      C.grande(c, W, 420, aplastado && t > lerp(l.inicio, l.fin, .78) ? 'BOB, YOU IDIOT.' : aplastado ? 'NOT BOB.' : '◀◀ 2560 BC', 1, 1, aplastado && t > lerp(l.inicio, l.fin, .78) ? '#ff9a8a' : aplastado ? '#ffffff' : '#ffd23f');
      return [T('YEAR', '~2560 BC'), T('PLUGS', tp >= 1 ? 'SEALED' : tp > 0 ? 'SLIDING' : 'READY', tp >= 1 ? '#ff9a8a' : '#fff'), T('BOB', aplastado ? 'FLAT' : 'FINE', aplastado ? '#c9c4ff' : '#9dff9d')];
    },
    galeria(t, lt, d, l) { // subiendo por la Gran Galería con una antorcha
      const k = ease(clamp(lt / d)); const p = [lerp(G0[0] - 2, G1[0] + 3, k), lerp(G0[1] + 1, G1[1] - .5, k) + 0];
      camara([p[0] - 1.5, p[1] + 3.6], 55); mundo(t, {});
      if (lt < .05) sfx('viento', ini(l), .3, d);
      gente(p[0], G0[1] + (G0[0] - p[0]) * .4976, { alto: 1.5, ...CAVADORES[1], t, dir: -1, anda: t * .9, manoD: [60, -210], codoD: 1, propAng: -.15, cara: 'sorpresa', mira: -.3 });
      oscuro([[X(p[0]), Y(p[1] + 2.2), 700]], .8);
      // cota de altura
      const gx0 = p[0] - 5, gb = G0[1] + (G0[0] - gx0) * .4976, gx = X(gx0), y0 = Y(gb), y1 = Y(gb + 8.6); c.strokeStyle = '#ffd23f'; c.lineWidth = 5; c.beginPath(); c.moveTo(gx, y0); c.lineTo(gx, y1); c.stroke();
      c.save(); c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 6; c.font = '900 48px Inter'; c.textAlign = 'center'; c.strokeText('~29 FT', gx, (y0 + y1) / 2); c.fillText('~29 FT', gx, (y0 + y1) / 2); c.restore();
      C.grande(c, W, 420, 'THE GRAND GALLERY', clamp(lt * 3), .8, '#ffd23f');
      return [T('YEAR', 'AD 820'), T('GALLERY', '~154 FT LONG'), T('GOLD FOUND', '0')];
    },
    camara(t, lt, d, l) { // la Cámara del Rey: granito y una caja vacía
      const k = ease(clamp(lt / d)); camara([lerp(-3.5, -6, k), lerp(45.6, 45.8, k)], lerp(90, 130, k)); mundo(t, {});
      sarcofago(-9.3, 43);
      gente(-3.6, 43, { ...CAVADORES[1], t, dir: -1, manoD: [60, -210], codoD: 1, propAng: -.15, cara: 'sorpresa', mira: -.5 });
      oscuro([[X(-3.6), Y(45), 700]], .7);
      if (lt > d * .75) { c.save(); c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 6; c.font = '900 56px Inter'; c.textAlign = 'center'; const sx = X(-8.15), sy = Y(44.6); c.strokeText('EMPTY', sx, sy); c.fillText('EMPTY', sx, sy); c.restore(); }
      C.grande(c, W, 420, "THE KING'S CHAMBER", clamp(lt * 3), .8, '#ffb3a8');
      return [T('YEAR', 'AD 820'), T('GRANITE', '~500 MI AWAY'), T('GOLD FOUND', '0')];
    },
    decepcion(t, lt, d, l) { primerPlano(t, l, { cara: 'triste', granito: true, sarcofago: true, manoD: [90, -120], propAng: -1.5 });
      C.grande(c, W, 420, 'THAT’S IT?', clamp(lt * 4), 1, '#ffd23f');
      return [T('YEAR', 'AD 820'), T('TREASURE', 'NONE', '#ff9a8a'), T('GOLD FOUND', '0')];
    },
    grafiti(t, lt, d, l) { // 1837: dentro de las cámaras de descarga aparecen los nombres de las cuadrillas, en pintura roja
      const k = ease(clamp(lt / d)); camara([-6.2, lerp(47, 57, k)], 60); mundo(t, {});
      // pintura roja sobre los bloques de la cámara de descarga
      const gy = KING[1] + KING[3] + 2 + 3 * 2.8; rect(KING[0], gy, KING[2], .9, '#3a201c');
      c.save(); c.globalAlpha = clamp((lt - .6) * 2); c.strokeStyle = '#c8282d'; c.lineWidth = 5; const bx = X(-8.6), by = Y(gy + 2.4);
      c.beginPath(); c.roundRect(bx, by - 60, 300, 110, 50); c.stroke(); for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(bx + 40 + i * 45, by - 5 + Math.sin(i) * 10, 12, 0, 5); c.stroke(); }
      c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 6; c.font = '900 50px Inter'; c.textAlign = 'center'; c.strokeText('“FRIENDS OF KHUFU”', W / 2, by + 140); c.fillText('“FRIENDS OF KHUFU”', W / 2, by + 140); c.restore();
      oscuro([[W / 2, by, 700]], .55);
      return [T('YEAR', 'AD 1837'), T('FOUND', 'GANG NAMES', '#ff9a8a'), T('GOLD FOUND', '0')];
    },
    vacio(t, lt, d, l) { // 2017: muones del espacio atraviesan la pirámide y dibujan un hueco enorme
      const k = ease(clamp(lt / d)); camara([lerp(14, 22, k), lerp(46, 52, k)], lerp(7, 9, k)); mundo(t, {});
      if (lt < .05) sfx('escribe', ini(l) + .4, .25, 2);
      c.strokeStyle = 'rgba(120,220,255,.75)'; c.lineWidth = 2; for (let i = 0; i < 26; i++) { const f = (t * 1.3 + rnd(i)) % 1, x = X(-20 + rnd(i + 5) * 70) + f * 200, y = -200 + f * (H + 400); c.beginPath(); c.moveTo(x, y); c.lineTo(x - 30, y - 140); c.stroke(); }
      gente(0, QUEEN[1], { ...CIENTIFICA, t, dir: 1, manoD: [60, -150], codoD: 1, cara: lt > d * .5 ? 'sorpresa' : 'neutral', mira: .5 });
      c.fillStyle = '#2a2f3a'; c.fillRect(X(1.2), Y(QUEEN[1] + 1), 1.4 * Z, 1 * Z); c.fillStyle = (t * 3 % 1) > .5 ? '#7aff9a' : '#2a6a3a'; c.fillRect(X(1.5), Y(QUEEN[1] + .8), .3 * Z, .3 * Z);
      const v = clamp((lt - d * .3) * 1.5); if (v > 0) { c.save(); c.globalAlpha = v; c.setLineDash([16, 10]); c.lineDashOffset = -t * 40; c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.fillStyle = 'rgba(255,210,63,.18)';
        c.beginPath(); c.moveTo(X(VOID[0][0]), Y(VOID[0][1])); c.lineTo(X(VOID[1][0]), Y(VOID[1][1])); c.lineTo(X(VOID[1][0]), Y(VOID[1][1] + 7)); c.lineTo(X(VOID[0][0]), Y(VOID[0][1] + 7)); c.closePath(); c.fill(); c.stroke(); c.setLineDash([]);
        c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 8; c.font = '900 120px Inter'; c.textAlign = 'center'; const qx = X(23), qy = Y(66); c.strokeText('?', qx, qy); c.fillText('?', qx, qy); c.restore(); }
      C.grande(c, W, 420, lt > d * .55 && TL.lineas[0].escena === 'gancho' ? '~6,000,000 TONS' : 'THE BIG VOID', v, .9, '#ffd23f');
      return [T('YEAR', 'AD 2017'), T('VOID', '≥ ~100 FT', '#ffd23f'), T('GOLD FOUND', '0')];
    },
    final(t, lt, d, l) { // vuelta a la entrada de los ladrones, hoy
      const k = ease(clamp(lt / d)); camara([lerp(22, FACE(MAMUN_H) + 4, k), lerp(52, 5.5, k)], Math.exp(lerp(Math.log(9), Math.log(70), k))); mundo(t, {});
      turistas(t);
      return [T('YEAR', 'TODAY'), T('WAY IN', "ROBBERS' HOLE", '#ffd23f'), T('GOLD FOUND', '0')];
    },
  };

  function vuelta(t, k, l, lt, d, v0) { const tf = t - TL.total; const campos = (ESC[TL.lineas[0].escena] || ESC.entrada)(tf, 0, 1, TL.lineas[0]);
    const a = ease(clamp(k / .6)); if (a < 1) { enCapa(() => (ESC[l.escena] || ESC.final)(t, lt, d, l)); c.globalAlpha = 1 - a; c.drawImage(oc, 0, 0); c.globalAlpha = 1; } return campos; }

  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    const L = TL.lineas; let i = 0;
    for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const v0 = L[L.length - 1].fin + .35;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.entrada)(t, lt, d, l);
    if (i > 0 && L[i - 1].escena !== l.escena && lt < .15) { c.fillStyle = `rgba(255,255,255,${.6 * (1 - lt / .15)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .5); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    const q = PJ[l.quien];
    if (q) C.etiqueta(c, W, H, q.nombre, q.color, clamp((t - l.inicio + .1) * 5) * clamp((l.fin + .2 - t) * 5));
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, q ? q.color : null);
  };
  window.__ready = true;
})();
