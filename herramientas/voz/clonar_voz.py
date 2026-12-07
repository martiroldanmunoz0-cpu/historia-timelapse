#!/usr/bin/env python3
"""Genera las frases de un guion con la voz del usuario clonada (VoxCPM2, Apache-2.0) + control con Whisper.

Mismo método que el repo Youtube-auto (pipeline/voxtts.py):
- Referencia: assets/voz/narrador.wav (10-30 s limpios de la voz del usuario) + narrador.txt (lo que dice).
  Si falta el .txt, se transcribe solo con Whisper y se guarda.
- Cada frase se genera "continuando" la referencia → imita timbre y forma de narrar.
  Si la referencia está en otro idioma que el guion, solo se usa como timbre (sin continuar el texto).
- Whisper escucha cada toma y se mide la VOZ: tono (±12 % de la referencia) y timbre (distancia de MFCC ≤24). Si no dice el texto o no suena igual que la referencia, se repite
  (hasta 5 intentos, con tope de tiempo) y se queda la toma más parecida.
- Después, TODAS las tomas se igualan a la referencia: timbre (ecualización a la curva media de la
  referencia) y volumen. Así el narrador suena igual en todo el vídeo
  (2026-12-07: en el L01 la voz "cambiaba" porque el control dejaba pasar tomas con otro timbre).

Uso (lo ejecuta el workflow .github/workflows/voz.yml, necesita ~5 GB de modelo):
    python herramientas/clonar_voz.py guiones/shorts/001-kola-superdeep.json salida/001
Salida: salida/001/voz/01.wav, 02.wav, ... (las recoge herramientas/voz.py) + informe.txt
Vídeos largos: --parte 3/10 genera solo una de cada 10 frases (el workflow lanza 10 a la vez).
Las frases que ya tienen .wav se saltan.
"""
from __future__ import annotations

import difflib, json, re, sys, time
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent.parent
REF_WAV = ROOT / "assets" / "voz" / "narrador.wav"
REF_TXT = ROOT / "assets" / "voz" / "narrador.txt"
REF_LANG = ROOT / "assets" / "voz" / "narrador.lang"


def words(s: str) -> list[str]:
    s = s.lower()
    for a, b in zip("áéíóúü", "aeiouu"):
        s = s.replace(a, b)
    return re.sub(r"[^a-zñ0-9 ]", " ", s).split()


def similarity(target: str, heard: str) -> float:
    tw, hw = words(target), words(heard)
    if not tw:
        return 1.0
    ok = 0
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, tw, hw).get_opcodes():
        if tag == "equal":
            ok += i2 - i1
        elif tag == "replace":
            for x, y in zip(tw[i1:i2], hw[j1:j2]):
                if difflib.SequenceMatcher(None, x, y).ratio() >= 0.85 or (x.isdigit() != y.isdigit()):
                    ok += 1  # números: "180" vs "one hundred eighty" no penaliza
    return ok / max(len(tw), len(hw))


def median_pitch(wav: np.ndarray, sr: int) -> float | None:
    import librosa
    y = librosa.resample(np.asarray(wav, dtype=np.float32), orig_sr=sr, target_sr=16000)
    f0 = librosa.yin(y, fmin=60, fmax=300, sr=16000, frame_length=1024, hop_length=256)
    r = librosa.feature.rms(y=y, frame_length=1024, hop_length=256)[0]
    m = min(len(f0), len(r)); f0 = f0[:m][r[:m] > np.percentile(r[:m], 50)]
    return float(np.median(f0)) if len(f0) > 10 else None


def timbre(wav: np.ndarray, sr: int) -> np.ndarray:
    """Huella del timbre: MFCC medios (sin el 0, que es el volumen). Distancia a la referencia: 14-20 = igual,
    >30 = "otra voz" (medido en el L01: las frases que se oían distintas daban 32-55)."""
    import librosa
    y = librosa.resample(np.asarray(wav, dtype=np.float32), orig_sr=sr, target_sr=16000)
    return librosa.feature.mfcc(y=y, sr=16000, n_mfcc=20)[1:].mean(1)


def ltas(wav: np.ndarray, n_fft: int = 2048) -> np.ndarray:
    import librosa
    S = np.abs(librosa.stft(np.asarray(wav, dtype=np.float32), n_fft=n_fft, hop_length=n_fft // 4)) ** 2
    e = S.sum(0); S = S[:, e > np.percentile(e, 30)]  # solo los trozos con voz
    return S.mean(1) + 1e-10


def igualar(wav: np.ndarray, sr: int, ref: np.ndarray, rsr: int, ref_p: float | None) -> np.ndarray:
    """Timbre (ecualización) y volumen de la toma → los de la referencia. El tono no se toca: corregirlo metía errores."""
    import librosa
    y = np.asarray(wav, dtype=np.float32)
    r = librosa.resample(ref, orig_sr=rsr, target_sr=sr) if rsr != sr else ref
    # ecualización: curva media de la toma → curva de la referencia (suavizada, ±6 dB como mucho)
    n_fft = 2048
    g = np.sqrt(ltas(r, n_fft) / ltas(y, n_fft))
    k = 9; g = np.convolve(np.pad(g, k, mode="edge"), np.ones(2 * k + 1) / (2 * k + 1), mode="same")[k:-k]
    g = np.clip(g, 0.5, 2.0)
    D = librosa.stft(y, n_fft=n_fft, hop_length=n_fft // 4)
    y = librosa.istft(D * g[:, None], hop_length=n_fft // 4, length=len(y))
    # volumen (RMS de las partes con voz) como la referencia, sin pasar de -1 dBFS
    def rms(x):
        f = librosa.feature.rms(y=x)[0]; return float(np.sqrt(np.mean(f[f > np.percentile(f, 40)] ** 2)) + 1e-9)
    y = y * (rms(r) / rms(y))
    pk = np.max(np.abs(y)) + 1e-9
    return (y * min(1.0, 0.89 / pk)).astype(np.float32)


def transcribe(asr, wav, sr, lang=None):
    import librosa
    y = librosa.resample(np.asarray(wav, dtype=np.float32), orig_sr=sr, target_sr=16000)
    segs, info = asr.transcribe(y, language=lang)
    return " ".join(s.text.strip() for s in segs), info.language


def main() -> int:
    argv, parte, partes = list(sys.argv[1:]), 0, 1
    if "--parte" in argv:
        i = argv.index("--parte"); parte, partes = map(int, argv[i + 1].split("/")); del argv[i:i + 2]
    args = argv
    guion, out = Path(args[0]), Path(args[1])
    ep = json.loads(guion.read_text(encoding="utf-8"))
    lang = ep.get("idioma", "en")
    (out / "voz").mkdir(parents=True, exist_ok=True)

    from faster_whisper import WhisperModel
    asr = WhisperModel("small", device="cpu", compute_type="int8")

    ref, rsr = sf.read(str(REF_WAV), dtype="float32")
    ref = ref if ref.ndim == 1 else ref.mean(1)
    if not REF_TXT.exists():
        txt, rl = transcribe(asr, ref, rsr)
        REF_TXT.write_text(txt.strip() + "\n", encoding="utf-8")
        REF_LANG.write_text(rl + "\n", encoding="utf-8")
        print(f"referencia transcrita ({rl}): {txt}", flush=True)
    ref_text = REF_TXT.read_text(encoding="utf-8").strip()
    ref_lang = REF_LANG.read_text().strip() if REF_LANG.exists() else lang
    continuar = ref_lang == lang
    print(f"referencia en '{ref_lang}', guion en '{lang}' → {'continuar la referencia' if continuar else 'solo timbre'}", flush=True)
    ref_p = median_pitch(ref, rsr)

    import warnings
    warnings.filterwarnings("ignore")
    from voxcpm import VoxCPM
    model = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False, optimize=False, device="cpu")
    sr = model.tts_model.sample_rate

    ref_m = timbre(ref, rsr)
    informe = []
    narr = [ln for ln in ep["lineas"] if ln.get("quien", "narrador") == "narrador"]  # los personajes van con Kokoro
    for k, ln in enumerate(narr):
        if k % partes != parte or (out / "voz" / f"{ln['id']}.wav").exists():
            continue
        text, best = ln["texto"], None
        t0 = time.time()
        for i in range(5):
            kw = dict(text=text, cfg_value=2.0, inference_timesteps=10, max_len=1200, retry_badcase=False,
                      reference_wav_path=str(REF_WAV))
            if continuar:
                kw.update(prompt_wav_path=str(REF_WAV), prompt_text=ref_text)
            wav = model.generate(**kw)
            heard, _ = transcribe(asr, wav, sr, lang)
            score = similarity(text, heard)
            p = median_pitch(wav, sr)
            dp = abs(p - ref_p) / ref_p if ref_p and p else 0.0
            sim = float(np.linalg.norm(timbre(wav, sr) - ref_m))  # distancia de timbre (menos = más parecido)
            same = dp <= 0.12 and sim <= 24
            # la toma buena: dice el texto Y suena como la referencia; si ninguna, la más parecida
            rank = score - sim / 40 - 2 * dp - (0 if same else 1)
            if best is None or rank > best[0]:
                best = (rank, score, same, wav, heard, dp, sim)
            if score >= 0.92 and same:
                break
            print(f"  reintento {ln['id']} (texto {score:.0%}, tono {dp:+.0%}, timbre {sim:.0f})", flush=True)
            if time.time() - t0 > 900:
                break
        _, score, same, wav, heard, dp, sim = best
        wav = igualar(np.asarray(wav, dtype=np.float32), sr, ref, rsr, ref_p)
        sf.write(str(out / "voz" / f"{ln['id']}.wav"), wav, sr)
        linea = f"{ln['id']}  {score:.0%}  tono {dp:.0%}  timbre {sim:.0f}{'' if same else '  VOZ DISTINTA'}  {time.time() - t0:.0f}s  «{heard.strip()}»"
        print(linea, flush=True)
        informe.append(linea)
    (out / "voz" / ("informe.txt" if partes == 1 else f"informe-{parte:02d}.txt")).write_text("\n".join(informe) + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
