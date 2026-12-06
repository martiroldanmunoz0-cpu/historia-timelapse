// Prueba 2: Notre-Dame, 1163 → 2024. Escenas ambientadas por época (ropa, casas, luz, objetos y sonidos de cada momento).
// escenas: hoy | rebobinar | obra | completo | revolucion | olvido | hugo | fuego | final  (+ bucle al primer fotograma)
(function () {
  const W = 1080, H = 1920, S = Stickman, P = Paris, C = Capa;
  const cv = document.getElementById('c'), c0 = cv.getContext('2d'); let c = c0;
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const octx = oc.getContext('2d');
  const enCapa = fn => { const prev = c; c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); const r = fn(); c = prev; return r; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const INK = '#1d1b26', B = 1200, CX = 540, RIO0 = B + 30, RIO1 = B + 150, SUELO = B + 150;

  // ---------- reparto NUEVO de este vídeo, vestido de su época ----------
  const PJ = {
    MASON: { nombre: 'MASON · 1163', color: '#e0b47a', ropa: S.nuevo({ cuerpo: '#7d6a4a', cuello: '#5e4f36', cinto: '#3d2a1a', cofia: '#efe8da', manchas: true, prop: 'martillo' }) },
    BISHOP: { nombre: 'BISHOP · 1163', color: '#f2ede0', ropa: S.nuevo({ cuerpo: '#f4efe2', cuello: '#d9b44a', franja: '#d9b44a', mitra: '#f4efe2', pelo: 'calvo', prop: 'baculo', propAng: 0 }) },
    CITIZEN: { nombre: 'CITIZEN · 1793', color: '#ff9a8a', ropa: S.nuevo({ cuerpo: '#2a4a9b', cuello: '#f4efe2', cinto: '#c8282d', frigio: '#c8282d', pelo: 'mono', colorPelo: '#5a3320', prop: 'antorcha', propAng: -.1 }) },
    FIREFIGHTER: { nombre: 'FIREFIGHTER · 2019', color: '#ffd35a', ropa: S.nuevo({ cuerpo: '#1f2a44', cuello: '#d9c23a', cinto: '#d9c23a', bombero: true, pantalon: true, prop: 'manguera', propAng: -.5 }) },
  };
  // extras de cada época (también nuevos)
  const OBREROS = [S.nuevo({ cuerpo: '#8a5a3a', cuello: '#6b4428', cofia: '#efe8da', cinto: '#3d2a1a' }), S.nuevo({ cuerpo: '#5a6a4a', cuello: '#46533a', capucha: '#6b5a3a', pelo: 'despeinado' }),
    S.nuevo({ cuerpo: '#6a5a7a', cuello: '#544660', cofia: '#e8dcc8', barba: '#6b4a2b' }), S.nuevo({ cuerpo: '#9a7a4a', cuello: '#7a5f36', pelo: 'corto', cinta: '#8a2a22' })];
  const MEDIEVALES = [S.nuevo({ cuerpo: '#3a5a9b', cuello: '#2c4677', pelo: 'mono', colorPelo: '#c98b3c', cofia: '#f2ece0' }), S.nuevo({ cuerpo: '#9b2a22', cuello: '#7a1f18', pelo: 'corto' }),
    S.nuevo({ cuerpo: '#4a6a3a', cuello: '#38522c', capucha: '#3a5230', pelo: 'lado' }), S.nuevo({ cuerpo: '#c9a24a', cuello: '#a3822f', pelo: 'despeinado', colorPelo: '#7a4a20' })];
  const TURBA = [S.nuevo({ cuerpo: '#4a3a2a', cuello: '#f4efe2', frigio: '#c8282d', pelo: 'corto', prop: 'antorcha' }), S.nuevo({ cuerpo: '#f4efe2', cuello: '#2a4a9b', frigio: '#c8282d', pelo: 'despeinado', prop: 'bandera' }),
    S.nuevo({ cuerpo: '#5a4a6a', cuello: '#c8282d', frigio: '#c8282d', barba: '#3a2a1a', prop: 'antorcha' }), S.nuevo({ cuerpo: '#7a3a2a', cuello: '#f4efe2', frigio: '#c8282d', pelo: 'mono', prop: 'antorcha' })];
  const TURISTAS = [S.nuevo({ cuerpo: '#4f8ac9', cuello: '#3a6a9c', pelo: 'lado', pantalon: true, gorro: '#e0b040' }), S.nuevo({ cuerpo: '#e07a9a', cuello: '#b85c78', pelo: 'mono', colorPelo: '#3b2a1e', pantalon: true }),
    S.nuevo({ cuerpo: '#6fbf73', cuello: '#4f9a53', pelo: 'corto', colorPelo: '#c98b3c', gafas: true, pantalon: true }), S.nuevo({ cuerpo: '#f0e6d2', cuello: '#c9bfa8', pelo: 'calvo', pantalon: true })];
  const LECTOR = S.nuevo({ cuerpo: '#2a2a3a', cuello: '#f4efe2', chistera: true, pelo: 'corto', pantalon: true });
  const EXCAVADOR = S.nuevo({ cuerpo: '#d97a2a', cuello: '#b8601a', gorro: '#f2c230', pelo: 'corto', pantalon: true, barba: '#5a3a20' });

  let TL = null; const SFX = [], vistos = new Set();
  window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k) || t < 0) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  window.setTimeline = tl => { TL = tl; };
  const hablaDe = (l, t) => { if (!l || !l.env || t < l.inicio || t > l.fin) return 0; const j = Math.floor((t - l.inicio) * 30); return l.env[Math.min(j, l.env.length - 1)] || 0; };
  const primera = esc => TL.lineas.find(l => l.escena === esc), ultima = esc => [...TL.lineas].reverse().find(l => l.escena === esc);
  const ini = l => l.inicio - (l.pausa_antes || 0) - .05;
  const cam = (z, fx, fy) => { c.translate(fx, fy); c.scale(z, z); c.translate(-fx, -fy); };
  const T = (k, v, color) => ({ k, v, color });

  // ---------- un "mundo" por época: cielo + ciudad + catedral + Sena + suelo + vida ----------
  function mundo(era, t, nd, o = {}) {
    const op = { noche: o.noche, tarde: o.tarde, gris: o.gris, humo: era === 'medieval', bandera: o.banderas };
    P.cielo(c, W, H, t, { noche: o.noche, tarde: o.tarde, gris: o.gris });
    P.ciudad(c, W, B, era === 'moderna' ? 'moderna' : era === 'medieval' ? 'medieval' : 'xviii', t, op);
    const r = P.notreDame(c, CX, B, 1, { t, luz: o.noche ? 'noche' : o.tarde && nd.fuego ? 'fuego' : 'dia', ...nd });
    if (nd.grua) P.grua(c, CX + 120, r.topVis + 6, .9, t);
    P.sena(c, W, RIO0, RIO1, t, { era, noche: o.noche, tarde: o.tarde, gris: o.gris });
    if (era === 'medieval') { P.barcaza(c, ((t * 28) % 1500) - 250, RIO0 + 70, .75, t, 3); P.barcaza(c, 1250 - ((t * 18 + 600) % 1500), RIO0 + 95, .6, t + 2, 2); }
    if (era === 'moderna' && !o.tarde) P.bateau(c, ((t * 35) % 1700) - 300, RIO0 + 85, .85, t);
    P.suelo(c, W, H, SUELO, era === 'medieval' ? 'medieval' : era === 'moderna' ? 'moderna' : 'xviii', t, { noche: o.noche, tarde: o.tarde, gris: o.gris, mojado: o.lluvia });
    if (era === 'moderna') { P.platano(c, 60, SUELO + 260, 1.15, false); P.platano(c, 1030, SUELO + 250, 1.05, false); P.farolaParis(c, 190, SUELO + 260, 1.1, o.tarde); P.farolaParis(c, 900, SUELO + 260, 1.1, o.tarde); }
    if (era === 'xviii' || era === 'xix') { P.farolaParis(c, 140, SUELO + 240, 1, o.noche); }
    return r;
  }
  const eraDe = año => año >= 1860 ? 'moderna' : año >= 1600 ? 'xviii' : 'medieval';
  // estado de la catedral en cualquier año (para el rebobinado y el avance rápido)
  function estado(año) {
    const e = { cabezas: 28, aguja: 'viollet', edad: 0 };
    if (año < 1859) e.aguja = año < 1786 ? 'medieval' : null;
    if (año < 1345) { e.obra = clamp((año - 1163) / (1260 - 1163)); e.andamio = 'madera'; e.grua = e.obra < .98; e.aguja = e.obra > .97 ? 'medieval' : null; e.agujaAlto = clamp((año - 1250) / 40); }
    if (año >= 1793 && año < 1850) { e.cabezas = 0; e.edad = clamp((año - 1793) / 40); }
    if (año >= 1844 && año < 1865) { e.andamio = 'todo'; e.edad = lerp(1, .15, clamp((año - 1844) / 20)); e.cabezas = año > 1855 ? 28 : 0; e.agujaAlto = clamp((año - 1857) / 3); }
    if (año >= 2019 && año < 2024.5) { e.andamio = 'todo'; e.andamioMetal = true; e.aguja = año < 2019.3 || año > 2023 ? 'viollet' : null; e.agujaAlto = año > 2023 ? clamp((año - 2023) / .8) : 1; }
    return e;
  }

  // ---------- escenas ----------
  const ESC = {
    hoy(t, lt) { // 2024: reabierta, turistas, bateau-mouche, plátanos
      c.save(); cam(1 + lt * .02, CX, 900);
      mundo('moderna', t, { aguja: 'viollet', cabezas: 28, vidrierasBrillan: true, puertasAbiertas: true });
      TURISTAS.forEach((p, i) => { const x = [180, 420, 680, 900][i] + Math.sin(t * .4 + i) * 25; S.dibujar(c, x, SUELO + 330 + (i % 2) * 40, .62,
        { ...p, ...(i === 1 ? S.accion('señalar', t) : i === 3 ? { manoD: [60, -200], manoT: [30, -195], codoD: 1, codoT: 1, cara: 'contento' } : S.accion('andar', t + i)), t: t + i, dir: i % 2 ? 1 : -1, cara: i === 1 ? 'sorpresa' : 'contento', mira: -.3 }); });
      c.restore();
      C.grande(c, W, 420, 'IT SURVIVED WORSE', clamp((lt - .35) * 4), 1 + .15 * Math.max(0, 1 - (lt - .35) * 5));
      return [T('YEAR', 'AD 2024'), T('STATUS', 'OPEN', '#9dff9d'), T("KINGS' HEADS", '28')];
    },
    rebobinar(t, lt, d, l) {
      if (lt < .05) { sfx('rebobina', ini(l), .9); sfx('rebobina', ini(l) + 1.5, .7); }
      const fase = d * .5, k = clamp(lt / fase), k2 = clamp((lt - fase) / (d - fase));
      if (k < 1) { // 2024 → 1163, con mucho tiempo en la obra (andamios y vigas)
        const año = k < .15 ? lerp(2024, 2019, k / .15) : k < .35 ? lerp(2019, 1793, (k - .15) / .2) : k < .5 ? lerp(1793, 1345, (k - .35) / .15) : lerp(1345, 1163, (k - .5) / .5);
        const e = estado(año), fuego = año > 2018.6 && año < 2019.4 ? 1 : 0;
        mundo(eraDe(año), t, { ...e, fuego, agujaCae: 0 }, { tarde: fuego });
        c.fillStyle = 'rgba(0,0,0,.16)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2);
        c.fillStyle = `rgba(255,255,255,${.07 + .05 * Math.sin(t * 40)})`; c.fillRect(0, 0, W, H);
        C.grande(c, W, 420, '◀◀ REWIND', 1, 1 + .05 * Math.sin(t * 20), '#ffffff');
        return [T('YEAR', 'AD ' + Math.round(año)), T('STATUS', año > 1345 ? 'STANDING' : 'BUILDING'), T("KINGS' HEADS", String(e.cabezas))];
      }
      // 1163: isla embarrada, primeros cimientos, andamios de madera, barcas con piedra, mercado y gallinas
      if (k2 < .05) { sfx('rio', t, .35, d - fase + 1); sfx('gallina', t + .8, .5); sfx('clink', t + .4, .4); }
      const obra = lerp(.02, .14, ease(k2));
      mundo('medieval', t, { obra, andamio: 'madera', grua: true, cabezas: 28 });
      OBREROS.forEach((p, i) => S.dibujar(c, 140 + i * 260, SUELO + 140 + (i % 2) * 30, .5, { ...p, ...S.accion(i % 2 ? 'cargar' : 'martillar', t + i * .3), t, dir: i % 2 ? -1 : 1 }));
      P.puesto(c, 880, SUELO + 420, 1.1, t); P.gallina(c, 260, SUELO + 470, 1.3, t); P.gallina(c, 330, SUELO + 500, 1.1, t + 1.1);
      C.grande(c, W, 420, 'AD 1163', clamp(k2 * 5) * clamp((.7 - k2) * 5), 1, '#ffd23f');
      return [T('YEAR', 'AD 1163'), T('STATUS', 'BUILDING'), T('BUILT', Math.round(obra * 100) + '%')];
    },
    obra(t, lt, d, l) {
      const l0 = primera('obra'), tt = t - ini(l0), dur = ultima('obra').fin - ini(l0);
      const obra = lerp(.22, .5, clamp(tt / dur)), año = Math.round(lerp(1170, 1200, clamp(tt / dur)));
      if (lt < .05 && l === l0) sfx('rio', ini(l0), .3, dur + .5);
      const r = mundo('medieval', t, { obra, andamio: 'madera', grua: true, cabezas: 28 });
      // obreros diminutos en el andamio
      for (let i = 0; i < 5; i++) S.dibujar(c, r.x0 + 40 + i * 120, r.topVis + 90 + (i % 2) * 56, .2, { ...OBREROS[i % 4], ...S.accion(i % 2 ? 'cargar' : 'martillar', t + i), t, dir: i % 2 ? 1 : -1 });
      P.puesto(c, 900, SUELO + 250, .9, t); P.gallina(c, 760, SUELO + 300, 1, t + .5);
      // el cantero: tallando una gárgola, cansado
      const s = 2.1, ox = 250, bx = ox + 92 * s;
      const gx = 560, gy = 1700; S.PROPS.bloque(c, gx, gy - 45, 0, 200, 90); // gárgola a medio tallar
      c.fillStyle = '#d9cfb8'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(gx - 70, gy - 90); c.quadraticCurveTo(gx - 40, gy - 190, gx + 30, gy - 170); c.lineTo(gx + 95, gy - 150); c.lineTo(gx + 60, gy - 125); c.lineTo(gx + 90, gy - 110); c.lineTo(gx + 20, gy - 100); c.lineTo(gx + 40, gy - 90); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = INK; c.beginPath(); c.arc(gx + 20, gy - 150, 7, 0, 7); c.fill(); c.beginPath(); c.moveTo(gx - 20, gy - 175); c.lineTo(gx - 40, gy - 215); c.lineTo(gx, gy - 180); c.fill();
      const hablaO = l.quien === 'MASON' ? hablaDe(l, t) : 0, hablaA = l.quien === 'BISHOP' ? hablaDe(l, t) : 0;
      let po;
      if (l.quien === 'MASON') po = lt < d * .5 ? S.accion('martillar', lt, { ritmo: .55, cara: 'cansado' }) : S.accion('limpiarSudor', (lt - d * .5) * 1.6 / (d * .5));
      else po = lt < .6 ? { ...S.accion('sorpresa', lt), mira: .8 } : { ...S.accion('remangarse', lt - .6), mira: .6 };
      if (po.golpe) sfx('clink', t, .7);
      if (l.quien === 'MASON' && lt < d * .5) { const Pp = .55, n = Math.floor(lt / Pp); for (let g = 1; g <= n; g++) { const dt = lt - g * Pp; if (dt > .6) continue;
        for (let i = 0; i < 8; i++) { c.globalAlpha = 1 - dt / .6; c.fillStyle = i % 3 ? '#efe7d6' : '#b9ad95'; c.fillRect(560 + (rnd(g * 9 + i) - .5) * 480 * dt, 1560 + (-260 - rnd(g + i * 3) * 360) * dt + 1400 * dt * dt, 9, 7); } c.globalAlpha = 1; } }
      S.dibujar(c, ox, 1640, s, { ...PJ.MASON.ropa, ...po, habla: hablaO, t, dir: 1 });
      if (l.quien === 'BISHOP') { const ax = lerp(1300, 860, clamp(lt / .6));
        const pb = lt < .6 ? S.accion('andar', t) : { manoD: [60, -300], codoD: 1, cara: 'enfadado', cabeza: -.15, mira: -.2, inclina: -.06 };
        S.dibujar(c, ax, 1680, s * .95, { ...PJ.BISHOP.ropa, ...pb, prop: null, propT: 'baculo', manoT: [-40, -110], habla: hablaA, t, dir: -1 });
        if (lt > .7) C.grande(c, W, 420, 'HIGHER!', clamp((lt - .7) * 5), 1, '#ffd23f'); }
      return [T('YEAR', 'AD ' + año), T('STATUS', 'BUILDING'), T('BUILT', Math.round(obra * 100) + '%')];
    },
    completo(t, lt, d, l) { // 1345: terminada; campanas, estandartes, gente de fiesta; "68 m"; "the forest"
      if (lt < .05) { for (let i = 0; i < 4; i++) sfx('campana', ini(l) + .15 + i * 1.3, .55); sfx('publico', ini(l) + .3, .45, d); }
      const kz = ease(clamp((lt / d - .62) / .2));
      c.save(); cam(lerp(1, 1.6, kz), CX, 640);
      mundo('medieval', t, { aguja: 'medieval', cabezas: 28, bosque: kz, vidrierasBrillan: true });
      // estandartes con flor de lis en las torres
      for (const bx of [CX - 190, CX + 190]) { c.fillStyle = '#5a3d26'; c.fillRect(bx, 400, 5, 90); c.fillStyle = '#2a4a9b'; c.beginPath(); c.moveTo(bx + 5, 404); c.lineTo(bx + 60 + Math.sin(t * 5) * 4, 414); c.lineTo(bx + 5, 444); c.fill(); c.fillStyle = '#d9b44a'; c.beginPath(); c.arc(bx + 24, 422, 6, 0, 7); c.fill(); }
      MEDIEVALES.forEach((p, i) => S.dibujar(c, 150 + i * 250, SUELO + 260 + (i % 2) * 40, .7, { ...p, ...S.accion('celebrar', t + i * .2), t, dir: i % 2 ? -1 : 1 }));
      P.gallina(c, 520, SUELO + 420, 1.2, t);
      // cota de altura: 68 m
      const ka = clamp((lt / d - .3) * 6) * clamp((.62 - lt / d) * 8);
      if (ka > 0) { c.save(); c.globalAlpha = ka; c.strokeStyle = '#ffd23f'; c.lineWidth = 5; const x = CX + 300; c.beginPath(); c.moveTo(x, B); c.lineTo(x, B - 720); c.moveTo(x - 16, B); c.lineTo(x + 16, B); c.moveTo(x - 16, B - 720); c.lineTo(x + 16, B - 720); c.stroke(); c.restore(); }
      c.restore();
      const ach = lt / d < .3 ? 'AD 1345: DONE' : lt / d < .62 ? '~68 m TOWERS' : '"THE FOREST"';
      C.grande(c, W, 420, ach, 1, 1, lt / d < .62 ? '#ffd23f' : '#e8b070');
      return [T('YEAR', 'AD 1345'), T('STATUS', 'COMPLETE', '#9dff9d'), lt / d < .62 ? T('TOWERS', '~68 m', '#e8c15a') : T('ROOF', 'OAK', '#e8b070')];
    },
    revolucion(t, lt, d, l) { // 1793, de noche: antorchas, gorros frigios, banderas; caen 28 cabezas de piedra
      const l0 = primera('revolucion'), tt = t - ini(l0), dur = ultima('revolucion').fin - ini(l0) + .3;
      if (lt < .05 && l === l0) { sfx('gritos', ini(l0) + .2, .5, 3); sfx('fuego', ini(l0), .12, dur); }
      const kc = clamp(tt / (dur * .8)), cab = Math.round(28 * (1 - kc));
      for (let i = 0; i < 28; i++) { const tc = ini(l0) + (i + .5) / 28 * dur * .8; if (Math.abs(t - tc - .5) < .02) sfx('golpe', tc + .5, .35); }
      const cerca = l.quien !== 'CITIZEN';
      c.save(); if (cerca) cam(lerp(1, 3.2, ease(clamp(lt / 1.2))), CX, B - 238);
      mundo('xviii', t, { aguja: null, cabezas: cab, antorchas: true }, { noche: true, banderas: true });
      if (cerca) { // cuerdas y cabezas que caen
        for (let i = 0; i < 28; i++) { if (i >= cab) { const tc = ini(l0) + (28 - 1 - i + .5) / 28 * dur * .8, dt = t - tc; if (dt < 0 || dt > 1.4) continue;
          const sx = P.notreDame.length ? (CX - 280 + (12 + i * 19.6)) : 0, y = B - 244 + 380 * dt * dt * 2.2; if (y > SUELO + 10) continue;
          c.fillStyle = '#c9bfa8'; c.beginPath(); c.arc(sx + dt * 30, y, 6, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 1.5; c.stroke(); c.fillStyle = '#d9b44a'; c.fillRect(sx + dt * 30 - 5, y - 9, 10, 4); }
          else if (i < cab && i >= cab - 3) { c.strokeStyle = '#b39a6a'; c.lineWidth = 2; c.beginPath(); c.moveTo(CX - 280 + 12 + i * 19.6, B - 250); c.quadraticCurveTo(CX - 200 + i * 10, B - 80, CX - 120 + i * 12, SUELO + 60); c.stroke(); } }
        TURBA.forEach((p, i) => S.dibujar(c, 300 + i * 160, SUELO + 40 + (i % 2) * 20, .3, { ...p, ...S.accion(i % 2 ? 'celebrar' : 'señalar', t + i * .3, { enfadado: true }), t, dir: i % 2 ? -1 : 1, cara: 'enfadado' }));
      } else {
        TURBA.forEach((p, i) => S.dibujar(c, 560 + i * 140, SUELO + 200 + (i % 2) * 40, .65, { ...p, manoD: [70, -230], codoD: 1, cara: 'enfadado', t: t + i, dir: -1, salto: Math.abs(Math.sin(t * 4 + i)) * 10 }));
      }
      c.restore();
      if (!cerca) { // la ciudadana: furiosa… y luego confundida
        const hb = hablaDe(l, t), duda = lt > d * .5;
        S.dibujar(c, 330, 1700, 2.2, { ...PJ.CITIZEN.ropa, manoD: duda ? [40, -150] : [70, -250], codoD: 1, manoT: duda ? [-20, -215] : [-60, -120], codoT: duda ? 1 : -1, cara: duda ? 'sorpresa' : 'enfadado', cabeza: duda ? .12 : -.05, mira: duda ? .5 : 0, habla: hb, t, dir: 1 });
        if (duda) C.grande(c, W, 420, '?', 1, 1 + .1 * Math.sin(t * 6), '#ffffff');
      } else C.grande(c, W, 420, '28 STONE KINGS', clamp(lt * 4), 1, '#ff8a7a');
      return [T('YEAR', 'AD 1793'), T('STATUS', 'REVOLUTION', '#ff8a7a'), T("KINGS' HEADS", String(cab), cab ? '#fff' : '#ff8a7a')];
    },
    olvido(t, lt, d, l) { // "Wrong kings" (reyes de Judá) → décadas de abandono: lluvia, cuervos, hierbas
      if (lt < .05) { sfx('lluvia', ini(l) + d * .4, .45, d * .6 + .5); sfx('cuervo', ini(l) + d * .55, .5); sfx('cuervo', ini(l) + d * .8, .4); }
      const kA = lt / d < .42, kd = clamp((lt / d - .42) / .58), año = Math.round(lerp(1793, 1830, kd));
      c.save(); cam(kA ? 3.2 : lerp(3.2, 1, ease(clamp(kd * 2.5))), CX, B - 238);
      mundo('xviii', t, { aguja: null, cabezas: 0, edad: kA ? 0 : kd }, { gris: kA ? 0 : .3 + .5 * kd, lluvia: !kA });
      if (!kA) { P.lluvia(c, W, H, t, clamp(kd * 3)); for (let i = 0; i < 4; i++) P.cuervo(c, CX - 240 + i * 150, B - 250, .9, t + i); P.cuervo(c, 300, SUELO + 260, 1.6, t); P.cuervo(c, 760, SUELO + 300, 1.4, t + 2); }
      c.restore();
      if (kA) { C.grande(c, W, 400, 'KINGS OF JUDAH', clamp(lt * 4), 1, '#ffd23f'); C.grande(c, W, 540, 'NOT FRANCE', clamp((lt - .6) * 4), .7, '#ff8a7a'); }
      return [T('YEAR', 'AD ' + (kA ? 1793 : año)), T('STATUS', kA ? 'WRONG KINGS' : 'ROTTING', '#ff8a7a'), T('SPIRE', 'NONE', '#ff8a7a')];
    },
    hugo(t, lt, d, l) { // 1831: un lector con chistera y la novela → restauración 1844-1864 con andamios de madera y aguja nueva
      const k = clamp((lt / d - .35) / .65), año = lt / d < .35 ? 1831 : Math.round(lerp(1844, 1864, ease(k)));
      if (lt < .05) { sfx('pajaros', ini(l) + d * .5, .4, d * .5); }
      for (let i = 0; i < 6; i++) { const tc = ini(l) + d * (.4 + i * .09); if (Math.abs(t - tc) < .02) sfx('clink', tc, .3); }
      const e = lt / d < .35 ? { cabezas: 0, edad: 1, aguja: null } : estado(año);
      mundo(año < 1860 ? 'xviii' : 'moderna', t, { ...e }, { gris: lerp(.6, 0, ease(k)) });
      if (lt / d < .35 || k < .2) { const a = lt / d < .35 ? 1 : 1 - k * 5;
        c.save(); c.globalAlpha = a; S.dibujar(c, 760, 1700, 2, { ...LECTOR, manoD: [60, -150], manoT: [20, -150], codoD: 1, codoT: 1, cara: lt / d > .2 ? 'sorpresa' : 'serio', mira: -.3, cabeza: .1, t, dir: -1 });
        c.fillStyle = '#7a2a2a'; c.fillRect(560, 1450, 130, 90); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(560, 1450, 130, 90); c.fillStyle = '#d9b44a'; c.font = '900 17px Inter'; c.textAlign = 'center';
        c.fillText('NOTRE-DAME', 625, 1485); c.fillText('DE PARIS', 625, 1505); c.font = '700 14px Inter'; c.fillText('1831', 625, 1527); c.restore(); }
      C.grande(c, W, 420, lt / d < .35 ? 'A NOVEL. 1831.' : 'SAVED', 1, 1, lt / d < .35 ? '#ffd23f' : '#9dff9d');
      return [T('YEAR', 'AD ' + año), T('STATUS', lt / d < .35 ? 'ROTTING' : 'RESTORING', lt / d < .35 ? '#ff8a7a' : '#9dff9d'), T('SPIRE', año >= 1859 ? 'NEW' : 'NONE', año >= 1859 ? '#9dff9d' : '#ff8a7a')];
    },
    fuego(t, lt, d, l) { // 15 de abril de 2019, al atardecer
      const l0 = primera('fuego'), tt = t - ini(l0), dur = ultima('fuego').fin - ini(l0) + .3;
      if (lt < .05 && l === l0) { sfx('sirena', ini(l0) + .3, .35, dur); sfx('fuego', ini(l0), .55, dur + .5); sfx('gritos', ini(l0) + 1, .25, 3); }
      const caeT = ini(l0) + (l0.fin - ini(l0)) * .74, cae = clamp((t - caeT) / 1.1);
      if (Math.abs(t - caeT) < .02) { sfx('derrumbe', caeT + .4, 1); sfx('gritos', caeT + .5, .45, 2.5); }
      const fuegoK = clamp(tt / 1.6), esBombero = l.quien === 'FIREFIGHTER';
      c.save(); if (!esBombero) cam(lerp(1, 1.35, ease(clamp(tt / 4))), CX, 700);
      const r = mundo('moderna', t, { aguja: 'viollet', agujaCae: cae, fuego: fuegoK, andamio: 'metal', cabezas: 28 }, { tarde: 1 });
      P.camionBomberos(c, 830, SUELO + 210, .9, t); P.camionBomberos(c, 230, SUELO + 230, .8, t + .3);
      if (!esBombero) for (let i = 0; i < 7; i++) S.dibujar(c, 90 + i * 150, SUELO + 380 + (i % 2) * 30, .55, { ...TURISTAS[i % 4], manoD: i % 3 ? [50, -200] : [70, -120], codoD: 1, cara: t > caeT + .4 ? 'miedo' : 'sorpresa', mira: -.4, t: t + i, dir: i % 2 ? 1 : -1 });
      c.restore();
      if (esBombero) { const hb = hablaDe(l, t);
        P.chorroAgua(c, 470, 1450, CX + 40, 660, t, .9);
        S.dibujar(c, 300, 1700, 2.15, { ...PJ.FIREFIGHTER.ropa, manoD: [100, -170], manoT: [40, -150], codoD: 1, codoT: 1, propAng: -.9, cara: 'esfuerzo', mira: .7, cabeza: -.1, habla: hb, t, dir: 1 });
        const g = c.createLinearGradient(0, 1300, 0, 1900); g.addColorStop(0, 'rgba(255,140,50,.18)'); g.addColorStop(1, 'rgba(255,140,50,0)'); c.fillStyle = g; c.fillRect(0, 1300, W, 600);
        C.grande(c, W, 420, 'SAVE THE TOWERS', clamp(lt * 4), 1, '#ffd23f'); }
      else C.grande(c, W, 420, t < caeT + .2 ? 'APRIL 15, 2019' : 'THE SPIRE FALLS', 1, 1, '#ff8a7a');
      return [T('YEAR', 'AD 2019'), T('ROOF', 'BURNING', '#ff8a7a'), esBombero && lt > d * .7 ? T('TOWERS', 'SAVED', '#9dff9d') : T('SPIRE', cae > .3 ? 'FALLEN' : 'BURNING', '#ff8a7a')];
    },
    final(t, lt, d, l) { // 2019→2024 reconstrucción (andamios y vigas nuevas) → 1977: las cabezas bajo un banco
      const fa = l.fin - ini(l), corte = .45;
      if (lt < fa * corte) { const k = clamp(lt / (fa * corte)), año = lerp(2019.4, 2024.95, ease(k));
        if (lt < .05) { sfx('clink', ini(l) + .3, .4); sfx('clink', ini(l) + .7, .35); sfx('campana', ini(l) + fa * corte - .6, .5); }
        const e = estado(año); e.bosque = año < 2022 ? clamp((año - 2019.8) / .6) * clamp((2022 - año) / .5) : 0; e.bosqueNuevo = true;
        if (año < 2021.5) e.fuego = 0;
        mundo('moderna', t, { ...e, vidrierasBrillan: año > 2024.5, puertasAbiertas: año > 2024.7 });
        c.fillStyle = 'rgba(0,0,0,.12)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2);
        C.grande(c, W, 420, 'FAST FORWARD ▶▶', 1, 1, '#ffffff');
        return [T('YEAR', 'AD ' + Math.floor(año)), T('STATUS', año > 2024.8 ? 'OPEN' : 'REBUILDING', año > 2024.8 ? '#9dff9d' : '#ffd23f'), T('SPIRE', año > 2023.5 ? 'BACK' : 'BUILDING')];
      }
      // 1977: obras bajo un banco de París; aparecen 21 cabezas de reyes enterradas
      const kb = clamp((lt - fa * corte) / (fa * (1 - corte))), enc = Math.min(21, Math.floor(kb * 26));
      if (Math.abs(lt - fa * corte) < .02) sfx('golpe', t, .5);
      P.cielo(c, W, H, t, { sinPajaros: true }); P.ciudad(c, W, 760, 'moderna', t, {});
      P.casaH(c, 300, 760, 480, 380, 1, {}); c.fillStyle = '#1e2124'; c.fillRect(380, 440, 320, 50); c.fillStyle = '#d9b44a'; c.font = '900 34px Inter'; c.textAlign = 'center'; c.fillText('BANQUE', 540, 476);
      c.fillStyle = '#7a5a3a'; c.fillRect(0, 760, W, H - 760); // corte del terreno
      for (let i = 0; i < 5; i++) { c.fillStyle = ['#6b4c30', '#82603e', '#5e4229', '#8c6a46', '#6a4a2e'][i]; c.fillRect(0, 800 + i * 150, W, 150); }
      for (let i = 0; i < 60; i++) { c.fillStyle = 'rgba(0,0,0,.15)'; c.beginPath(); c.arc(rnd(i) * W, 800 + rnd(i + 5) * 760, 4 + rnd(i + 2) * 8, 0, 7); c.fill(); }
      c.fillStyle = 'rgba(30,20,10,.55)'; c.beginPath(); c.ellipse(540, 1150, 380, 210, 0, 0, 7); c.fill(); // el hueco excavado
      for (let i = 0; i < enc; i++) { const hx = 270 + (i % 7) * 90, hy = 1060 + Math.floor(i / 7) * 95 + Math.sin(i) * 8, a = clamp((kb * 26 - i) * 2);
        c.save(); c.globalAlpha = a; c.translate(hx, hy); c.rotate(Math.sin(i * 1.7) * .4);
        c.fillStyle = '#d8cfbd'; c.beginPath(); c.ellipse(0, 0, 30, 34, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 2.5; c.stroke();
        c.fillStyle = '#c9b88a'; c.beginPath(); c.moveTo(-26, -20); for (let j = 0; j < 5; j++) { c.lineTo(-26 + j * 13, -40); c.lineTo(-20 + j * 13, -26); } c.lineTo(26, -20); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = INK; c.fillRect(-12, -4, 7, 3); c.fillRect(6, -4, 7, 3); c.fillRect(-6, 12, 12, 2.5); c.fillStyle = 'rgba(120,110,90,.6)'; c.fillRect(-28, 14, 56, 10); c.restore(); }
      const ex = S.accion('martillar', t, { ritmo: .7, cara: kb > .3 ? 'sorpresa' : 'esfuerzo' }); if (ex.golpe && kb < .3) sfx('clink', t, .35);
      S.dibujar(c, 880, 1500, 1.5, { ...EXCAVADOR, ...ex, t, dir: -1 });
      C.grande(c, W, 640, enc >= 21 ? '21 HEADS · 1977' : 'UNDER A BANK…', 1, 1, '#ffd23f');
      return [T('YEAR', 'AD 1977'), T('STATUS', 'DIGGING'), T("HEADS FOUND", String(enc), enc ? '#9dff9d' : '#fff')];
    },
  };

  // final en bucle: ▶▶ hasta 2024 y el último fotograma es el primero (hoy, t=0)
  function vuelta(t, k, l, lt, d, v0) {
    if (k < .03) sfx('rebobina', v0, .5, 1.4);
    const tf = t - TL.total; ESC.hoy(tf, 0);
    const a = ease(clamp(k / .6)); if (a < 1) { enCapa(() => ESC.final(t, lt, d, l)); c.globalAlpha = 1 - a; c.drawImage(oc, 0, 0); c.globalAlpha = 1; }
    const f = clamp((.85 - k) / .2); if (f > 0) { c.fillStyle = `rgba(0,0,0,${.14 * f})`; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2); C.grande(c, W, 420, 'FAST FORWARD ▶▶', f, 1, '#ffffff'); }
    const año = Math.round(lerp(1977, 2024, ease(clamp(k / .8))));
    return año < 2024 ? [T('YEAR', 'AD ' + año), T('STATUS', 'STANDING'), T("KINGS' HEADS", '28')] : [T('YEAR', 'AD 2024'), T('STATUS', 'OPEN', '#9dff9d'), T("KINGS' HEADS", '28')];
  }

  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    const L = TL.lineas; let i = 0;
    for (let j = 0; j < L.length; j++) if (t >= ini(L[j])) i = j;
    const l = L[i], s0 = i === 0 ? 0 : ini(l), s1 = i + 1 < L.length ? ini(L[i + 1]) : TL.total, lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const v0 = L[L.length - 1].fin + .35;
    const campos = i === L.length - 1 && t > v0 ? vuelta(t, (t - v0) / (TL.total - v0), l, lt, d, v0) : (ESC[l.escena] || ESC.hoy)(t, lt, d, l);
    if (i > 0 && L[i - 1].escena !== l.escena && lt < .15) { c.fillStyle = `rgba(255,255,255,${.6 * (1 - lt / .15)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .5); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && !/^AD \d+$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const camb = {}; for (const k in cambios) camb[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, camb);
    const q = PJ[l.quien];
    if (q) C.etiqueta(c, W, H, q.nombre, q.color, clamp((t - l.inicio + .1) * 5) * clamp((l.fin + .2 - t) * 5));
    C.subtitulos(c, W, H, t >= l.inicio - .05 && t <= l.fin + .25 ? l : null, t, q ? q.color : null);
  };
  window.__ready = true;
})();
