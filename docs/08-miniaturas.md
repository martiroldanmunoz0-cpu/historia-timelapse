# Miniaturas: qué hacen las mejores y cómo las hacemos nosotros (2026-12-07)

**Datos:** `herramientas/referencias_miniaturas.py` (workflow «Referencias de miniaturas») descargó las miniaturas de los
**60 vídeos de historia más vistos** desde junio de 2024, buscando con la API de YouTube por 8 temas (documental de historia,
historia antigua, medieval, explicada con animación, Egipto, Roma, misterios y «cómo era la vida»). Los vídeos van de ~4 M a ~280 M vistas.
Las imágenes y el JSON están en `referencias/miniaturas/`.

Las que más se parecen a nosotros son las de los canales **animados**: OverSimplified (21 M), Historically (11 M, con personajes de cabeza redonda),
Agent Flappy, Serious History, Deconstructed, Kurzgesagt y Joe Bartolozzi.

## Qué tienen en común las que funcionan
1. **Un solo protagonista, enorme y con una emoción exagerada**: terror, rabia, llanto o sorpresa. Los canales reales ponen la cara del presentador,
   y los animados, la del personaje (OverSimplified, Historically). La cara ocupa entre el 30 y el 45 % del ancho.
2. **El momento de peligro, justo ANTES de que pase**: una explosión, un rayo, la ola o el avión ardiendo. Se ve qué va a pasar, pero no cómo termina.
3. **Un texto de 2-4 palabras**, enorme, en letra gruesa (blanco o amarillo con borde negro, o sobre una caja roja), arriba y a un lado.
   **Nunca repite el título**, sino que lo completa («THIS IS STRANGE!», «YOU CAN'T GET IN», «1 SECOND = 50 YEARS»).
4. **Una flecha o un círculo rojo** que señala un detalle pequeño (una persona diminuta, una puerta, un agujero): obliga a mirar.
5. **Colores saturados y contrastados**, con naranja (fuego) contra azul (noche o mar), viñeta oscura en los bordes y nada gris ni apagado.
6. **Pocos elementos y contornos gruesos**: tiene que leerse en el móvil a 160 px de ancho.
7. **Misterio o pregunta**: algo oculto, prohibido o «¿quién hizo ESTO?».
8. **Estilo reconocible** en todas las del canal (los personajes de OverSimplified e Historically se reconocen al instante).

## Nuestra fórmula (todas las miniaturas)
- **Bob en primer plano** (gorro rojo con pompón), con **cara de pánico** (`miedo`/`sorpresa`), a un lado, de 1/3 de alto o más.
- **Detrás, el desastre a punto de caerle encima**, en la época del vídeo (la ola de ceniza, el barco partiéndose, el bloque).
  Bob **todavía no ha muerto**: la miniatura promete la muerte y el vídeo la cumple.
- **2-4 palabras** en Inter 900, amarilla `#ffd23f` o blanca con borde de tinta grueso, más una palabra en caja roja si hace falta.
- **Flecha roja** hacia el detalle que despierta la pregunta.
- **Naranja contra azul**, con viñeta.
- Sin el título repetido, sin logos y sin más de 3 elementos grandes.
- **Largos: 1280×720. Shorts: 1080×1920** (con lo importante en el centro, porque YouTube recorta).

## Cómo se hacen
Cada episodio define `window.miniatura(c, W, H)` en `herramientas/anim/ep/<anim>.js` con el motor de dibujo del propio vídeo
(mismos personajes y fondos). Se dibujan con:
`node herramientas/anim/miniatura.js <anim> salida/<NNN>/portada.jpg [1280x720]`.
`producir.yml` la usa como portada; si el episodio no la define, toma un fotograma del vídeo.

**Ojo:** YouTube solo deja subir miniaturas propias si el canal está **verificado por teléfono** (youtube.com/verify).
