#!/usr/bin/env python3
"""Voces de los PERSONAJES de un guion, gratis con Kokoro-82M, usando el banco de voces elegido por el usuario.

    python herramientas/voz/personajes.py guiones/pruebas/903-notre-dame.json salida/903

Cada línea con "quien" distinto de "narrador" lleva "voz": un id del banco (P01, P02, P03, P05, P06, P07, P08c, P09).
Sale salida/NNN/voz/<id>.wav (el narrador lo hace clonar_voz.py).
"""
import json, os, subprocess, sys
import soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from muestras import PERSONAJES, NINOS, SR, sintetiza

ELEGIDAS = {"P01", "P02", "P03", "P05", "P06", "P07", "P08c", "P09"}  # P04 y P10 rechazadas por el usuario
BANCO = {v[0]: v for v in PERSONAJES + NINOS if v[0] in ELEGIDAS}


def main():
    guion, out = sys.argv[1], sys.argv[2]
    ep = json.load(open(guion, encoding="utf-8")); os.makedirs(os.path.join(out, "voz"), exist_ok=True)
    pipes = {}
    for ln in ep["lineas"]:
        if ln.get("quien", "narrador") == "narrador":
            continue
        vid = ln["voz"]
        if vid not in BANCO:
            sys.exit(f"línea {ln['id']}: voz {vid} no está en el banco elegido {sorted(BANCO)}")
        _, nombre, voz, lang, vel, fx, _ = BANCO[vid]
        crudo = os.path.join(out, "voz", f"_{ln['id']}.wav")
        sf.write(crudo, sintetiza(pipes, voz, lang, ln.get("velocidad", vel), ln["texto"]), SR)
        af = ",".join(x for x in [fx.format(sr=SR), "loudnorm=I=-16:TP=-1.5:LRA=11"] if x)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", crudo, "-af", af, "-ar", "48000", "-ac", "1", os.path.join(out, "voz", f"{ln['id']}.wav")], check=True)
        os.remove(crudo); print(ln["id"], ln["quien"], vid, nombre, "·", ln["texto"], flush=True)


if __name__ == "__main__":
    main()
