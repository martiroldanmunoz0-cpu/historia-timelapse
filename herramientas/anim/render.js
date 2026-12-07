// Renderiza un vídeo (vertical 1080x1920 o, si timeline.lienzo lo dice, horizontal 1920x1080; 30 fps) a partir de salida/<NNN>/timeline.json + voz.wav.
//   node herramientas/anim/render.js salida/902 coliseo_prueba            → salida/902/video.mp4
//   node herramientas/anim/render.js salida/902 coliseo_prueba --fotos 1,5,9   → fotogramas sueltos (revisión)
// Los efectos de sonido los pide la propia escena (window.__sfx) y se sintetizan aquí con ffmpeg (sin derechos).
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const FPS = 30;
// cada sonido: fuentes lavfi (se mezclan) + filtro + duración por defecto. Todo sintetizado: sin derechos de autor.
const E = x => x.replace(/,/g, '\\,'); // las comas de las expresiones van escapadas
const SONIDOS = {
  clink: [['sine=f=2350:d=0.3', 'anoisesrc=d=0.3:c=pink:a=0.5'], 'afade=t=out:st=0.01:d=0.25,volume=1.4', .3],
  whoosh: [['anoisesrc=d=0.6:c=pink:a=0.6'], 'highpass=f=600,lowpass=f=4000,afade=t=in:d=0.25,afade=t=out:st=0.3:d=0.3', .6],
  rebobina: [['anoisesrc=d=1.6:c=white:a=0.4', 'sine=f=300:d=1.6'], 'vibrato=f=18:d=0.8,highpass=f=300,lowpass=f=5000,afade=t=out:st=1.2:d=0.4', 1.6],
  publico: [['anoisesrc=d=6:c=pink:a=0.7'], 'bandpass=f=1200:w=1800,tremolo=f=3:d=0.4,afade=t=in:d=1,afade=t=out:st=4.5:d=1.5', 6],
  escribe: [['anoisesrc=d=2:c=white:a=0.5'], 'highpass=f=3500,tremolo=f=14:d=0.9,volume=0.6', 2],
  temblor: [['anoisesrc=d=3:c=brown:a=1'], 'lowpass=f=140,tremolo=f=9:d=0.6,volume=3,afade=t=out:st=2:d=1', 3],
  derrumbe: [['anoisesrc=d=2:c=brown:a=1', 'anoisesrc=d=2:c=pink:a=0.6'], 'lowpass=f=1800,volume=2.4,afade=t=out:st=0.4:d=1.6', 2],
  campana: [['sine=f=196:d=4', 'sine=f=392:d=4', 'sine=f=471:d=4', 'sine=f=588:d=4', 'sine=f=830:d=4'], 'volume=0.7,afade=t=out:st=0:d=4,aecho=0.8:0.7:120:0.35', 4],
  sirena: [[E('aevalsrc=0.35*sin(2*PI*t*if(lt(mod(t,1.2),0.6),435,580)):d=6')], 'lowpass=f=2500,afade=t=in:d=0.8,afade=t=out:st=5:d=1', 6],
  fuego: [['anoisesrc=d=6:c=brown:a=0.9', 'anoisesrc=d=6:c=velvet:a=0.5'], 'lowpass=f=2500,volume=1.6,afade=t=in:d=1.2,afade=t=out:st=5:d=1', 6],
  lluvia: [['anoisesrc=d=6:c=pink:a=0.6'], 'highpass=f=900,lowpass=f=7000,afade=t=in:d=0.8,afade=t=out:st=5:d=1', 6],
  rio: [['anoisesrc=d=6:c=pink:a=0.6'], 'lowpass=f=700,tremolo=f=0.4:d=0.5,afade=t=in:d=0.8,afade=t=out:st=5:d=1', 6],
  gritos: [['anoisesrc=d=3:c=pink:a=0.8', 'anoisesrc=d=3:c=brown:a=0.5'], 'bandpass=f=900:w=1400,tremolo=f=5:d=0.7,afade=t=in:d=0.3,afade=t=out:st=2:d=1,volume=1.4', 3],
  golpe: [['sine=f=85:d=0.5', 'anoisesrc=d=0.5:c=brown:a=0.8'], 'afade=t=out:st=0:d=0.45,volume=2', .5],
  cuervo: [[E('aevalsrc=0.5*sin(2*PI*(560+90*sin(2*PI*28*t))*t)*exp(-5*t):d=0.45')], 'highpass=f=300,aecho=0.6:0.4:300:0.3', .45],
  pajaros: [[E('aevalsrc=0.18*sin(2*PI*(3200+1400*sin(2*PI*9*t))*t)*lt(mod(t,0.7),0.16):d=5')], 'afade=t=in:d=0.5,afade=t=out:st=4:d=1', 5],
  ciudad: [['anoisesrc=d=6:c=brown:a=0.7', 'anoisesrc=d=6:c=pink:a=0.25'], 'lowpass=f=500,afade=t=in:d=0.8,afade=t=out:st=5:d=1', 6],
  gallina: [[E('aevalsrc=0.3*sin(2*PI*(900+300*sin(2*PI*14*t))*t)*exp(-7*mod(t,0.22)):d=0.7')], 'highpass=f=400', .7],
};
(async () => {
  const [dir, ep] = process.argv.slice(2), tl = JSON.parse(fs.readFileSync(path.join(dir, 'timeline.json'), 'utf8'));
  const [LW, LH] = tl.lienzo || [1080, 1920]; // vertical (Shorts) u horizontal (largos: 1920x1080)
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: LW, height: LH } });
  p.on('pageerror', e => { console.error('JS:', e.message); process.exit(1); });
  await p.goto('file://' + path.join(__dirname, 'index.html') + `?ep=${ep}&w=${LW}&h=${LH}`);
  await p.waitForFunction(() => window.__ready === true); await p.evaluate(tl => window.setTimeline(tl), tl);
  await p.evaluate(() => Promise.all([document.fonts.load('800 64px Inter'), document.fonts.load('900 120px Inter')]));
  const frame = async t => Buffer.from((await p.evaluate(t => { render(t); return document.getElementById('c').toDataURL('image/jpeg', .93); }, t)).split(',')[1], 'base64');
  const fi = process.argv.indexOf('--fotos');
  if (fi > 0) { for (const t of process.argv[fi + 1].split(',').map(Number)) fs.writeFileSync(path.join(dir, `foto_${t}.jpg`), await frame(t)); await b.close(); return; }
  const mudo = path.join(dir, 'mudo.mp4'), N = Math.ceil(tl.total * FPS);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', mudo]);
  for (let f = 0; f < N; f++) { const buf = await frame(f / FPS); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log(`fotograma ${f}/${N}`); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  const ev = await p.evaluate(() => window.__sfx); await b.close();
  // efectos + viento de fondo + voz
  const tmp = fs.mkdtempSync(path.join(dir, 'sfx-')), ins = ['-i', path.join(dir, 'voz.wav')], fc = [];
  ev.push({ s: 'viento', t: 0, v: .12, d: tl.total });
  SONIDOS.viento = [[`anoisesrc=d=${tl.total}:c=brown:a=0.5`], 'lowpass=f=400,highpass=f=60', tl.total];
  ev.forEach((e, k) => { const [fuentes, flt, dd] = SONIDOS[e.s]; const d = e.d || dd, f = path.join(tmp, `${k}.wav`);
    const src = []; fuentes.forEach(x => src.push('-f', 'lavfi', '-t', String(d), '-i', x.replace(/d=[\d.]+/, 'd=' + d)));
    const g = fuentes.length > 1 ? fuentes.map((_, i) => `[${i}]`).join('') + `amix=inputs=${fuentes.length}:normalize=0,${flt}` : `[0]${flt}`;
    execFileSync('ffmpeg', ['-v', 'error', '-y', ...src, '-filter_complex', g + `,volume=${e.v}[o]`, '-map', '[o]', '-ar', '48000', '-ac', '2', f]);
    ins.push('-i', f); const ms = Math.max(0, Math.round(e.t * 1000)); fc.push(`[${k + 1}]adelay=${ms}|${ms}[s${k}]`); });
  fc.push(ev.map((_, k) => `[s${k}]`).join('') + `amix=inputs=${ev.length}:normalize=0,volume=0.6[fx]`, `[0][fx]amix=inputs=2:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=11[a]`);
  const audio = path.join(dir, 'audio.wav');
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...ins, '-filter_complex', fc.join(';'), '-map', '[a]', '-t', String(tl.total), '-ar', '48000', audio]);
  fs.rmSync(tmp, { recursive: true });
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mudo, '-i', audio, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', path.join(dir, 'video.mp4')]);
  fs.rmSync(mudo); console.log('→', path.join(dir, 'video.mp4'), `(${ev.length} efectos)`);
})();
