# Cómo decide YouTube qué recomendar (y cómo usarlo en este nicho)

## La idea central

El algoritmo no "quiere" nada de tu vídeo. Intenta **predecir qué vídeo hará que este espectador
concreto se quede más tiempo y salga más satisfecho**. Tu vídeo es un candidato que compite contra
otros en cada pantalla de inicio, en "a continuación" y en el feed de Shorts.

Funciona en dos fases:

1. **Selección de candidatos**: de millones de vídeos, elige unos cientos parecidos a lo que la
   persona ya ve (temas, canales, vídeos que vio gente con gustos similares).
2. **Ordenación**: puntúa a esos candidatos con lo que predice que pasará si se los muestra.

## Las señales que más pesan

| Señal | Qué mide | Cómo la ganamos aquí |
| --- | --- | --- |
| **CTR (porcentaje de clics)** | De quien ve la miniatura, quién hace clic | Miniatura con el "antes" y el "después" partidos + 3-4 palabras que abran una pregunta |
| **Duración media / % visto** | Cuánto se queda | El edificio NO se completa hasta el final. Siempre. |
| **Retención de los primeros 15-30 s** | Si el clic fue un engaño | La primera frase confirma el título y abre una pregunta |
| **Satisfacción** | Encuestas, "no me interesa", likes | Cumplir lo prometido; nunca un título que el vídeo no paga |
| **Sesión** | Si después de tu vídeo siguen en YouTube | Final que enlaza al siguiente vídeo o lista |
| **Engagement** | Comentarios, likes, compartidos, guardados | Debate histórico real (ver abajo) |

### En Shorts es distinto

En el feed de Shorts la persona no hace clic: el vídeo aparece solo. Por eso lo que importa es:

- **Visto vs. deslizado**: qué porcentaje decide quedarse en vez de pasar al siguiente. Se decide en
  **1-2 segundos**. El primer fotograma tiene que ser ya interesante (nunca un fundido desde negro,
  nunca un logo).
- **% visto y re-vistas**: un Short que se ve al 100% y se repite es lo que más empuja. Por eso los
  Shorts acaban enlazando con el principio (*loop*).

## Por qué unos vídeos se recomiendan y otros no

Un vídeo que no despega casi siempre falla en uno de estos tres puntos:

1. **El paquete no gana el clic** (título + miniatura dicen lo mismo, o no dicen nada).
2. **El gancho no confirma el clic**: el espectador se va en el segundo 8 y YouTube aprende que la
   miniatura engaña.
3. **La mitad del vídeo se cae**: no hay una nueva pregunta abierta cada 20-40 segundos.

YouTube muestra el vídeo primero a una muestra pequeña. Si a esa muestra le va mejor que a los
vídeos con los que compite, amplía la audiencia. Si no, para. **Por eso las primeras 24-48 h y la
primera muestra importan**, y por eso no sirve comprar visitas ni pedir likes a amigos: estropean la
muestra con gente que no es tu público.

## Retención: las 6 reglas que aplicamos en cada guion

1. **Fotograma 1 = algo en movimiento** y ya interesante: el terreno vacío con obreros, no un título.
2. **Primera frase (0-3 s)**: confirma el título y abre una pregunta que solo se cierra al final.
3. **Nunca completes el edificio antes del 85% del vídeo.** La transformación es la recompensa.
4. **Una "reapertura" cada 15-20 s** en Shorts (cada 45-60 s en vídeos largos): un dato nuevo, una
   fecha que cambia las cosas, un "pero".
5. **Sin presentación, sin "suscríbete" al principio.** Es la causa número uno de la caída del 0:30.
6. **El final enlaza con el principio** (Shorts) o con el siguiente vídeo (largos).

## Comentarios: cómo provocarlos sin preguntas estúpidas

"¿Qué te ha parecido? Déjalo en comentarios" no funciona: no da a nadie una razón para escribir.
La gente comenta cuando **sabe algo, discrepa o quiere tomar partido**. Las técnicas que usamos:

1. **Debate histórico real.** Temas donde hay posiciones de verdad: ¿esclavos u obreros pagados?
   ¿Se debería terminar la Sagrada Familia con un diseño que Gaudí no dejó? Planteas las dos
   posturas y no cierras el debate.
2. **El dato que corrige un mito.** "Te contaron X. Las pruebas dicen Y." La gente que creía X
   comenta, y la que ya sabía Y también.
3. **Elección con opciones concretas.** No "¿qué monumento quieres?", sino "El próximo es la
   Alhambra o Machu Picchu. El más votado en comentarios sale el viernes." Y cúmplelo: la gente vuelve
   a ver si ganó su opción.
4. **El detalle que solo ve el que mira con atención.** "Hay un error deliberado de los
   constructores en el segundo 34." (Solo si es real y está documentado, nunca un error inventado).
5. **Comentario fijado que continúa la historia**, con un dato extra que invite a responder.
6. **Responder a los primeros comentarios en la primera hora**: cada respuesta tuya es otro
   comentario y la conversación sigue viva.

> **Nunca** metas errores a propósito para que te corrijan. Funciona una vez, luego el canal pierde
> credibilidad y los espectadores lo marcan como engañoso. Eso daña la satisfacción, que pesa más
> que los comentarios.

## Paquete (título + miniatura)

- Título ≤ 50 caracteres para que no se corte en móvil. La pregunta va en el título, la imagen en la miniatura.
- Miniatura: **ruina/terreno a la izquierda, monumento completo a la derecha**, como mucho 3 palabras.
- Título y miniatura **no repiten lo mismo**: si la miniatura muestra la pirámide, el título no dice
  "pirámide construida", dice "No la hicieron esclavos".
- Pasa siempre título + miniatura por `/yt-package`.
