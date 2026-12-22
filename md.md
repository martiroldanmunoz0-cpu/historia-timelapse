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
- 2026-12-06 — **Del repo `clipping` solo quería el PANEL.** Nada de personajes, voz ni producción de allí
  (todo eso se decide ahora, en este proyecto).
- 2026-12-06 — **Personajes: tipo stickman** con **cabeza redonda y cuerpo redondo**, y detalles según el oficio
  (p. ej. constructor → casco, herramientas…). Va a mandar una **imagen de referencia**.
- 2026-12-06 — Mandó la **imagen de referencia**: stickman de cabeza redonda grande, ojos con párpado caído, cuerpo de
  judía con la ropa, brazos/piernas de palo, planos sobre fondo detallado, subtítulos en caja oscura. «Así quiero que sean.»
- 2026-12-06 — Orden: **primero aclarar personajes, voz y todo**; **después** conectar APIs y todo lo demás.
- 2026-12-06 — Los personajes **reaccionan con el entorno** (el constructor da con el martillo, etc.), todos ellos.
- 2026-12-06 — Si el guion pide **personajes nuevos, se crean**; **no reutilizar personajes**.
- 2026-12-06 — **Expresiones en la cara** y gestos (cansado → se remanga y se quita el sudor con el brazo…).
- 2026-12-06 — Duda: ¿personajes que hablan entre ellos (muchas voces, pagar ElevenLabs) o narrador externo? Pide ayuda.
  → Recomendado: **narrador + frases cortas de personajes** con ElevenLabs Creator (`docs/04-personajes-y-produccion.md`).
  Pendiente su decisión.
- 2026-12-06 — **Le gustan los personajes.** Pide **más cosas en el fondo** → hecho: nubes, pájaros, colinas con cipreses y
  templos, andamios con trabajadores pequeños (cada uno haciendo algo), grúa con hombre en la rueda, carro de bueyes, tienda, ánforas, polvo.
- 2026-12-06 — **No quiere pagar voces (nada de ElevenLabs).** Quiere opciones **gratis**: varias voces parecidas a las de canales de
  TikTok/YouTube para elegir. → Muestras con **Kokoro-82M** (gratis, Apache 2.0) en `muestras/voces/` (workflow `voces-muestra.yml`).
  No se imita la voz de ningún creador concreto: estilos típicos del nicho.
- 2026-12-06 — **Voz del narrador = su audio** `Audio_Cloud_2.mp3` (es el mismo `original.mp3` de clipping: su voz IA). Se clona gratis
  con VoxCPM2 en Actions (`voz-narrador.yml`), referencia `assets/voz/narrador.wav` (21,6 s) + `narrador.txt`.
- 2026-12-06 — **Voces de personajes elegidas:** SÍ P01 obrero, P02 arquitecto, P03 cantero, P05 gladiador, P06 Ledger Keeper,
  P07 mujer romana, P09 anciana. **NO** P04 (emperador) ni P10 (guardia papal). **P08 (niño): más de niño** → variantes P08a–e.
- 2026-12-06 — **Avisar cuando estén las voces** y entonces **generar una prueba con todo** (narrador clonado + personajes con voz
  y boca + fondos + Ledger + subtítulos + efectos) y mandársela por el chat.
- 2026-12-06 — **Repo público** para que funcione el panel (GitHub Pages gratis). Desde aquí no se puede (el proxy bloquea
  cambiar ajustes del repo): lo hace el usuario en Settings → General → Change visibility, y Settings → Pages → Source: GitHub Actions.
  Panel: https://martiroldanmunoz0-cpu.github.io/historia-timelapse/
- 2026-12-06 — **Todo en inglés. Nada de narradores en español** (se descarta la pista de audio en español por ahora).
  Cuando esté el vídeo de prueba, mandarlo por el chat.
- 2026-12-06 — Vídeo de prueba: **le gusta bastante**. Cambios pedidos (hechos): fuera las **casas/templos que no pintan** en el fondo
  de escenas medievales; **más detalle** (pinos, farolas, hierba, carro de bueyes, cabras, saqueador, polvo, piedras que ruedan);
  **el último fotograma igual al primero** (bucle: ▶▶ hasta 2026 y acaba exacto en el fotograma 0) para que no se note el final.
  → Regla para todos los Shorts: **final en bucle**.
- 2026-12-06 — **Voz de niño: "la que quieras"** → elegida **P08c** (am_puck, niño travieso).
- 2026-12-06 — **El nicho pasa a ser HISTORIA en general**: cosas pasadas y cosas que fueron pasando (hechos, épocas, lugares
  que cambian con el tiempo), no solo monumentos. Le gustó mucho más la v2 del Coliseo.
- 2026-12-06 — **Más detalle**. Le gusta mucho el **rebobinado donde aparecen los andamios/vigas**: mantenerlo y potenciarlo.
- 2026-12-06 — **Más ambiente y AMBIENTADO EN LA ÉPOCA**: ropa, casas, objetos, luz y sonidos de cada época (tenerlo siempre en cuenta).
  → Nueva prueba: **Notre-Dame** (1163 obra → 1345 → 1793 Revolución → 1831 Hugo → incendio 2019 → 2024), guion 903.
- 2026-12-06 — **"¿Por qué no me sale en marcha en el panel?"** → el render se hacía en la sesión de Claude, no en GitHub. Ahora existe
  `producir.yml` (voces + narrador en 3 máquinas + animación + vídeo a gh-pages + actualizar panel): TODO se produce en GitHub y se ve en el panel.
- 2026-12-06 — Le gusta Notre-Dame, pero **los dos vídeos tienen el mismo formato** (monumento de frente construyéndose). Quiere
  **formatos diferentes** (p. ej. "yendo por dentro"). → Catálogo en `docs/05-formatos.md`; fijo solo el Ledger y el bucle.
- 2026-12-06 — **Le gustan TODOS los formatos → mezclarlos** (cada vídeo un formato distinto de `docs/05-formatos.md`).
  **Empezar ya los vídeos reales** y **conectar las APIs**: que Publicar / Cambiar hora / Eliminar del panel actúen en el canal de YouTube.
  Quiere **todos los pasos de una vez**, paso a paso → `docs/CONFIGURACION.md` reescrito.
- 2026-12-06 — **No le gustan la foto de perfil ni el banner** (v1 en `canal/marca/`) → hacer otros.
- 2026-12-06 — Quiere un **elemento único, gracioso y que llame la atención, que pase en CADA vídeo**: como en TikTok @construyeloguey
  (se rompe la tele en cada vídeo) o South Park (muere siempre el mismo). Algo que se rompa, alguien que muera… (no copiar: idea propia).
- 2026-12-06 — **Elegido: BOB, el que muere siempre.** Stickman fijo con **gorro de lana rojo con pompón** (lo lleva en todas las épocas,
  con la ropa de cada época), cara de no enterarse; en CADA vídeo la historia lo mata de forma graciosa (bloque, cabeza de rey, aguja…)
  y sale su fantasmita con aureola. **SIN contador** (el usuario no lo quiere). Bob será la foto de perfil.
  (Excepción a "no reutilizar personajes": Bob es el sello del canal.)
- 2026-12-06 — **La voz se habla después** (no decidir nada de voz todavía).
- 2026-12-06: Foto de perfil elegida = opción 1 (Bob feliz con el bloque cayéndole encima, fondo amarillo). El banner (opciones 1 y 2) no le gusta: hacer otros.
- 2026-12-06: Banners 3, 4 y 5 tampoco le gustan: generar más, con estilos distintos.
- 2026-12-06: Banner elegido = opción 6 (tira de cómic: Bob en 4 épocas a punto de morir, título en medio, "BOB DOESN'T SURVIVE"). Marca cerrada: canal/marca/avatar.png + banner.png.
- 2026-12-06: Banner 6 elegido; YouTube ya conectado (diagnóstico OK, canal The Ledger of Ages). "Empieza con los Shorts" → guiones/shorts/, uno por formato. 001 = Gran Incendio de Londres (mapa vivo).
- 2026-12-06: Short 002 = Gran Pirámide (recorrido por dentro). Bob muere en cada Short (001: cortafuegos de pólvora; 002: tapones de granito).
- 2026-12-06: Cuando muere Bob, el narrador lo **nombra y lo insulta** (gracioso, apto para YouTube): remate fijo del canal **"Bob, you absolute idiot."** (p. ej. "Almost everybody. Except Bob. Bob, you absolute idiot."). Rehacer 001 y 002 con esto.
- 2026-12-06: **Solo esta vez:** cuando acabe el 002, programarlo en YouTube para las **21:00 hora española** (2026-12-06T21:00+01:00). No es una regla fija.
- 2026-12-07: 001 y 002 salieron públicos a su hora pero con 0-2 vistas. El usuario: **arreglar la retención, sobre todo los primeros segundos, que sean muy buenos.**
  Reglas nuevas para TODOS los Shorts (`docs/06-retencion.md`): apertura en frío con el clímax en movimiento en el fotograma 0, texto grande desde el
  fotograma 0, golpe de sonido en t=0, gancho hablado desde t=0 y ≥60 en hookscore, ~40-45 s, cambio visual cada ≤2 s, y el bucle vuelve al clímax.
  v2: 003 (Gran Incendio) y 004 (Pirámide). Los originales no se borran sin que el usuario lo diga.
- 2026-12-07: **NO rehacer los vídeos ya hechos** (las v2 de 001/002 quedan descartadas en `guiones/descartados/`): en su lugar, **2 Shorts nuevos y distintos**
  (con las reglas de retención de `docs/06-retencion.md`).
- 2026-12-07: **Calendario fijo:** un **vídeo largo cada 3 días** (2 días sin largo, el 3.º con largo → 2 o 3 largos por semana). Hoy lunes 7-12 sin largo;
  **mañana 8-12 sí**, luego 11, 14, 17, 20, 23… Días **sin largo: 2 Shorts**. Días **con largo: 1 Short + 1 largo**. Ver `docs/07-calendario.md`.
- 2026-12-07: **Todo vídeo lleva miniatura**, hecha **analizando las mejores miniaturas** del nicho e imitando sus características (no copiándolas). Ver `docs/08-miniaturas.md`.

- **2026-12-07:** **Nunca publicar ni programar un vídeo sin que el usuario lo apruebe** (la subida automática del 002 fue una excepción
  solo para esa vez). Producir sí; publicar/programar, solo tras su «sí». (003 y 004 quedaron programados por error; el usuario lo da por bueno.)
- **2026-12-07:** **Nada de tarea programada diaria** por ahora (costaría más gasto de API de Claude).

- **2026-12-07:** **Cuando el usuario propone un cambio, NO rehacer los vídeos ya hechos**: son ideas para los PRÓXIMOS.
- **2026-12-07:** La muerte de Bob tiene que **entenderse**: se ve el peligro y la tontería que hace antes de morir.
  Ejemplo malo: Mona Lisa, donde la gente le cae encima sin contexto. Además, **menos rato con el muerto en pantalla**
  (el fantasma sube en ~1 s y la pausa es de 0,4–0,6 s). Detalle en `docs/06-retencion.md`, punto 8. Se aplica desde el 008.
- **2026-12-07:** **La voz del narrador tiene que ser SIEMPRE la misma** de principio a fin (en el L01 cambiaba del minuto 1 al 3).
  Causa: cada frase se clonaba por separado y el control dejaba pasar tonos hasta un 40 % distintos. Ahora: control estricto
  (tono ±10 % + timbre) y ajuste final de tono y volumen a la referencia. Ver `herramientas/voz/clonar_voz.py`.
- **2026-12-07:** **Vídeos largos con MÁS escenas** (había muy pocas: un plano por frase). Ahora cada frase larga se parte en
  2-3 planos (cortes de cámara + planos de detalle con personajes), un cambio visual cada ~3 s.
- **2026-12-07:** **Nada de muñequitos de palo cutres** (los del barco en el 1:58 del L01). Si el guion pide gente (barco → capitán y
  tripulación), se crean personajes de verdad con el estilo del canal, con caras y acciones.
- **2026-12-07:** «Sí, pásalo»: llevar a `main` el control de voz y el sistema de planos para que los usen los próximos vídeos.
- **2026-12-07:** **Los EJEMPLOS del usuario son REFERENCIAS, no lo único que hay que cambiar.** Si dice «quita los muñequitos del barco»,
  hay que quitarlos de TODO el vídeo (y de los próximos) y buscar mejoras parecidas por mi cuenta. Aplicar siempre el principio, no solo el caso.
- **2026-12-07:** En los largos, **estar DENTRO de la acción** (p. ej. a pie de obra con los constructores) en vez de mirar desde fuera,
  con **muchos más personajes de verdad** en pantalla.
- **2026-12-07:** Los Shorts publicados tienen **muy poca retención** (salvo uno). **Mejorar los ganchos** con criterio de experto.
  **Rehacer el Short de mañana y el largo L01** (orden explícita: aquí sí se rehacen vídeos ya hechos).

- **2026-12-07:** Los próximos Shorts tienen que tener **cosas que den "dopamina"** para que la gente se quede y vuelva (más adictivos).
  Los próximos vídeos que pida son **de prueba**. Primero **darle ideas**, y después hacer los vídeos de prueba con las que elija.

- **2026-12-07:** «Agrega los que creas más convenientes y hacemos el Short de prueba» → Short de prueba **008-eiffel** con: barra de peligro
  de Bob (sube todo el vídeo), números tragaperras, quiz A/B/C con cuenta atrás (se resuelve más tarde), música sintetizada con subidas
  y cortes, golpes de zoom, freeze «WAIT», subtítulos que saltan en las palabras clave y bucle.

- **2026-12-07:** Short de prueba 008: **NO le gusta la barra de peligro de Bob → fuera** (no usarla más). **No oye la música** → subirla
  bastante (que se note de fondo bajo la voz).

- **2026-12-08:** Short de prueba 008 (sin barra de Bob, música alta): **«me gusta bastante más»** → este estilo de recompensas
  (quiz A/B/C, números tragaperras, música con subidas y cortes, WAIT, golpes de zoom, subtítulos que saltan, bucle) pasa a ser la **base de los
  próximos Shorts**. Sin barra de peligro de Bob. (No es un sí para publicar: preguntar antes de programar.)

- **2026-12-08:** «Empieza con los 3» → rehacer **006-troy** y **007-lindisfarne** con el estilo de recompensas del 008 y dejar listo el **008-eiffel**
  (calendario: 006 y 007 el 9-12, 008 el 10-12). Programar solo con su sí.

- **2026-12-08:** **Temas: cosas que la gente YA conoce o le interesan** (no temas que nadie sabe qué son, como «Troya» a secas).
  Mucho **día a día** de la historia (cómo vivía la gente normal: comer, dormir, trabajar, ir al baño, el colegio, el dinero…)
  y cosas famosas o cotidianas con un dato que sorprenda. Elegir siempre algo que el espectador reconozca en 1 segundo.

- **2026-12-08:** Lindisfarne (007 v2): **«me falta contexto, no sé qué me estás explicando»** → eso hace que la gente se vaya.
  REGLA: en los **primeros 5 s** queda claro **qué es, dónde, cuándo y qué pasa**, con palabras que entienda un niño de 12 años
  (nada de nombres sin explicar: «Lindisfarne», «Schliemann», «Hisarlik»…). Tema reconocible + contexto claro + dato sorprendente.
  Quiere monetizar: la retención es lo primero. 006/007 v2 **no se publican**; se proponen temas conocidos para sustituirlos.

- **2026-12-08:** «Ok, pero aplícalo en los vídeos» → hacer los Shorts **009 Estatua de la Libertad (no era verde)** y **010 baño romano**
  con la regla 17 (contexto en 5 s) + estilo de recompensas, para sustituir a 006/007 mañana 9-12. Programar solo con su sí.
- **2026-12-08:** «Ok, súbelos el día y hora que les toquen» → programados: 009 (9-12 15:00, g4-UC3c_gEs), 010 (9-12 21:00, Idw0_N7wu4U), 008 (10-12 15:00, vKc_IiXew38).
- **2026-12-08:** **No repetir siempre «Bob, you absolute idiot»** cuando muere Bob: quiere **variedad** en la frase final de Bob (para todos los próximos vídeos).
- **2026-12-08:** Hacer un **Short de prueba** analizando qué recomienda YouTube (añadir/quitar lo que haga falta) para buscar **>90 % de retención**, que la gente **comente y dé like**.
- **2026-12-08:** 011 knocker-upper v1: **«es una mierda, no me gusta nada»**. La idea no está mal, pero: no llegaría ni de broma al 90 %, **falta Bob** (salía 5 s, pequeño) y hay que **currárselo más**. → Bob tiene que ser **protagonista** de la historia, planos grandes y con más movimiento y cortes.
- **2026-12-08:** **«Si nuestro sello es que Bob muera, tiene que morir.»** Bob muere SIEMPRE; la variedad está en **cómo** muere y en la **frase** (no repetir «Bob, you absolute idiot»).
- **2026-12-08:** «Rest in peas» se leyó como una falta → **nada de juegos de palabras** en inglés que parezcan errores. Textos en pantalla sin fallos.
- **2026-12-08:** 011 knocker-upper no le convence; **nuevo Short de prehistoria** ("cómo vivían los trogloditas", algo del pasado lejano y conocido). «Sin errores.»
- **2026-12-08:** 012 «no está mal». Ojo: **una pregunta/quiz en medio del vídeo puede hacer que la gente no comente** (se queda mirando) → la pregunta para comentar, al final (o pensar dónde ponerla).
- **2026-12-08:** **Idea nueva de formato:** «cada día te despiertas en una época diferente» (guerra civil, 2.ª Guerra Mundial…). **Vídeos largos** de eso y de ellos **sacar los mejores clips cortos**. Pide ayuda para desarrollar la idea.
- **2026-12-08:** Le gusta mucho la serie **«Bob wakes up in…»** (cada episodio Bob despierta en una época, vive un día hora a hora y muere; piloto propuesto: Londres, Blitz 1940).
  Los Shorts **no se recortan tal cual del largo: se ADAPTAN a 9:16** (re-encuadrados en vertical, con su gancho y su final). **No subir 8 Shorts el mismo día** → repartirlos.
- **2026-12-08:** Calendario de la serie: **por cada largo, 4 Shorts, 2 al día**. Día 1: largo + 2 Shorts; día 2: 2 Shorts; día 3: episodio nuevo (otra época). Pregunta por qué un largo de 10 min tardaría «varios días».
- **2026-12-08:** **Nada reutilizado**: cada vídeo con escenas ORIGINALES (nada de decorados reutilizados entre episodios). Largos de **6-8 min**. «Empieza ya»: piloto de la serie (largo + 4 Shorts adaptados a 9:16).
- 2026-12-08 — **Portadas MUY buenas, que transmitan la emoción de la época.** En la de Londres 1940 (Segunda Guerra Mundial) quiere
  **más desesperación**. → Rehecha: noche del Blitz, casas ardiendo, bombarderos, una bomba cayendo con flecha roja, Bob enorme gritando
  con los brazos arriba, sudor y la taza saliendo volando; texto «NO WAY OUT». Regla: cada portada expresa la emoción fuerte del tema.

- 2026-12-08 — **Alargar el L02** (5:45 → 6-8 min) → +6 frases con escenas nuevas (tienda registrada, curva del Támesis/Isle of Dogs,
  falsas alarmas, bomba en Bank 1941, almacén de pimienta, fin de alerta 4:30) y se regeneran las voces 22, 32, 43 y 56.
  **Portada: la bomba tiene que verse como una BOMBA, no una sombra negra** → bomba dibujada con metal verde, bandas amarillas,
  aletas, brillo, estelas y halo. Regla: los objetos clave de una portada se dibujan con detalle y contraste, nunca como siluetas.

- 2026-12-08 — **Sí: programar la serie Londres 1940 como propuse.** → 11-12: 013 (15:00), L02 (19:00), 016 (21:00);
  12-12: 014 (15:00), 015 (21:00).
- **2026-12-09:** Pregunta si todo (la serie, la idea nueva) queda guardado para abrir una conversación nueva. → Sí: todo vive en `md.md` + repo.
- **2026-12-09:** **Adelantar un día:** el vídeo de mañana (008-eiffel) sale **hoy a las 12 de la noche** (10-12 00:00), y todos los del 11-12 y 12-12
  pasan un día antes: 10-12 013 15:00, L02 19:00, 016 21:00; 11-12 014 15:00, 015 21:00. Hecho con el workflow «Reprogramar».
- **2026-12-09:** **Analizar por qué los Shorts retienen tan poco** (objetivo 90 %, «no estamos ni cerca») y decir qué mejorar/añadir.
  → Diagnóstico ampliado con YouTube Analytics (falta que el usuario **habilite la YouTube Analytics API** en Google Cloud). Análisis entregado en el chat; esperar su elección.
- **2026-12-09:** YouTube Analytics API **habilitada** por el usuario. **Le gustan las 7 ideas** → son regla fija (regla 19 de `docs/06-retencion.md`):
  22-28 s y ~3 palabras/s, gancho ≤8 palabras visible en el fotograma 0, sin cuenta atrás hablada, respuesta + muerte de Bob al final con bucle,
  mini-giro cada 5-6 s, pregunta de comentarios solo en pantalla, y prueba A/B 25 s vs 40 s.
- **2026-12-09:** «Sí, hazlo» → **prueba A/B**: 017-viking-horns-fast (A, regla 19, ~25 s, voz +18 %) y 018-viking-horns-classic (B, estilo actual ~45 s).
  Mismo tema (los vikingos nunca llevaron cuernos) y misma muerte de Bob (cuernos de metal + rayo). Programar solo con su sí.
- **2026-12-10:** **REGLA DE TRATO: si Claude ve que el usuario se equivoca o está seguro de que su idea funcionará mejor, SE LO DICE**
  (no hacer siempre lo que pida si no va a tener salida). **Si el usuario insiste después, se cambia como él diga.**
- **2026-12-10:** Sobre la prueba A/B: **corto es mejor**; le gusta mucho el **mini-giro** (dopamina) y todas las ideas, pero teme que
  **mucha información de golpe sature** y la **voz +18 % le suena rara** → buscar un **punto medio de velocidad** (+8-10 %) y menos datos por vídeo.
- **2026-12-10:** **017 y 018 NO se publican** (se quedan como prueba interna).
- **2026-12-10:** **Elegir los datos por lo que ENGANCHAN, no por lo "importantes" que sean.** Cada dato tiene que mantener al espectador
  pegado a la pantalla (sorpresa, imagen rara, algo que pueda contar a otros). Un dato importante entra solo si también engancha;
  si no, fuera (o va en el Ledger/descripción). No es «quitar los importantes», es filtrar por enganche.
- **2026-12-10:** El contexto (qué/dónde/cuándo) **se queda**. **Ganchos MUCHO más fuertes**: primero un gancho que atraiga muchísimo
  y después el contexto, o el contexto DENTRO del gancho. Pregunta si falla el gancho o se van después. → Análisis: el gancho pierde ~15 %
  en 4 s, pero la fuga grande es **del s 4 al 10** (la frase de después del gancho). Regla 21 en `docs/06-retencion.md`.
- **2026-12-10:** Le parece bien la regla 21. Pide **cómo mejorar la frase 2** → regla 21b (técnicas + ejemplos antes/después).
- **2026-12-10:** «Crea un Short de prueba con todo lo nuevo» → **019-napoleon-short** (Napoleón no era bajito), reglas 19-21b. Programar solo con su sí.
- **2026-12-10:** 019: **«ahora me parece mucho mejor todo»** (velocidad, animaciones OK). Pero **la voz del narrador no le convence**
  («suena todo el rato igual»). Pide **opciones para cambiar la voz** (siguen sin pagar voces). → 11 muestras en `muestras/narrador/`
  (A0 actual, K1-K7 Kokoro, C1-C3 Chatterbox, C3 = su voz con más emoción). Esperar su elección.
- **2026-12-10:** **Voz elegida: C3 «100 %»** → **narrador nuevo = Chatterbox clonando `assets/voz/narrador.wav` con emoción**
  (exaggeration 0.75, cfg 0.4). Es la voz por defecto de `producir.yml` desde hoy (`herramientas/voz/narrador_chatterbox.py`).
  La antigua (VoxCPM2) solo si el guion pone `"motor_voz": "voxcpm"`. El 019 se rehace con la voz nueva.
- **2026-12-10:** 019 con la voz C3: **«me gusta mucho más»**. **No subirlo.** «Hagamos otro» → proponer 3 temas (regla del 7-12: primero ideas).

- 2026-12-10: Para el siguiente Short de prueba dijo "el que tu creeas" → elegido 020 Cleopatra (más cerca del iPhone que de las pirámides). Mismo trato que 019: no se sube ni programa sin su sí.
- 2026-12-10: 020 Cleopatra: **«no me parece suficientemente interesante, es algo que saltaría»**. No se publica. Lección: los datos-comparación (números abstractos, sin peligro ni escena) no enganchan; lo que mejor retuvo fue Pompeya (91 %) y Titanic (88 %): peligro/muerte, un momento concreto que se ve, misterio. Antes de animar, el tema debe pasar el «¿lo saltarías?».
- 2026-12-10: Elegir tema: «el que creas que a la gente le puede gustar» → 021 La maldición de Tutankamón.
- 2026-12-10: Serie «Bob wakes up in…»: los Shorts sacados del largo (013-016) y el largo L02 tienen muy pocas visitas. Quiere: analizar TODO el largo y sacar los momentos con más potencial viral (o rehacer el enfoque); las animaciones están bien, el problema es que la gente se quede en los Shorts y le entren ganas de ver el largo (¿portada?).
- 2026-12-10: **021 Tutankamón: «este sí que me gusta, súbelo»** → programado el 12-12 15:00 (hueco libre). «Vídeo relacionado» de las series: quiere que lo ponga yo (la API de YouTube no lo permite → avisado). **Datos sueltos valen** («primero hay que conseguir suscriptores»): se hacen LAS DOS cosas — Shorts de datos y Shorts tráiler/momentos virales que lleven al largo. 014/015 se quedan.
- 2026-12-11: **022 y 023 aprobados: «publícalos a esas horas»** → 13-12 15:00 (022 tráiler) y 21:00 (023 té), hora de España.
- 2026-12-12: **Días sin vídeo largo: 3 Shorts** (antes 2). Horas propuestas: 15:00, 18:00 y 21:00 (España). Revisar huecos y añadir vídeos.
- 2026-12-12: **«Todos los temas me parecen bien, tú decides qué días publicas»** → aprobados: emús (024), Napoleón y conejos, plaga del baile 1518, médicos de la peste, Barbanegra, melaza de Boston, Gran Hedor 1858, Lincoln luchador, cuervos de la Torre. Claude elige las fechas y programa. Largo L03 Pompeya pasa al jue 17-12 (el lun 14 = 3 Shorts).
- 2026-12-12: **«De momento ya no hace falta que hagas nada más»** (la semana ya está organizada): NO preparar todavía los Shorts del 18-19 (037-042 propuestos: maratón 1904, Torre de Pisa, cacao azteca, cerdo juzgado 1386, Hollywoodland, Gran Muralla con arroz) ni L04 hasta que lo pida. Mañana (13-12) Claude reintenta subir 034, 035, 036 y L03; él no tiene que subir nada a mano.
- 2026-12-14: Encargo aparte (no tiene que ver con el canal): alargar su voz (AI_Generated_Voice.mp3, «Nuestra desconfianza es muy cara.», 2,8 s) a ~10 s **en español, a la MISMA velocidad, añadiendo texto** (no ralentizar: el primer intento con rubberband estaba mal). Hecho clonando la voz con Chatterbox multilingüe (es) en local; texto añadido elegido por Claude. Se añadió huggingface.co y su CDN a la red del entorno.

- **2026-12-20:** **Objetivo: monetizar.** «No pasamos de las 1.000 visualizaciones»: analizar por qué y cambiar/añadir lo que haga falta
  para subir suscriptores y vistas. Hacer los **vídeos nuevos de hoy (faltan) y del lunes**, pero **primero el análisis**.
  → Análisis en `docs/11-analisis-techo-1000.md` (techo del grupo de prueba de Shorts: ~50 % desliza en el 1.er segundo, 30 % llega al final,
  3 comentarios en 37 vídeos, largos con 0-2 vistas) y reglas 25-30 en `docs/06-retencion.md`. Shorts 044 (hoy 21:00) y 045-047 (lunes).
- **2026-12-20:** «Sí, prográmalos a esas horas» → 044 el 20-12 a las 21:00; 045, 046 y 047 el 21-12 a las 15:00, 18:00 y 21:00 (hora de España).
- **2026-12-22:** «Haz los Shorts de hoy y mañana y súbelos» (aprobación directa para programarlos). Hoy 22-12 a las 14:20 → hoy 18:00 y 21:00 (las 15:00 no da tiempo); mañana 23-12 15:00, 18:00 y 21:00.

## Decisiones tomadas
- **Nicho viable** con condición: nada de plantilla repetida de IA (política de contenido no auténtico,
  16-07-2026). Ver `docs/01-analisis-nicho.md`.
- **Idioma:** todo en inglés (sin pista en español, decisión del 2026-12-06).
- **Sello:** The Ledger (barra YEAR / WORKERS / BUILT % / TODAY'S COST) + Same Spot (final con el
  monumento real desde el mismo ángulo). Cifras siempre con "~" y fuente; si no se sabe, "?".
- **Algoritmo y comentarios:** `docs/02-algoritmo-youtube.md`. Debates históricos reales, mitos corregidos,
  elección concreta del próximo monumento. Nunca errores a propósito.
- **Ritmo:** 3-4 Shorts/semana para crecer + 1 largo cada 1-2 semanas para monetizar.
- **Primeros guiones:** 01 Sagrada Familia, 02 Coliseo, 03 Gran Pirámide (+ versión larga). Narración en
  inglés en `guiones/borradores/en-voiceovers.md` (los guiones están en `guiones/borradores/`).

## Herramientas
- **Panel** (copiado de `clipping`): `web/index.html` → GitHub Pages con `pagina.yml`. Pestañas Aprobar, Calendario,
  Vídeos, Programados, En marcha, Canal. Workflows: `publicar.yml`, `reprogramar.yml`, `eliminar.yml`,
  `diagnostico.yml`, `reempaquetar.yml` (+ `herramientas/*.py`). Los botones «Producir» y «🖼 Miniatura» llaman a
  `producir.yml`/`miniatura.yml`, que **aún no existen** (llegan con el motor de animación).
  Necesita los secrets YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN (ver `docs/CONFIGURACION.md`).
- Skills `yt-*` en `.claude/skills/` (MIT, Jake Schincariol). `hookscore.py`/`title.py` calibrados en inglés;
  `hookscore_es.py` es nuestra versión en español.
- vidIQ: **0 créditos** hasta el **29-12-2026** (no se puede generar vídeo con IA ni sacar datos del nicho).
  Por eso el vídeo se hará con un **motor de animación propio** (estilo stickman, por decidir con la imagen).

- **Serie «Bob wakes up in…» (cómo se hace):** largo 16:9 en `herramientas/anim/ep/<nombre>.js` (`lienzo:[1920,1080]` en el JSON,
  guion en `guiones/largos/`); Shorts 9:16 en `guiones/shorts/` con `animacion`, `relacionado` (id del largo) y `hashtags` como TEXTO.
  Plantilla de Short: `herramientas/anim/plantillas/short_base.js` (pegar las escenas en `//@@DEFS@@`). Vista previa local sin voz:
  `bash herramientas/anim/plantillas/previa.sh <guion.json> <ep> <carpeta>` → `hoja.jpg`. Próximo episodio anunciado: **Pompeya, 79 d. C.**

## Al empezar una conversación nueva
```bash
mkdir -p ~/.claude/youtube && cp config/voice.md ~/.claude/youtube/voice.md
```
- 2026-12-17: **«Analiza por qué seguimos en la jaula de las 1000 visualizaciones»**: actuar como generador de ganchos profesional (20+ años) y crear los mejores ganchos para Shorts; arreglar por qué en los largos no entra nadie y por qué no hay suscriptores. Después **generar los vídeos de mañana, pasado, viernes, sábado y domingo** (hoy es jueves 17 → se interpreta 18, 19 y 20-12; calendario: 3 Shorts los días sin largo, largo L04 Titanic + 1 Short el domingo 20). Diagnóstico en `docs/09-diagnostico-1000-vistas.md`, sistema de ganchos en `docs/10-ganchos.md`, control automático `herramientas/control_gancho.py` (obligatorio desde el 037).
- 2026-12-17: **«Programar los 8»**: aprobados 037-043 y L04 → 18-12 037 15:00, 038 18:00, 039 21:00 · 19-12 040 15:00, 041 18:00, 042 21:00 · 20-12 043 15:00, L04 19:00 (hora de España). Bloqueado: GitHub da 403 (las claves de YouTube solo están en los secretos de Actions); se programan en cuanto vuelva el acceso.

## Pendiente
- [x] **20-12: Shorts 044-047 (reglas 25-30) PROGRAMADOS con su sí:** 044 cJPt6PRlZE0 · 045 ppY-rjGa2Wk · 046 UTHrOp2XSVc · 047 5D7dKU9DYek. 044 llave del Titanic (hoy 20-12 21:00, enlaza a L04),
      045 antorcha de la Estatua de la Libertad (lun 21-12 15:00), 046 hombre de la bandera roja (21-12 18:00), 047 Big Ben y los peniques (21-12 21:00).
- [x] **22-12: Shorts 048-052 (reglas 25-30) PROGRAMADOS** (encargo directo «hazlos y súbelos»): 048 Coliseo agujeros La2wbhdXlsE (22-12 18:00) · 049 Niágara apagado nkZVyppg_tc (22-12 21:00) · 050 Stonehenge subasta sFrAeMjFfAM (23-12 15:00) · 051 London Bridge en Arizona 8JB6L4NJA9s (23-12 18:00) · 052 Venecia sobre 1 M de pilotes EVj0daRZ550 (23-12 21:00). Hoy no hubo Short de 15:00 (encargo a las 14:20). Duraciones 31-35 s (por encima de la meta 22-28).
- [ ] **044 (llave del Titanic) atascado en 12 vistas** a las ~40 h (047 ya 1.119 en 16 h, 045 889, 046 516). Posible causa: tercer vídeo seguido de Titanic (043, L04, 044) → no repetir tema en días seguidos. Revisar en Studio si tiene alguna restricción.
- [ ] **Medir la prueba** el 23-12: lanzar «Diagnóstico» y comparar `engagedViews/views` de 044-047 con la media del 47 % (meta ≥ 60 %, > 2.000 vistas en 48 h).
- [ ] Usuario (Studio): «Vídeo relacionado» 043 → L04 y 022/013-016 → L02; tráiler del canal; comprobar listas de 037/043/L04; sí/no a retitular L01-L03.
- [x] **18-20 dic: TODO programado (17-12, con su sí).** 18: 037 15:00 (UAlDuSacN4I), 038 18:00 (Et71bD4-QD0), 039 21:00 (VXh4oIrMVKQ) · 19: 040 15:00 (yl6T-iWwi5g), 041 18:00 (nSCKxlGod5U), 042 21:00 (UyyxoElJTIs) · 20: 043 15:00 (7_mGeiN_zmA) + **L04 Titanic 19:00 (MD8u8dMIzkk, miniatura propia subida)**. Listas: «Bob Dies in Every Era» OK desde el 038; en 037, 043 y L04 la API devolvió 409 «already exists» al crear la lista nueva → comprobar en Studio que están dentro. Siguiente: episodio 4 (Chernóbil 1986) solo cuando lo pida.
- [ ] **Propuestas del diagnóstico que necesitan su sí:** retitular L01-L03 con títulos buscables (ya en los JSON, campo `titulo_anterior`; aplicar con reempaquetar), listas de reproducción automáticas (`lista` en el guion, `publicar.py`), verificar el canal (youtube.com/verify), poner «Vídeo relacionado» a mano en Studio en cada Short de serie, revisar que L02 sea insertable, y valorar 2 Shorts muy buenos/día en vez de 3.
- [x] Acceso a GitHub recuperado el 17-12 (el usuario lo reconectó): rama `claude/nice-goldberg-evieew` subida; vídeos 037-043 y L04 en gh-pages.
- [x] **Plan 12-17 dic (15/18/21 h): TODO programado.** 12: 021, 025, 024 · 13: 022, 026, 023 · 14: 027, 028, 029 · 15: 030, 031, 032 · 16: 033 (3CjnPohXvDw), 034 (h1BLzp-dX4A), 035 (GkXAB200Gbw) · 17: 036 15:00 (r3nU2XpLm7U) + **L03 Pompeya 19:00 (kyx1sPboM8E)**. Siguiente (solo cuando lo pida): Shorts 18-19 dic (037-042) y L04 Titanic el 20.
- [x] **Serie «Bob wakes up in…», ep. 1 Londres 1940:** largo L02 (`blitz.js`, ~6,5 min) + Shorts 013 Keep Calm, 014 raciones, 015 metro,
      016 apagón (9:16, escenas propias). Producidos el 8-12. **Programados en YouTube (adelantados 1 día el 9-12):** 10-12 013 15:00 (4hJ_b9wC-Lc), L02 19:00 (JJ2quWID8Jk), 016 21:00 (vs0tozFihjo); 11-12 014 15:00 (2UEkasvTkDg), 015 21:00 (gLxVH4s68-0). 008-eiffel: 10-12 00:00.
- [ ] **12-12 queda vacío** tras adelantar: producir 2 Shorts (o el siguiente episodio, Pompeya) para ese día. Los Shorts enlazan al largo. Frase 43 del L02 con voz algo distinta (pendiente de oír).
- [x] **Prueba A/B 017/018:** producidos el 9-12; el usuario decide **no publicarlos** (10-12). Sus lecciones están en la regla 19 y la 20. y con su sí publicarlos en días distintos a la misma hora; comparar % medio visto con `diagnostico.yml` a los 3 días.
- [ ] **019-napoleon-short (prueba, todo lo nuevo):** re-producido con la voz C3 (27,1 s). Le gusta mucho más; **NO se sube** (prueba interna).
- [ ] **12-12 está vacío** (se adelantó todo): buen hueco para 017/018.
- [ ] 012-mammoth: esperar el sí y la fecha. 011 descartado.
- [x] 003-pompeii producido y programado para hoy 7-12 a las 15:00.
- [x] 004-titanic producido y programado para hoy 7-12 a las 21:00.
- [x] **8-12:** L01-great-pyramid (19:00, VTZ2tiucE7M) y 005-mona-lisa (21:00, q-FLtcHTUE8) ya programados desde el panel por el usuario.
- [x] Cambios de la rama `claude/blissful-sagan-t27iy0` (control de voz, planos) pasados a `main` (7-12, con el sí del usuario).
- [ ] **008-eiffel (prueba):** enviado; esperar opinión (voz de las frases 2, 7, 8; música) y su sí antes de programar.
- [ ] Próximos largos: usar el sistema de PLANOS (2-3 planos por frase, planos de detalle con personajes nuevos) desde el guion.
- [x] **9-12:** 009-statue-of-liberty (15:00) y 010-roman-toilet (21:00) programados; **10-12:** 008-eiffel (15:00).
- [ ] Short de prueba «90 % retención» (análisis de lo que recomienda YouTube). Variar la frase de Bob en cada vídeo.
- [ ] **10-12:** 2 Shorts nuevos (formato que queda: Antes/después con deslizador + uno repetido con otro tema). **11-12:** largo L02 + 1 Short.
- [ ] Mantener el calendario de `docs/07-calendario.md` (cada día un tema y un formato nuevos; Bob muere en todos).
- [ ] Usuario: **verificar el canal por teléfono** (youtube.com/verify) para que YouTube acepte miniaturas propias.
- [x] 001 y 002 publicados (0j97Lm9ylu4, 8FbrblKTpWQ); 0–2 vistas → rehechos con las reglas de retención.
- [ ] Short 003 y siguientes, cada uno con un formato distinto de `docs/05-formatos.md` (quedan: corte transversal, capas bajo tus pies, POV,
      sigue al objeto, un día en…, antes/después) y siempre con la muerte de Bob. Ideas: Pompeya (un día en…), Titanic (corte transversal), Roma bajo tierra (capas).
- [ ] Opcional: meter a Bob en las dos pruebas (Coliseo, Notre-Dame) si el usuario quiere publicarlas.
- [ ] Usuario: subir avatar/banner en YouTube Studio; token nuevo de GitHub para el panel; solicitar la auditoría de la API.
- [x] YouTube conectado (Diagnóstico OK: canal The Ledger of Ages). Marca: avatar 1 + banner 6 (Bob).
- [ ] Primer vídeo largo: "La Gran Pirámide, año a año" (estructura en `guiones/borradores/03-gran-piramide.md`).
- [ ] Con créditos de vidIQ: `/yt-viral` del nicho.

## Registro
- 2026-12-20 (2): 044-047 programados. Ojo: `publicar.yml` tiene concurrencia «publicar» y GitHub cancela las ejecuciones en espera si se lanzan más de 2 seguidas → lanzar de una en una.
- 2026-12-22: 048-052 hechos y programados. Defs en `herramientas/anim/ep/{agujeros,niagara,stonehenge,puente,venecia}.js`. Arreglado: `data/publicados.json` de la rama iba atrasado respecto a main (el diagnóstico no veía 044-047) → copiado de main. Ojo en defs: `C.grande(c, W, y, …)` centra en W/2 (el 2.º argumento es el ancho, no la x) → usar helper `txt(x,…)` con translate.
- 2026-12-20: Diagnóstico nuevo (con `engagedViews`): 27.309 vistas, 14 suscriptores; 25 Shorts en 840-1.600 vistas; ~47 % de vistas enganchadas;
  ~30 % llega al final; 3 comentarios y 3 compartidos en total; L01-L03 con 0-2 vistas. Análisis en `docs/11-analisis-techo-1000.md`, reglas 25-30.
  Plantilla `herramientas/anim/plantillas/short_v2.js` + `armar_v2.sh` (sello «BOB DIES IN EVERY VIDEO» 2 s, empuje de cámara y temblor en el gancho, Ledger a los 2 s).
  Shorts 044 `llave.js`, 045 `antorcha.js`, 046 `bandera.js`, 047 `bigben.js` (Bob a escala ~3 en el fotograma 0). vidIQ sigue a 0 créditos (29-12).
- 2026-12-17: Diagnóstico de la «jaula de las 1000» (ganchos 019-036 con hookscore 35-49 que cerraban la pregunta, fotograma 0 con fecha/sitio, Bob tarde, títulos de largos no buscables, sin vídeo relacionado ni listas) → docs 09 y 10, `control_gancho.py` + job `gancho` en `producir.yml`, listas en `publicar.py`, títulos nuevos de L01-L03 (sin aplicar). Guiones y animaciones 037-043 (9:16) y L04 Titanic (16:9). Voces y vídeos producidos en local (Chatterbox + Kokoro) porque GitHub Actions no era accesible. Duraciones: 037 26,1 s · 038 27,8 · 039 27,9 · 040 28,0 · 041 28,2 · 042 27,3 · 043 27,1 · L04 6:25. Nuevo campo opcional `dicho` en las líneas del guion (`narrador_chatterbox.py`): el narrador dice ese texto (horas en palabras, «twelve forty-five») y el subtítulo muestra `texto` («12:45»); el narrador leía mal las horas.
- 2026-12-13: Reintento de subidas OK (ya no había límite): 034 h1BLzp-dX4A (16-12 18:00), 035 GkXAB200Gbw (16-12 21:00), 036 r3nU2XpLm7U (17-12 15:00), L03 Pompeya kyx1sPboM8E (17-12 19:00, 5:09).
- 2026-12-12 (3): YouTube devolvió `uploadLimitExceeded` tras ~13 subidas en el día: no subir más de ~10 vídeos/día; repartir subidas.
- 2026-12-12 (2): Programados 028 Barbanegra (14-12 18:00, QH0BvPkHybs), 029 melaza (14-12 21:00, PPNUcPwubbM), 030 Gran Hedor (15-12 15:00, Ckm6-Zp6nbc), 031 Lincoln (15-12 18:00, Ybhs04FgtgY), 032 cuervos (15-12 21:00, ZURyYkxCn3E). Nuevos Shorts 033 panadero del Titanic (`panadero.js`), 034 impuesto de la orina (`orina.js`), 035 impuesto de barbas (`barbas.js`), 036 ketchup medicina (`ketchup.js`). Largo L03 Pompeya: `guiones/largos/L03-pompeii.json` (52 líneas, gancho 64, voces CORNELIA P09 y GARUM SELLER P05) + `herramientas/anim/ep/pompeya_largo.js` (16:9, miniatura «7 HOURS LEFT»). Anuncia como siguiente episodio «a ship that can't sink».
- 2026-12-12: Programados 025 Napoleón-conejos (12-12 18:00, 0MXU_CywmbM), 026 plaga del baile (13-12 18:00, CBdk-kURSpE), 027 médicos de la peste (14-12 15:00, lU2dYrb015s). Guiones+animaciones nuevos: 028 Barbanegra (`barbanegra.js`), 029 melaza de Boston (`melaza.js`), 030 Gran Hedor (`hedor.js`), 031 Lincoln luchador (`lincoln.js`), 032 cuervos de la Torre (`cuervos.js`). Ojo: `producir.yml` quiere el nombre corto del guion (p. ej. 028-blackbeard), no la ruta.
- 2026-12-10: 021 Tutankamón programado 12-12 15:00 (WB7ra9wwhvA). Producidos 022 tráiler Londres 1940 (23 s) y 023 Bob y el té (20 s), con 'relacionado' L02; esperando su sí. Vídeo relacionado de Studio: no se puede por API.
- 2026-12-10: Diagnóstico serie: L01 y L02 con 1 vista cada uno; Shorts normales 120-2.172 vistas; 013/016 ~75 (solo horas publicados). Conclusión: los Shorts de la serie son «datos» sueltos (no dan motivo para ir al largo) y no llevan «Vídeo relacionado». Propuesto: Short tráiler con suspense (premisa + cuenta atrás + sirenas, corte en lo más alto), momentos más virales del L02 (fuego de pimienta, muerte por el té), «Vídeo relacionado» en Studio y pedir impresiones/CTR del L02. Pendiente de su sí.
- 2026-12-10: Producido 020 Cleopatra (21,8 s, voz C3). Esperando visto bueno; no programado. producir.yml: ffmpeg estático si apt falla (runner sin repos Ubuntu).
- 2026-12-10: Short de prueba **019 Napoleón** (`napoleon.js`): caricatura «Little Boney», pared de medir, pulgadas francesas vs inglesas, granaderos con gorro de piel, Bob en el cañón. 75 palabras, voz +10 %.
- 2026-12-10: curvas de los 4 primeros Shorts del s 0 al 16: el gancho pierde ~10-16 % hasta el s 4; del s 4 al 10 se pierde otro ~20-30 %. 005/009/010 aún sin datos (retraso de YouTube).
- 2026-12-09: guiones 017/018 (hookscore A 73) y animación `vikingos.js` (fiordo, drakkar, casco de Gjermundbu, cascos de Veksø, fragua, tormenta, ópera 1876). `montar.py` acepta `velocidad` (atempo) y `hueco`.
- 2026-12-09: **Primera analítica real** (datos con ~2 días de retraso; 005/009/010 aún a 0): % medio visto 001=39 %, 002=64 %, **003 Pompeya=91 %**, 004=88 % (35 vistas, casi todo búsqueda).
  Caídas: 001 pierde la mitad entre el s 7 y el 17; 002 cae en los s 4-11. 003 (45 s) baja suave y sin caídas fuertes. La API NO da «visto frente a deslizado».
- 2026-12-09: `diagnostico.py` pide ahora retención (% visto, curva, tráfico) a YouTube Analytics; da 403 porque la API no está habilitada en el proyecto de Google. Vistas 9-12: 002=2172, 003=815, 005=743, 009=470, 010=386, 001=211, 004=120. Narración medida: ~2,3 palabras/s (lenta).
- 2026-12-09: adelantados un día 008 (→10-12 00:00), 013, L02, 016 (→10-12) y 014, 015 (→11-12) con `reprogramar.yml`.
- 2026-12-08: **009 Estatua de la Libertad** (`estatua.js`) y **010 baño romano** (`letrina.js`) hechos con regla 17 (qué/dónde/cuándo en 5 s) + recompensas; en producción. 006/007 v2 no se publican.
- 2026-12-08: **006 Troya y 007 Lindisfarne rehechos** con el estilo de recompensas (módulo común `herramientas/anim/recompensas.js`), producidos y enviados.
  El control de timbre marca varias frases (posible falsa alarma; el usuario no notó nada en el 008). **Esperar su sí** para programar 006/007 (9-12) y 008 (10-12).
- 2026-12-07 (6): **Short de PRUEBA 008-eiffel** (47 s) con recompensas: quiz A/B/C con cuenta atrás, números tragaperras, música sintetizada
  (ritmo + subidas + cortes; nuevos sonidos en `render.js`), freeze WAIT, golpes de zoom, subtítulos que saltan (`capa.js`, opción `pop`).
  Barra de Bob quitada a petición del usuario. Frases 02/07/08 del narrador siguen marcadas por el control de timbre (posible falsa alarma). Enviado; **esperar su opinión y su sí**.
- 2026-12-07 (5): vistas reales (diagnóstico): 001=169, 002=2.158, 003=272, 004=7. Reglas de gancho nuevas (`docs/06-retencion.md`, 10-15).
  **005 Mona Lisa rehecho** (v2, `monalisa2.js`): gancho «You'd never queue to see an empty wall…» con la pared vacía en el fotograma 0, sin «Rewind», ~42 s,
  muerte de Bob con causa visible (cristal antibalas). v1 en `guiones/descartados/`. **L01 rehecho**: sin muñequitos de palo en todo el vídeo
  (`hombre()` = personajes de verdad), planos «a pie de obra» (VIN.tajo) con ~15 personajes. Ambos producidos (005: 44,5 s; L01: 5:50) y enviados al usuario. **Pendiente su sí para programarlos.**
- 2026-12-07 (4): L01 re-producido. Timbre del narrador: media 27→18, peor 55→25 (solo el grito de Bob, 32). El vídeo pesaba 119 MB y GitHub lo rechazó en silencio:
  `producir.yml` ahora recomprime si pasa de 95 MB y falla si no se sube. Todo en `main`.
- 2026-12-07 (3): voz del L01 «cambiaba» del 1:00 al 3:00 → medido: el timbre de varias frases (10, 17, 22, 28…) se alejaba de la referencia
  (distancia MFCC 32-46 frente a 14-20). `clonar_voz.py` con control estricto + igualado; 16 máquinas. `piramide_largo.js`: PLANOS y VIN (planos de detalle),
  `barcaza()` con capitán, proel y remeros; `stickman.js`: nemes, turbante, gorra. Voces del narrador del L01 borradas y re-producción lanzada.
- 2026-12-07: 003 Pompeya producido y programado (15:00). Animaciones nuevas: monalisa.js (005), troya.js (006, Capas bajo tus pies), lindisfarne.js (007, POV), con miniatura. Guiones 006 y 007 (gancho 68 y 64).
- 2026-12-06: análisis del nicho, algoritmo, sello del canal, 3 guiones de Short (ES + voz EN), 11 skills instaladas,
  `hookscore_es.py`, repo privado creado y subido.
- 2026-12-06: creada esta memoria (`md.md` + `CLAUDE.md`).
- 2026-12-06: copiado el panel de `clipping` (web + workflows de publicar/reprogramar/eliminar/diagnóstico/reempaquetar).
- 2026-12-06: hoja de personajes stickman (`herramientas/personajes/stickman.js`, `docs/personajes-prueba.png`) y propuesta de voz/producción (`docs/04-personajes-y-produccion.md`).
- 2026-12-06: personajes con expresiones y acciones (martillar, sudor, cargar, señalar…), prueba animada `docs/prueba-personajes.mp4`; recomendación de voz.
- 2026-12-06: 23 muestras de voz gratis (Kokoro) generadas en GitHub Actions y enviadas al usuario para elegir.
- 2026-12-06: motor de animación: `herramientas/anim/` (fondos.js Coliseo en todas las épocas, capa.js Ledger/subtítulos, montar.py,
  render.js con efectos sintetizados por ffmpeg), boca sincronizada con la voz. `voz-narrador.yml` con swap (runner privado = 7 GB).
- 2026-12-06: prueba 2 **Notre-Dame** (`guiones/pruebas/903-notre-dame.json`, `herramientas/anim/fondos_paris.js`, `ep/notredame.js`):
  París medieval / s. XVIII / Haussmann, Sena con barcas, andamios de madera y grúa de rueda, 1793 de noche con antorchas y 28 cabezas que caen,
  lluvia y cuervos, restauración con aguja de 1859, incendio de 2019, 1977 cabezas bajo un banco; 17 sonidos sintetizados; bucle.
  Ropa de época en stickman (mitra, báculo, gorro frigio, escarapela, antorcha, casco de bombero, manguera, chistera, cofia).
- 2026-12-06: Bob (`stickman.js`: gorro rojo, cara de muerto, fantasma, aplastado). Marca nueva con Bob (`canal/marca/`).
- 2026-12-06: **Short 001 Gran Incendio de Londres** (`guiones/shorts/001-great-fire.json`, `ep/londres1666.js`, formato mapa vivo: la City vista desde arriba,
  ~800 casas que arden según el reloj del incendio, Támesis con barcas, Pepys y su parmesano, San Pablo con río de plomo, cortafuegos con pólvora,
  Bob vuela con su casa, balance con "+1", Monumento de 202 ft y bucle). Producido en GitHub (61,6 s).
- 2026-12-06: **Short 002 Gran Pirámide** (`guiones/shorts/002-great-pyramid.json`, `ep/piramide.js`, recorrido por dentro: corte norte-sur con cámara
  que viaja por el túnel de al-Ma'mun, tapones de granito (Bob aplastado en 2560 a. C.), Gran Galería, Cámara del Rey, grafitis de 1837, vacío de 2017).
- 2026-12-07: diagnóstico de 001/002 (pocas vistas: canal nuevo, >60 s, primer segundo flojo). Reglas de retención en `docs/06-retencion.md`;
  guiones v2 (003, 004) con clímax en el frame 0, rebobinado, Bob al ~70 % y bucle al clímax; escenas nuevas en londres1666.js y piramide.js.
- 2026-12-07 (2): v2 descartadas. Shorts nuevos 003 Pompeya («Un día en…», `pompeya.js`) y 004 Titanic (corte transversal, `titanic.js`).
  Miniaturas: análisis de las 60 más vistas de historia (`docs/08-miniaturas.md`, workflow «Referencias de miniaturas»), `miniatura.js`
  y `window.miniatura` en cada episodio; `producir.yml` la usa como portada. Calendario `docs/07-calendario.md`.
  Motor con lienzo horizontal 1920x1080 para largos; narrador clonado en 8 máquinas. Largo L01 (Gran Pirámide año a año, ~7 min).
- 2026-12-08: serie nueva «Bob wakes up in…». Ep. 1 (Londres, 7-9-1940): guion L02 (56 líneas, hookscore 77) y animación 16:9 `blitz.js`
  (todas las escenas nuevas; el Ledger lleva la hora y la cuenta atrás a las sirenas). 4 Shorts adaptados 9:16 con guion y escenas propios:
  013 Keep Calm (`keepcalm.js`), 014 raciones (`racion.js`), 015 metro (`metro.js`), 016 apagón (`apagon.js`); Bob muere distinto en cada uno.
