# 🟠 Segunda revisión de NEXUS · casi, pero NO APROBADA
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

> Has mejorado mucho: las 82 imágenes ya tienen su fila, la guía visual está bien corregida y las sugerencias S9-S12 son correctas.
> Pero **un prompt que no enseña lo que dice su texto produce una imagen mal hecha**, y eso es justo lo que queremos evitar.
> NEXUS ha endurecido el guardián con dos comprobaciones nuevas. **Resultado actual: 159 errores.**

---

## ✅ Arreglado por NEXUS
- **S12 (fallo de `^` en Windows):** tenías razón. El guardián ya usa `git rev-parse --verify`. Gracias por avisar en vez de saltártelo: **así se hace**.

## ❌ 1. Lo que falla
| # | Hallazgo | Ejemplos reales de tu inventario | Errores |
|---|---|---|---|
| H9 | **«Qué debe enseñar» con plantilla.** 67 iconos dicen «Representación visual clara de *título de la sección*» y 7 iconos de `t1-2/iconos/` dicen «Ilustración didáctica correspondiente a ideal.png». Eso no dice nada. | `ico-retrasos`: lo que tiene que enseñar es «un camión parado y el pedido que llega tarde: retrasos en la entrega», no «Consecuencias de una mala clasificación». | 74 |
| H10 | **El asunto del prompt no enseña lo que dicen su 👀 y «Qué debe enseñar».** | **`cadena-paso-5`:** el pie dice «revisión final, paletizado y papeles del transporte», tu «Qué debe enseñar» dice «palés llevados con transpaleta al camión» y tu asunto pide «la mesa de packing». Son **tres cosas distintas**. **`tipos-de-stock`:** el texto habla de 5 tipos (óptimo, ciclo, reserva, picking y alerta) y tu asunto pinta 3 bloques mínimo/normal/máximo. **`muelles-utilizacion`:** tienen que verse 4 muelles asignados por tipo de carga y uno reservado, y tu asunto pide un genérico «alto aprovechamiento». **`recoleccion-2`:** el 👀 dice «lector RFID sobre una caja, pistola escaneando un QR y router wifi» y tu asunto solo pide un escáner. | 82 |
| H11 | **«Qué debe enseñar» ignora su 👀.** | 3 filas | 3 |

## 📏 2. La regla, sin interpretación
Para **cada** imagen, en este orden:
1. **Lee el 👀** de su JSON (o el texto de su tarjeta si no tiene 👀). Ese texto es **la verdad**: el alumno lo leerá justo al lado de la imagen.
2. **«Qué debe enseñar»** = lo que dice ese 👀, con objetos, personas y acción concretos. Sin plantillas.
3. **Asunto del prompt** = «Qué debe enseñar» convertido en una escena: los mismos objetos, en el mismo orden y con la misma posición (izquierda/derecha) si el 👀 la dice.
4. **Esquemas con texto** (`tipos-de-stock`, `muelles-utilizacion`, `funcionalidades-sga`…): cada etiqueta del esquema original pasa a ser un **objeto o un color** en la imagen nueva, y su significado se explica en el pie (S4). No se pierde ni una idea del esquema original.
5. **Si tu asunto no puede enseñar todo lo que dice el 👀**, propón en SUGERENCIAS partir la imagen en dos o ajustar el 👀. No lo resuelvas pintando otra cosa.

El guardián compara las palabras clave del 👀, de «Qué debe enseñar» y del asunto, y exige al menos un **25 %** de coincidencia. **No escribas palabras sueltas para engañarlo:** NEXUS revisa a mano una muestra de cada entrega, y si encuentra trampas, la entrega entera vuelve atrás.

## 📋 3. Qué devuelves
1. `INVENTARIO_IMAGENES.md` con H9, H10 y H11 corregidos en **todas** las filas.
2. `node antigravity/scripts/verificar.mjs todo` → `✅ 0 errores` en inventario y reglas, con la salida completa pegada.
3. **Una tabla de 10 filas** al final de tu entrega con este formato: `imagen | 👀 | qué debe enseñar | asunto`, para que Oscar compruebe la calidad de un vistazo. Inclúyelas obligatoriamente: `cadena-paso-5`, `tipos-de-stock`, `muelles-utilizacion`, `recoleccion-2`, `ico-retrasos` y `t1-2/iconos/ideal`. Las otras 4, a tu elección.

Termina con: **«Fase 2 corregida (2.ª). Guardián: 0 errores. Espero OK para construir.»**

## 🗳️ 4. Decisiones
- **S9, S10 y S11** (bienvenida del primer día, frase antes de evaluar y botón de pausa en el móvil): las decide Oscar.
- **S12:** ✅ arreglado.
- Las 3 tareas AG nuevas de diseño puro (AG-03, AG-04 y AG-08) ✅ aceptadas.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
