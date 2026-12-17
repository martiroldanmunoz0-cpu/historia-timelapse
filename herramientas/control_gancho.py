#!/usr/bin/env python3
"""Control de gancho (docs/10-ganchos.md). Falla (exit 1) si el guion no lo pasa.

    python3 herramientas/control_gancho.py guiones/shorts/037-golden-gate-net.json [otro.json ...]

Comprueba: hookscore de las frases 1+2 >= 60; frase 1 <= 9 palabras (Shorts), sin fecha/sitio al principio y sin
la respuesta dentro; texto de pantalla del fotograma 0 (<= 5 palabras, no solo fecha/sitio); Bob en el fotograma 0
(Shorts); pregunta final escrita y no genérica. Los guiones anteriores al 037 no se controlan (son históricos).
"""
from __future__ import annotations

import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HOOKSCORE = ROOT / ".claude/skills/yt-script/hookscore.py"
FECHA = re.compile(r"^\s*(in\s+)?(the\s+)?(\d{3,4}s?|\d{1,2}(st|nd|rd|th)\s+century)\b|^\s*[A-Z][a-z]+,\s*\d{3,4}\b", re.I)
CIERRA = re.compile(r"\b(and (lost|won|survived|failed|it worked)|he survived|she survived|they lost|they won)\b", re.I)
GENERICA = re.compile(r"what do you think|tell me below|let me know", re.I)


def puntuar(txt: str) -> int:
    out = subprocess.run([sys.executable, str(HOOKSCORE), "--json", "--hook", txt], capture_output=True, text=True).stdout
    return int(json.loads(out)[0]["verdict"])


def controlar(f: Path) -> list[str]:
    e = json.loads(f.read_text(encoding="utf-8"))
    num = re.match(r"(\d+|L\d+)", f.stem).group(1)
    if num.isdigit() and int(num) < 37:
        return []
    short = e.get("tipo") == "short"
    L = [l for l in e["lineas"] if l.get("quien", "narrador") == "narrador"]
    f1, f2 = L[0]["texto"], (L[1]["texto"] if len(L) > 1 else "")
    g = e.get("gancho", {})
    errores = []
    nota = puntuar(f"{f1} {f2}".strip())
    if nota < 60: errores.append(f"hookscore {nota} < 60 («{f1} {f2}»)")
    if short and len(f1.split()) > 9: errores.append(f"frase 1 con {len(f1.split())} palabras (máx. 9)")
    if FECHA.search(f1): errores.append("la frase 1 empieza por fecha o sitio")
    if CIERRA.search(f1): errores.append("la frase 1 da la respuesta")
    tp = g.get("texto_pantalla", "")
    if not tp: errores.append("falta gancho.texto_pantalla (texto del fotograma 0)")
    elif len(tp.split()) > 5: errores.append("texto_pantalla con más de 5 palabras")
    elif FECHA.search(tp) or re.fullmatch(r"[A-Z ,.'-]+\d{3,4}s?", tp.strip()): errores.append("texto_pantalla es solo fecha/sitio")
    if short and not g.get("bob_fotograma0"): errores.append("Bob no está en el fotograma 0")
    pf = e.get("pregunta_final", "")
    if not pf: errores.append("falta pregunta_final (texto en pantalla)")
    elif GENERICA.search(pf): errores.append("pregunta_final genérica")
    g["hookscore"] = nota
    return errores


def main() -> int:
    fallo = 0
    for a in sys.argv[1:]:
        errs = controlar(Path(a))
        print(("OK   " if not errs else "FALLA"), a, *(["\n   - " + x for x in errs]))
        fallo |= bool(errs)
    return fallo


if __name__ == "__main__":
    sys.exit(main())
