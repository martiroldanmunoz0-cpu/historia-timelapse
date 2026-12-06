#!/usr/bin/env python3
"""hookscore_es.py - version en espanol de hookscore.py (mismas 5 propiedades y misma formula).

    python3 hookscore_es.py ganchos.txt
    python3 hookscore_es.py --hook "una frase"

El original solo reconoce palabras inglesas, asi que puntua mal cualquier gancho en espanol.
Esto sustituye los diccionarios y reutiliza todo lo demas.
"""
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hookscore as h

h.FILLER = {"basicamente","básicamente","literalmente","solo","sólo","muy","bueno","pues","osea",
            "chicos","hola","bienvenidos","hoy","video","vídeo","suscribete","suscríbete","canal"}
h.VAGUE = {"increible","increíble","impresionante","loco","locura","enorme","brutal","secreto",
           "mejor","definitivo","alucinante","epico","épico","asombroso","espectacular"}
h.CONCRETE = re.compile(r"(\b\d[\d.,]*\s?(%|x|m|km|t)?\b|\b\d+\s?(segundo|minuto|hora|dia|día|semana|mes|año|anos|siglo)s?\b|\b(siglo|año)\s+[IVXLC\d]+)", re.I)
h.YOU = re.compile(r"\b(tú|tu|te|ti|tus|usted|estás|estas|sabías|sabias|imagina|mira|fíjate|fijate)\b", re.I)
h.STAKE = re.compile(r"\b(murieron|muertos|murió|perdió|perdieron|cayó|destruyó|destruida|esclavos|obreros|nunca|jamás|olvidado|prohibido|mentira|error|antes)\b", re.I)
h.CURIOSITY = re.compile(r"\b(por qué|porque nadie|cómo|como|qué|cuál|hasta|pero|nadie|casi|excepto|en realidad|todavía|aún|sin)\b", re.I)

def words(t): return re.findall(r"[a-záéíóúñü0-9'%$.]+", t.lower())
h.words = words

_cur = h.curiosity
def curiosity(t):
    s = _cur(t)
    if re.search(r"¿", t): s = min(100, s + 18)
    if re.search(r"\b(porque|así que|lo que significa)\b", t, re.I): s = max(0, s - 18)
    return s
h.curiosity = curiosity
h.PROPS = [("SPECIFICITY", h.specificity), ("ADDRESS", h.address), ("STAKES", h.stakes),
           ("CURIOSITY", h.curiosity), ("BREVITY", h.brevity)]

if __name__ == "__main__":
    h.main()
