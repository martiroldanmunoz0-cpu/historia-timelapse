#!/usr/bin/env python3
"""Une las voces de un guion en una sola pista y escribe la línea de tiempo para el animador.

    python3 herramientas/anim/montar.py guiones/pruebas/902-prueba-completa.json salida/902

Cada línea del guion lleva "audio" (ruta a su wav/mp3: voz clonada del narrador o voz de personaje).
Salida:
    <salida>/voz.wav         todas las frases seguidas (silencios recortados, -14 LUFS)
    <salida>/timeline.json   inicio/fin de cada línea + "env" (volumen 30 veces/s) para mover la boca
"""
import json, os, subprocess, sys, tempfile, wave
from array import array

HUECO, INICIO, SR = 0.28, 0.12, 48000


def run(*cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)


def duracion(ruta):
    with wave.open(ruta) as w:
        return w.getnframes() / w.getframerate()


def envolvente(ruta, fps=30):
    with wave.open(ruta) as w:
        sr, n = w.getframerate(), w.getnframes(); a = array("h", w.readframes(n))
    paso = max(1, sr // fps); v = []
    for i in range(0, len(a), paso):
        b = a[i:i + paso]; v.append((sum(x * x for x in b) / max(1, len(b))) ** .5)
    top = sorted(v)[int(len(v) * .95)] if v else 1
    return [round(min(1.0, x / top), 2) if top else 0 for x in v]


def main():
    guion, out = sys.argv[1], sys.argv[2]
    ep = json.load(open(guion, encoding="utf-8"))
    os.makedirs(out, exist_ok=True)
    raiz = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    # regla 19 (9-12): "velocidad" acelera la voz sin cambiar el tono (1.18 = +18 %) y "hueco" es el silencio entre frases
    vel, hueco = float(ep.get("velocidad", 1.0)), float(ep.get("hueco", HUECO))
    tempo = f"atempo={vel:.3f}," if abs(vel - 1) > .001 else ""
    t, piezas, tl = INICIO, [], []
    with tempfile.TemporaryDirectory() as tmp:
        sil = lambda d, n: (run("ffmpeg", "-y", "-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", f"{d:.3f}", n), n)[1]
        piezas.append(sil(INICIO, os.path.join(tmp, "ini.wav")))
        for ln in ep["lineas"]:
            src = os.path.join(raiz, ln["audio"])
            if not os.path.exists(src):
                sys.exit(f"falta el audio de la línea {ln['id']}: {ln['audio']}")
            fin = os.path.join(tmp, ln["id"] + ".wav")
            run("ffmpeg", "-y", "-i", src, "-af",
                "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse," + tempo +
                "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "1", "-sample_fmt", "s16", fin)
            p = ln.get("pausa_antes", 0)
            if p:
                piezas.append(sil(p, os.path.join(tmp, ln["id"] + "_p.wav"))); t += p
            d = duracion(fin)
            tl.append({**ln, "inicio": round(t, 3), "fin": round(t + d, 3), **({"env": envolvente(fin)} if ln.get("quien", "narrador") != "narrador" else {})})
            piezas.append(fin); t += d
            piezas.append(sil(hueco, os.path.join(tmp, ln["id"] + "_h.wav"))); t += hueco
        lista = os.path.join(tmp, "l.txt")
        open(lista, "w").writelines(f"file '{x}'\n" for x in piezas)
        run("ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", lista, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2", os.path.join(out, "voz.wav"))
    total = round(t + ep.get("cola", 0.8), 3)
    json.dump({"titulo": ep["titulo"], "total": total, "lienzo": ep.get("lienzo", [1080, 1920]), "lineas": tl}, open(os.path.join(out, "timeline.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for x in tl:
        print(f"{x['inicio']:6.2f}-{x['fin']:6.2f} {x.get('quien', 'narrador'):9} {x['texto'][:70]}")
    print(f"total {total:.1f} s")


if __name__ == "__main__":
    main()
