# Retención: reglas para todos los Shorts (desde el 2026-12-07)

Los dos primeros Shorts (001 y 002) salieron públicos, pero con 0-2 vistas: empezaban en un plano tranquilo (mapa oscuro / fachada) y
duraban más de 60 s. En el feed se decide en el **primer segundo**. A partir de ahora:

1. **Apertura en frío.** El fotograma 0 es el **clímax**, no el principio de la historia (la ciudad ardiendo, el hueco secreto brillando, el edificio cayendo).
   Ya en movimiento: llamas, chispas, cámara empujando. Nada oscuro ni quieto.
2. **Texto grande en pantalla desde el fotograma 0** (3-5 palabras, sin aparecer con fundido): se lee antes de que suene la voz.
3. **Golpe de sonido en t = 0** (golpe + whoosh) y ambiente ya sonando.
4. **Gancho hablado desde t = 0**, ≤ 5 s, con pregunta abierta. Puntuación ≥ 60 en `hookscore.py` (con cifras en dígitos).
5. **Rebobinado** al origen justo después del gancho (al usuario le gusta el rewind): "Rewind. 1666…".
6. **Duración ~40-45 s.** Una idea por frase, nada de relleno.
7. **Cambio visual cada ≤ 2 s** (corte, zoom, texto nuevo, personaje).
8. **Bob** muere hacia el 70 % del vídeo: "…Bob, you absolute idiot."
   - **Que se entienda por qué muere** (2026-12-07): antes de morir hay que ver la causa y su decisión tonta.
     Primero un plano que **plantea el peligro**: se ve lo que le va a caer, la multitud que se acerca o la pared socavada.
     Luego **Bob hace la tontería**, mirando a cámara o con un texto corto que la explique («SELFIE?» o «SHORTCUT»).
     Por último, **causa → muerte**, con la causa dentro del plano.
     Lo que no vale: que le caiga algo que no se ha visto venir (como la gente encima en la Mona Lisa, que no se entendía).
   - **Que el muerto dure poco**: el fantasma sube en ~1 s y se corta al siguiente plano.
     La pausa antes de la línea siguiente es de 0,4–0,6 s, no de 1,2.
9. **Bucle:** el final vuelve exactamente al fotograma 0 (el clímax) y la última frase enlaza con la primera.

## Revisión 2026-12-07 (2): lo que dicen las vistas reales

Datos del canal (diagnóstico de la API, 7-12): 001 Gran Incendio **169**, **002 Pirámide 2.158**, 003 Pompeya **272**, 004 Titanic **7**.
La API no da la retención por segundo, pero sí el patrón: solo funcionó el gancho que es **un dato concreto y raro sobre algo que todos
conocen y que se ve en pantalla** («todo el mundo entra en la Gran Pirámide por un agujero de ladrones»). Reglas nuevas (prioridad sobre las de arriba):

10. **El gancho tiene que ser un "¿qué?" visual en ≤3 s.** Algo famoso + un detalle que no encaja, y ese detalle **se ve** en el fotograma 0
    (la pared VACÍA del Louvre con la cola delante; el agujero en la pirámide). Si hay que imaginarlo, no vale.
11. **Prohibido "Rewind. <fecha>." como segunda frase.** Es una frase muerta justo donde la gente decide quedarse (003 y 004).
    La segunda frase **ya es acción** y sube la apuesta; la fecha va en el Ledger, no en la voz.
12. **El rebobinado se ve, no se dice**: el efecto ◀◀ puede ir, pero sin pararse a narrarlo.
13. **El bucle abierto se paga al final** (la última frase responde al gancho y enlaza con la primera).
14. **Una idea por frase, ≤12 palabras**, ~110-120 palabras en total (≈40-45 s). Nada de nombres propios que no aporten (fuera "Vincenzo Peruggia" de la voz: va en pantalla).
15. El hookscore es una ayuda, no la verdad: 003 sacó 76 y fracasó; 002 sacó 56 y funcionó. Manda la regla 10.

## Regla 16 (2026-12-07): recompensas constantes («dopamina») — EN PRUEBA con el Short 008
- ~~Barra BOB DANGER~~ → **descartada por el usuario** (7-12). Bob sigue apareciendo en varias escenas haciendo tonterías.
- **Quiz A/B/C** con cuenta atrás 3-2-1 al principio; la respuesta llega a mitad/final (bucle abierto) y un recordatorio «A? B? C?» queda en pantalla.
- **Números tragaperras** (cifras que ruedan, tics, ding y golpe de zoom al pararse).
- **Música sintetizada** (bien audible: el usuario no la oía a 0,2) a 120 ppm que **calla** antes de cada revelación (subida + silencio + golpe).
- **Freeze «WAIT.»** con disco rayado para el giro de la historia.
- **Subtítulos que saltan**: la palabra que se dice crece y las palabras clave (cifras y `clave` del guion) van en amarillo.
- Destellos suaves y nunca más de ~2 por segundo (fotosensibilidad). Medir la retención del 008 contra 005-007 antes de hacerlo regla fija.

## Regla 17 (2026-12-08): CONTEXTO en los primeros 5 segundos
- El espectador tiene que saber en 5 s **qué está viendo, dónde, cuándo y qué está pasando**, dicho con palabras simples.
- Nada de nombres propios sin explicar (lugares, personas, ciudades antiguas). Si hace falta un nombre, va con su explicación al lado.
- Tema que la gente reconozca en 1 segundo (algo famoso o el día a día) + un dato que sorprenda. Lindisfarne v2 y Troya v2 fallaron en esto.

## 18. Fórmula «90 %» (prueba 011, 2026-12-08)
- **Duración ~25-30 s** (no 40-46): el % visto es lo que más pesa en Shorts, y es mucho más fácil acercarse al 90 % (y pasar del 100 % con bucle) si es corto.
- **La respuesta del quiz va al ~70 %**, no a la mitad: quien quiere saberla se queda casi hasta el final.
- **Pregunta abierta al final** (sin respuesta única) + «COMMENT ↓»: da comentarios y enlaza con el fotograma 0 para el bucle.
- **Bob muere SIEMPRE (es el sello del canal)**, pero con muerte y frase distintas en cada vídeo. Nada de repetir «Bob, you absolute idiot».
- Medir en Studio: «Visto frente a deslizado» (objetivo ≥70-80 %) y % medio visto (objetivo ≥90 %). Las cifras de referencia son de blogs de creadores, no oficiales de YouTube.

## Regla 19 (2026-12-09): las 7 reglas de ritmo (aprobadas por el usuario) — PRIORIDAD sobre las anteriores
Diagnóstico: narración a ~2,3 palabras/s (lenta), cuenta atrás hablada en los s 4-7, ganchos de 15-21 palabras, Shorts de 40-49 s,
pausas (cuenta atrás, WAIT, muerte) y 2-4 frases después de la recompensa.
1. **22-28 s**, ≤70 palabras, narrador a **~3 palabras/s** (acelerar la voz ~15-20 %).
2. **Gancho ≤8 palabras, ≤2,5 s**, y lo raro **se ve en el fotograma 0**.
3. **Sin cuenta atrás hablada** («Guess. You've got three seconds» fuera). La pregunta puede quedar escrita en pantalla sin parar la historia.
4. **Respuesta + muerte de Bob en el último 10 %, juntas**; la última palabra enlaza con la primera (bucle). Nada después de la recompensa.
5. **Mini-giro cada 5-6 s** («y lo peor…», «pero…») en vez de pausas o freezes.
6. **Pregunta para comentar solo en texto de pantalla al final**, no hablada.
7. **Prueba A/B**: mismo tema en versión 25 s rápida y versión 40 s, para medir la diferencia.

### Datos reales (YouTube Analytics, 9-12, con ~2 días de retraso)
| Short | Duración | % medio visto | Dónde cae |
|---|---|---|---|
| 001 Gran Incendio | 64 s | 39 % | s 7-17 (pierde la mitad) |
| 002 Pirámide | 67 s | 64 % | s 4-11 y a mitad |
| 003 Pompeya | 45 s | **91 %** | sin caídas fuertes, baja suave |
| 004 Titanic | 49 s | 88 % (35 vistas, casi todo búsqueda) | — |

### Ajuste de la regla 19 (2026-12-10, tras ver la prueba A/B)
- **Velocidad: punto medio, `velocidad` 1.10** (+10 %, no +18 %: al usuario le sonaba rara). Mantener huecos cortos (`hueco` 0.15).
- **Menos datos por vídeo: máximo 3-4 datos** (el 017 metía 8 en 24 s y satura). Duración ~25-30 s.
- **Una idea por plano y un mini-giro cada 5-6 s** («pero…», «y lo peor…»): el giro es la recompensa, no un dato más.

## Regla 20 (2026-12-10): los datos se eligen por ENGANCHE, no por importancia
Antes de meter un dato en el guion, pasa este filtro (si no pasa ninguno, fuera del vídeo: al Ledger o a la descripción):
1. **¿Sorprende?** Va contra lo que todo el mundo cree (0 cuernos, la estatua no era verde).
2. **¿Se puede ENSEÑAR con una imagen rara o divertida?** Si solo se puede decir, pierde fuerza.
3. **¿Lo contarías en una comida?** Si el espectador no se lo contaría a nadie, no engancha.
4. **¿Abre o paga una curiosidad?** Cada dato o crea una pregunta o la responde con un giro.
Un dato «importante» (fecha, nombre, contexto) entra **solo si cumple al menos uno**, o si hace falta para entender
(regla 17: qué, dónde, cuándo en 5 s). Ejemplo 017: «Noruega, 1943» no engancha (fuera de la voz, va en el Ledger);
«cascos con cuernos de verdad, 1.700 años antes» sí (giro).

## Regla 21 (2026-12-10): ganchos MUY fuertes y el s 4-10 blindado
**Datos (curva de YouTube Analytics, del s 0 al 10):** el gancho pierde ~10-16 % hasta el s 4 (001: 1,12→1,05; 002: 1,40→1,17; 003: 1,69→1,42),
pero **del s 4 al 10 se pierde otro ~20-30 %** (001: 1,05→0,71; 002: 1,17→0,84; 003: 1,42→1,04). Fallan las dos cosas, y la segunda más.
**El gancho:**
1. **Imagen imposible + frase de choque, con el contexto dentro.** Ej.: «A man walked out of the Louvre with the Mona Lisa under his shirt.»
   (qué, dónde y la sorpresa en una frase). Nada de «You know X… Why?» ni preguntas de profe.
2. **Lo que pasa, no lo que sabes**: acción, peligro, algo absurdo o asqueroso que ocurre AHORA en pantalla.
3. **Promesa de recompensa** cuando cabe: «…and it gets worse.» / «Wait for the sponge.»
4. Tipos que usar (rotar): imposible-pero-real · peligro inminente con cuenta atrás visual · «you are there» (tú, 12 años, 1900, tu trabajo es…) ·
   objeto famoso con un detalle que no encaja · cifra absurda con prueba en pantalla.
**El s 4-10 (la frase 2):**
5. **La frase 2 nunca explica: sube la apuesta** («And nobody noticed for 24 hours.»). La explicación llega más tarde, a trozos.
6. **Cambio visual fuerte en el s 3-4** (plano nuevo, zoom, personaje que entra) justo cuando acaba el gancho.
**Control de gancho:** checklist 1-6 + `hookscore.py` como lectura secundaria (premia «you» + «why» y nos llevaba a ganchos iguales;
002 sacó 56 y es el más visto, 013 saca 73 con un gancho largo). Se apuntan las dos cosas en el guion.

### Regla 21b (2026-12-10): cómo escribir la FRASE 2
**Prueba:** después de la frase 2, ¿el espectador tiene MÁS preguntas que antes? Si la frase 2 responde o explica el gancho → reescribir.
Forma: ≤10 palabras, sin fechas ni nombres (van en el Ledger), empieza por la acción («And…», «But…», «Then…»), y con **plano nuevo** al empezar.
Técnicas (rotar):
1. **Escalada:** lo de antes era malo, esto es peor. «And one sponge. On a stick.»
2. **Consecuencia inmediata:** lo siguiente que pasa en la historia, no el fondo. «Then the air in New York started eating her.»
3. **Detalle absurdo que se VE.** «He walked out with it under his shirt.»
4. **Reloj:** pone un límite de tiempo. «He had 18 hours.»
5. **Cabo suelto:** algo raro que no se explica todavía. «And nobody noticed for a whole day.»
6. **Bob en peligro pronto:** Bob aparece haciendo algo tonto en el s 4-6; como todos saben que Bob muere, se quedan a ver CÓMO.
Antes → después:
- 010: «So what did you wipe with? Three seconds.» → «And one sponge. On a stick.»
- 009: «Guess. You've got three seconds.» → «Then New York's air started eating her.»
- 005: «One Monday, with the Louvre closed, a handyman lifted it off the wall.» → «The thief walked out with it under his shirt.»
- 002: «Around AD 820, the caliph's men hacked straight into the stone…» → «They dug for weeks. And missed the real door by a few metres.»

## Regla 22 (2026-12-17): el gancho pasa el control automático
Todo guion desde el 037 pasa `herramientas/control_gancho.py` (job `gancho` de `producir.yml`): frases 1+2 con hookscore ≥ 60,
frase 1 ≤ 9 palabras en Shorts, sin empezar por fecha o sitio, sin dar la respuesta, `gancho.texto_pantalla` de ≤ 5 palabras que
no sea fecha/sitio, y `pregunta_final` concreta (no «what do you think?»). Detalle y fórmulas en `docs/10-ganchos.md`.

## Regla 23 (2026-12-17): Bob en peligro en el fotograma 0
El primer fotograma enseña a Bob ya metido en el peligro del vídeo + el texto de pantalla (tensión, no fecha). El contexto
(qué/dónde/cuándo) llega en la frase 3, antes del segundo 5-6.

## Regla 24 (2026-12-17): una promesa que se repite = suscriptores
Cada Short termina con «TOMORROW: BOB VS. ___» (o el enlace al episodio largo) y entra en una lista de reproducción (`lista` en
el guion). Los largos llevan títulos que la gente busca («…, Hour by Hour (Animated)») y apertura en frío con el peligro.

## Reglas 25-30 (2026-12-20): romper el techo de ~1.000 vistas (datos en `docs/11-analisis-techo-1000.md`)
Con 25 Shorts parados en ~1.000 vistas, solo ~47 % de vistas «enganchadas» y ~30 % llegando al final:
- **25. Primer plano en el fotograma 0**: Bob ≥ 45 % del alto (escala ≥ 3 del stickman), cara visible, y algo moviéndose hacia él
  desde el fotograma 0 (cámara que empuja, objeto que cae, temblor). Nada estático los 2 primeros segundos.
- **26. Sello de serie los 2 primeros segundos** («BOB DIES IN EVERY VIDEO», sin número) en lugar del Ledger; el Ledger entra a los 2 s.
- **27. Bucle abierto hasta el final**: ninguna frase entre la 2 y la penúltima responde al gancho. Respuesta + muerte de Bob al final.
- **28. Pregunta de comentarios hablada** (última frase, ≤ 8 palabras, se contesta con una palabra) + en pantalla. Sustituye a la 19-6.
- **29. Una sola frase grande** en pantalla a la vez, mayor que el subtítulo.
- **30. 22-28 s**, voz ~1,10. Se mantiene el ritmo de 3 Shorts al día (los datos no muestran que perjudique).
Medida de éxito: `engagedViews / views` ≥ 60 % (hoy 47 %) y > 2.000 vistas en 48 h.
