# 🧠 CEREBRO — Almacén & Logística (curso COML0045)
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

## 📍 Estado
**Academia completa según `docs/ESTANDAR_ACADEMIA.md`** (léelo antes de tocar contenido): **Módulo 1 completo (Temas 1.1, 1.2 y 1.3 cerrados al estándar academia)** con guía, misiones, pausas, puentes, 🎯 examen, conceptos con claves, chuleta, mapa conceptual, cierre, glosario y tests; cuestionario único (una pregunta cada vez); cadena de desbloqueo misión → apartado → cierre → tema; botón 👨‍🏫 Modo profesor (T-71); **sección «✍️ Actividades» (`/actividades`)** siempre desbloqueada con las 4 actividades del módulo 1 y marca `🎯 Clave · Actividad X` en chuletas (T-75/T-76). Test anti-repetidos `imagenesUnicas.test.ts` cubriendo temas 1.2 y 1.3. Test de práctica del módulo 1 de la plataforma en `/evaluacion` (T-74) con marca `🎯 Clave · Fallada en el test de práctica` en chuletas. 180 tests en verde. **Módulos 2 y 3 montados con el aula nueva** (temas 2.1, 2.2, 3.1, 3.2 y 3.3; T-77 a T-82): todo el temario está en la web. Faltan sus imágenes (`docs/PROMPTS_NANO_BANANA_TEMA_*.md`). Siguiente: ver `docs/HOJA_DE_RUTA_MODULOS_2_3.md`.

## ✨ Qué es
Web-curso de «Organización del almacén» (COML0045): portada + interior estilo Moodle, temario explicado fácil, repasos y evaluaciones, y progreso real.
🧰 **Stack:** React 19 + TypeScript + Vite 8 · Vitest · CSS con variables (estilo A) · ▶️ **Cómo arrancar:** `npm install` → `npm run dev` · comprobar todo: `npm run check`

## 🗺️ Mapa del código
| Si Oscar habla de… | Archivo(s) | Lo usan (impacto) |
|---|---|---|
| datos del curso, horas, reparto de la nota, módulos | src/data/curso.json | indice.ts → toda la web |
| plan semanal, tareas de la semana | src/data/plan-semanal.json | indice.ts → Mi curso |
| test inicial, test de práctica del módulo 1 (plataforma, intento 8/10), preguntas de evaluación | src/data/evaluaciones/*.json (inicial.json · practica-modulo-1.json) | indice.ts → Evaluación |
| 🎯 marca «Fallada en el test de práctica» en una fila de chuleta | campo `test` de la fila (id de la evaluación) · profesor/Chuleta.tsx · el test de indice.test.ts exige que la evaluación exista | Apartado |
| contenido de un tema: objetivos, cierre, mapa | src/data/modulo-N/tema-N-N/tema.json | indice.ts → portada y cierre del tema |
| contenido de un apartado y sus secciones (idea clave, concepto, ejemplo, ojo) | src/data/modulo-N/tema-N-N/apartado-N.json | indice.ts → página del apartado |
| resumen y repaso de un apartado | campos `resumen` y `repaso` del apartado-N.json | página del apartado, test del tema |
| material del tutor (operaciones, SGA, manutención) | src/data/materiales/*.json | indice.ts → materiales |
| glosario, palabras | src/data/glosario.json | indice.ts → glosario |
| añadir un JSON nuevo a la web | src/data/indice.ts | toda la web |
| forma de los datos (tipos) | src/types/curso.ts · src/types/plataforma.ts | indice.ts, lib/, todo |
| porcentaje de progreso, barra, estado ✅🟡⚪ | src/lib/progreso.ts → progresoCurso · progresoTema · progresoApartado · estadoAvance | portada, Mi curso, temario, tema |
| minutos de estudio de un apartado o tema | src/lib/tiempoLectura.ts → minutosApartado · minutosTema | portada del tema, apartado |
| apartado anterior/siguiente, test del tema, tarjetas del tema | src/lib/curso.ts → vecinosApartado · preguntasTema · terminosTema | apartado, cierre del tema |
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
| portada de un tema (objetivos, minutos, lista de apartados, mapa) | src/features/temario/PortadaTemaPage.tsx | Tema |
| página de un apartado (secciones, resumen, repaso, ← →) | src/features/temario/ApartadoPage.tsx | Apartado |
| cierre del tema (resumen, mapa, tarjetas, test, siguiente tema) | src/features/temario/CierreTemaPage.tsx | Cierre |
| índice lateral, botones anterior/siguiente, marca de fin | src/features/temario/components/IndiceLateral.tsx · NavApartados.tsx · Navegacion.module.css | Apartado, Cierre |
| sección resaltada en el índice al bajar o al pulsarla (círculo ✓ vista / vacío sin ver) | src/features/temario/hooks/useSeccionActual.ts (scroll) · regla en src/lib/seccionActual.ts (línea de lectura al 35 % de la pantalla) · se usa en ApartadoPage → IndiceLateral | Apartado |
| tarjetas en horizontal (cada una a toda la fila: cabecera con insignia, título y número; texto con palabra clave resaltada y 🏭 ejemplo en recuadro; hover elegante) | campo `disposicion: "horizontal"` del bloque de tarjetas · src/features/temario/components/TarjetasHorizontales.tsx + .module.css · cómo se lee cada línea («Ejemplo:», «X =», «X:») en src/lib/lineaTarjeta.ts | Tema, Materiales |
| resumen tipo infografía (mini tarjetas en rejilla con imagen, color y 1-2 líneas) | campo `disposicion: "resumen"` (tarjetas o pasos) · src/features/temario/components/TarjetasResumen.tsx + .module.css | Tema |
| 🧑‍🏫 capa del profesor: guía «Antes de empezar» (vas a aprender · en este orden · cómo estudiarlo) y chuleta para el examen | campos `guia` y `chuleta` del apartado-N.json · src/features/temario/components/profesor/GuiaEstudio.tsx · Chuleta.tsx (sustituye a la lista de resumen si existe) | Apartado |
| ➡️ puente y 🎯 «Cae en el examen» de una sección | campos `puente` y `examen` del bloque · profesor/Puente.tsx · Marcas.tsx · estilos en profesor/Profesor.module.css | Apartado |
| ☕ pausa | campo `pausa` del bloque (nota `pausa-<id>`, la mejor) · profesor/Pausa.tsx = caja ámbar con el cuestionario único | Apartado, misiones |
| ejemplo y ojo juntos en pestañas | src/features/temario/components/seccion/EjemploOjo.tsx (si solo hay uno, se ve tal cual) | toda sección con ejemplo y ojo |
| filas o columnas según lo largo del texto (tarjetas sin `disposicion`, guía «Antes de empezar») | regla en src/lib/disposicionAuto.ts → esLargo (media > 150 caracteres o alguna > 220 = filas) · se usa en Items.tsx y profesor/GuiaEstudio.tsx | Tema, Materiales |
| 🗺️ misiones: el apartado por etapas que acaban en una pausa; solo se ve una y la siguiente se abre al aprobar la pausa | lógica en src/lib/misiones.ts (partirEnMisiones · misionesAbiertas · misionVisible) · hook features/temario/hooks/useMisiones.ts · components/misiones/MapaMisiones.tsx + FinMision.tsx · final del apartado en components/FinApartado.tsx | Apartado, índice (🔒) |
| 🔓 cadena de desbloqueo y pantallas 🔒 | src/lib/desbloqueo.ts (accesoTema · accesoApartado · accesoCierre · apartadoParaSeguir) · hook features/temario/hooks/useAcceso.ts · components/Bloqueado.tsx · candados en Temario, Portada del tema, Índice, NavApartados, Cierre, Evaluación e Inicio | toda la navegación del temario |
| 🎨 acento de color por apartado (guía, camino de misiones y chuleta) | `data-apartado` en ApartadoPage · variables `--acento-apartado(-fondo)` en src/styles/variables.css (1 azul · 2 morado · 3 cian · 4 verde) | Apartado |
| 👨‍🏫 modo profesor: botón en la cabecera que abre toda la web (temas, apartados, cierres y misiones) + aviso «Modo profesor activo» | campo `modoProfesor` del progreso (progresoLogica.ts · acción `alternarModoProfesor`) · regla en src/lib/modoProfesor.ts · se aplica en hooks useAcceso.ts y useMisiones.ts · botón y aviso en src/app/Layout.tsx | toda la navegación del temario, Evaluación, Inicio |
| 🖼️ iconos y escenas de Nano Banana | public/fotos/iconos/ico-*.png (256 px, transparentes) · public/fotos/escenas/esc-*.jpg (1200×900) · lista y prompts en docs/IMAGENES_NANO_BANANA.md · el test comprueba que toda imagen usada existe | Tema |
| icono de una tarjeta, fila de iconos, pasos en pareja, pie de foto | campos `icono`, `iconos`, `pareja` del item y `pie` de la foto (types/curso.ts) · Items.tsx + Items.module.css · FilaIconos.tsx · TarjetasHorizontales.tsx (insignia con icono, foto al lado salvo tiras > 2,4:1) · Galeria.tsx (lupa 🔍 en la esquina) | Tema, Materiales |
| columnas de una rejilla (nunca una suelta) | lib/disposicionAuto.ts → columnasRejilla (2→2 · 3→3 · 4→2×2 · 5+→3) · variable --columnas en Bloque.module.css | Tema, Materiales |
| «Sección N de M», idea clave y concepto lado a lado | prop `posicion` de Bloque.tsx (la pasa ApartadoPage) · regla `duo` en Bloque.tsx (idea ≤ 170 y definición ≤ 230 caracteres) | Apartado |
| cabecera compacta | prop `compacto` de components/Hero.tsx (tema, apartado y cierre) | Tema |
| índice desplegable: apartados del tema y secciones del apartado (🔒 las de misiones cerradas, 🚧 en temas parciales) | components/arbol/ApartadosTema.tsx · SeccionesApartado.tsx · Arbol.module.css · regla en lib/misiones.ts → bloquesAbiertos | Temario, Portada del tema |
| leyenda de colores (qué es cada caja) | profesor/GuiaEstudio.tsx (LEYENDA) + Leyenda.module.css | Apartado |
| tarjetas de repaso | src/features/temario/components/TarjetasRepaso.tsx (salen del glosario) | Cierre |
| direcciones de las páginas de un tema | src/features/temario/rutas.ts | portada, temario, tema, evaluación |
| maquetación de las páginas de un tema (columna del índice, lista de apartados, repaso) | src/features/temario/Tema.module.css | portada del tema, apartado, cierre |
| textos de estado ✅ Hecho · 🟡 A medias · ⚪ Sin empezar | src/data/estados.ts | portada del tema, índice |
| botón blanco sobre cabecera azul | src/components/comun.module.css → botonSobreDegradado | portada, portada del tema |
| cómo se pinta un bloque (en corto / texto oficial, tarjetas, pestañas, pasos, tabla) | src/features/temario/components/Bloque.tsx, Items.tsx, Texto.tsx, Tabla.tsx | Tema, Materiales |
| 🔑 concepto: tarjeta de definición «Esto se pregunta así» con palabras clave subrayadas | campo `claves` del concepto (el test exige que estén tal cual en la definición) · seccion/Concepto.tsx · subrayador en src/lib/resaltar.ts · color `--subrayador` | todas las secciones con concepto |
| piezas de una sección: 💡 idea clave, 📖 concepto, 🗣️ explicación, 🏭 ejemplo, ⚠️ ojo, 📝 resumen | src/features/temario/components/seccion/ (base común `Pieza.tsx` + `Seccion.module.css`) | Bloque → Tema, Materiales |
| cuándo cuenta un bloque como visto | src/features/temario/hooks/useMarcarAlVer.ts | progreso de toda la web |
| cuestionario único (pausas, test del apartado, test del tema, evaluaciones): una pregunta cada vez, ✅/❌ al momento, «N de M», recogido si ya está aprobado | src/features/evaluacion/components/Cuestionario.tsx (+ PreguntaPaso, ResultadoCuestionario, Confeti, Cuestionario.module.css, Resultado.module.css) · color con `--acento-cuestionario` · `aciertosDeNota` en lib/corregir.ts | Apartado, Cierre, Evaluación, Mi curso |
| ilustraciones de los bloques (textos, colores, tipo) | src/data/ilustraciones.json (cada nodo y el centro pueden llevar `imagen`: dibujo propio en public/fotos/ilu/ en lugar del emoji) · se pintan con src/features/temario/components/ilustraciones/ | Tema, Materiales |
| fotos y esquemas de un bloque | campo `fotos` del bloque en el JSON (`esquema: true` para imágenes con texto, `pequena: true` para fotos de acompañamiento, `credito` si no es propia); cada imagen va en el item o la sección cuya teoría explica, nunca suelta; un item también puede llevar su `foto` (un paso de un esquema, explicado en su enCorto con 👀 lo que se ve y 📚 la teoría) · archivos en public/fotos/ · se pintan con src/features/temario/components/Galeria.tsx | Tema, Materiales |
| glosario con buscador y sección 🔤 Siglas | src/features/glosario/GlosarioPage.tsx | Glosario |
| siglas (WMS, RFID, AGV…): significado y traducción | src/data/siglas.json · se marcan en el texto con src/features/temario/components/ConSiglas.tsx + SiglaPulsable.tsx (burbuja al pulsar) · búsqueda en src/lib/siglas.ts | todo el texto del temario, materiales, tests y glosario |
| materiales del tutor | src/features/materiales/ | Materiales |
| actividades prácticas del curso (casos, respuesta entregada y test) + marca 🎯 Clave en chuletas | src/data/actividades.json · src/features/actividades/ActividadesPage.tsx + .module.css · campo `actividad` en `FilaChuleta` (`Chuleta.tsx` + `ChuletaBadge.module.css`) | Actividades (`/actividades`), Chuletas |
| temario en bruto sacado del PDF (texto literal por sección, imágenes por página, pendientes de la cápsula) | src/data/modulo-N/tema-N-N/bruto/leccion-N.json + INDICE.md · NO se importa en indice.ts · PDFs e imágenes en material-curso/ (fuera de git) | nada (solo es material para montar) |
| 🎓 aula nueva de los módulos 2 y 3 (barra fina con ☰ Índice, 📊 progreso; el menú de siempre queda fijo encima) | src/features/temario/components/aula/AulaApartado.tsx · BarraAula.tsx (los paneles cuelgan de la barra) · Marco.module.css · hook hooks/useModoAula.ts (atributo `data-aula` en `<html>`, que usa app/Layout.module.css) · la elige ApartadoPage.tsx según src/data/ambientes.ts | apartados de los módulos 2 y 3 |
| fondo del profesor y colores del módulo 2 (naranja) y 3 (verde) | src/data/ambientes.ts (fondos: `t2-1/fondo-modulo-2.jpg` y `t3-1/fondo-modulo-3.jpg`) · `[data-unidad^='t2-']` y `[data-unidad^='t3-']` en src/styles/variables.css | temas de los módulos 2 y 3 |
| cómo se ve una sección en el aula nueva (idea clave con profesor, concepto con rotulador, viñetas, tarjetas, 📌 Consejo en post-it) | aula/BloqueAula.tsx · ItemsAula.tsx · Aula.module.css | módulos 2 y 3 |
| ⚡ pregunta rápida (sin nota; con varias `correctas` es de opción múltiple) | campo `rapida` del bloque · aula/PreguntaRapida.tsx | módulos 2 y 3 |
| 🧠 Truco (chuleta de cuaderno) | campo `chuleta` del apartado · aula/Truco.tsx + Truco.module.css | módulos 2 y 3 |
| 🔖 marcador y ✍️ nota propia | aula/HerramientasSeccion.tsx · src/store/apuntesStore.ts (clave propia en el navegador, aparte del progreso) | módulos 2 y 3 |
| ⬅️➡️ flechas con luz y teclas ← → | aula/FlechasSeccion.tsx · hooks/useFlechasTeclado.ts | módulos 2 y 3 |
| 🖼️ escena de un concepto (si falta el archivo se ve su emoji; al guardarlo aparece sola) | campo `escena` del bloque o del item (ruta dentro de public/fotos) · aula/Escena.tsx | módulos 2 y 3 |
| comprobar que los datos están bien | src/lib/validarCurso.ts · src/lib/validarTema.ts (temas y secciones) + src/data/indice.test.ts | npm run check |

## 📏 Reglas propias
- Estructura fija: **Módulo → Tema (unidad didáctica) → Apartado → Sección**. En los datos, una sección es un bloque.
- Cada bloque lleva **`textoOficial`** (texto del curso, entero y sin tocar) y **`enCorto`** (explicación fácil con emojis). Nunca se mezclan. El `enCorto` **no puede repetir la idea clave** con otras palabras: tiene que añadir algo (el test lo comprueba con lib/parecido.ts).
- Un color por papel, siempre igual: azul idea clave · morado concepto · verde ejemplo · naranja ojo · ámbar pausa · rojo «cae en el examen». En una sección, el dibujo resumen va antes de las tarjetas.
- Cada sección de un tema lleva **`ideaClave`** (obligatoria). Opcionales: `concepto` (con `claves` para subrayar), `ejemplo`, `ojo`. La definición del `concepto` se copia **tal cual** del texto oficial (el test lo comprueba). No se muestra la fuente: todo sale del propio curso.
- Cada apartado lleva `resumen`; cada tema, `objetivos` y `cierre`.
- **Toda sigla se explica**: va en `src/data/siglas.json` (original, traducción y qué es) y la sección que la usa la lista en su campo `siglas` (recuadro 🔤 corto al final). No se meten definiciones largas dentro de las tarjetas. En la web sale subrayada y al pulsarla se abre una burbuja con su significado (SiglaPulsable); también en Glosario → 🔤 Siglas. El test falla si aparece una sigla sin explicar (las palabras en mayúsculas para remarcar van en `PALABRAS_EN_MAYUSCULAS` de indice.test.ts).
- `origen` de una pregunta: `curso` = explicación oficial de la plataforma · `nexus` = explicación añadida.
- Un bloque que no está `completo` lleva `nota` diciendo qué falta (lo exige el test).
- **No se usan imágenes de los PDFs del curso.** Las ilustraciones son propias (ids `ilu-*` en el campo `ilustracion`). Las fotos de almacén de la cápsula sí se usan, recortadas de las capturas (campo `fotos`).
- El progreso solo sube con bloques recorridos. **Cadena de desbloqueo** (lib/desbloqueo.ts): misión → apartado (aprobar su test) → cierre del tema (todos los tests de apartado) → tema siguiente (aprobar el test del tema). Libres: Inicio, Mi curso, Glosario, Materiales y Evaluación inicial. Lo cerrado sale con 🔒 y el motivo.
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
| 2026-12-18 | Estructura Módulo → Tema → Apartado → Sección; las antiguas «lecciones» pasan a ser apartados (`apartado-N.json`) y la lección «Fin de la unidad» pasa a ser la pantalla de cierre | Pedido por Oscar: saber dónde acaba cada unidad y estudiar por partes |
| 2026-12-18 | Se mantienen los ids de bloques y repasos (`t1-1-l1-…`, `repaso-t1-1-l1`) | El progreso y las notas guardadas siguen valiendo sin migración |
| 2026-12-18 | Minutos de estudio calculados a 120 palabras/min sobre el texto «En corto», idea clave, concepto, ejemplo, ojo y resumen | Una sola función; no hay que escribir minutos a mano |
| 2026-12-18 | Las tarjetas de repaso salen del glosario (`apareceEn` = tema) y el test del tema junta los repasos de sus apartados | Un dato, un sitio: nada duplicado |
| 2026-12-18 | Sin línea «Fuente» en los conceptos | Oscar: todo sale del curso, no hace falta decirlo |
| 2026-12-18 | 8 imágenes de Oscar en las secciones (`public/fotos/`). Las que tienen texto van como `esquema` (enteras, a todo el ancho, clic para ampliar); las de otras webs llevan `credito` | Una imagen asienta el concepto; los esquemas recortados no se leen |
| 2026-12-17 | Tabla de palés: las celdas vacías del PDF se rellenan con el ancho de la fila anterior | Es la lectura lógica de la tabla original |
| 2026-12-19 | La sección actual del índice es la última cuyo principio ha cruzado el 35 % superior de la pantalla; al pulsar en el índice se elige al momento (400 ms sin recalcular) | El resaltado sigue la lectura y no salta con el propio salto del clic |
| 2026-12-19 | Cuando dos secciones cuentan lo mismo, una es la teoría completa (`horizontal`, foto pequeña al lado) y la otra un resumen (`resumen`, rejilla tipo infografía); los esquemas nunca se agrandan por encima de su tamaño real (máx. 24rem de alto) y las fotos van a 16rem | Pedido por Oscar: imágenes grandes y feas, y las zonas físicas explicadas dos veces seguidas |
| 2026-12-19 | Capa del profesor: la teoría es la del curso; se añade guía, puentes, pausas (preguntas nuevas `origen: nexus`, explicadas con el texto oficial y sin repetir el repaso), chuleta y marcas de examen. Prueba en t1-1 apartado 1 | Pedido por Oscar: que se note una academia con un profesor que guía, sin volcar teoría |
| 2026-12-19 | Se alterna la forma según el contenido: texto largo → filas horizontales a todo el ancho (esquema apaisado arriba, foto normal al lado); texto corto → columnas. Diagramas en rueda con más de 4 partes en dos filas iguales | Oscar: todo en columnas obliga a mucho scroll y aburre; lo corto se lee de un plumazo en columnas |
| 2026-12-19 | Misiones: una misión = las secciones hasta una pausa. Para abrir la siguiente hay que aprobar la pausa (nota mínima del curso). Al aprobar no se cambia de misión sola: aparece el botón «Siguiente». El #destino manda si la misión está abierta. La chuleta, el test y el paso al siguiente apartado van tras la última misión | Oscar: que no se pueda bajar y saltarse la pausa; la decisión de aprobar (y no solo hacerla) la tomó NEXUS |
| 2026-12-19 | Se quita el «salto libre» entre temas: cada apartado, cierre y tema se abre al aprobar el anterior | Oscar: «si no se estudian, no se desbloquean» |
| 2026-12-19 | Rediseño tipo ficha Docker: imagen al lado del texto (40/60), pasos con flecha ↓ y en pareja lo que se compara, sin rueda cuando las tarjetas dicen lo mismo (las tarjetas llevan el icono), líneas de máx. 70 caracteres | Revisión de profesor de las 15 misiones (docs/REVISION_DISENO.md): todo apilado, imágenes encima y contenido repetido |
| 2026-12-19 | Iconos e ilustraciones nuevas hechas por Oscar con Nano Banana (estilo isométrico, sin texto); los emojis de los títulos se quedan | Pedido por Oscar; mismo concepto = mismo icono en todo el curso |
| 2026-12-19 | Modo profesor (T-71): campo `modoProfesor` en el progreso, sin subir de versión (un progreso sin el campo se lee como apagado). Solo abre accesos y misiones; no toca notas ni vistos. «Seguir» sigue llevando al primer apartado sin aprobar; con todo abierto, el apartado empieza en la misión 1 | Oscar: revisar la web entera y proponer cambios sin hacer los ejercicios, y que al apagarlo todo siga como estaba |

## 🗓️ Flujo acordado con Oscar (20-12-2026)
- **Plataforma = cumplir:** Oscar desbloquea las cápsulas y entrega las actividades (NEXUS se las hace en PDF sencillo). Módulo 1 terminado en la plataforma (evaluación 1: 8/10); sigue con el módulo 2.
- **Para la web solo pasa el PDF de cada tema** (en `Gestión de almacen/`). Nada de capturas, vídeos ni audios.
- **Temas nuevos en modo completo** (como el 1.1: misiones, pausas, guía, puentes, chuleta y tests). Texto e imágenes se piden a Gemini.
- **Lo que sale en las actividades es lo importante** → sección «Actividades» en la web (pregunta + teoría corta + respuesta entregada + 2-3 preguntas de test) y marca 🎯 «Clave» en la chuleta. Actividades del módulo 1: 1.1 almacén y estrategia logística · 1.2 tipos de almacén · 1.3 zonas del almacén · 1.4 drive in o drive through.
- **Pendiente:** módulo 2 (PDF de cada tema). Imágenes e iconos del tema 2.1 descritos en `docs/PROMPTS_NANO_BANANA_TEMA_2_1.md` (14 lotes de 5), pendientes de generar. Contenido del 2.1 redactado con palabras propias en `src/data/modulo-2/tema-2-1/bruto/TEMA_2_1.md`: ya montado en `apartado-1.json` y `apartado-2.json`. Los PDF del curso no permiten copiar el texto, así que en los módulos 2 y 3 no se rellena `textoOficial` salvo permiso del centro; cada sección lleva la página del PDF. En los módulos 2 y 3, «Ojo» se llama **📌 Consejo** y la chuleta se llama **🧠 Truco**: mismo contenido («Si te preguntan… ➜ Responde»), con flechas y emojis, en tono divertido; el módulo 1 no cambia. *(Tema 1.2 montado y cerrado, sección Actividades creada y PDFs 1.3 y 1.4 copiados en `material-curso/` en T-75.)*
- **⚠️ Errores del PDF avisados en la web:** 3.1 (riesgo de rotura con la campana de Gauss: el curso da 29,67 % y punto de pedido 170; lo correcto es 20,33 % y 212; errata 200.000 en Wilson; título equivocado en el primer objetivo del cuadro de mando) y 2.2 (texto repetido en la complejidad de los pedidos).
- **Forma de trabajar:** una sola parada al principio (resumen + OK de Oscar), luego de un tirón y solo lo pedido.

## 🎫 Tickets abiertos

---- (a partir de aquí, solo si hace falta) ----

## 🗣️ Cambios que pide Oscar
- Curso completo, nada al azar; no solo transcribir: explicar fácil, con ejemplos, emojis e ilustraciones propias.
- Divertida: degradados y colores distintos por sección; preguntas y respuestas para evaluarse en cada sección.
- Una verdadera academia: por temas, apartados y secciones; saber dónde acaba cada unidad; ideas principales, conceptos, resúmenes y explicaciones propias, no solo el texto bonito.
- Portada + interior estilo Moodle; desbloqueo por scroll; puede saltar a cualquier tema sin que suba la barra.
- Se construye a la par que avanza el curso: él pasa el contenido sección por sección.

## 🟢 Las 10 preguntas
1. **Qué es:** web-curso de Organización del almacén para estudiar y aprobar COML0045 y convertirse en experto.
2. **Para quién:** Oscar (alumno).
3. **Quién escribe el código:** NEXUS; Oscar revisa y hace `git push`.
4. **Pantallas:** Portada · Mi curso (progreso, plan semanal, nota) · Temario → portada del tema → apartado → cierre del tema · Evaluación · Glosario · Materiales del tutor.
5. **Datos:** contenido en JSON (`src/data/`); progreso del alumno en el store (fase 3).
6. **Login/backend:** no en la v1; Supabase para guardar el progreso se decide en la fase 3.
7. **Stack:** React + TypeScript + Vite.
8. **Estilo:** divertido, degradados, color por módulo/tema, emojis e ilustraciones propias.
9. **v1 terminada:** Módulo 1 completo con repasos y test, portada y progreso funcionando.
10. **Restricciones:** nada de imágenes de los PDFs; textos cortos y claros; todo explicado.

## 🗺️ Rutas
`/` portada · `/mi-curso` · `/temario` · `/tema/:temaId` (portada del tema) · `/tema/:temaId/:apartadoId` (repaso en `#repaso`, secciones en `#<id-bloque>`) · `/tema/:temaId/fin` (cierre; test en `#test`) · `/evaluacion` · `/evaluacion/:cuestionarioId` · `/actividades` · `/glosario` · `/materiales` · `/materiales/:materialId`

## 💾 Datos (forma)
- **FichaCurso** (`curso.json`): código, horas, semanas, tutor, notaMinima, resumen[], evaluacion[{porcentaje…}], criteriosParticipacion[], modulos[{id, temas[{id, codigo, titulo, estado}]}].
- **Tema** = `tema.json` (id, codigo, titulo, emoji, estado, objetivos[], mapa?, cierre{textoOficial[], enCorto[]}) + `apartados[]`. **Apartado**: id, numero, titulo, emoji, bloques[], resumen[], repaso[].
- **Bloque** (= sección): id, tipo (texto · tarjetas · pestanas · lista · tabla · desplegable · audio · video · destacado · pasos), disposicion? (horizontal = teoría a toda la fila con foto al lado · resumen = rejilla tipo infografía; tarjetas o pasos), titulo, emoji, estado, textoOficial[], enCorto[], ideaClave?, concepto?{termino, definicion}, ejemplo?, ojo?, ilustracion?, fotos?[], items?[], tabla?, transcripcion?, nota?.
- **Pregunta**: id, tipo (test · verdaderoFalso), enunciado, opciones[], correcta, explicacion, origen.
- **Evaluacion**: id, tipo, preguntas[], intentos[{fecha, nota, sobre, respuestasDadas}].
- **Actividad** (`actividades.json`): id, codigo, titulo, emoji, temaId, apartadoId?, resumen, respuesta[], preguntas[]. Las filas de `chuleta` admiten `actividad?` para mostrar la insignia `🎯 Clave · Actividad X`.

## 🔑 Variables de entorno
Ninguna por ahora.

## 🧩 Contenido pendiente de recibir
Módulo 1 (temas 1.1, 1.2 y 1.3): **montado y cerrado en la web** (vídeos, audios y enlaces descartados por Oscar; imágenes Nano Banana del tema 1.3 con prompts listos en `docs/INFORME_GEMINI_TEMA_1_3.md` por agotamiento temporal de cuota). Después: módulos 2 y 3, tests parciales y examen final. Del menú del curso también faltan el «Glosario» oficial y «Módulo 1. Texto para el módulo».
Lo que no se ha pasado del tema 1.1 y de manutención no se incluye por ahora.

## 🔔 Recordar a Oscar cuando haga el repaso (opcional)
Cuando Oscar repase el tema 1.1 o el Módulo 1, recordarle que puede pasar esto si quiere añadirlo:
- 🎬 Vídeo «El almacenamiento moderno» (2:41): transcripción o subtítulos.
- 🔊 Audio de «Objetivos del almacén»: transcripción (icono 📄 del reproductor).
- 💡 Desplegable «Imagina...» de la consolidación de cargas.
- 🚜 Equipos de manutención: bloques 2-4 (estanterías, maquinaria, otros elementos), si el tutor los sube.

## 🖼️ Imágenes guardadas para más adelante
- «Proceso tradicional vs. electrónico con EDI» (Libertis) → `Gestión de almacen/Captura de pantalla 2026-12-18 190932.png`. Ponerla cuando el temario hable de EDI, ERP o intercambio de documentos.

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
- [x] **Fase 10 · Estructura Tema → Apartado → Sección** con idea clave, concepto oficial, ejemplo, ojo, resumen, objetivos y minutos.
- [x] **Fase 11 · Componentes de sección** reutilizables.
- [x] **Fase 12 · Navegación de academia:** portada del tema, una página por apartado con índice lateral y ← →, cierre con resumen, mapa, tarjetas y test del tema.
- [ ] **Fase 9 · Publicar en Vercel.**
- 🔁 **Continuo:** cada sección nueva del curso → su JSON + repaso + test en verde.

## 🍳 Recetas
**Añadir un apartado nuevo:** crear `src/data/modulo-N/tema-N-N/apartado-N.json` (copiar la forma de uno existente: cada sección con `ideaClave`, y el apartado con `resumen`) → importarlo en `src/data/indice.ts` → `npm run check`. Si algo está mal, el test dice qué y dónde.
**Añadir un tema nuevo:** `tema.json` (con objetivos, cierre y mapa) + apartados → añadirlo a `temas` en `indice.ts` → cambiar su `estado` en `curso.json`.

**🎓 Flujo para cada tema nuevo (formato academia, el que quiere Oscar):** el checklist completo está en `docs/ESTANDAR_ACADEMIA.md` (tabla 1); un apartado no está terminado hasta cumplirlo entero.
1. **Recibir:** Oscar pasa capturas o PDF sección a sección. Cada entrega se pasa enseguida a JSON en `src/data/modulo-N/tema-N-N/` con el texto oficial **tal cual** en `textoOficial` (estado `parcial`, con `nota` de lo que falta). Nada se pierde.
2. **Clasificar** (cuando el tema está entero): repartir en apartados (las lecciones del curso) y secciones (un concepto por sección).
3. **Enriquecer cada sección:** 💡 `ideaClave` · 📖 `concepto` (definición copiada tal cual del texto oficial) · 🗣️ `enCorto` (explicación fácil con emojis) · 🏭 `ejemplo` real · ⚠️ `ojo` (error típico) · 🔤 `siglas` (cada sigla nueva a `siglas.json`).
4. **Imágenes:** cada una en la sección o tarjeta cuya teoría explica, nunca suelta. Si es un esquema con varios pasos, se divide en sus pasos (👀 lo que se ve + 📚 la teoría, en secuencia). Ilustraciones propias en `ilustraciones.json`.
5. **Capa del profesor** (en cada apartado): `guia` (vas a aprender · orden · cómo estudiarlo), `examen` en las secciones clave, `puente` al final de cada sección, `pausa` cada 2-4 secciones (2-3 preguntas nuevas, explicadas con el texto oficial) y `chuleta` final. Todo sale de la teoría del curso, sin inventar.
6. **Cerrar el tema:** `resumen` de cada apartado, `repaso` (preguntas), `objetivos`, `cierre`, `mapa` y términos nuevos al glosario (salen como tarjetas). Estado `completo` en `tema.json` y en `curso.json`.
7. **Comprobar y entregar:** `npm run check` y un vistazo rápido; un commit por entrega; Oscar solo hace `git push`.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
