# Sistema de ganchos (17-12-2026) — obligatorio para todos los Shorts y largos

El gancho no es una frase: son **tres capas que llegan a la vez en los 2 primeros segundos**. Si una falla, se desliza.

| Capa | Qué es | Regla |
|---|---|---|
| **Imagen (fotograma 0)** | Lo que se ve antes de oír nada | Algo famoso que se reconoce en 1 s **+ un detalle que no encaja**, y **Bob ya en peligro**. Movimiento desde el fotograma 0. |
| **Texto en pantalla** | 2-5 palabras grandes | Una **tensión o pregunta** («19 FELL. 0 DIED?»). Nunca la fecha ni el sitio solos. No repite el subtítulo. |
| **Voz** (frases 1+2, ~4 s) | Lo que dice el narrador | Frase 1 ≤ 9 palabras, golpe. Frase 2 **sube la apuesta** (regla 21b). Juntas: hookscore ≥ 60. **No se responde la pregunta hasta el final.** |

## Las 9 fórmulas que usamos (rotarlas; nunca la misma dos Shorts seguidos)

1. **Lo imposible que pasó:** «21 elephants just walked onto the Brooklyn Bridge.»
2. **Tú estás ahí:** «You're the President. Soldiers just ate your dinner.»
3. **Lo que no deberías ver:** «There's a sealed room behind Lincoln's head.»
4. **Debería no existir:** «This tower should have collapsed 800 years ago.»
5. **El dato que no cuadra:** «19 men fell off the Golden Gate Bridge. None died.»
6. **La coincidencia macabra:** «You'd never guess who died last at Hoover Dam.»
7. **Cuenta atrás:** «You wake up on the Titanic, 17 hours before the iceberg.»
8. **Mito que se rompe (solo con imagen que lo enseñe):** «You've never seen a real Viking helmet.»
9. **Bob primero:** «Bob is about to touch the most dangerous thing in Paris.» (la pregunta es CÓMO muere)

## Prohibido en la frase 1

- Empezar por fecha o sitio: «In 1858…», «London, 1940…», «In the 1830s…». La fecha va DENTRO o en la frase 3.
- Cerrar la historia: «…and lost», «…he survived», «…it worked». Eso es el final, no el gancho.
- Palabras vacías: «interesting», «crazy», «did you know», «fact», «history».
- Nombres que nadie conoce (regla 17): si hace falta, se dice qué es («the engineer», «the sculptor»).

## Las preguntas para comentar (texto final, regla 19-6)

Se contestan con **una palabra o una elección**, y la gente quiere defender su respuesta:
- Elección: «PUSH IT OR HOLD IT? ↓», «WOULD YOU HAVE CROSSED? YES / NO ↓»
- Lista personal: «WHAT WOULD YOU PUT INSIDE? ↓», «WHAT WOULD YOU SAVE FIRST? ↓»
- Nada de «What do you think?» ni «Would you…?» sin opciones claras.
- Debajo, el anzuelo del siguiente: «TOMORROW: BOB VS. ___».

## Control (lo pasa `herramientas/control_gancho.py`, también en `producir.yml`)

1. Hookscore (frases 1+2) ≥ 60.
2. Frase 1 ≤ 9 palabras y no empieza por fecha ni sitio.
3. La frase 1 no contiene la respuesta (sin «and lost / survived / won / worked / failed»).
4. `gancho.texto_pantalla` existe, ≤ 5 palabras y no es solo fecha/sitio.
5. `gancho.bob_fotograma0` = true (Bob se ve en el fotograma 0).
6. `pregunta_final` existe (texto en pantalla), sin «what do you think».

## Banco de ganchos para los próximos (temas que todo el mundo reconoce)

- Big Ben: «The world's most famous bell has been cracked since 1859.»
- Taj Mahal: «During World War 2, they hid the Taj Mahal.» (andamios de bambú, 1942)
- Stonehenge: «Someone bought Stonehenge at an auction. For his wife.» (Cecil Chubb, 1915)
- Empire State: «You'd never guess how fast they built the Empire State Building.» (410 días)
- Sphinx: «You've never seen the Sphinx's nose. Nobody has for 600 years.»
- Great Wall: «This wall is held together with rice.»
- Machu Picchu: «For 400 years, nobody outside knew this city existed.»
- Tower Bridge: «In 1952, a bus jumped Tower Bridge while it was opening.»
- Colosseum: «You'd never guess the Colosseum used to flood. With boats inside.»
- Eiffel Tower: «A man sold the Eiffel Tower. Twice.» (Victor Lustig, 1925)
- Statue of Liberty: «There used to be a staircase to the torch. It's been closed since 1916.»
- Titanic: «She survived the Titanic. Then its sister ship sank under her too.» (Violet Jessop, Britannic 1916)
- Pyramids: «Cleopatra's Egypt had a tourist problem: the pyramids were already ancient.»
