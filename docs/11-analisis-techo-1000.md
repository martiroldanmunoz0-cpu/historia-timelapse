# Por qué no pasamos de ~1.000 vistas y qué cambiamos (20-12-2026)

Datos: diagnóstico del 20-12 (`data/diagnostico.json`, YouTube Data + Analytics, con `engagedViews` añadido hoy).
Canal: **27.309 vistas, 14 suscriptores, 37 vídeos** en 14 días. vidIQ: 0 créditos hasta el 29-12 y sin canal conectado.

## 1. Lo que dicen los números (no opiniones)

| Qué | Dato | Qué significa |
|---|---|---|
| Vistas por Short desde el 12-12 | **25 Shorts entre 840 y 1.600**, casi todos ~1.000 | Es un techo, no mala suerte: YouTube enseña cada Short a un grupo de prueba (~1.000 personas) y **ninguno la pasa**. |
| Origen de las vistas | **94-98 % pestaña Shorts**; búsqueda ~1 %; suscriptores ~0 % | Todo depende de que la gente NO deslice en el feed. |
| Vistas «enganchadas» / vistas | **~47 % de media** (24 % el peor, 59 % el mejor) | **1 de cada 2 personas desliza en el primer segundo o dos.** Los Shorts que crecen están en 70-85 %. Este es el problema nº 1. |
| Retención relativa a los 3 s | **0,19-0,59** (0,5 = la media de YouTube para esa duración) | En **26 de 29 Shorts** nuestros 3 primeros segundos son **peores que la media** de Shorts de la misma duración. |
| Llegan al final | **~30 %** (0,14-0,63) | El bucle casi nunca se da: 7 de cada 10 se van antes del final → no hay repeticiones. |
| Comentarios | **3 en total** (los 3 en el 002) | La pregunta escrita en pantalla no funciona: nadie la lee. |
| Compartidos | **3 en total** | Nadie lo envía a un amigo: no hay un momento «tienes que ver esto». |
| Suscriptores | **14 con 27.000 vistas (1 por cada ~2.000)** | Nadie sabe que hay una serie (Bob) ni por qué volver. |
| Largos L01-L03 | **0-2 vistas cada uno** | YouTube no los enseña a nadie: el público de Shorts no salta a largos y los títulos no se buscan. |

Mejores casos para copiar: **003 Pompeya** (82 % visto, 63 % llega al final: peligro + reloj), **025 Napoleón y conejos**
(1.595 vistas: imagen absurda), **033 panadero del Titanic** (84 % visto), **029 melaza** (59 % enganchados: ola gigante en
el fotograma 0). Lo común: **algo grande y raro pasando YA en el primer fotograma**.

## 2. Las causas, por orden de importancia

1. **El primer segundo es estático y pequeño.** Mirando los fotogramas 0-3 s del 025 y del 042: Bob ocupa ~15 % de la
   pantalla, el fondo es plano, y **los 3 primeros segundos son casi el mismo dibujo**. Encima, el Ledger + titular + subtítulo
   compiten por la vista. En el feed, eso parece «otro vídeo de datos» → se desliza. *Cambiar los textos del gancho (lo que
   hicimos el 17-12 con 037-042) no movió el techo: el problema es lo que se VE, no lo que se dice.*
2. **La frase 2 sigue dando la respuesta.** Ej. 042: «You'd never guess who died last…» y a los 3 s: «The son of the first».
   Pregunta cerrada → no hay motivo para quedarse → solo 30 % llega al final.
3. **No hay motivo para comentar ni compartir.** La pregunta solo escrita, al final, cuando ya se ha ido el 70 %.
4. **No hay motivo para suscribirse.** Bob es lo único nuestro, pero el espectador no sabe que «Bob muere en cada vídeo»
   hasta que ve varios. La promesa de la serie no se ve en el primer segundo.
5. **Largos sin puente.** 98 % de nuestro público viene del feed de Shorts; desde ahí nadie llega al largo si el Short no
   lleva «Vídeo relacionado» (solo a mano en Studio) y si el largo no tiene título que se busque.

Lo que **NO** es el problema (según los datos): la cantidad (3 al día no bajó las vistas por Short: todos ~1.000), la
duración (los de 21-24 s no fueron mejor que los de 28 s) ni el tema (los temas «flojos» y los «buenos» acaban en el mismo
techo). Por eso **mantenemos 3 Shorts al día** (corrijo lo que recomendé el 17-12).

## 3. Qué cambiamos (reglas 25-30 de `docs/06-retencion.md`, desde el Short 044)

25. **Primer plano en el fotograma 0**: Bob GRANDE (≥45 % del alto de la pantalla, cara visible) y **algo moviéndose hacia
    él ya en el fotograma 0** (cámara que empuja, objeto que cae/vuela, temblor). Nada estático los 2 primeros segundos.
26. **Sello de serie en vez del Ledger los 2 primeros segundos**: etiqueta «BOB DIES IN EVERY VIDEO» arriba (sin número:
    el usuario no quiere contador). El Ledger entra a los 2 s. Así quien llega desde el feed sabe al instante qué serie es.
27. **Bucle abierto hasta el final**: ninguna frase entre la 2 y la penúltima responde la pregunta del gancho. Respuesta +
    muerte de Bob en los últimos ~5 s, y bucle al fotograma 0.
28. **Pregunta de comentarios HABLADA** en la última frase (≤8 palabras, se contesta con «yes/no» o una palabra) y también en
    pantalla. *Cambia la regla 19-6 («solo en pantalla»): con 3 comentarios en 37 vídeos, la regla no funciona.*
29. **Una sola frase grande en pantalla a la vez**, y más grande que el subtítulo; nada de texto de contexto.
30. **Duración 22-28 s**, voz a ~1,10.

## 4. Lo que tiene que hacer el usuario (5-10 min en YouTube Studio, el API no deja)

- **«Vídeo relacionado»** en 043 (tráiler del Titanic) → L04, y en 022/013-016 → L02. Es el único puente Shorts → largo.
- **Tráiler del canal y sección destacada** «Bob dies in every era» en la página del canal.
- Comprobar en Studio que 037, 043 y L04 están en la lista «Bob Dies in Every Era» (la API devolvió 409).
- Decir **sí o no** a retitular L01-L03 con títulos que se buscan (preparados en los JSON, campo `titulo_anterior`).

## 5. Monetizar: los números reales

YouTube Partner Program con anuncios = **1.000 suscriptores + 4.000 h de largos en 12 meses**, **o** 1.000 suscriptores +
**10 millones de vistas de Shorts en 90 días** (~111.000 al día; hoy hacemos ~2.000 al día). Con Shorts en ~1.000 vistas,
ninguno de los dos caminos llega. **Hay que romper el techo primero**: cuando un Short pase el grupo de prueba puede dar
50.000-500.000 vistas de golpe, y ahí es donde llegan los suscriptores. Por eso los próximos días son de **prueba medida**:
comparamos «vistas enganchadas %» de 044-047 contra la media de 47 % (lanzar «Diagnóstico» 2-3 días después).
Si suben a ≥60 % → las reglas 25-30 se quedan; si no, cambiamos de formato (siguiente candidato: POV «You wake up as…»
en primera persona, todo el vídeo en primer plano).
