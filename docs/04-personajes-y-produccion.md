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

## Fondos
- Monumentos en **3D propio (Three.js)**: el edificio crece de verdad, año a año, desde el mismo ángulo. Es contenido
  original y permite la transformación completa (lo que retiene).
- Personajes 2D encima, andando, señalando, cargando piedras, reaccionando.

## Subtítulos
Como la referencia: caja oscura con el texto en color claro, abajo, palabra a palabra.

## Voz (pendiente de decidir con el usuario)
| Opción | Ventajas | Inconvenientes |
| --- | --- | --- |
| **A. API de voz IA (p. ej. ElevenLabs)** | Mejor calidad; una voz distinta por personaje; doblaje al español para la 2.ª pista | De pago (plan mensual) |
| **B. Voz clonada gratis en GitHub Actions** (como en clipping) | Gratis | Una sola voz base; los personajes salen de variar el tono; más lenta |
| **C. El usuario genera las voces con su programa** | Control total | Trabajo manual en cada vídeo |
Recomendación: **A** si hay presupuesto (narrador + personajes + español); si no, **B**.

## Flujo completo (cuando esté aprobado)
guion JSON → voz (API) → fondos 3D + stickman + Ledger + subtítulos → vídeo → **panel** (Aprobar) → YouTube.
Las APIs se conectan después de aprobar personajes y voz.
