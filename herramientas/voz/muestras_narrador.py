#!/usr/bin/env python3
"""Muestras de NARRADOR para elegir voz nueva (10-12-2026): todas leen el principio del Short 019 (Napoleón).

    python herramientas/voz/muestras_narrador.py kokoro     muestras/narrador
    python herramientas/voz/muestras_narrador.py chatterbox muestras/narrador
    python herramientas/voz/muestras_narrador.py actual     muestras/narrador

kokoro     = Kokoro-82M (Apache 2.0), voces base distintas.
chatterbox = Chatterbox (Resemble AI, MIT): voz propia con control de emoción ("exaggeration") y clon de nuestra voz actual con más expresión.
actual     = la voz de ahora (VoxCPM2 clonada) con las frases ya hechas del 019, para comparar.
Todo gratis y con uso comercial permitido. Sale un mp3 por voz.
"""
import os, subprocess, sys
import numpy as np, soundfile as sf

FRASES = ["Napoleon wasn't short. A British cartoonist tricked you.", "He drew him tiny. Screaming like a baby.",
          "Really? About 5 foot 7. Taller than the average Frenchman.", "So why '5 foot 2'? French inches were longer.",
          "And his bodyguards were giants. Next to them, he looked tiny."]
KOKORO = [("K1", "bm_george", "b"), ("K2", "bm_fable", "b"), ("K3", "am_michael", "a"), ("K4", "am_puck", "a"),
          ("K5", "af_heart", "a"), ("K6", "bm_daniel", "b"), ("K7", "am_fenrir", "a")]
REF = "assets/voz/narrador.wav"


def mp3(wav, sr, out, tempo=1.0):
    tmp = out + ".wav"; sf.write(tmp, wav, sr)
    af = (f"atempo={tempo}," if tempo != 1 else "") + "loudnorm=I=-16:TP=-1.5:LRA=11"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", af, "-ar", "44100", "-ac", "1", "-b:a", "128k", out], check=True); os.remove(tmp); print("→", out, flush=True)


def pausa(sr, s=.18): return np.zeros(int(sr * s), dtype=np.float32)


def kokoro(out):
    from kokoro import KPipeline
    pipes = {}
    for vid, voz, lang in KOKORO:
        p = pipes.setdefault(lang, KPipeline(lang_code=lang)); trozos = []
        for f in FRASES:
            trozos += [np.asarray(a) for _, _, a in p(f, voice=voz, speed=1.05)] + [pausa(24000)]
        mp3(np.concatenate(trozos), 24000, os.path.join(out, f"{vid}-{voz}.mp3"))


def chatterbox(out):
    import torch, torchaudio
    _load = torch.load; torch.load = lambda *a, **k: _load(*a, **{**k, "map_location": "cpu"})
    from chatterbox.tts import ChatterboxTTS
    m = ChatterboxTTS.from_pretrained(device="cpu")
    for vid, ref, exa, cfg in [("C1-propia-tranquila", None, .5, .5), ("C2-propia-expresiva", None, .85, .35), ("C3-tu-voz-con-emocion", REF, .75, .4)]:
        trozos = []
        for f in FRASES:
            w = m.generate(f, audio_prompt_path=ref, exaggeration=exa, cfg_weight=cfg) if ref else m.generate(f, exaggeration=exa, cfg_weight=cfg)
            trozos += [w.squeeze(0).numpy().astype(np.float32), pausa(m.sr)]
        mp3(np.concatenate(trozos), m.sr, os.path.join(out, f"{vid}.mp3"), 1.05)


def actual(out):
    trozos = []
    for i in range(1, 6):
        w, sr = sf.read(f"salida/019/voz/{i:02d}.wav", dtype="float32")
        if w.ndim > 1: w = w.mean(1)
        trozos += [w, pausa(sr)]
    mp3(np.concatenate(trozos), sr, os.path.join(out, "A0-voz-actual.mp3"), 1.10)


if __name__ == "__main__":
    modo, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
    {"kokoro": kokoro, "chatterbox": chatterbox, "actual": actual}[modo](out)
