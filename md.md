# md.md — Memoria del proyecto (leer esto primero en cada conversación nueva)

> Este archivo es la memoria entre conversaciones. `CLAUDE.md` hace que Claude lo lea solo al abrir
> este repo. Todo lo que el usuario pida o decida se apunta aquí, con fecha, y se sube a GitHub.

## Qué es este proyecto
Repo: https://github.com/martiroldanmunoz0-cpu/historia-timelapse (privado).
Canal de YouTube de **recreaciones de monumentos y líneas de tiempo** ("cómo se construyó X, año a año").
Nombre propuesto: **The Ledger of Ages** (pendiente de confirmar y de comprobar que está libre).
Proyecto hermano: `martiroldanmunoz0-cpu/clipping` (canal Dummy Tries It), del que se copia el sistema
(panel, workflows, voz clonada, motor 3D).

## Instrucciones del usuario (no olvidar nunca)
- 2026-12-06 — Analizar el nicho "recreaciones de historia, monumentos y líneas de tiempo" y, si es viable, empezar.
- 2026-12-06 — Instalar **youtube-agent-skill** (11 skills) y crear un repositorio de GitHub.
- 2026-12-06 — Vídeos con **muy buen gancho y mucha retención**, que provoquen **comentarios sin preguntas
  estúpidas** (para que YouTube los recomiende más).
- 2026-12-06 — Pidió recomendación inglés vs español (inglés paga más RPM; español quizá menos visto) y **algo
  único del canal**. → Recomendado y aceptado: **inglés principal + pista de audio en español**; sello
  **The Ledger + Same Spot** (`docs/03-sello-del-canal.md`).
- 2026-12-06 — **Empezar por el Short del Coliseo.**
- 2026-12-06 — Quiere esta **carpeta/archivo .md de memoria** para cambiar de conversación sin perder nada.
- 2026-12-06 — **Copiar el panel del repo `clipping`** (entorno "clipping", no "clipping 67") y usarlo aquí para
  lo mismo (aprobar, calendario, publicar en YouTube…).
- 2026-12-06 — **Shorts = para que nos conozcan. Largos = para monetizar.** En el futuro quiere hacer
  vídeos largos de verdad.

## Decisiones tomadas
- **Nicho viable** con condición: nada de plantilla repetida de IA (política de contenido no auténtico,
  16-07-2026). Ver `docs/01-analisis-nicho.md`.
- **Idioma:** inglés principal, español como segunda pista de audio.
- **Sello:** The Ledger (barra YEAR / WORKERS / BUILT % / TODAY'S COST) + Same Spot (final con el
  monumento real desde el mismo ángulo). Cifras siempre con "~" y fuente; si no se sabe, "?".
- **Algoritmo y comentarios:** `docs/02-algoritmo-youtube.md`. Debates históricos reales, mitos corregidos,
  elección concreta del próximo monumento. Nunca errores a propósito.
- **Ritmo:** 3-4 Shorts/semana para crecer + 1 largo cada 1-2 semanas para monetizar.
- **Primeros guiones:** 01 Sagrada Familia, 02 Coliseo, 03 Gran Pirámide (+ versión larga). Narración en
  inglés en `guiones/en-voiceovers.md`.

## Herramientas
- Skills `yt-*` en `.claude/skills/` (MIT, Jake Schincariol). `hookscore.py`/`title.py` calibrados en inglés;
  `hookscore_es.py` es nuestra versión en español.
- vidIQ: **0 créditos** hasta el **29-12-2026** (no se puede generar vídeo con IA ni sacar datos del nicho).
  Por eso el vídeo se hace con el **motor 3D propio** copiado de `clipping` (Three.js), que además es
  contenido original.

## Al empezar una conversación nueva
```bash
mkdir -p ~/.claude/youtube && cp config/voice.md ~/.claude/youtube/voice.md
```

## Pendiente
- [ ] Short 02 Coliseo: guion JSON en inglés → voz → animación 3D con el Ledger → revisar → panel.
- [ ] Copiar el panel y los workflows de `clipping` adaptados a este canal.
- [ ] Usuario: confirmar nombre del canal y crearlo; credenciales de la API de YouTube (como en clipping).
- [ ] Usuario: GitHub Pages en repo **privado** necesita plan de pago → o hacer el repo público (como clipping) o
      no habrá panel web.
- [ ] Investigar y citar las cifras del Ledger (obreros, coste actual) de cada monumento.
- [ ] Primer vídeo largo: "La Gran Pirámide, año a año" (estructura en `guiones/03-gran-piramide.md`).
- [ ] Con créditos de vidIQ: `/yt-viral` del nicho.

## Registro
- 2026-12-06: análisis del nicho, algoritmo, sello del canal, 3 guiones de Short (ES + voz EN), 11 skills instaladas,
  `hookscore_es.py`, repo privado creado y subido.
- 2026-12-06: creada esta memoria (`md.md` + `CLAUDE.md`).
