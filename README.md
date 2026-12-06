# The Ledger of Ages: canal de recreaciones históricas

Canal de YouTube de recreaciones de monumentos y líneas de tiempo. Idioma principal inglés, con pista
de audio en español. Sello propio: **The Ledger** (contador de año, obreros, % construido y coste actual
en pantalla) + **Same Spot** (cierre con el monumento real desde el mismo ángulo).

## Contenido

| Ruta | Qué es |
| --- | --- |
| `docs/01-analisis-nicho.md` | ¿Se puede monetizar? Riesgos, estrategia e idioma |
| `docs/02-algoritmo-youtube.md` | Cómo recomienda YouTube, retención y comentarios sin preguntas tontas |
| `docs/03-sello-del-canal.md` | The Ledger + Same Spot: lo que hace único al canal |
| `guiones/borradores/01-03` | 3 Shorts escena a escena (voz, pantalla, prompt de IA, comentario fijado) |
| `guiones/borradores/en-voiceovers.md` | Narración en inglés de los 3 Shorts |
| `web/index.html` | Panel del canal (copiado de clipping): aprobar, calendario, publicar, mover y borrar vídeos |
| `config/voice.md` | Perfil de voz del canal (lo leen todas las skills) |
| `.claude/skills/yt-*` | Las 11 skills de [youtube-agent-skill](https://github.com/Jakeschincariol/youtube-agent-skill) (MIT) |
| `.claude/skills/yt-script/hookscore_es.py` | Puntuador de ganchos adaptado al español (añadido aquí) |

## Las 11 skills

`/yt-script` guion + ganchos puntuados · `/yt-package` título y miniatura · `/yt-edit` lista de cortes ·
`/yt-comment` gestión de comentarios · `/yt-plan` calendario semanal · `/yt-viral` qué funciona en el nicho ·
`/yt-retention` lectura de la retención · `/yt-shorts` Shorts dentro de un vídeo largo · `/yt-seo` ·
`/yt-chapters` capítulos · `/yt-audit` auditoría del canal.

Se cargan automáticamente al abrir Claude Code en esta carpeta. Antes, copia el perfil de voz:

```bash
mkdir -p ~/.claude/youtube && cp config/voice.md ~/.claude/youtube/voice.md
```

## Herramientas

```bash
python3 .claude/skills/yt-script/hookscore.py --hook "English hook"
python3 .claude/skills/yt-script/hookscore_es.py --hook "Gancho en español"
python3 .claude/skills/yt-package/title.py --title "Título" --thumb "TEXTO MINIATURA"
```

## Flujo por vídeo

1. Investigar cifras del Ledger y citarlas → 2. `/yt-script` → 3. `/yt-package` →
4. generar escenas con los prompts → 5. narración EN + ES → 6. montaje con Ledger y Same Spot →
7. marcar "contenido alterado o sintético" en Studio → 8. publicar y responder comentarios la primera hora →
9. a las 48 h, `/yt-retention` con la exportación de retención.
