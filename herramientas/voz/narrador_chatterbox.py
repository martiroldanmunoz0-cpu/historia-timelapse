#!/usr/bin/env python3
"""Narrador NUEVO (elegido el 10-12-2026, muestra C3): Chatterbox (Resemble AI, MIT) clonando assets/voz/narrador.wav
con más emoción (exaggeration 0.75, cfg 0.4). Gratis y con uso comercial permitido.

    python herramientas/voz/narrador_chatterbox.py guiones/shorts/019-napoleon-short.json salida/019 [--parte 3/16]

Igual que clonar_voz.py: escribe salida/<NNN>/voz/<id>.wav de las frases del narrador que falten.
Si la línea trae "dicho", se dice ese texto (p. ej. horas en palabras: «twelve forty-five») y el subtítulo sigue mostrando "texto".
Cada frase con semilla fija (se puede repetir igual) y comprobación con Whisper de que dice el texto (hasta 4 tomas).
NO se iguala el tono a la referencia (eso aplanaba la entonación de la voz antigua).
"""
import json, re, sys, time
from pathlib import Path
import numpy as np, soundfile as sf

ROOT = Path(__file__).resolve().parent.parent.parent
REF = ROOT / "assets" / "voz" / "narrador.wav"
EXA, CFG = 0.75, 0.4


def palabras(s): return re.findall(r"[a-z0-9']+", s.lower().replace("’", "'"))


def parecido(a, b):
    a, b = palabras(a), palabras(b)
    if not a: return 1.0
    hits = sum(1 for w in a if w in b)
    return hits / len(a)


def main():
    argv, parte, partes = list(sys.argv[1:]), 0, 1
    if "--parte" in argv:
        i = argv.index("--parte"); parte, partes = map(int, argv[i + 1].split("/")); del argv[i:i + 2]
    guion, out = Path(argv[0]), Path(argv[1]); (out / "voz").mkdir(parents=True, exist_ok=True)
    ep = json.loads(guion.read_text(encoding="utf-8"))
    narr = [ln for ln in ep["lineas"] if ln.get("quien", "narrador") == "narrador"]
    faltan = [ln for k, ln in enumerate(narr) if k % partes == parte and not (out / "voz" / f"{ln['id']}.wav").exists()]
    if not faltan: print("nada que hacer"); return 0
    import torch
    _load = torch.load; torch.load = lambda *a, **k: _load(*a, **{**k, "map_location": "cpu"})
    from chatterbox.tts import ChatterboxTTS
    m = ChatterboxTTS.from_pretrained(device="cpu")
    try:
        from faster_whisper import WhisperModel
        asr = WhisperModel("small", device="cpu", compute_type="int8")
    except Exception as e:
        asr = None; print("sin comprobación de Whisper:", e)
    informe = []
    for ln in faltan:
        t0, best = time.time(), None
        for intento in range(4):
            torch.manual_seed(1000 + int(re.sub(r"\D", "", ln["id"]) or 0) * 10 + intento)
            wav = m.generate(ln.get("dicho", ln["texto"]), audio_prompt_path=str(REF), exaggeration=EXA, cfg_weight=CFG).squeeze(0).numpy().astype(np.float32)
            oido = ""
            if asr:
                import librosa
                segs, _ = asr.transcribe(librosa.resample(wav, orig_sr=m.sr, target_sr=16000), language=ep.get("idioma", "en"))
                oido = " ".join(s.text for s in segs)
            nota = max(parecido(ln["texto"], oido), parecido(ln.get("dicho", ln["texto"]), oido)) if asr else 1.0
            if best is None or nota > best[0]: best = (nota, wav, oido)
            if nota >= .9: break
            print(f"  reintento {ln['id']} ({nota:.0%}: «{oido.strip()}»)", flush=True)
        nota, wav, oido = best
        sf.write(str(out / "voz" / f"{ln['id']}.wav"), wav, m.sr)
        linea = f"{ln['id']}  {nota:.0%}  {time.time() - t0:.0f}s  «{oido.strip()}»"; print(linea, flush=True); informe.append(linea)
    (out / "voz" / f"informe-{parte:02d}.txt").write_text("\n".join(informe) + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
