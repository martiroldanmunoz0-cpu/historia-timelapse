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
