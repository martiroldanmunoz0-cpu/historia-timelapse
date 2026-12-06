(function () {
  const W = 1080, H = 1920, P = Paris, c = document.getElementById('c').getContext('2d');
  window.__sfx = []; window.setTimeline = () => {};
  const B = 1200;
  const estados = [
    () => { P.cielo(c, W, H, 3, {}); P.ciudad(c, W, B, 'medieval', 3, { humo: true }); const r = P.notreDame(c, 540, B, 1, { obra: .45, andamio: 'madera', t: 3 }); P.grua(c, 540, r.topVis, 1, 3); P.sena(c, W, B + 30, B + 150, 3, { era: 'medieval' }); P.barcaza(c, 300, B + 100, .8, 3); P.suelo(c, W, H, B + 150, 'medieval', 3); P.puesto(c, 850, B + 330, 1, 3); P.gallina(c, 200, B + 400, 1.3, 3); },
    () => { P.cielo(c, W, H, 3, {}); P.ciudad(c, W, B, 'medieval', 3, { humo: true }); P.notreDame(c, 540, B, 1, { aguja: 'medieval', bosque: .9, t: 3 }); P.sena(c, W, B + 30, B + 150, 3, { era: 'medieval' }); P.suelo(c, W, H, B + 150, 'medieval', 3); },
    () => { P.cielo(c, W, H, 3, { noche: true }); P.ciudad(c, W, B, 'xviii', 3, { noche: true, bandera: true }); P.notreDame(c, 540, B, 1, { aguja: 'medieval', cabezas: 9, luz: 'noche', antorchas: true, t: 3 }); P.sena(c, W, B + 30, B + 150, 3, { noche: true }); P.suelo(c, W, H, B + 150, 'xviii', 3, { noche: true }); },
    () => { P.cielo(c, W, H, 3, { tarde: 1 }); P.ciudad(c, W, B, 'moderna', 3, { tarde: true }); P.notreDame(c, 540, B, 1, { aguja: 'viollet', agujaCae: .3, fuego: 1, andamio: 'metal', luz: 'fuego', cabezas: 28, t: 3 }); P.sena(c, W, B + 30, B + 150, 3, { tarde: true }); P.suelo(c, W, H, B + 150, 'moderna', 3, { tarde: true }); P.camionBomberos(c, 800, B + 420, 1, 3); P.chorroAgua(c, 700, B + 300, 560, B - 520, 3); },
    () => { P.cielo(c, W, H, 3, {}); P.ciudad(c, W, B, 'moderna', 3, {}); P.notreDame(c, 540, B, 1, { aguja: 'viollet', cabezas: 28, t: 3, vidrierasBrillan: true }); P.sena(c, W, B + 30, B + 150, 3, {}); P.bateau(c, 400, B + 110, .9, 3); P.suelo(c, W, H, B + 150, 'moderna', 3); P.platano(c, 90, B + 380, 1.2); P.farolaParis(c, 960, B + 400, 1.3); },
  ];
  window.render = t => { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); estados[Math.min(4, Math.floor(t))](); };
  window.__ready = true;
})();
