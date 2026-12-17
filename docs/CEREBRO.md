# 🧠 CEREBRO — Almacén & Logística (curso COML0045)
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

## 📍 Estado
Web funcionando: portada, Mi curso, temario, tema 1.1 con desbloqueo por scroll y repasos, evaluación inicial, glosario y materiales. Progreso guardado en el navegador. 50 tests en verde. Ilustraciones propias en los bloques. Siguiente: Fase 9 (Vercel).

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
| rutas de la web | src/app/App.tsx | toda la web |
| menú, botón claro/oscuro, pie con la firma | src/app/Layout.tsx + Layout.module.css · entradas en src/data/menu.ts | todas las páginas |
| progreso guardado (vistos, tareas, notas, tema) | src/store/progresoStore.ts (acciones) · lógica en progresoLogica.ts · guardado en persistencia.ts | portada, mi curso, temario, tema, evaluación |
| tarjetas, botones, insignias, rejillas | src/components/comun.module.css | todas las páginas |
| cabecera con degradado / barra de progreso | src/components/Hero.tsx · BarraProgreso.tsx | todas las páginas |
| portada, textos de bienvenida | src/features/portada/ · src/data/portada.ts | Inicio |
| cómo se aprueba, plan semanal, mis notas | src/features/mi-curso/MiCursoPage.tsx | Mi curso |
| lista de módulos y temas | src/features/temario/TemarioPage.tsx | Temario |
| página de un tema, lecciones, repaso | src/features/temario/TemaPage.tsx | Tema |
| cómo se pinta un bloque (en corto / texto oficial, tarjetas, pestañas, pasos, tabla) | src/features/temario/components/Bloque.tsx, Items.tsx, Texto.tsx, Tabla.tsx | Tema, Materiales |
| cuándo cuenta un bloque como visto | src/features/temario/hooks/useMarcarAlVer.ts | progreso de toda la web |
| tests y repasos (barajar, corregir, explicación) | src/features/evaluacion/components/Cuestionario.tsx, PreguntaCard.tsx | Tema (repasos), Evaluación |
| ilustraciones de los bloques (textos, colores, tipo) | src/data/ilustraciones.json · se pintan con src/features/temario/components/ilustraciones/ | Tema, Materiales |
| fotos de un bloque | campo `fotos` del bloque en el JSON · archivos en public/fotos/ · se pintan con src/features/temario/components/Galeria.tsx | Tema |
| glosario con buscador | src/features/glosario/GlosarioPage.tsx | Glosario |
| materiales del tutor | src/features/materiales/ | Materiales |
| comprobar que los datos están bien | src/lib/validarCurso.ts + src/data/indice.test.ts | npm run check |

## 📏 Reglas propias
- Cada bloque lleva **`textoOficial`** (texto del curso, entero y sin tocar) y **`enCorto`** (explicación fácil con emojis). Nunca se mezclan.
- `origen` de una pregunta: `curso` = explicación oficial de la plataforma · `nexus` = explicación añadida.
- Un bloque que no está `completo` lleva `nota` diciendo qué falta (lo exige el test).
- **No se usan imágenes de los PDFs del curso.** Las ilustraciones son propias (ids `ilu-*` en el campo `ilustracion`). Las fotos de almacén de la cápsula sí se usan, recortadas de las capturas (campo `fotos`).
- El progreso solo sube con bloques recorridos. Oscar puede saltar a cualquier tema, pero saltar no suma.
- Progreso del curso = media de TODOS los temas de `curso.json`; un tema sin contenido cuenta 0 %. Se redondea hacia abajo (100 % solo con todo visto).
- En los tests y repasos, las opciones se **barajan** al pintarlas (en los JSON la correcta suele ser la «a»).
- Modo claro (fondo blanco) por defecto; degradado azul para lo importante; cada módulo con su color en franja, etiqueta y barra (`--color-m*`, `--texto-m*`). Modo oscuro opcional con el botón 🌙.
- Firma de la web: **Oscar Rodríguez**.

## 📜 Decisiones
| Fecha | Decisión | Por qué |
|---|---|---|
| 2026-12-17 | Contenido en JSON por lección, validado por test (ADR-001) | Pedido por Oscar; no se pierde nada y la web solo lo lee |
| 2026-12-17 | Proyecto en la carpeta `Logistica-de-Almacen` (su repo); la carpeta `almacen-and-logistica` queda obsoleta | Pedido por Oscar |
| 2026-12-17 | Estilo A · Neón logístico: oscuro por defecto + modo claro, Poppins (Google Fonts) | Elegido por Oscar entre 3 propuestas |
| 2026-12-17 | Degradados con tonos oscurecidos (contraste ≥ 4,99 con texto blanco); los tonos vivos quedan como `--brillo-m*` | Legibilidad (AA) |
| 2026-12-17 | ~~Paleta suave: grafito y crema, degradados apagados~~ | Sustituida el mismo día |
| 2026-12-17 | Paleta final: **modo claro con fondo blanco por defecto**, degradado azul para lo importante; módulos en **tarjeta blanca con franja de color** (azul M1, naranja M2, verde M3); modo oscuro en gris neutro | Oscar: fondo blanco y colores vivos bien elegidos |
| 2026-12-17 | Ilustraciones como diagramas en HTML/CSS + SVG propio, descritas en JSON | Se adaptan al móvil, respetan claro/oscuro y se crean sin tocar código |
| 2026-12-17 | Fotos de almacén sacadas de las capturas de la cápsula (4, en `public/fotos/`) | Pedido por Oscar. Son material del curso: antes de publicar la web en abierto, revisar si se pueden usar |
| 2026-12-17 | react-router para las rutas | Estándar, ya usado por Oscar en otros proyectos |
| 2026-12-17 | Progreso en localStorage con `version: 1` (store propio con useSyncExternalStore). Supabase pendiente de decidir | Funciona sin cuentas ni servidor; si Oscar quiere guardarlo en la nube, se migra |
| 2026-12-17 | Un bloque cuenta como visto tras 1 s dentro del 70 % superior de la pantalla | Saltar o hacer scroll rápido no debe subir el progreso |
| 2026-12-17 | Por defecto se lee «En corto»; el texto oficial está a un clic en cada bloque | Lectura rápida sin perder el temario |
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

## 🗺️ Rutas
`/` portada · `/mi-curso` · `/temario` · `/tema/:temaId` (repasos en `#leccion`) · `/evaluacion` · `/evaluacion/:cuestionarioId` · `/glosario` · `/materiales` · `/materiales/:materialId`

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

## 🖼️ Ilustraciones
Todas en `src/data/ilustraciones.json`. Para añadir una: crearla ahí (tipo flujo/rueda/comparar/dibujo, nodos con emoji, texto, detalle y color) y poner su id en el campo `ilustracion` del bloque. El test avisa si falta o está mal.

## 🛣️ Hoja de ruta (una fase = un commit)
- [x] **Fase 0 · Base:** tipos, contenido en JSON, lib (progreso, corrección, validación), tests y docs.
- [x] **Fase 1 · Estilos:** `src/styles/variables.css` + `global.css`, estilo A elegido por Oscar.
- [x] **Fase 2 · Esqueleto:** rutas, layout con menú, modo claro/oscuro, 404.
- [x] **Fase 3 · Progreso:** store con vistos, tareas, notas y tema, guardado en el navegador.
- [x] **Fase 4 · Portada y Mi curso.**
- [x] **Fase 5 · Visor de temas** con desbloqueo por scroll y salto libre.
- [x] **Fase 6 · Repasos y evaluaciones** (opciones barajadas, corrección explicada, mejor nota).
- [x] **Fase 7 · Glosario y materiales del tutor.**
- [ ] **Decidir:** guardar el progreso en Supabase (nube) o seguir en el navegador.
- [x] **Fase 8 · Ilustraciones propias:** 18 diagramas (flujo, rueda, comparar) y 2 dibujos SVG (palé, alturas).
- [ ] **Fase 9 · Publicar en Vercel.**
- 🔁 **Continuo:** cada sección nueva del curso → su JSON + repaso + test en verde.

## 🍳 Recetas
**Añadir una lección nueva:** crear `src/data/modulo-N/tema-N-N/leccion-N.json` (copiar la forma de una existente) → importarla en `src/data/indice.ts` → `npm run check`. Si algo está mal, el test dice qué y dónde.
**Añadir un tema nuevo:** `tema.json` + lecciones → añadirlo a `temas` en `indice.ts` → cambiar su `estado` en `curso.json`.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
