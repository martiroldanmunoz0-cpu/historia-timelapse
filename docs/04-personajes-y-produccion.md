# Personajes, voz y producción (propuesta para aprobar)

## Personajes (estilo de la imagen de referencia del usuario)
- **Cabeza redonda grande** (color crema, contorno fino), **ojos de punto con párpado caído**, ceja fina, boca de una línea.
- **Cuerpo de judía** = la ropa (color del oficio, cuello en V, cinturón…), **brazos y piernas de palo**, manos redondas, zapatitos.
- **Planos (2D) encima de un fondo detallado**, igual que en la referencia.
- El oficio se nota por los detalles: obrero (cinta en la frente + martillo), cantero (capucha + bloque), arquitecto
  (toga con franja + pergamino de planos), emperador (toga púrpura + laurel), gladiador (casco con penacho + escudo + espada).
- **Personaje fijo del canal: «The Ledger Keeper»** (chaleco amarillo, gafas, libro LEDGER). Aparece en todas las épocas
  apuntando las cifras del Ledger. Es lo que hace reconocible el canal y lo que no puede copiar una plantilla.
- Código: `herramientas/personajes/stickman.js` · prueba: `docs/personajes-prueba.png`.

## Personajes vivos (pedido del usuario, 2026-12-06)
- **Interactúan con el entorno**: el que construye da con el martillo y saltan lascas; el que carga anda con el peso y lo
  deja en el suelo; el capataz señala; la grúa gira. Cada personaje hace algo que tenga sentido en la escena.
- **Expresiones** (`CARAS`): neutral, contento, pillo, orgulloso, serio, cansado (sudor + jadeo), esfuerzo (dientes +
  sudor), enfadado, sorpresa, miedo, triste, alivio. Parpadean solos.
- **Acciones** (`ACCIONES`): martillar (con golpe y lascas), limpiarSudor (con el antebrazo), remangarse, cargar, dejar,
  andar, señalar (también enfadado), sorpresa (salto), celebrar, estirarse. Se añaden las que pida cada guion.
- **Personajes nuevos para cada guion** (`Stickman.nuevo({...})`): no se reutilizan. Cada uno con su ropa, pelo, barba,
  gorro y objetos de su oficio y su época.
- Prueba animada: `docs/prueba-personajes.mp4` (`herramientas/personajes/demo.html`).

## Fondos
- Monumentos en **3D propio (Three.js)**: el edificio crece de verdad, año a año, desde el mismo ángulo. Es contenido
  original y permite la transformación completa (lo que retiene).
- Personajes 2D encima, andando, señalando, cargando piedras, reaccionando.

## Subtítulos
Como la referencia: caja oscura con el texto en color claro, abajo, palabra a palabra.

## Voz: recomendación (2026-12-06)
**Narrador + personajes que hablan poco**, con una API de voz IA (ElevenLabs, plan Creator).
- El **narrador** cuenta la historia y los datos (autoridad, precisión).
- Los **personajes dicen frases cortas en momentos clave** (1-3 por Short, 5-10 por largo): «¡Otro bloque!», «¿Esto es
  mármol de San Pedro?»… Humanizan y dan momentos para comentar. Además, sonidos sin voz gratis (resoplidos, golpes).
- **Muchas voces NO cuestan más**: en ElevenLabs se paga por caracteres leídos, no por número de voces.
- Cálculo aproximado (≈1 crédito por carácter): Short ≈ 700, largo de 10 min ≈ 9.000. 12 Shorts + 3 largos al mes ≈
  36.000 en inglés; con la pista en español ≈ 72.000 → cabe en **Creator (~121.000 créditos, ~22 $/mes)**.
  **Starter (~30.000, ~6 $)** solo llega para inglés con pocos largos. El plan gratis no permite uso comercial.
  (Precios de la web de ElevenLabs a diciembre de 2026; comprobar antes de pagar.)
- Alternativa gratis: narrador con voz clonada gratis y personajes que «hablan» con murmullos + subtítulos.

### Opciones que se valoraron
| Opción | Ventajas | Inconvenientes |
| --- | --- | --- |
| **A. API de voz IA (p. ej. ElevenLabs)** | Mejor calidad; una voz distinta por personaje; doblaje al español para la 2.ª pista | De pago (plan mensual) |
| **B. Voz clonada gratis en GitHub Actions** (como en clipping) | Gratis | Una sola voz base; los personajes salen de variar el tono; más lenta |
| **C. El usuario genera las voces con su programa** | Control total | Trabajo manual en cada vídeo |
Recomendación: **A** si hay presupuesto (narrador + personajes + español); si no, **B**.

## Flujo completo (cuando esté aprobado)
guion JSON → voz (API) → fondos 3D + stickman + Ledger + subtítulos → vídeo → **panel** (Aprobar) → YouTube.
Las APIs se conectan después de aprobar personajes y voz.
