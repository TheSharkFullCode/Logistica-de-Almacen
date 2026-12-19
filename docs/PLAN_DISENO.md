# 🎨 Plan de diseño · «Aprender sin darte cuenta»
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

> Lo que ya funciona (y no se toca): la teoría del curso, la guía «Antes de empezar», las pausas con preguntas, la chuleta y el test.
> Objetivo: que estudiar un apartado sea como pasar las misiones de un juego, explicado para un niño de 10 años, sin perder el rigor.

## 🔍 1. Revisión: lo que falla hoy (tema 1.1, apartado 1)
| # | Problema | Dónde | Por qué molesta |
|---|---|---|---|
| 1 | La página mide **27.000 px**: 12 secciones seguidas | Apartado | Agota antes de empezar; no hay meta cercana |
| 2 | Se puede bajar y saltarse las pausas | Pausas | Se pierde el «¿lo tienes?» |
| 3 | **Móvil:** la página mide 458 px en una pantalla de 390 (el índice empuja todo y corta la guía) | Índice | Fallo de diseño real |
| 4 | Pausas muy largas: 3 preguntas × 4 opciones a todo el ancho (~600 px cada una) | Pausas | Parecen un examen, no un respiro |
| 5 | El resultado dice «nota 6.67» y 🎉 con 2 de 3 | Pausa / test | Decimales fríos; no dice qué repasar |
| 6 | El **concepto** (lo que se pregunta en el examen) es el texto más débil: gris, cursiva y pequeño | Concepto | Lo más importante es lo que menos se ve |
| 7 | La idea clave y el «en corto» a veces dicen lo mismo, con las mismas palabras | Varias secciones | Repetición = aburrimiento |
| 8 | El dibujo-resumen va **después** de las tarjetas y repite lo mismo | Funciones, elementos | Primero el mapa, luego los detalles |
| 9 | Todas las secciones tienen la misma forma y muchas etiquetas en mayúsculas («IDEA CLAVE», «EXPLICACIÓN»…) | Todas | Monótono; demasiados rótulos |
| 10 | Al saltar desde el índice, el título queda pegado bajo la barra del menú | Navegación | Detalle de acabado |

## 💡 2. Propuesta (en orden de impacto)
### A. 🗺️ Misiones: el apartado por etapas
- El apartado se divide en **misiones**: las secciones que hay hasta cada pausa ☕ (apartado 1 = 5 misiones).
- Arriba, un **mapa de misiones** tipo camino: 1 ✅ → 2 ✅ → 3 🔵 → 4 🔒 → 5 🔒.
- **Solo se ve la misión actual.** La siguiente aparece cuando apruebas su pausa (mínimo 2 de 3). Ya no se puede bajar y saltársela.
- Lo aprobado se queda guardado: al volver, todo lo superado sigue abierto.
- En el índice, las secciones de misiones cerradas salen con 🔒.

### B. ☕ Pausas que dan gusto
- **Una pregunta cada vez**, como una tarjeta, con barra de puntos (● ● ○).
- Las opciones en **cuadrícula 2 × 2**, grandes y cómodas en el móvil.
- **Respuesta al momento:** al elegir, se pinta ✅ / ❌ y sale la explicación debajo. Nada de esperar al final.
- Resultado amable y sin decimales: «🎉 3 de 3 · ¡Misión superada!» o «💪 1 de 3 · Repasa: Las funciones del almacén», con botón a esa sección.
- Un pequeño confeti al superar la misión.

### C. 🔑 El concepto, protagonista
- El concepto pasa a ser una **tarjeta de definición**: término grande, definición oficial en letra normal (no en cursiva gris) y las **palabras clave resaltadas con subrayador** (campo `claves`; el test comprueba que están en la definición tal cual).
- Etiqueta «🔑 Esto se pregunta así».

### D. 🎨 Menos ruido, más jerarquía
- Un color por papel, siempre el mismo: azul = idea clave · morado = concepto · verde = ejemplo · ámbar = pausa · rojo = examen.
- Fuera las etiquetas repetidas en mayúsculas: basta el emoji y el color.
- El **dibujo-resumen va primero** (el mapa) y después las tarjetas (los detalles).
- Se quitan las frases repetidas entre la idea clave y el «en corto» (un test avisará si vuelven a coincidir).

### E. 🔧 Arreglos de acabado
- Móvil: el índice ya no desborda la página.
- Margen al saltar a una sección, para que el título no quede bajo el menú.
- La etiqueta del encabezado («Módulo 1 · Tema 1.1 · …») sin cortes feos en el móvil.

## ✅ Resultado
El apartado 1 pasa de 27.333 px seguidos a misiones de ~6.000 px. Sin errores de consola en las 14 páginas y sin desbordar en el móvil (390 px).

## 🛣️ 3. Orden de trabajo (una fase = un commit)
- [x] **Fase 1 · Arreglos** (E): móvil, margen de salto, etiqueta del encabezado.
- [x] **Fase 2 · Misiones** (A): etapas, mapa de misiones, desbloqueo por pausa e índice con 🔒. Tests de la lógica.
- [x] **Fase 3 · Pausas nuevas** (B): una pregunta cada vez, 2 × 2, corrección al momento, resultado amable y confeti.
- [x] **Fase 4 · Concepto protagonista** (C): tarjeta de definición con palabras clave. Test de que las claves están en la definición.
- [x] **Fase 5 · Jerarquía y orden** (D): colores por papel, menos etiquetas, dibujo primero, frases repetidas fuera.
- [x] **Fase 6 · Comprobar:** claro / oscuro, PC / móvil y un recorrido completo del apartado como alumno.
- [ ] **Después:** extender la capa del profesor y las misiones a los apartados 2 y 3, y al tema 1.2.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
