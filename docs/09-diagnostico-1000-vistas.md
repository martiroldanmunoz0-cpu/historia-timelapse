# Por qué nos quedamos en ~1.000 vistas, sin suscriptores y sin nadie en los largos (17-12-2026)

Datos usados: `data/diagnostico.json` (último del 10-12, con YouTube Analytics), los 36 guiones de Shorts, los 3 largos
y los fotogramas del Short de hoy (036). vidIQ no tiene canal conectado ni créditos (hasta el 29-12), y desde esta sesión
no se puede lanzar el diagnóstico nuevo (GitHub da 403 al subir): **en cuanto vuelva el acceso, lanzar «Diagnóstico» para
confirmar con los números de la semana del 11 al 17.**

## 1. La «jaula de las 1.000 vistas» de los Shorts

Cómo funciona: YouTube enseña cada Short a un primer grupo pequeño (unos cientos a ~1.000 personas). Si en ese grupo
mucha gente **lo desliza** (lo pasa sin quedarse) o no lo ve entero, lo para. Por eso casi todos se quedan en 100-1.500:
no es mala suerte, es la prueba que no pasamos. Lo que la decide son los **2 primeros segundos** y si se ve entero.

### Lo que dicen nuestros propios números

| Grupo | Ganchos | Vistas |
|---|---|---|
| 002 Pirámide, 008 Eiffel, 009 Estatua, 005 Mona Lisa, 003 Pompeya | **pregunta abierta + monumento que todo el mundo reconoce** (hookscore 54-76) | **815-2.172** |
| 013-016 serie Londres 1940 | «You're in Britain, 1939…» (sitio + año, nada que se vea raro) | **0-77** |
| 019-036 (todos desde el 10-12) | **frases cerradas** (hookscore **35-49**, todos por debajo del mínimo 60) | (por medir; el usuario dice ~1.000 como techo) |

**Error nº 1 — los ganchos regalan la respuesta.** «Australia went to war with birds. **And lost.**» / «The baker went for a
drink. **He survived.**» / «Lincoln was a wrestler. **He lost once.**» En 2 s el espectador ya sabe el final → no hay motivo
para quedarse → desliza. Los que funcionaron dejaban una pregunta sin cerrar («Why did 1,000 stay?», «What color was it?»).

**Error nº 2 — el fotograma 0 abre con contexto, no con algo raro.** El 036 abre con el texto «AMERICA, 1830s». La fecha y el
sitio no enganchan a nadie: tienen que ir DENTRO de algo que choque (regla 17 y 21), nunca como titular.

**Error nº 3 — nuestro sello (Bob) aparece al final.** Bob sale en el 60-70 % del vídeo. Lo único que nos distingue de los
miles de canales de «datos curiosos de historia» está escondido donde ya no queda nadie. El que viene de la pestaña Shorts
ve «otro vídeo de datos» y lo pasa.

**Error nº 4 — temas ya muy vistos.** Guerra de los emús, melaza de Boston, Lincoln luchador, plaga del baile, Barbanegra:
son los temas más repetidos de los Shorts de historia. Mucha gente del primer grupo **ya los ha visto** → desliza.
Nuestros mejores fueron **monumentos famosos con un secreto** (Pirámide, Eiffel, Estatua, Mona Lisa, Pompeya).

**Error nº 5 — tres textos peleándose.** Barra del Ledger + titular grande + subtítulo + sello, todo a la vez. En móvil el ojo
no sabe dónde mirar en el segundo 1. El titular grande no debe repetir lo que dice el subtítulo.

**Error nº 6 — la pregunta final es genérica.** «Would you…?», «What do you think?» no provocan comentarios. Una pregunta
buena se contesta con **una palabra o una elección** (A o B) y tiene una respuesta que la gente quiere defender.

## 2. Por qué no hay suscriptores (11 con ~7.600 vistas, 10-12)

Nadie se suscribe a «datos sueltos»: se suscribe a **una promesa que se repite**. Hoy cada Short es un tema suelto sin hilo,
y lo que se repite (Bob) sale al final. Además nunca le decimos al espectador qué pasará mañana.

Arreglo:
1. **Bob en el fotograma 0, en peligro** (ya se sabe que va a morir: la pregunta es CÓMO). Eso es una serie, no un dato.
2. **Final con anzuelo del siguiente**: en el texto final, «TOMORROW: BOB VS. ___» (no hablado, regla 19-6).
3. **Listas de reproducción** por serie: los Shorts se añaden solos a su lista (hecho en `publicar.py`, campo `lista`).
4. **El usuario (Studio, 5 min):** tráiler del canal = el mejor Short; sección «Bob dies in every era» en la página del canal.

## 3. Por qué en los vídeos largos no entra nadie (L01 = 1 vista, L02 = 1 vista)

Con 1 vista el problema no es el vídeo: **YouTube casi no lo enseña** (0 impresiones). Causas, por orden:
1. **El canal no está verificado** (pendiente desde el 07-12). Sin verificar, **la miniatura propia no se sube** y el largo sale
   con un fotograma al azar: nadie hace clic. → **El usuario: youtube.com/verify (2 minutos, con el móvil).** Es lo primero.
2. **Los Shorts no llevan al largo.** El público de Shorts no pasa solo a los largos; el puente es el «Vídeo relacionado» de
   cada Short (solo se pone a mano en Studio: la API no deja). → El usuario: en cada Short de la serie, Editar → Vídeo relacionado.
3. **Los títulos no se buscan.** «You Wake Up in London, September 7th, 1940. You Have 10 Hours.» no lo escribe nadie en el
   buscador, y un canal de 11 suscriptores solo recibe tráfico de **búsqueda**. Títulos nuevos (abajo) con lo que la gente
   busca de verdad, y el gancho en la miniatura.
4. **L02 tiene «insertable: no» y estadísticas ocultas** (status del diagnóstico). Revisar en Studio → Detalles → Mostrar más.

Títulos nuevos (reempaquetar cuando vuelva el acceso a GitHub; ya están en los guiones):
- L01: «How the Great Pyramid Was Really Built (Animated)»
- L02: «What Life Was Like in London During the Blitz (Animated)»
- L03: «The Last Day of Pompeii, Hour by Hour (Animated)»
- L04: «What It Was Really Like on the Titanic, Hour by Hour (Animated)»

## 4. Lo que cambia desde hoy (reglas 22-24 de `docs/06-retencion.md` y `docs/10-ganchos.md`)

- **Control de gancho automático** (`herramientas/control_gancho.py`): `producir.yml` no deja producir un Short si el gancho
  hablado < 60, si empieza por fecha («In 1858…»), si responde a su propia pregunta, si el primer texto de pantalla es
  sitio/año o si Bob no sale en el fotograma 0.
- **Temas:** monumento o cosa que todo el mundo reconoce + secreto/peligro que se ve. Nada de los «top 20» de datos curiosos.
- **Una sola frase grande en pantalla** a la vez, y nunca igual que el subtítulo.
- **Frecuencia:** 3 Shorts al día no es el problema, pero tampoco ayuda: YouTube juzga cada Short por separado y uno flojo no
  castiga a los demás, aunque sí reparte nuestras horas. **Recomiendo 2 Shorts muy buenos al día** en vez de 3 normales
  (si el usuario prefiere 3, se siguen haciendo 3).
