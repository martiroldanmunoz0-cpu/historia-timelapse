// Prueba completa del Short del Coliseo: escenas, personajes que actúan y hablan, Ledger y subtítulos.
// Cada línea del timeline tiene "escena": hoy | rebobinar | obra | completo | keeper | terremoto | cantero
(function () {
  const W = 1080, H = 1920, S = Stickman, F = Fondos, C = Capa, COL = F.Coliseo;
  const cv = document.getElementById('c'), c = cv.getContext('2d');
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // reparto de ESTE vídeo (personajes nuevos, no reutilizados)
  const PJ = {
    P01: { nombre: 'WORKER', color: '#f0b27a', ropa: S.nuevo({ ...S.ROPA.obrero, manchas: true }) },
    P02: { nombre: 'ARCHITECT', color: '#f2ede0', ropa: S.nuevo({ ...S.ROPA.arquitecto }) },
    P03: { nombre: 'STONE THIEF', color: '#a9c08a', ropa: S.nuevo({ ...S.ROPA.cantero, cuerpo: '#7d6a4f', cuello: '#5e4f3a', capucha: '#4a3b2a', colorPelo: '#2f2418' }) },
    P06: { nombre: 'THE LEDGER KEEPER', color: '#e8c15a', ropa: S.nuevo({ ...S.ROPA.guia, prop: null }) },
  };
  const TURISTAS = [S.nuevo({ cuerpo: '#4f8ac9', cuello: '#3a6a9c', pelo: 'lado', pantalon: true, gorro: '#d9483a' }),
    S.nuevo({ cuerpo: '#e07a9a', cuello: '#b85c78', pelo: 'mono', colorPelo: '#c98b3c', pantalon: true }),
    S.nuevo({ cuerpo: '#6fbf73', cuello: '#4f9a53', pelo: 'corto', gafas: true, pantalon: true })];
  const OBREROS = [S.nuevo({ cuerpo: '#8a6a9a', cuello: '#6b4f78', pelo: 'corto' }), S.nuevo({ cuerpo: '#4f7a8a', cuello: '#3a5c68', pelo: 'despeinado' }),
    S.nuevo({ cuerpo: '#a0603a', cuello: '#7a4628', pelo: 'calvo', barba: '#6b4a2b' }), S.nuevo({ cuerpo: '#7a8a4f', cuello: '#5c683a', pelo: 'corto', cinta: '#3a6ea8' })];

  let TL = null; const SFX = [], vistos = new Set();
  window.__sfx = SFX;
  const sfx = (s, t, v = 1, d) => { const k = s + ':' + Math.round(t * 30); if (vistos.has(k)) return; vistos.add(k); SFX.push({ s, t: +t.toFixed(3), v, d }); };
  window.setTimeline = tl => { TL = tl; };
  const hablaDe = (l, t) => { if (!l || !l.env || t < l.inicio || t > l.fin) return 0; const f = (t - l.inicio) * 30, j = Math.floor(f); return l.env[Math.min(j, l.env.length - 1)] || 0; };
  const primera = esc => TL.lineas.find(l => l.escena === esc);

  // ---------- escenas ----------
  const CX = 540, BASE = 1180, R = 470, HC = 420;
  function paisaje(t, o = {}) { F.cielo(c, W, H, t, { horizonte: 1150, gris: o.gris || 0 }); F.colinas(c, W, 1010, { ciudad: o.moderna ? 'moderna' : '' }); }

  const ESC = {
    hoy(t, lt, d) {
      c.save(); const z = 1 + lt * .025; c.translate(W / 2, BASE); c.scale(z, z); c.translate(-W / 2, -BASE);
      paisaje(t, { moderna: true }); F.suelo(c, W, H, 1150, { asfalto: false });
      COL.dibujar(c, CX, BASE, R, HC, { obra: 4, roto: 1, edad: 1, ruina: true, t }); COL.escombros(c, CX, BASE, R, .15);
      c.fillStyle = '#8d8a85'; c.fillRect(0, 1380, W, 130); c.fillStyle = '#e9e4da'; for (let i = 0; i < 8; i++) c.fillRect(i * 150 + 20 - (t * 40) % 150, 1440, 80, 8);
      TURISTAS.forEach((p, i) => S.dibujar(c, 160 + i * 330 + Math.sin(t * .5 + i) * 30, 1330 + i * 12, .62, { ...p, ...S.accion(i === 1 ? 'señalar' : 'andar', t + i), t: t + i, dir: i === 1 ? 1 : (i ? -1 : 1), cara: i === 1 ? 'sorpresa' : 'neutral' }));
      c.restore();
      C.grande(c, W, 560, 'WHO TOOK IT?', clamp((lt - .3) * 4), 1 + .15 * Math.max(0, 1 - (lt - .3) * 5));
      return [{ k: 'YEAR', v: 'AD 2026' }, { k: 'BUILT', v: 'RUIN', color: '#ff8a7a' }, { k: 'SEATS', v: '0' }];
    },
    rebobinar(t, lt, d, l) {
      if (lt < .05) sfx('rebobina', l.inicio - (l.pausa_antes || 0), .9);
      const k = clamp(lt / (d * .4)), k2 = clamp((lt - d * .4) / (d * .6));
      const año = Math.round(lerp(2026, 70, ease(k)));
      if (k < 1) { // rebobinado: el tiempo va hacia atrás
        paisaje(t, { moderna: k < .3 }); F.suelo(c, W, H, 1150);
        const st = k < .5 ? { obra: 4, roto: 1 - k * 2, edad: 1 - k * 2, ruina: k < .25 } : { obra: 4 - (k - .5) * 8, andamio: true };
        COL.dibujar(c, CX, BASE, R, HC, { ...st, t });
        c.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 300) % 6, W, 2); // líneas de cinta
        c.fillStyle = `rgba(255,255,255,${.08 + .06 * Math.sin(t * 40)})`; c.fillRect(0, 0, W, H);
        C.grande(c, W, 600, '◀◀ REWIND', 1, 1 + .05 * Math.sin(t * 20), '#ffffff');
        return [{ k: 'YEAR', v: 'AD ' + año }, { k: 'BUILT', v: Math.round(clamp(4 - (k - .5) * 8, 0, 4) * 25) + '%' }, { k: 'SEATS', v: '—' }];
      }
      // el lago de Nerón se seca y empiezan los cimientos
      paisaje(t); F.suelo(c, W, H, 1150);
      const nivel = 1 - ease(clamp(k2 / .45)), obra = lerp(0, .7, ease(clamp((k2 - .45) / .55)));
      COL.lago(c, CX, BASE, R, nivel);
      if (obra > 0) COL.dibujar(c, CX, BASE, R, HC, { obra, andamio: true, t });
      OBREROS.forEach((p, i) => { if (k2 < .4) return; S.dibujar(c, 120 + i * 270, 1330 + (i % 2) * 40, .55, { ...p, ...S.accion(i % 2 ? 'cargar' : 'martillar', t + i * .3), t, dir: i % 2 ? -1 : 1 }); });
      if (nivel > .02) C.grande(c, W, 600, "NERO'S LAKE", clamp(k2 * 5) * clamp((.5 - k2) * 5), 1, '#9fe1ff');
      return [{ k: 'YEAR', v: 'AD ' + (k2 < .45 ? 70 : 72) }, { k: 'BUILT', v: Math.round(obra * 25) + '%' }, { k: 'SEATS', v: '—' }];
    },
    obra(t, lt, d, l) {
      const l0 = primera('obra'), tt = t - (l0.inicio - (l0.pausa_antes || 0)), dur = 7;
      const obra = lerp(1.6, 2.6, clamp(tt / dur));
      paisaje(t); COL.dibujar(c, CX, 1220, 640, 600, { obra, andamio: true, t });
      F.suelo(c, W, H, 1230);
      // obreros pequeños al fondo, cada uno con su tarea + carro
      S.dibujar(c, 150, 1250, .36, { ...OBREROS[0], ...S.accion('cargar', t), t, dir: 1 });
      S.dibujar(c, 930, 1250, .36, { ...OBREROS[1], ...S.accion('martillar', t + .2, { ritmo: .5 }), t, dir: -1 });
      const cx0 = ((t * 45) % 1500) - 300; c.fillStyle = '#7a5532'; c.fillRect(cx0, 1290, 150, 26); S.PROPS.bloque(c, cx0 + 40, 1271, 0, 60, 34); S.PROPS.bloque(c, cx0 + 105, 1271, 0, 60, 34);
      // bloque que se talla
      const s = 2.1, ox = 250, bx = ox + 92 * s;
      S.PROPS.bloque(c, bx + 30, 1600 - 50, 0, 180, 100);
      const hablaO = l.quien === 'P01' ? hablaDe(l, t) : 0, hablaA = l.quien === 'P02' ? hablaDe(l, t) : 0;
      let po;
      if (l.quien === 'P01') po = lt < d * .5 ? S.accion('martillar', lt, { ritmo: .55, cara: 'cansado' }) : S.accion('limpiarSudor', (lt - d * .5) * 1.6 / (d * .5));
      else po = lt < .6 ? S.accion('sorpresa', lt) : S.accion('remangarse', lt - .6);
      if (po.golpe) sfx('clink', t, .7);
      if (l.quien === 'P01' && lt < d * .5) { // lascas en cada golpe
        const P = .55, n = Math.floor(lt / P); for (let g = 1; g <= n; g++) { const dt = lt - g * P; if (dt > .6) continue;
          for (let i = 0; i < 8; i++) { c.globalAlpha = 1 - dt / .6; c.fillStyle = i % 3 ? '#efe7d6' : '#b9ad95'; c.fillRect(bx + (rnd(g * 9 + i) - .3) * 480 * dt, 1500 + (-260 - rnd(g + i * 3) * 360) * dt + 1400 * dt * dt, 9, 7); } c.globalAlpha = 1; } }
      S.dibujar(c, ox, 1600, s, { ...PJ.P01.ropa, ...po, habla: hablaO, t, dir: 1 });
      if (l.quien === 'P02') { const ax = lerp(1300, 850, clamp(lt / .5));
        S.dibujar(c, ax, 1640, s * .95, { ...PJ.P02.ropa, ...(lt < .5 ? S.accion('andar', t) : S.accion('señalar', t, { enfadado: true })), habla: hablaA, t, dir: -1 }); }
      const año = Math.round(lerp(75, 77, clamp(tt / dur))), pct = Math.round(obra * 25);
      return [{ k: 'YEAR', v: 'AD ' + año }, { k: 'BUILT', v: pct + '%' }, { k: 'SEATS', v: '—' }];
    },
    completo(t, lt, d, l) {
      if (lt < .05) sfx('publico', l.inicio, .5, d + .5);
      paisaje(t); F.suelo(c, W, H, 1150);
      const gente = ease(clamp((lt - d * .2) / (d * .4))), toldo = ease(clamp((lt - d * .62) / (d * .35)));
      c.save(); const z = 1 + lt * .02; c.translate(W / 2, BASE); c.scale(z, z); c.translate(-W / 2, -BASE);
      COL.dibujar(c, CX, BASE, R, HC, { obra: 4, gente, toldo, salta: 1, t });
      OBREROS.forEach((p, i) => S.dibujar(c, 140 + i * 260, 1340 + (i % 2) * 30, .55, { ...p, ...S.accion('celebrar', t + i * .2), t, dir: i % 2 ? -1 : 1 }));
      c.restore();
      const ach = lt / d < .33 ? '80 ARCHES' : lt / d < .62 ? '~50,000 SEATS' : 'A GIANT AWNING';
      C.grande(c, W, 600, ach, 1, 1);
      return [{ k: 'YEAR', v: 'AD 80' }, { k: 'BUILT', v: '100%', color: '#9dff9d' }, { k: 'SEATS', v: gente > .5 ? '~50,000' : '—' }];
    },
    keeper(t, lt, d, l) {
      if (lt < .05) sfx('escribe', l.inicio + .2, .6, Math.min(2.5, d));
      paisaje(t); F.suelo(c, W, H, 1150);
      COL.dibujar(c, CX + 140, BASE, R * .8, HC * .8, { obra: 4, gente: 1, toldo: 1, t });
      const hb = hablaDe(l, t), esc = Math.sin(t * 14) * 6;
      S.dibujar(c, 330, 1700, 2.3, { ...PJ.P06.ropa, manoT: [40, -150], propT: 'libro', manoD: [52 + esc, -165 + Math.cos(t * 11) * 4], codoD: 1, codoT: 1,
        cara: lt < d * .6 ? 'contento' : 'sorpresa', mira: .4, cabeza: -.05, habla: hb, t, dir: 1 });
      return [{ k: 'YEAR', v: 'AD 80' }, { k: 'BUILT', v: '100%', color: '#9dff9d' }, { k: 'ARCHES', v: '80', color: '#e8c15a' }];
    },
    terremoto(t, lt, d, l) {
      const kT = clamp(lt / (d * .55)), golpe = d * .66, dt = lt - golpe;
      if (dt > -.03 && dt < .05) { sfx('temblor', t, 1, 3); sfx('derrumbe', t + .4, 1); }
      const sh = dt > 0 && dt < 2.2 ? (1 - dt / 2.2) * 18 : 0;
      c.save(); c.translate((rnd(Math.floor(t * 30)) - .5) * sh, (rnd(Math.floor(t * 30) + 1) - .5) * sh);
      paisaje(t, { gris: .35 * kT }); F.suelo(c, W, H, 1150, { color: F.mix('#c7ad80', '#a99a7a', kT) });
      const roto = dt > 0 ? ease(clamp(dt / .9)) : 0;
      COL.dibujar(c, CX, BASE, R, HC, { obra: 4, edad: .75 * kT, roto, t });
      if (dt > 0) { COL.derrumbe(c, CX, BASE, R, HC, dt); COL.escombros(c, CX, BASE, R, clamp(dt / 1.2)); }
      // casas medievales pegadas a los arcos y una torre
      if (kT > .4) { const a = clamp((kT - .4) * 3); c.globalAlpha = a; for (let i = 0; i < 5; i++) { const x = 140 + i * 90, y = 1240 + (i % 2) * 10; c.fillStyle = '#d8c3a0'; c.fillRect(x, y - 60, 70, 60); c.fillStyle = '#9b4a32'; c.beginPath(); c.moveTo(x - 6, y - 60); c.lineTo(x + 35, y - 90); c.lineTo(x + 76, y - 60); c.fill(); }
        c.fillStyle = '#b8a07a'; c.fillRect(110, 980, 60, 260); c.fillStyle = '#9b4a32'; c.fillRect(104, 970, 72, 16); c.globalAlpha = 1; }
      c.restore();
      const año = dt > 0 ? 1349 : Math.round(lerp(80, 1349, ease(kT)));
      if (dt > .1) C.grande(c, W, 600, 'AD 1349', clamp(dt * 3), 1, '#ff8a7a');
      return [{ k: 'YEAR', v: 'AD ' + año }, { k: 'BUILT', v: dt > 0 ? 'DAMAGED' : '100%', color: dt > 0 ? '#ff8a7a' : '#9dff9d' }, { k: 'SEATS', v: kT > .3 ? '0' : '~50,000' }];
    },
    cantero(t, lt, d, l) {
      paisaje(t, { gris: .2 }); F.suelo(c, W, H, 1150, { color: '#b9a37e' });
      COL.dibujar(c, CX, BASE, R, HC, { obra: 4, edad: .85, roto: 1, t }); COL.escombros(c, CX, BASE, R, 1);
      const hb = hablaDe(l, t), x = lerp(900, 420, clamp(lt / (d + .6)));
      S.dibujar(c, x, 1640, 2.1, { ...PJ.P03.ropa, ...S.accion('cargar', t), cara: 'pillo', mira: lt < d * .5 ? -.8 : .6, cabeza: lt < d * .5 ? .12 : -.05, habla: hb, t, dir: -1 });
      return [{ k: 'YEAR', v: 'AD 1400s' }, { k: 'BUILT', v: 'QUARRIED', color: '#ff8a7a' }, { k: 'SEATS', v: '0' }];
    },
  };

  let prevCampos = {}, cambios = {};
  window.render = function (t) {
    const L = TL.lineas; let i = 0;
    for (let j = 0; j < L.length; j++) if (t >= L[j].inicio - (L[j].pausa_antes || 0) - .05) i = j;
    const l = L[i], s0 = i === 0 ? 0 : l.inicio - (l.pausa_antes || 0) - .05, s1 = i + 1 < L.length ? L[i + 1].inicio - (L[i + 1].pausa_antes || 0) - .05 : TL.total;
    const lt = t - s0, d = s1 - s0;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const campos = (ESC[l.escena] || ESC.hoy)(t, lt, d, l);
    // destello blanco al cambiar de escena
    if (i > 0 && L[i - 1].escena !== l.escena && lt < .15) { c.fillStyle = `rgba(255,255,255,${.6 * (1 - lt / .15)})`; c.fillRect(0, 0, W, H); if (lt < .04) sfx('whoosh', t, .5); }
    campos.forEach(f => { if (prevCampos[f.k] !== undefined && prevCampos[f.k] !== f.v && /[A-Z%,~]/.test(f.v) && !/^AD \d+$/.test(f.v)) cambios[f.k] = t; prevCampos[f.k] = f.v; });
    const cam = {}; for (const k in cambios) cam[k] = t - cambios[k];
    C.ledger(c, W, campos, 1, cam);
    const q = PJ[l.quien];
    if (q) C.etiqueta(c, W, H, q.nombre, q.color, clamp((t - l.inicio + .1) * 5) * clamp((l.fin + .2 - t) * 5));
    C.subtitulos(c, W, H, t >= l.inicio - .05 ? l : null, t, q ? q.color : null);
  };
  window.__ready = true;
})();
