# 🎓 Estándar de la academia · cómo debe ser cada apartado
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

> El modelo es el **tema 1.1, apartado 1** (19-12-2026): con él Oscar pasó de 5 a 8 en el test del curso.
> Este documento es la **línea de trabajo**: todo apartado nuevo o viejo se deja así, sin volver a discutirlo.

## ✅ 1. El estándar (checklist de un apartado)
| # | Pieza | Regla |
|---|---|---|
| 1 | 🧑‍🏫 **Guía «Antes de empezar»** | `guia`: vas a aprender (3-4) · en este orden (y por qué) · cómo estudiarlo. Solo en la misión 1. |
| 2 | 🗺️ **Misiones** | Una `pausa` cada 2-4 secciones. Solo se ve la misión actual; la siguiente se abre **al aprobar** la pausa. |
| 3 | ☕ **Pausas** | 2-3 preguntas **nuevas** (no repiten el test), explicadas con el texto oficial. Una pregunta cada vez. |
| 4 | ➡️ **Puentes** | `puente` al final de **cada** sección: por qué viene lo siguiente. |
| 5 | 🎯 **Cae en el examen** | `examen: true` en las secciones con definiciones o listas que se preguntan. |
| 6 | 🔑 **Concepto** | Definición oficial tal cual + `claves` subrayadas (2-5). |
| 7 | 💡 **Idea clave ≠ en corto** | El «en corto» añade algo; nunca repite la idea clave (el test lo vigila). |
| 8 | 🖼️ **Imágenes** | En la sección cuya teoría explican; esquemas divididos en pasos; dibujo resumen **antes** de las tarjetas. |
| 9 | 📐 **Forma** | Texto largo → filas a todo el ancho; corto → columnas (automático). |
| 10 | 🎨 **Colores por papel** | azul idea · morado concepto · verde ejemplo · naranja ojo · ámbar pausa · rojo examen. |
| 11 | 🎯 **Chuleta** | `chuleta` final tipo infografía (lo que hay que dominar + trampas típicas). Sustituye a la lista de resumen. |
| 12 | ✅ **Test del apartado** | Mismo formato que las pausas (una pregunta cada vez). **Aprobarlo abre el siguiente apartado.** |
| 13 | 📚 **Rigor** | Todo sale del texto oficial del curso. Nada inventado. Siglas en `siglas.json`. |

## 🔓 2. La cadena de desbloqueo (nueva)
`Misión → Apartado → Cierre del tema → Tema siguiente`
- **Misión N+1:** se abre al aprobar la pausa de la misión N.
- **Apartado N+1:** se abre al aprobar el test («Comprueba lo aprendido») del apartado N.
- **Cierre del tema** (resumen, tarjetas y test del tema): se abre al aprobar los tests de **todos** sus apartados.
- **Tema siguiente:** se abre al aprobar el test del tema anterior.
- **Libres siempre:** Inicio, Mi curso, Glosario, Materiales del tutor y la Evaluación inicial.
- Lo cerrado se ve con 🔒 y un texto que dice **qué falta** para abrirlo. Nunca un enlace roto ni una página vacía.
- «Aprobar» = nota mínima del curso (`notaMinima`, 5). Se guarda la mejor nota.

## 🔍 3. Inspección (19-12-2026)
| Página | Fallo | Arreglo |
|---|---|---|
| Temario | Todos los temas y apartados se abren sin estudiar | 🔒 según la cadena |
| Portada del tema | Apartados sin candado; «Empezar» siempre al apartado 1 | 🔒 + «Seguir» al primer apartado sin aprobar |
| Índice lateral | Los apartados de otros temas/cerrados se pueden abrir | 🔒 en apartados cerrados y en el cierre |
| **Apartado 1.1-2** (10.700 px) | Sin guía, pausas, puentes, examen, claves ni chuleta | Aplicar el estándar |
| **Apartado 1.1-3** (12.000 px) | Igual | Aplicar el estándar |
| **Apartado 1.2-1** (23.500 px) | Igual; el más largo de la web | Aplicar el estándar (más misiones) |
| Test del apartado | Lista larga de 5-7 preguntas, «nota 6.67» | Formato pausa: una pregunta cada vez, «N de M» |
| Cierre del tema | Test de 15 preguntas en lista; se abre sin estudiar | Formato pausa + 🔒 |
| Evaluación | Repasos y tests de tema abiertos sin estudiar; notas con decimales | 🔒 según la cadena; «N de M» |
| NavApartados | «Siguiente apartado» siempre activo | Solo si el test está aprobado; si no, explica qué falta |
| Todos los apartados | Mismo color siempre: aburre | Acento de color propio por apartado (camino, guía y chuleta) |
| Progreso | Quedan resultados de pruebas | Versión 2 del progreso: empieza de cero |

## 🛣️ 4. Tareas (una fase = un commit)
- [x] **F1 · Cuestionario único:** el motor de la pausa sirve también para el test del apartado, el test del tema y las evaluaciones (una pregunta cada vez, «N de M», qué repasar).
- [x] **F2 · Cadena de desbloqueo:** `lib/desbloqueo.ts` con tests + 🔒 en temario, portada del tema, índice, botón siguiente, cierre y evaluación.
- [x] **F3 · Apartado 1.1-2 al estándar** (guía, misiones, puentes, examen, claves, chuleta).
- [x] **F4 · Apartado 1.1-3 al estándar.**
- [x] **F5 · Apartado 1.2-1 al estándar.**
- [x] **F6 · Acabado:** acento de color por apartado, progreso desde cero (versión 2), receta y docs al día, recorrido completo.

## ✅ Resultado (19-12-2026)
Los 4 apartados cumplen el estándar. Alturas: 1.1-1 27.333 → 5.857 px · 1.1-2 10.693 → 5.166 · 1.1-3 12.065 → 5.009 · 1.2-1 23.571 → 6.708 · cierre 8.421 → 3.693. Sin errores de consola; móvil a 390 px en las 16 páginas. Progreso en versión 2 (empieza de cero, conserva claro/oscuro).

## 🍳 5. Receta: cuando llegue temario nuevo
1. Oscar pasa capturas/PDF → JSON con el texto oficial tal cual (estado `parcial`).
2. Tema entero → clasificar en apartados y secciones.
3. Enriquecer cada sección (idea, concepto + claves, en corto, ejemplo, ojo, siglas, imágenes).
4. **Aplicar el estándar** (tabla 1): guía, pausas cada 2-4 secciones, puentes, examen, chuleta, test.
5. `npm run check` (el test avisa si falta algo) → commit → Oscar hace `git push`.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
