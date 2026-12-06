#!/usr/bin/env python3
"""Genera muestras de voces GRATIS con Kokoro-82M (Apache 2.0, uso comercial permitido) para elegir.

    python herramientas/voz/muestras.py muestras/voces

Cada voz = una voz base de Kokoro + un "carácter" (tono, velocidad, efectos con ffmpeg).
Salen un mp3 por voz y catalogo_narradores.mp3 / catalogo_personajes.mp3 (todas seguidas, con un pitido entre ellas).
"""
import os, subprocess, sys
import numpy as np, soundfile as sf
from kokoro import KPipeline

SR = 24000
NARRA_EN = "You think time destroyed the Colosseum. It didn't. Watch who actually took the missing stone."
NARRA_ES = "Crees que al Coliseo lo destruyó el tiempo. No fue así. Mira quién se llevó la piedra que falta."

# (id, nombre para el usuario, voz kokoro, idioma, velocidad, filtro ffmpeg extra, texto)
GRAVE = "asetrate={sr}*0.92,aresample={sr},atempo=1.087"
SALA = "aecho=0.8:0.6:45:0.12"
NARRADORES = [
    ("N01", "Documental británico (tipo documental de historia)", "bm_george", "b", 0.95, "", NARRA_EN),
    ("N02", "Cuentacuentos británico, cálido", "bm_fable", "b", 0.97, "", NARRA_EN),
    ("N03", "Narrador grave épico (tráiler)", "am_onyx", "a", 0.92, GRAVE + "," + SALA, NARRA_EN),
    ("N04", "Explicador americano tranquilo", "am_michael", "a", 1.0, "", NARRA_EN),
    ("N05", "Shorts enérgico americano", "am_puck", "a", 1.12, "", NARRA_EN),
    ("N06", "Narradora cálida americana", "af_heart", "a", 1.0, "", NARRA_EN),
    ("N07", "Documental británica, seria", "bf_emma", "b", 0.95, "", NARRA_EN),
    ("N08", "Narrador grave americano (true crime / misterio)", "am_fenrir", "a", 0.95, GRAVE, NARRA_EN),
    ("N09", "Narradora joven estilo TikTok", "af_bella", "a", 1.1, "", NARRA_EN),
    ("N10", "Británico maduro, voz de profesor", "bm_daniel", "b", 0.95, SALA, NARRA_EN),
    ("E01", "ESPAÑOL · narrador masculino", "em_alex", "e", 1.0, "", NARRA_ES),
    ("E02", "ESPAÑOL · narrador grave", "em_santa", "e", 0.95, GRAVE, NARRA_ES),
    ("E03", "ESPAÑOL · narradora", "ef_dora", "e", 1.0, "", NARRA_ES),
]
UP = "asetrate={sr}*1.12,aresample={sr},atempo=0.893"
DOWN = "asetrate={sr}*0.86,aresample={sr},atempo=1.163"
PERSONAJES = [
    ("P01", "Obrero cansado", "am_adam", "a", 0.95, "", "Another block? My arms are made of stone by now."),
    ("P02", "Arquitecto estirado", "bm_lewis", "b", 0.95, "", "Again! The arch is crooked. Do it again."),
    ("P03", "Cantero pícaro", "am_echo", "a", 1.1, UP, "Nobody's watching. That stone is mine now."),
    ("P04", "Emperador Vespasiano (grave y lento)", "bm_daniel", "b", 0.85, DOWN + "," + SALA, "Build it bigger. Rome must never forget my name."),
    ("P05", "Gladiador (bruto)", "am_fenrir", "a", 0.9, DOWN + ",acrusher=level_in=1:level_out=1:bits=12:mode=log:aa=1", "Fifty thousand people. And all of them want me dead."),
    ("P06", "The Ledger Keeper (el del libro, nervioso)", "am_puck", "a", 1.15, UP, "Year ten. Eighty arches. Write that down!"),
    ("P07", "Mujer romana", "af_nicole", "a", 1.0, "", "You're taking stones from the Colosseum? Again?"),
    ("P08", "Niño", "af_sky", "a", 1.1, "asetrate={sr}*1.25,aresample={sr},atempo=0.8", "Mom, why is half of it missing?"),
    ("P09", "Anciana", "bf_isabella", "b", 0.85, "asetrate={sr}*0.95,aresample={sr},atempo=1.05,vibrato=f=5:d=0.15", "In my day, this whole wall was still standing."),
    ("P10", "Guardia papal (británico serio)", "bm_george", "b", 1.0, DOWN, "By order of the Pope, this stone goes to Saint Peter's."),
]

# versiones más infantiles de la voz del niño (P08), a petición del usuario
NINO_TXT = "Mom, why is half of it missing? Look! A gladiator!"
NINOS = [
    ("P08a", "Niño (más agudo)", "af_sky", "a", 1.05, "asetrate={sr}*1.38,aresample={sr},atempo=0.725", NINO_TXT),
    ("P08b", "Niño pequeño (muy agudo)", "af_sky", "a", 1.0, "asetrate={sr}*1.5,aresample={sr},atempo=0.667", NINO_TXT),
    ("P08c", "Niño travieso (voz de chico)", "am_puck", "a", 1.05, "asetrate={sr}*1.45,aresample={sr},atempo=0.69", NINO_TXT),
    ("P08d", "Niño británico", "bf_lily", "b", 1.05, "asetrate={sr}*1.33,aresample={sr},atempo=0.752", NINO_TXT),
    ("P08e", "Niña", "af_jessica", "a", 1.05, "asetrate={sr}*1.35,aresample={sr},atempo=0.741", NINO_TXT),
]


def sintetiza(pipes, voz, lang, vel, texto):
    if lang not in pipes:
        pipes[lang] = KPipeline(lang_code=lang)
    trozos = [a for _, _, a in pipes[lang](texto, voice=voz, speed=vel)]
    return np.concatenate([t.numpy() if hasattr(t, "numpy") else t for t in trozos])


def main():
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    grupos = (("ninos", NINOS),) if "ninos" in sys.argv[2:] else (("narradores", NARRADORES), ("personajes", PERSONAJES))
    pipes, catal = {}, {g: [] for g, _ in grupos}
    for grupo, lista in grupos:
        for vid, nombre, voz, lang, vel, fx, texto in lista:
            crudo = os.path.join(out, f"_{vid}.wav")
            sf.write(crudo, sintetiza(pipes, voz, lang, vel, texto), SR)
            af = ",".join(x for x in [fx.format(sr=SR), "loudnorm=I=-16:TP=-1.5:LRA=11"] if x)
            mp3 = os.path.join(out, f"{vid}.mp3")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", crudo, "-af", af, "-ar", "44100", "-ac", "1", "-b:a", "128k", mp3], check=True)
            os.remove(crudo); catal[grupo].append(mp3); print(vid, nombre, voz, flush=True)
    # catálogos: todas seguidas con un pitido corto entre ellas
    bip = os.path.join(out, "_bip.mp3")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "sine=f=880:d=0.18", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono:d=0.5",
                    "-filter_complex", "[0]volume=0.25,aresample=44100[b];[b][1]concat=n=2:v=0:a=1", "-ac", "1", "-b:a", "128k", bip], check=True)
    for g, fs in catal.items():
        lst = os.path.join(out, f"_{g}.txt")
        open(lst, "w").writelines(f"file '{os.path.abspath(x)}'\n" for f in fs for x in (bip, f))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c:a", "libmp3lame", "-b:a", "128k", os.path.join(out, f"catalogo_{g}.mp3")], check=True)
        os.remove(lst)
    os.remove(bip)
    if "ninos" in sys.argv[2:]:
        return
    with open(os.path.join(out, "LEEME.md"), "w") as f:
        f.write("# Muestras de voz (Kokoro-82M, gratis, Apache 2.0)\n\n| Nº | Estilo | Voz base | Frase |\n|---|---|---|---|\n")
        for vid, nombre, voz, *_, texto in NARRADORES + PERSONAJES:
            f.write(f"| {vid} | {nombre} | {voz} | {texto} |\n")


if __name__ == "__main__":
    main()
