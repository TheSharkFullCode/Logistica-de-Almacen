# 🧠 CEREBRO — Almacén & Logística (curso COML0045)
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

## 📍 Estado
Fase 1 terminada: estilo A (Neón logístico) en `src/styles/`; la pantalla muestra una **muestra temporal** de estilos. Tema 1.1 completo en JSON y 37 tests en verde. Siguiente: Fase 2 (esqueleto y rutas).

## ✨ Qué es
Web-curso de «Organización del almacén» (COML0045): portada + interior estilo Moodle, temario explicado fácil, repasos y evaluaciones, y progreso real.
🧰 **Stack:** React 19 + TypeScript + Vite 8 · Vitest · CSS con variables (estilo A) · ▶️ **Cómo arrancar:** `npm install` → `npm run dev` · comprobar todo: `npm run check`

## 🗺️ Mapa del código
| Si Oscar habla de… | Archivo(s) | Lo usan (impacto) |
|---|---|---|
| datos del curso, horas, reparto de la nota, módulos | src/data/curso.json | indice.ts → toda la web |
| plan semanal, tareas de la semana | src/data/plan-semanal.json | indice.ts → Mi curso |
| test inicial, preguntas de evaluación | src/data/evaluaciones/*.json | indice.ts → Evaluación |
| contenido de un tema / lección | src/data/modulo-N/tema-N-N/leccion-N.json + tema.json | indice.ts → visor de temas |
| repaso de una lección | campo `repaso` del leccion-N.json | indice.ts → repaso |
| material del tutor (operaciones, SGA, manutención) | src/data/materiales/*.json | indice.ts → materiales |
| glosario, palabras | src/data/glosario.json | indice.ts → glosario |
| añadir un JSON nuevo a la web | src/data/indice.ts | toda la web |
| forma de los datos (tipos) | src/types/curso.ts · src/types/plataforma.ts | indice.ts, lib/, todo |
| porcentaje de progreso, barra | src/lib/progreso.ts → progresoCurso(idsTemasCurso, temas, vistos) | (futuro) portada, Mi curso, temas |
| nota de un test, aprobado | src/lib/corregir.ts | lib/validarCurso.ts, (futuro) evaluación y repasos |
| colores, degradados por módulo, fuentes, espacios, modo claro | src/styles/variables.css | TODA la web |
| estilos base de la página | src/styles/global.css (importado en src/main.tsx) | TODA la web |
| pantalla actual (muestra de estilos, temporal) | src/App.tsx + src/App.css | se sustituye en la Fase 2 |
| comprobar que los datos están bien | src/lib/validarCurso.ts + src/data/indice.test.ts | npm run check |

## 📏 Reglas propias
- Cada bloque lleva **`textoOficial`** (texto del curso, entero y sin tocar) y **`enCorto`** (explicación fácil con emojis). Nunca se mezclan.
- `origen` de una pregunta: `curso` = explicación oficial de la plataforma · `nexus` = explicación añadida.
- Un bloque que no está `completo` lleva `nota` diciendo qué falta (lo exige el test).
- **No se usan imágenes de los PDFs del curso.** Las ilustraciones son propias (ids `ilu-*` en el campo `ilustracion`).
- El progreso solo sube con bloques recorridos. Oscar puede saltar a cualquier tema, pero saltar no suma.
- Progreso del curso = media de TODOS los temas de `curso.json`; un tema sin contenido cuenta 0 %. Se redondea hacia abajo (100 % solo con todo visto).
- En los tests y repasos, las opciones se **barajan** al pintarlas (en los JSON la correcta suele ser la «a»).
- Colores con degradados, uno distinto por módulo y tema (se definen en la Fase 1).
- Firma de la web: **Oscar Rodríguez**.

## 📜 Decisiones
| Fecha | Decisión | Por qué |
|---|---|---|
| 2026-12-17 | Contenido en JSON por lección, validado por test (ADR-001) | Pedido por Oscar; no se pierde nada y la web solo lo lee |
| 2026-12-17 | Proyecto en la carpeta `Logistica-de-Almacen` (su repo); la carpeta `almacen-and-logistica` queda obsoleta | Pedido por Oscar |
| 2026-12-17 | Estilo A · Neón logístico: oscuro por defecto + modo claro, Poppins (Google Fonts) | Elegido por Oscar entre 3 propuestas |
| 2026-12-17 | Degradados con tonos oscurecidos (contraste ≥ 4,99 con texto blanco); los tonos vivos quedan como `--brillo-m*` | Legibilidad (AA) |
| 2026-12-17 | Vitest para los tests | Mismo motor que Vite, sin configuración extra |
| 2026-12-17 | `resolveJsonModule` en tsconfig.app.json | Para importar los JSON con tipos |
| 2026-12-17 | `semanasTest` por módulo según el plan de evaluación: M1 [1,2], M2 [3,4], M3 [5] | Es lo que dice COML0045_PLAN_EValuacion |
| 2026-12-17 | Fuera el vídeo, el audio de objetivos, «Imagina...» y los bloques 2-4 de manutención | Oscar: lo que no ha pasado no es relevante |
| 2026-12-17 | Tabla de palés: las celdas vacías del PDF se rellenan con el ancho de la fila anterior | Es la lectura lógica de la tabla original |

## 🎫 Tickets abiertos
_(ninguno)_ · Siguiente: **Fase 1 · Estilos** (ver 🛣️ Hoja de ruta).

---- (a partir de aquí, solo si hace falta) ----

## 🗣️ Cambios que pide Oscar
- Curso completo, nada al azar; no solo transcribir: explicar fácil, con ejemplos, emojis e ilustraciones propias.
- Divertida: degradados y colores distintos por sección; preguntas y respuestas para evaluarse en cada sección.
- Portada + interior estilo Moodle; desbloqueo por scroll; puede saltar a cualquier tema sin que suba la barra.
- Se construye a la par que avanza el curso: él pasa el contenido sección por sección.

## 🟢 Las 10 preguntas
1. **Qué es:** web-curso de Organización del almacén para estudiar y aprobar COML0045 y convertirse en experto.
2. **Para quién:** Oscar (alumno).
3. **Quién escribe el código:** NEXUS; Oscar revisa y hace `git push`.
4. **Pantallas:** Portada · Mi curso (progreso, plan semanal, nota) · Módulo → Tema → Lección · Repaso · Evaluación · Glosario · Materiales del tutor.
5. **Datos:** contenido en JSON (`src/data/`); progreso del alumno en el store (fase 3).
6. **Login/backend:** no en la v1; Supabase para guardar el progreso se decide en la fase 3.
7. **Stack:** React + TypeScript + Vite.
8. **Estilo:** divertido, degradados, color por módulo/tema, emojis e ilustraciones propias.
9. **v1 terminada:** Módulo 1 completo con repasos y test, portada y progreso funcionando.
10. **Restricciones:** nada de imágenes de los PDFs; textos cortos y claros; todo explicado.

## 🗺️ Rutas (previstas)
`/` portada · `/mi-curso` · `/modulo/:moduloId` · `/tema/:temaId` · `/tema/:temaId/repaso` · `/evaluacion/:evaluacionId` · `/glosario` · `/materiales/:materialId`

## 💾 Datos (forma)
- **FichaCurso** (`curso.json`): código, horas, semanas, tutor, notaMinima, resumen[], evaluacion[{porcentaje…}], criteriosParticipacion[], modulos[{id, temas[{id, codigo, titulo, estado}]}].
- **Tema** = `tema.json` + `lecciones[]`. **Leccion**: id, numero, titulo, emoji, bloques[], repaso[].
- **Bloque**: id, tipo (texto · tarjetas · pestanas · lista · tabla · desplegable · audio · video · destacado · pasos), titulo, emoji, estado, textoOficial[], enCorto[], ejemplo?, ilustracion?, items?[], tabla?, transcripcion?, nota?.
- **Pregunta**: id, tipo (test · verdaderoFalso), enunciado, opciones[], correcta, explicacion, origen.
- **Evaluacion**: id, tipo, preguntas[], intentos[{fecha, nota, sobre, respuestasDadas}].

## 🔑 Variables de entorno
Ninguna por ahora.

## 🧩 Contenido pendiente de recibir
Solo el temario que llegue conforme avance el curso: temas 1.2 y 1.3 (título completo del 1.3), módulos 2 y 3, tests parciales y examen final.
Lo que no se ha pasado del tema 1.1 y de manutención no se incluye por ahora.

## 🔔 Recordar a Oscar cuando haga el repaso (opcional)
Cuando Oscar repase el tema 1.1 o el Módulo 1, recordarle que puede pasar esto si quiere añadirlo:
- 🎬 Vídeo «El almacenamiento moderno» (2:41): transcripción o subtítulos.
- 🔊 Audio de «Objetivos del almacén»: transcripción (icono 📄 del reproductor).
- 💡 Desplegable «Imagina...» de la consolidación de cargas.
- 🚜 Equipos de manutención: bloques 2-4 (estanterías, maquinaria, otros elementos), si el tutor los sube.

## 🖼️ Ilustraciones propias pendientes
ilu-almacen-4-funciones · ilu-recorrido-6-zonas · ilu-fabricar-esperar-consumir · ilu-tipos-existencias · ilu-6-clasificaciones · ilu-red-almacenes · ilu-13-operaciones · ilu-paleta-entradas

## 🛣️ Hoja de ruta (una fase = un commit)
- [x] **Fase 0 · Base:** tipos, contenido en JSON, lib (progreso, corrección, validación), tests y docs.
- [x] **Fase 1 · Estilos:** `src/styles/variables.css` + `global.css`, estilo A elegido por Oscar.
- [ ] **Fase 2 · Esqueleto:** `src/app/` (router y layout), quitar la plantilla de Vite, rutas vacías navegables. Decidir librería de rutas.
- [ ] **Fase 3 · Progreso:** `src/store/` con bloques vistos y respuestas (con `version`), persistencia; decidir Supabase.
- [ ] **Fase 4 · Portada y Mi curso:** portada, barra de progreso, plan semanal con casillas, reparto de la nota.
- [ ] **Fase 5 · Visor de temas:** un componente por tipo de bloque, «En corto» / «Texto oficial», desbloqueo por scroll, salto libre.
- [ ] **Fase 6 · Repasos y evaluaciones:** test y verdadero/falso con corrección, explicación e historial de intentos.
- [ ] **Fase 7 · Glosario y materiales del tutor.**
- [ ] **Fase 8 · Ilustraciones propias (SVG).**
- [ ] **Fase 9 · Publicar en Vercel.**
- 🔁 **Continuo:** cada sección nueva del curso → su JSON + repaso + test en verde.

## 🍳 Recetas
**Añadir una lección nueva:** crear `src/data/modulo-N/tema-N-N/leccion-N.json` (copiar la forma de una existente) → importarla en `src/data/indice.ts` → `npm run check`. Si algo está mal, el test dice qué y dónde.
**Añadir un tema nuevo:** `tema.json` + lecciones → añadirlo a `temas` en `indice.ts` → cambiar su `estado` en `curso.json`.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
