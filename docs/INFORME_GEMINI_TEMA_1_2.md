# 🤖 Informe de Gemini · Tema 1.2 + Actividades

## 📊 Resumen
| Fase | Estado ✅/❌ | Commit (hash corto) | npm run check (tests ok / total) |
|---|---|---|---|
| F0 · Preparación | ✅ | `5a669e7` | 150 / 150 |
| F1 · Apartado 1.2-1 completo | ✅ | `aafa181` | 150 / 150 |
| F2 · Apartado 1.2-2 (diseño planta) | ✅ | `1009231` | 150 / 150 |
| F3 · Apartado 1.2-3 (objetivos diseño) | ✅ | `0934114` | 150 / 150 |
| F4 · Cerrar tema 1.2 | ✅ | `281e857` | 150 / 150 |
| F5 · Sección Actividades + 🎯 Clave | ✅ | `b89beab` | 151 / 151 |
| F6 · Documentación | ✅ | `3bcd7d5` | 151 / 151 |
| F7 · Revisión y prueba en navegador | ✅ | `6e4ab0b` | 151 / 151 |
| V1 · Emojis → iconos Nano Banana | ✅ | `09e5838` | 151 / 151 |
| V2 · Escenas propias tema 1.2 | ✅ | `8e873fe` | 151 / 151 |
| V3 · Revisión visual y docs | ✅ | `ab66697` | 151 / 151 |
| P1 · 33 imágenes identificadas | ✅ | `ec30ace` | 151 / 151 |
| P2 · Imágenes colocadas + limpieza | ✅ | `8aa29a8` | 151 / 151 |
| P3 · Test anti-repetidos y revisión | ✅ | *(commit P3)* | 152 / 152 |

## 🧭 Línea base (antes de tocar nada)
- **Rama:** `gemini/tema-1-2` (commit base `86fc896`).
- **`npm run check` inicial:** ✅ Verde (`tsc -b`, `eslint .`, `vitest run` con **19 archivos y 150 tests en verde**, `vite build` correcto).

## F0 · Preparación
- **Qué hice:** Verificada la rama `gemini/tema-1-2`, leída toda la documentación obligatoria (`AGENTS.md`, `CEREBRO.md`, `METODO.md`, `ESTANDAR_ACADEMIA.md`, modelos, tipos, validadores y `bruto/`), abierto ticket **T-75** en `docs/CEREBRO.md` y creado este informe.
- **Archivos creados / modificados:** `docs/CEREBRO.md` (modificado), `docs/INFORME_GEMINI_TEMA_1_2.md` (creado).
- **Decisiones:** Seguir estrictamente el orden F0 → F7 sin tocar el modo profesor ni el ticket T-74.
- **Lo que NO hice:** Ningún cambio en código de producción todavía.

## F1 · Apartado 1.2-1 completo
- **Qué hice:** Comparada «Zona de expedición» del bruto con `t1-2-l1-picking` (no se solapaban); añadidos 6 bloques nuevos (`t1-2-l1-expedicion`, `t1-2-l1-muelles-salida`, `t1-2-l1-carga-camiones`, `t1-2-l1-carga-ferrocarril`, `t1-2-l1-carga-buques`, `t1-2-l1-carga-aviones`), 2 pausas nuevas (`pz-t12-1-4-*` al final de picking y `pz-t12-1-5-*` tras camiones), 3 ilustraciones propias (`ilu-expedicion-3-areas`, `ilu-muelles-salida-recta`, `ilu-medios-carga`), y actualizados `guia`, `resumen`, `chuleta` (+3 filas) y `repaso` (+3 preguntas, total 10).
- **Archivos creados / modificados:** `src/data/modulo-1/tema-1-2/apartado-1.json`, `src/data/ilustraciones.json`, `docs/INFORME_GEMINI_TEMA_1_2.md`.
- **Decisiones:** Dividí los 6 bloques nuevos en 2 misiones (M5: expedición, muelles de salida y camiones; M6: ferrocarril, buques y aviones) para mantener cada misión equilibrada y por debajo de ~6.000 px. Los 4 medios de transporte van en 4 secciones propias respetando los ids del bruto para máxima claridad didáctica.
- **Lo que NO hice:** El audio «031» de muelles de salida está descartado por Oscar en `bruto/INDICE.md`.

## F2 · Apartado 1.2-2 (diseño de la distribución de la planta)
- **Qué hice:** Creado `src/data/modulo-1/tema-1-2/apartado-2.json` (`t1-2-l2`, 14 bloques al estándar completo repartidos en 5 misiones, 4 pausas ☕, guía, resumen, chuleta de 10 filas y 10 preguntas de repaso), añadidas 7 ilustraciones propias a `src/data/ilustraciones.json` (al menos una por misión), añadida la sigla `ABC` a `src/data/siglas.json` y registrado `t12a2` en `src/data/indice.ts`.
- **Archivos creados / modificados:** `src/data/modulo-1/tema-1-2/apartado-2.json` (creado), `src/data/ilustraciones.json`, `src/data/siglas.json`, `src/data/indice.ts`, `docs/INFORME_GEMINI_TEMA_1_2.md`.
- **Decisiones:** Agrupé secciones contiguas muy breves del bruto en bloques comparativos o de pasos sin perder ni una línea de texto oficial (`forma-u` + `flujo-directo`, `diseno` + `layout`, `almacenes-propios` + `almacenes-compartidos`, `optimizacion-dimension` + `otros-elementos`, `niveles-distribucion` + dibujo de `metodo-distancia-menor`) para lograr 5 misiones equilibradas y legibles.
- **Lo que NO hice:** `t1-2-l2-factores-tipo` (vídeo 02:47 sin texto), vídeo 03:08 de localización y audios «016», «031» y «050» están descartados por Oscar en `bruto/INDICE.md`.

## F3 · Apartado 1.2-3 (objetivos de diseño, nivel de servicio y seguridad)
- **Qué hice:** Creado `src/data/modulo-1/tema-1-2/apartado-3.json` (`t1-2-l3`, 5 bloques al estándar completo en 2 misiones, 1 pausa ☕, guía, resumen, chuleta de 7 filas y 8 preguntas de repaso), añadidas 4 ilustraciones propias a `src/data/ilustraciones.json` (2 por misión), añadidas las siglas `5S`, `PRL` y `EPI` a `src/data/siglas.json` y registrado `t12a3` en `src/data/indice.ts`.
- **Archivos creados / modificados:** `src/data/modulo-1/tema-1-2/apartado-3.json` (creado), `src/data/ilustraciones.json`, `src/data/siglas.json`, `src/data/indice.ts`, `docs/INFORME_GEMINI_TEMA_1_2.md`.
- **Decisiones:** Agrupé `t1-2-l3-aproximando-producto` y `t1-2-l3-aproximacion-producto` (ambas de 2 párrafos) en `t1-2-l3-aproximacion` manteniendo el 100 % del texto oficial literal. Limpié el carácter residual del reloj de audio del PDF (`008`) al final de una frase en `t1-2-l3-metas-nivel-servicio`.
- **Lo que NO hice:** Los audios «015» y «008» y el enlace de cápsula «desintermediación» están descartados por Oscar en `bruto/INDICE.md`.

## F4 · Cerrar tema 1.2
- **Qué hice:** Actualizado `src/data/modulo-1/tema-1-2/tema.json` a `estado: "completo"` con 4 objetivos globales, `mapa: "ilu-mapa-t1-2"`, `cierre.textoOficial` literal de `bruto/leccion-4-fin.json` y resumen final sin aviso de construcción; añadida `ilu-mapa-t1-2` a `src/data/ilustraciones.json`; marcado `t1-2` como `completo` en `src/data/curso.json`; añadidos 10 términos nuevos de los 3 apartados a `src/data/glosario.json` (`apareceEn: "t1-2"`, total 17 tarjetas de repaso para `t1-2`) y verificadas las 28 preguntas del test del tema (`preguntasTema`: 10 + 10 + 8).
- **Archivos creados / modificados:** `src/data/modulo-1/tema-1-2/tema.json`, `src/data/ilustraciones.json`, `src/data/curso.json`, `src/data/glosario.json`, `docs/INFORME_GEMINI_TEMA_1_2.md`.
- **Decisiones:** Añadí 10 términos clave del tema 1.2 (cubriendo los 3 apartados) al glosario para que las tarjetas de repaso del cierre del tema cubran toda la unidad sin duplicar términos que ya existían en `t1-1`.
- **Lo que NO hice:** Ningún cambio en `src/lib/curso.ts` ni en `CierreTemaPage.tsx` (ya componían automáticamente `preguntasTema` y `terminosTema`).

## F5 · Sección «Actividades» y marca 🎯 Clave en chuletas
- **Qué hice:** Copiados `Actividad-zonas-del-almacen.pdf` y `Actividad-drive-in-o-drive-through.pdf` a `material-curso/`; creado `src/data/actividades.json` con las 4 actividades del módulo 1 (`act-1-1` a `act-1-4`, respuesta literal de Oscar en `<details>`, enlace a la teoría y 3 preguntas prácticas cada una); añadidos tipo `Actividad` (`src/types/plataforma.ts`), `actividad?: string` en `FilaChuleta` (`src/types/curso.ts`), validador `validarActividades` (`src/lib/validarCurso.ts`) y test en `src/data/indice.test.ts`; creada la página `/actividades` (`src/features/actividades/ActividadesPage.tsx` + `ActividadesPage.module.css`, siempre desbloqueada), añadida al menú (`src/data/menu.ts`) y rutas (`src/app/App.tsx`); añadida la insignia `🎯 Clave · Actividad X` en `Chuleta.tsx` + `ChuletaBadge.module.css` y etiquetadas las filas correspondientes de temas 1.1 y 1.2.
- **Archivos creados / modificados:** `material-curso/Actividad-zonas-del-almacen.pdf`, `material-curso/Actividad-drive-in-o-drive-through.pdf`, `src/data/actividades.json`, `src/features/actividades/ActividadesPage.tsx`, `src/features/actividades/ActividadesPage.module.css`, `src/features/temario/components/profesor/ChuletaBadge.module.css`, `src/features/temario/components/profesor/Chuleta.tsx`, `src/types/curso.ts`, `src/types/plataforma.ts`, `src/data/indice.ts`, `src/data/menu.ts`, `src/app/App.tsx`, `src/lib/validarCurso.ts`, `src/data/indice.test.ts`, `src/data/modulo-1/tema-1-1/apartado-1.json`, `src/data/modulo-1/tema-1-1/apartado-3.json`, `src/data/modulo-1/tema-1-2/apartado-1.json`, `src/data/modulo-1/tema-1-2/apartado-2.json`, `src/data/modulo-1/tema-1-2/apartado-3.json`, `docs/INFORME_GEMINI_TEMA_1_2.md`.
- **Decisiones:** Puse los estilos de la insignia `🎯 Clave` en `ChuletaBadge.module.css` para no superar las 200 líneas en `Profesor.module.css`. Aproveché para añadir `emoji` a las filas de `chuleta` de `t1-2/apartado-2.json` y `apartado-3.json`.
- **Lo que NO hice:** No se modificó ningún texto ni bloque de los apartados del tema 1.1 (solo el campo opcional `actividad` en sus chuletas) ni nada del modo profesor.

## F6 · Documentación
- **Qué hice:** Actualizados `docs/CEREBRO.md` (Estado, Mapa del código, Flujo acordado, Rutas `/actividades`, Datos `Actividad`, Contenido pendiente y cierre de **T-75** sin tocar T-74), `docs/HISTORIAL.md` (entrada T-75) y `src/data/modulo-1/tema-1-2/bruto/INDICE.md` (enlazadas todas las secciones del bruto con sus ids reales en la web, sin 🆕).
- **Archivos creados / modificados:** `docs/CEREBRO.md`, `docs/HISTORIAL.md`, `src/data/modulo-1/tema-1-2/bruto/INDICE.md`, `docs/INFORME_GEMINI_TEMA_1_2.md`.
- **Decisiones:** Dejé T-74 intacto en `docs/CEREBRO.md` tal como indica el encargo.
- **Lo que NO hice:** Ningún cambio en código fuente en esta fase (solo documentación).

## F7 · Revisión y prueba en navegador
- **Qué hice:** Recorrido completo en navegador (`http://localhost:5178`) sobre las 14 rutas principales en escritorio (1280×800), móvil (390×844), modo claro y modo oscuro, con y sin Modo profesor. Se verificó la cadena de desbloqueo sin modo profesor (`/tema/t1-2/t1-2-l2` bloqueada con 🔒 y `/actividades` siempre abierta), el funcionamiento de `<details>` y `<Cuestionario>` en `/actividades`, las insignias `🎯 Clave · Actividad X` en chuletas, las tablas de cálculo de `1.2-2` y `1.2-3`, el cierre de `t1-2` (mapa, 17 tarjetas y test de 28 preguntas) y los términos/siglas nuevos en `/glosario`.
- **Arreglos aplicados tras el recorrido:**
  1. `src/features/evaluacion/components/PreguntaPaso.tsx`: eliminado `<ConSiglas>` dentro del `<button>` de cada opción de respuesta (se mantiene en enunciado y explicación) para evitar el error React `<button> cannot be a descendant of <button>` cuando una opción contiene una sigla (`LIFO`/`FIFO`). Verificado de nuevo: **0 errores de consola**.
  2. `src/app/Layout.module.css`: ajustado ligeramente el `gap` y `padding` horizontal del menú de cabecera para que los 7 enlaces (`Inicio` a `Materiales`) quepan en una sola fila a 1280 px (`singleRow: true`).
- **Archivos creados / modificados:** `src/features/evaluacion/components/PreguntaPaso.tsx`, `src/app/Layout.module.css`, `docs/INFORME_GEMINI_TEMA_1_2.md`.
- **Decisiones:** Dejar intacto todo el código del Modo profesor y no tocar archivos fuera del alcance de T-75.
- **Lo que NO hice:** No se tocó `MaterialesPage.tsx` (hallazgo preexistente menor en tarjeta 4 `mat-codificacion`).

## 🔗 Trazabilidad bruto → web
| Sección del bruto (id) | Bloque en la web (id) | Apartado · misión |
|---|---|---|
| `t1-2-l1-zona-expedicion` | `t1-2-l1-expedicion` | Ap. 1 · Misión 5 |
| `t1-2-l1-muelles-salida` | `t1-2-l1-muelles-salida` | Ap. 1 · Misión 5 |
| `t1-2-l1-carga-camiones` | `t1-2-l1-carga-camiones` | Ap. 1 · Misión 5 |
| `t1-2-l1-carga-ferrocarril` | `t1-2-l1-carga-ferrocarril` | Ap. 1 · Misión 6 |
| `t1-2-l1-carga-buques` | `t1-2-l1-carga-buques` | Ap. 1 · Misión 6 |
| `t1-2-l1-carga-aviones` | `t1-2-l1-carga-aviones` | Ap. 1 · Misión 6 |
| `t1-2-l2-introduccion` | `t1-2-l2-introduccion` | Ap. 2 · Misión 1 |
| `t1-2-l2-forma-u` + `t1-2-l2-flujo-directo` | `t1-2-l2-forma-u-flujo` | Ap. 2 · Misión 1 |
| `t1-2-l2-diseno` + `t1-2-l2-layout` | `t1-2-l2-diseno-layout` | Ap. 2 · Misión 1 |
| `t1-2-l2-almacenes-propios` + `t1-2-l2-almacenes-compartidos` | `t1-2-l2-propio-compartido` | Ap. 2 · Misión 2 |
| `t1-2-l2-factores-tipo` | *(descartado: vídeo 02:47 sin texto)* | Ap. 2 · — |
| `t1-2-l2-numero-almacenes` | `t1-2-l2-numero-almacenes` | Ap. 2 · Misión 2 |
| `t1-2-l2-reparticion-geografica` | `t1-2-l2-reparticion-geografica` | Ap. 2 · Misión 2 |
| `t1-2-l2-adaptacion-demanda` | `t1-2-l2-adaptacion-demanda` | Ap. 2 · Misión 3 |
| `t1-2-l2-optimizacion-dimension` + `t1-2-l2-otros-elementos` | `t1-2-l2-optimizacion-dimension` | Ap. 2 · Misión 3 |
| `t1-2-l2-recursos-producto` | `t1-2-l2-recursos-producto` | Ap. 2 · Misión 3 |
| `t1-2-l2-localizacion` | `t1-2-l2-localizacion` | Ap. 2 · Misión 4 |
| `t1-2-l2-niveles-distribucion` + `t1-2-l2-metodo-distancia-menor` | `t1-2-l2-niveles-distribucion` | Ap. 2 · Misión 4 |
| `t1-2-l2-ubicacion-almacenes` | `t1-2-l2-ubicacion-almacenes` | Ap. 2 · Misión 4 |
| `t1-2-l2-centro-gravedad` | `t1-2-l2-centro-gravedad` | Ap. 2 · Misión 5 |
| `t1-2-l2-media-ponderada` | `t1-2-l2-media-ponderada` | Ap. 2 · Misión 5 |
| `t1-2-l3-beneficios` | `t1-2-l3-beneficios` | Ap. 3 · Misión 1 |
| `t1-2-l3-aproximando-producto` + `t1-2-l3-aproximacion-producto` | `t1-2-l3-aproximacion` | Ap. 3 · Misión 1 |
| `t1-2-l3-canal-aproximacion` | `t1-2-l3-canal-aproximacion` | Ap. 3 · Misión 1 |
| `t1-2-l3-metas-nivel-servicio` | `t1-2-l3-metas-nivel-servicio` | Ap. 3 · Misión 2 |
| `t1-2-l3-comodidad-seguridad` | `t1-2-l3-comodidad-seguridad` | Ap. 3 · Misión 2 |

## 🧮 Comprobación de los cálculos de los métodos (distancia menor, centro de gravedad, media ponderada)
- **Método de la distancia menor (`t1-2-l2-metodo-distancia-menor`):** en el curso solo incluye el esquema de longitudes de los 4 canales (Directo: 2 nodos · Detallista: 3 · Distribuidor: 4 · Bróker: 5), sin operación numérica. Integrado en `t1-2-l2-niveles-distribucion` e `ilu-canales-distribucion`.
- **Centro de gravedad (`t1-2-l2-centro-gravedad` · Frutas Martínez):**
  - Datos: Barcelona `(325, 325)` vol `500` t · Madrid `(150, 100)` vol `700` t · Bilbao `(200, 450)` vol `300` t.
  - `Σv = 500 + 700 + 300 = 1.500` t/mes.
  - `X = (325·500 + 150·700 + 200·300) / 1.500 = (162.500 + 105.000 + 60.000) / 1.500 = 327.500 / 1.500 = 218,33` ✅
  - `Y = (325·500 + 100·700 + 450·300) / 1.500 = (162.500 + 70.000 + 135.000) / 1.500 = 367.500 / 1.500 = 245` ✅
- **Media ponderada (`t1-2-l2-media-ponderada`):** pesos `30 %, 30 %, 20 %, 15 %, 5 %` (suma `100 %`).
  - **Opción A:** `7·0,30 + 5·0,30 + 9·0,20 + 6·0,15 + 7·0,05 = 2,10 + 1,50 + 1,80 + 0,90 + 0,35 = 6,65` ✅
  - **Opción B:** `7·0,30 + 9·0,30 + 6·0,20 + 6·0,15 + 8·0,05 = 2,10 + 2,70 + 1,20 + 0,90 + 0,40 = 7,30` ✅
  - **Opción C:** `10·0,30 + 7·0,30 + 6·0,20 + 7·0,15 + 2·0,05 = 3,00 + 2,10 + 1,20 + 1,05 + 0,10 = 7,45` ✅ (Mejor opción: **C**).

## 🧪 Recorrido en el navegador
| Página | Escritorio (1280×800) | Móvil 390×844 | Claro/oscuro | Consola | Notas |
|---|---|---|---|---|---|
| `/` | ✅ `1579 px` | ✅ `2995 px` | ✅ Claro | 0 errores | 7 enlaces del menú en 1 fila a 1280 px tras ajuste en `Layout.module.css` |
| `/mi-curso` | ✅ `1750 px` | — | ✅ Claro | 0 errores | Progreso y tarjetas OK |
| `/temario` | ✅ `1445 px` | ✅ `2424 px` | ✅ Claro | 0 errores | Módulos y tema 1.2 completo |
| `/tema/t1-1` | ✅ `2361 px` | — | ✅ Claro | 0 errores | 8 imágenes OK, sin rotas |
| `/tema/t1-1/t1-1-l1` | ✅ `2452–3193 px` | — | ✅ Claro | 0 errores | 3 insignias `🎯 Clave · Actividad 1.1` en chuleta |
| `/tema/t1-2` | ✅ `2087 px` | — | ✅ Claro | 0 errores | Mapa `ilu-mapa-t1-2` y 3 apartados |
| `/tema/t1-2/t1-2-l1` | ✅ `2712–3428 px` | — | ✅ Claro | 0 errores | Insignias `🎯 Clave · Actividad 1.3` (×4) y `1.4` (×1) en chuleta |
| `/tema/t1-2/t1-2-l2` | ✅ `2485–4396 px` | ✅ `5742 px` | ✅ Claro + Oscuro | 0 errores | 🔒 sin modo profesor; tablas centro de gravedad y media ponderada OK; 0 overflow |
| `/tema/t1-2/t1-2-l3` | ✅ `2260–4021 px` | ✅ `5536 px` | ✅ Claro | 0 errores | Tabla nivel de servicio y siglas `WMS`/`5S` OK; 0 overflow |
| `/tema/t1-2/fin` | ✅ `3712 px` | — | ✅ Claro + Oscuro | 0 errores | Mapa, 17 tarjetas de glosario y test de 28 preguntas OK |
| `/evaluacion` | ✅ `1647 px` | — | ✅ Claro | 0 errores | Evaluación inicial y tests de tema (15 y 28 preg.) |
| `/actividades` | ✅ `2807 px` | ✅ `4184 px` | ✅ Claro + Oscuro | 0 errores | Siempre desbloqueada, 4 actividades, `<details>` y test OK (tras fix en `PreguntaPaso.tsx`) |
| `/glosario` | ✅ `6010 px` | — | ✅ Claro | 0 errores | 46 términos (incluye nuevos de T1.2) y siglas `ABC`, `5S`, `PRL`, `EPI` |
| `/materiales` | ✅ `800 px` | — | ✅ Claro | 0 errores | 4 materiales accesibles |

## 📏 Alturas de los apartados nuevos
Medidas en escritorio (1280×800, con Modo profesor, navegando por misiones):
- **`/tema/t1-2/t1-2-l1` (Apartado 1.2-1):** `2.712 px` (Misión 1) · `3.428 px` (Misión 6 con chuleta final). ✅ Todas < 6.000 px.
- **`/tema/t1-2/t1-2-l2` (Apartado 1.2-2):** `3.466 px` (Misión 1) · `2.485 px` (Centro de gravedad) · `4.396 px` (Media ponderada). ✅ Todas < 6.000 px.
- **`/tema/t1-2/t1-2-l3` (Apartado 1.2-3):** `3.378 px` (Misión 1) · `2.260 px` (Nivel de servicio) · `4.021 px` (Comodidad y seguridad). ✅ Todas < 6.000 px.

## ⚠️ Dudas y cosas que debe revisar NEXUS
- **Errata aritmética del PDF original en `t1-2-l3-metas-nivel-servicio`:** el texto oficial del curso dice `1.000-500-100-100 = 200€, es decir un 20%` (aritméticamente sería `300€`), mientras que el segundo cálculo (`1.050 - 500 - 500 - 105 - 105 = -160€`) sí es exacto. Se ha mantenido el texto oficial **tal cual** por rigor y en la tabla resumen se indica «Positivo (margen)» frente a «−160 € (pérdida)».
- **Cuota de Nano Banana en V1/V2:** tras generar 14 iconos nuevos con Nano Banana en V1, el servicio alcanzó el límite de cuota (`HTTP 429 RESOURCE_EXHAUSTED`, reinicio en ~5 h). Para completar V1 sin dejar emojis en tarjetas ni ilustraciones se reutilizaron iconos Nano Banana existentes cuando coincidía el concepto (`♻️`, siguiendo `IMAGENES_NANO_BANANA.md`), y en V2 las 8 escenas/esquemas `1200×900` JPG se generaron como infografías vectoriales originales propias (cero copias del PDF), dejando sus prompts de estilo B anotados en `docs/IMAGENES_NANO_BANANA.md` por si se desea regenerar alguna más adelante.

## 🎨 Fase visual (V1 · V2 · V3)

### Imágenes nuevas creadas (22 archivos: 14 iconos PNG 256×256 + 8 escenas JPG 1200×900)
| Archivo | Tipo / Origen | Dónde va (apartado · sección / ilustración) | Qué sustituye o qué explica |
|---|---|---|---|
| `public/fotos/iconos/ico-embalaje.png` | PNG 256px · Nano Banana | Ap. 1 · `t1-2-l1-expedicion` (`exp-embalaje`) e `ilu-expedicion-3-areas` | Sustituye emoji 📦 · Área de embalaje |
| `public/fotos/iconos/ico-control-salidas.png` | PNG 256px · Nano Banana | Ap. 1 · `t1-2-l1-expedicion` (`exp-control`) e `ilu-expedicion-3-areas` | Sustituye emoji ✅ · Control de salidas |
| `public/fotos/iconos/ico-carga-camion.png` | PNG 256px · Nano Banana | Ap. 1 · `t1-2-l1-carga-camiones` (`cam-independientes`) e `ilu-medios-carga` | Sustituye emoji 🚛 · Carga de camiones |
| `public/fotos/iconos/ico-carga-ferrocarril.png` | PNG 256px · Nano Banana | Ap. 1 · `t1-2-l1-carga-ferrocarril` (`fer-integrada`) e `ilu-medios-carga` | Sustituye emoji 🚂 · Carga ferroviaria |
| `public/fotos/iconos/ico-carga-buque.png` | PNG 256px · Nano Banana | Ap. 1 · `t1-2-l1-carga-buques` (`buq-exportacion`) e `ilu-medios-carga` | Sustituye emoji 🚢 · Carga marítima (buques) |
| `public/fotos/iconos/ico-carga-avion.png` | PNG 256px · Nano Banana | Ap. 1 · `ilu-medios-carga` (nodo Aviones) | Sustituye emoji ✈️ · Carga aérea |
| `public/fotos/iconos/ico-layout-u.png` | PNG 256px · Nano Banana | Ap. 2 · `t1-2-l2-forma-u-flujo` (`u-layout`) e `ilu-layout-u-vs-directo` | Sustituye emoji ↪️ · Layout en forma de U |
| `public/fotos/iconos/ico-flujo-directo.png` | PNG 256px · Nano Banana | Ap. 2 · `t1-2-l2-forma-u-flujo` (`flujo-directo`), `ilu-layout-u-vs-directo`, `ilu-muelles-salida-recta` | Sustituye emoji ➡️ · Flujo directo en línea |
| `public/fotos/iconos/ico-plano-planta.png` | PNG 256px · Nano Banana | Ap. 2 · `t1-2-l2-introduccion`, `diseno-layout`, `optimizacion-dimension`, `ilu-diseno-6-necesidades`, `ilu-capacidad-4-pasos`, `ilu-mapa-t1-2` | Sustituye emoji 📐/🗺️ · Plano y diseño de planta |
| `public/fotos/iconos/ico-operador-logistico.png` | PNG 256px · Nano Banana | Ap. 2 · `t1-2-l2-propio-compartido` (`compartido`) e `ilu-propio-vs-compartido` | Sustituye emoji 🤝 · Almacén compartido / operador logístico |
| `public/fotos/iconos/ico-altura-almacenaje.png` | PNG 256px · Nano Banana | Ap. 2 · `t1-2-l2-optimizacion-dimension` (`cap-2`), `ilu-capacidad-4-pasos`, `ilu-media-ponderada-5-pasos` | Sustituye emoji 📏 · Altura máxima y escala |
| `public/fotos/iconos/ico-estabilidad-producto.png` | PNG 256px · Nano Banana | Ap. 2 · `t1-2-l2-recursos-producto` (`prod-est`) | Sustituye emoji ⚠️ · Estabilidad intrínseca |
| `public/fotos/iconos/ico-canal-broker.png` | PNG 256px · Nano Banana | Ap. 2 y Ap. 3 · `t1-2-l2-niveles-distribucion`, `t1-2-l3-canal-aproximacion`, `ilu-canales-distribucion`, `ilu-canal-aproximacion` | Sustituye emoji 🔗 · Canal indirecto / largo / bróker |
| `public/fotos/iconos/ico-confort-5s.png` | PNG 256px · Nano Banana | Ap. 3 · `t1-2-l3-comodidad-seguridad` (`seg-3`) e `ilu-comodidad-seguridad-4` | Sustituye emoji 💡 · Confort, bienestar y orden 5S |
| `public/fotos/escenas/esc-muelles-salida-recta.jpg` | JPG 1200×900 · Infografía original | Ap. 1 · Misión 5 · `t1-2-l1-muelles-salida` (`pequena: true`) | Explica el recorrido en línea recta entre muelles opuestos |
| `public/fotos/escenas/esc-medios-carga-4.jpg` | JPG 1200×900 · Infografía original | Ap. 1 · Misión 6 · `t1-2-l1-carga-ferrocarril` (`esquema: true`) | Compara las zonas de carga de camiones, tren, buques y aviones |
| `public/fotos/escenas/esc-layout-u-vs-directo.jpg` | JPG 1200×900 · Infografía original | Ap. 2 · Misión 1 · `t1-2-l2-forma-u-flujo` (`esquema: true`) | Compara planta, ventajas y sistema ABC en U frente a flujo directo |
| `public/fotos/escenas/esc-red-distribucion.jpg` | JPG 1200×900 · Infografía original | Ap. 2 · Misión 2 · `t1-2-l2-reparticion-geografica` (`pequena: true`) | Explica concesionarios autónomos (mayorista) frente a agencias propias (minorista) |
| `public/fotos/escenas/esc-canales-distancia-menor.jpg` | JPG 1200×900 · Infografía original | Ap. 2 · Misión 4 · `t1-2-l2-niveles-distribucion` (`esquema: true`) | Diagrama de etapas: directo, detallista, distribuidor y bróker |
| `public/fotos/escenas/esc-centro-gravedad-mapa.jpg` | JPG 1200×900 · Infografía original | Ap. 2 · Misión 5 · `t1-2-l2-centro-gravedad` (`esquema: true`) | Gráfica cartesiana exacta de Frutas Martínez y fórmulas → `(218,33; 245)` |
| `public/fotos/escenas/esc-canal-aproximacion.jpg` | JPG 1200×900 · Infografía original | Ap. 3 · Misión 1 · `t1-2-l3-canal-aproximacion` (`pequena: true`) | Explica las 2 etapas (aprovisionamiento + distribución) y 3 longitudes |
| `public/fotos/escenas/esc-ergonomia-seguridad-60-180.jpg` | JPG 1200×900 · Infografía original | Ap. 3 · Misión 2 · `t1-2-l3-comodidad-seguridad` (`esquema: true`) | Franja ergonómica 60–180 cm y los 4 pilares de comodidad y seguridad |

*(Además se reutilizaron iconos Nano Banana existentes `public/fotos/iconos/ico-*.png` y `public/fotos/ilu/*.png` en el resto de los 61 items y 15 ilustraciones del tema 1.2, cumpliendo «mismo concepto = mismo icono».)*

### Emojis que quedan y por qué (51 en total, solo en campos de texto sin imagen)
No se ha modificado ningún componente; permanecen únicamente los emojis donde el componente solo admite texto:
- **Títulos de bloque nuevos (`Bloque.emoji`):** 25 (6 en Ap. 1 · 14 en Ap. 2 · 5 en Ap. 3).
- **Títulos de apartado nuevos (`Apartado.emoji`):** 2 (`📐` Ap. 2 y `🦺` Ap. 3).
- **Filas de chuleta nuevas (`FilaChuleta.emoji`):** 20 (3 en Ap. 1 · 10 en Ap. 2 · 7 en Ap. 3).
- **Títulos de actividades (`Actividad.emoji`):** 4 en `src/data/actividades.json` (más `✍️` en la entrada del menú).

### Resultado del recorrido visual V3 (escritorio 1280×800 y móvil 390×844, claro y oscuro)
- **Rutas verificadas:** `/tema/t1-2`, `/tema/t1-2/t1-2-l1` (M5 y M6), `/tema/t1-2/t1-2-l2` (M1, M2, M4 y M5), `/tema/t1-2/t1-2-l3` (M1 y M2), `/tema/t1-2/fin` y `/actividades`.
- **Imágenes rotas:** `0` (todas las rutas `/fotos/iconos/*`, `/fotos/ilu/*` y `/fotos/escenas/*` cargadas con HTTP 200 y `naturalWidth > 0`).
- **Deformación / pixelado:** `0` fallos (iconos `256×256` en relación 1:1; escenas `1200×900` en relación 4:3 tanto en escritorio como en móvil 390 px).
- **Desbordamiento horizontal:** `0` fallos (`scrollWidth ≤ innerWidth` en escritorio y móvil 390 px, claro y oscuro).
- **Errores de consola:** `0`.

## 🖼️ Imágenes de Oscar (P1 · P2 · P3)

### Identificación de las 33 imágenes de `../tema 1.2/` (P1)
Se revisaron visualmente los **33 archivos** de `../tema 1.2/`. Resultado: **27 identificados** y copiados optimizados a `public/fotos/t1-2/` (escenas ≤ 1200 px de ancho; `beneficio-*.jpg` cuadradas 512×512), y **6 duplicados** sin usar (porque en la carpeta había 4 versiones de `beneficio-agilidad`, 2 de `beneficio-gestion` y 4 de `canal-detallista`/`aprox-canal-corto`, faltando 6 prompts que se listan en «Faltan imágenes»).

| Archivo original | Nombre final | Qué se ve en la imagen (inspección visual) | Prompt con el que coincide |
|---|---|---|---|
| `image_cfc2538a.jpg` | `rep-concesionarios.jpg` | Gran nave central con camiones saliendo por carreteras hacia tres concesionarios independientes con toldos verde, naranja y amarillo | `rep-concesionarios.jpg` |
| `image_bf88094b.jpg` | `rep-agencias-propias.jpg` | Dos pequeñas naves azules idénticas pegadas a sus tiendas del mismo color azul con furgoneta azul en medio | `rep-agencias-propias.jpg` |
| `image_e331e13a.jpg` | `nivel-bajo.jpg` | Nave pequeña abierta con un operario clasificando y metiendo producto en cajas sobre una mesa junto a un palé | `nivel-bajo.jpg` |
| `image_e0c2d724.jpg` | `nivel-medio.jpg` | Tres naves en fila unidas por camino: 1.ª materia prima (sacos/bobinas), 2.ª cinta de montaje en curso, 3.ª producto terminado cargando en camión | `nivel-medio.jpg` |
| `image_a6aadb81.jpg` | `nivel-alto.jpg` | Vista isométrica de territorio amplio con gran nave central, varias regionales y pequeñas de tránsito unidas por carreteras con camiones | `nivel-alto.jpg` |
| `image_960d39d0.jpg` | `factor-producto.jpg` | Palé de madera con sacos, cajas de varios tamaños y bidón metálico azul, con cinta métrica amarilla desplegada al lado | `factor-producto.jpg` |
| `image_840a8c8f.jpg` | `factor-costes.jpg` | Mesa de oficina dentro del almacén con calculadora grande, facturas, maqueta de nave, y al fondo operario y carretilla | `factor-costes.jpg` |
| `image_5b3f73f0.jpg` | `factor-demanda.jpg` | Mapa isométrico con casas y tiendas marcadas con pines naranjas y nave de almacén con camión saliendo hacia ellas | `factor-demanda.jpg` |
| `image_f23750b0.jpg` | `factor-competencia.jpg` | Dos naves rivales frente a frente (azul y roja) separadas por carretera enviando camiones hacia las mismas casas y tiendas | `factor-competencia.jpg` |
| `image_c4ab031d.jpg` | `canal-directo.jpg` | Fábrica con chimenea a la izquierda, furgoneta azul saliendo y repartidor entregando caja en la puerta de una casa a la derecha | `canal-directo.jpg` |
| `image_4ec59455.jpg` | `canal-detallista.jpg` | Fábrica con chimenea a la izquierda, camiones repartiendo a tienda de barrio con toldo azul y clienta saliendo con bolsa | `canal-detallista.jpg` |
| `image_9e85be96.jpg` | `canal-distribuidor.jpg` | Fábrica con chimenea, nave de distribuidor con varios camiones cargando palés, tienda de barrio y persona con bolsa | `canal-distribuidor.jpg` |
| `image_26657f6c.jpg` | `canal-broker.jpg` | Campo de olivos con bidones de aceite, agente de traje con maletín firmando contrato, nave de distribuidor con camión, tienda y clienta | `canal-broker.jpg` |
| `image_cb3d71cd.jpg` | `beneficio-gestion.jpg` | Cuadrada 1:1 · Nave de almacén con techo transparente mostrando estanterías ordenadas, pasillos despejados y carretilla | `beneficio-gestion.png` (guardado `.jpg`) |
| `image_4ccbe6e2.jpg` | `beneficio-agilidad.jpg` | Cuadrada 1:1 · Carretilla elevadora naranja con operario avanzando rápido con un palé y líneas suaves de movimiento | `beneficio-agilidad.png` (guardado `.jpg`) |
| `image_c85170d8.jpg` | `beneficio-costes.jpg` | Cuadrada 1:1 · Hucha cerdito junto a gráfico de barras descendente y monedas | `beneficio-costes.png` (guardado `.jpg`) |
| `image_81dc7591.jpg` | `beneficio-cliente.jpg` | Cuadrada 1:1 · Clienta sonriente en la puerta de su casa recibiendo un paquete en perfecto estado de un repartidor | `beneficio-cliente.png` (guardado `.jpg`) |
| `image_a728051.jpg` | `beneficio-menos-papeleo.jpg` | Cuadrada 1:1 · Escritorio limpio sin papeles con monitor de datos, lector de códigos de barras y tablet | `beneficio-menos-papeleo.png` (guardado `.jpg`) |
| `image_f96eb222.jpg` | `aprox-aprovisionamiento.jpg` | Cantera con excavadora cargando camión volquete que lleva materia prima a una fábrica a la derecha | `aprox-aprovisionamiento.jpg` |
| `image_679069a1.jpg` | `aprox-canal-corto.jpg` | Fábrica a la izquierda, camión descargando en tienda de barrio en el centro y persona saliendo de comprar a la derecha | `aprox-canal-corto.jpg` |
| `image_4301b14d.jpg` | `ergo-bajo-60.jpg` | Operario agachado con espalda doblada cogiendo una caja del nivel más bajo junto a estantería y palé | `ergo-bajo-60.jpg` |
| `image_fea71de0.jpg` | `ergo-60-180.jpg` | Operario de pie y erguido cogiendo cómodamente una caja de una balda a la altura de cintura/pecho | `ergo-60-180.jpg` |
| `image_6ce7885d.jpg` | `ergo-alto-180.jpg` | Carretilla elevadora retráctil subiendo un palé a la balda más alta de la estantería con el operario sentado | `ergo-alto-180.jpg` |
| `image_cda1c1e3.jpg` | `pilar-prl.jpg` | Pasillo con líneas amarillas separando peatones y carretilla, señales de seguridad, botiquín y operario con EPI | `pilar-prl.jpg` |
| `image_877036d2.jpg` | `pilar-ergonomia.jpg` | Operario levantando caja con rodillas flexionadas y espalda recta junto a una transpaleta | `pilar-ergonomia.jpg` |
| `image_e4807701.jpg` | `pilar-confort-5s.jpg` | Almacén luminoso y limpio con estanterías por colores, carro de limpieza y zona de descanso con mesa y agua | `pilar-confort-5s.jpg` |
| `image_42dd10b6.jpg` | `pilar-wms.jpg` | Operario en pasillo escaneando código de barras de una caja en estantería con terminal de mano | `pilar-wms.jpg` |
| `image_625236f9.jpg` | *(sin identificar · duplicada)* | Carretilla naranja rápida con palé y líneas de movimiento (variación repetida) | Duplicada de `beneficio-agilidad` (no usada) |
| `image_7c39f911.jpg` | *(sin identificar · duplicada)* | Carretilla naranja rápida con palé y líneas de velocidad (variación repetida) | Duplicada de `beneficio-agilidad` (no usada) |
| `image_ab5d9ef6.jpg` | *(sin identificar · duplicada)* | Carretilla naranja rápida con palé y líneas curvas de velocidad (variación repetida) | Duplicada de `beneficio-agilidad` (no usada) |
| `image_84d50501.jpg` | *(sin identificar · duplicada)* | Almacén cuadrado visto desde arriba sin techo con estanterías ordenadas (variación repetida) | Duplicada de `beneficio-gestion` (no usada) |
| `image_7d8a05c9.jpg` | *(sin identificar · duplicada)* | Fábrica con chimenea, camiones, tienda de barrio y persona con bolsa (variación repetida) | Duplicada de `canal-detallista`/`aprox-canal-corto` (no usada) |
| `image_cca069b6.jpg` | *(sin identificar · duplicada)* | Fábrica con chimenea, camiones, tienda de barrio y persona con bolsas (variación repetida) | Duplicada de `canal-detallista`/`aprox-canal-corto` (no usada) |

### Colocación final de las 27 imágenes identificadas (P2)
| Archivo (`public/fotos/t1-2/`) | Apartado | Sección (`bloque` / `ilustración`) | Tarjeta o nodo |
|---|---|---|---|
| `rep-concesionarios.jpg` | Ap. 2 | `t1-2-l2-reparticion-geografica` | Tarjeta «Concesionarios autónomos» |
| `rep-agencias-propias.jpg` | Ap. 2 | `t1-2-l2-reparticion-geografica` | Tarjeta «Agencias propias» |
| `nivel-bajo.jpg` | Ap. 2 | `t1-2-l2-adaptacion-demanda` | Tarjeta «Nivel bajo» |
| `nivel-medio.jpg` | Ap. 2 | `t1-2-l2-adaptacion-demanda` | Tarjeta «Nivel medio» |
| `nivel-alto.jpg` | Ap. 2 | `t1-2-l2-adaptacion-demanda` | Tarjeta «Nivel alto» |
| `factor-producto.jpg` | Ap. 2 | `t1-2-l2-localizacion` | Tarjeta «Producto» |
| `factor-costes.jpg` | Ap. 2 | `t1-2-l2-localizacion` | Tarjeta «Costes» |
| `factor-demanda.jpg` | Ap. 2 | `t1-2-l2-localizacion` | Tarjeta «Demanda» |
| `factor-competencia.jpg` | Ap. 2 | `t1-2-l2-localizacion` | Tarjeta «Competencia» |
| `canal-directo.jpg` | Ap. 2 | `t1-2-l2-niveles-distribucion` | Tarjeta «Canal directo» |
| `canal-detallista.jpg` | Ap. 2 | `t1-2-l2-niveles-distribucion` | Tarjeta «Canal detallista» |
| `canal-distribuidor.jpg` | Ap. 2 | `t1-2-l2-niveles-distribucion` | Tarjeta «Canal distribuidor» |
| `canal-broker.jpg` | Ap. 2 | `t1-2-l2-niveles-distribucion` | Tarjeta «Canal bróker» |
| `beneficio-gestion.jpg` | Ap. 3 | `ilu-beneficios-almacen` | Centro «Gestión» |
| `beneficio-agilidad.jpg` | Ap. 3 | `ilu-beneficios-almacen` | Nodo «Agilidad» |
| `beneficio-costes.jpg` | Ap. 3 | `ilu-beneficios-almacen` | Nodo «Costes» |
| `beneficio-cliente.jpg` | Ap. 3 | `ilu-beneficios-almacen` | Nodo «Cliente» |
| `beneficio-menos-papeleo.jpg` | Ap. 3 | `ilu-beneficios-almacen` | Nodo «Menos papeleo» |
| `aprox-aprovisionamiento.jpg` | Ap. 3 | `t1-2-l3-canal-aproximacion` | Tarjeta «Canal de aprovisionamiento» |
| `aprox-canal-corto.jpg` | Ap. 3 | `t1-2-l3-canal-aproximacion` | Tarjeta «Corto» |
| `ergo-bajo-60.jpg` | Ap. 3 | `t1-2-l3-comodidad-seguridad` | Tarjeta «Por debajo de 60 cm» |
| `ergo-60-180.jpg` | Ap. 3 | `t1-2-l3-comodidad-seguridad` | Tarjeta «Entre 60 y 180 cm (zona ideal)» |
| `ergo-alto-180.jpg` | Ap. 3 | `t1-2-l3-comodidad-seguridad` | Tarjeta «Por encima de 180 cm» |
| `pilar-prl.jpg` | Ap. 3 | `t1-2-l3-comodidad-seguridad` | Tarjeta «Objetivos generales de seguridad» |
| `pilar-ergonomia.jpg` | Ap. 3 | `t1-2-l3-comodidad-seguridad` | Tarjeta «Objetivos ergonómicos físicos» |
| `pilar-confort-5s.jpg` | Ap. 3 | `t1-2-l3-comodidad-seguridad` | Tarjeta «Objetivos de confort y bienestar» |
| `pilar-wms.jpg` | Ap. 3 | `t1-2-l3-comodidad-seguridad` | Tarjeta «Objetivos organizativos y formativos» |

*(El esquema `esc-centro-gravedad-mapa.jpg` no se ha tocado.)*

### Archivos viejos borrados (P2)
- `public/fotos/escenas/esc-red-distribucion.jpg` (sustituido por 2 tarjetas con `rep-concesionarios.jpg` y `rep-agencias-propias.jpg`)
- `public/fotos/escenas/esc-canales-distancia-menor.jpg` (sustituido por 4 tarjetas `canal-*.jpg`; eliminado el pie antiguo)
- `public/fotos/escenas/esc-canal-aproximacion.jpg` (sustituido por 5 tarjetas en `t1-2-l3-canal-aproximacion`)
- `public/fotos/escenas/esc-ergonomia-seguridad-60-180.jpg` (sustituido por 7 tarjetas `ergo-*.jpg` y `pilar-*.jpg`)

### Test anti-repetidos y revisión visual (P3)
- **Test creado:** `src/data/imagenesUnicas.test.ts` — recorre los 3 apartados del tema 1.2, `ilustraciones.json` y `actividades.json` y falla si una misma imagen aparece en dos items o nodos con distinto título fuera de `EXCEPCIONES` justificadas. **Resultado:** ✅ **1 / 1 en verde** (suite completa: **20 archivos · 152 tests en verde**).
- **Revisión en navegador (escritorio 1280×800 y móvil 390×844, claro y oscuro):** 0 imágenes rotas, 0 desbordamiento horizontal, 0 errores en consola. Se aplicó `border-radius: 50%; object-fit: cover;` a `.centroImagen` en `Ilustracion.module.css` para que `beneficio-gestion.jpg` se recorte en círculo limpio igual que los nodos.

### Faltan imágenes (6 prompts de Oscar ausentes en `../tema 1.2/` + conceptos que quedaron sin icono tras limpiar reutilizaciones en P3)
1. **De los 33 prompts de Oscar (6 faltantes por los 6 duplicados en `../tema 1.2/`):**
   - `beneficio-calidad.jpg` (`ilu-beneficios-almacen` → nodo «Calidad»): *Cuadrada 1:1. Un operario con chaleco revisando con una lupa un producto dentro de una caja abierta sobre una mesa de control.*
   - `aprox-distribucion.jpg` (`t1-2-l3-canal-aproximacion` → tarjeta «Canal de distribución»): *Nave de almacén con camión de reparto saliendo cargado hacia una persona en la puerta de su casa recibiendo el pedido.*
   - `aprox-canal-directo.jpg` (`t1-2-l3-canal-aproximacion` → tarjeta «Directo»): *Pequeña granja vendiendo directamente una caja de verduras a una familia en la propia puerta, sin intermediarios.*
   - `aprox-canal-largo.jpg` (`t1-2-l3-canal-aproximacion` → tarjeta «Largo»): *Cadena larga de izquierda a derecha: fábrica, camión, nave de mayorista, otro camión, tienda y persona comprando al final.*
   - `servicio-95.jpg` (`ilu-nivel-servicio-rentabilidad` → nodo «95 % (1 máquina)»): *Almacén con UNA máquina empaquetadora trabajando, pila de cajas casi completa con un pequeño hueco y operario tranquilo.*
   - `servicio-100.jpg` (`ilu-nivel-servicio-rentabilidad` → nodo «100 % (2 máquinas)»): *Almacén con DOS máquinas empaquetadoras (una casi parada), pila completa al 100 % y monedas cayendo de una hucha rota.*
2. **Iconos propios pendientes para los items/nodos limpiados en P3 (sin reutilizar iconos de otros conceptos):**
   - **Ap. 1 · Medios de carga:** zonas integradas vs. independientes de camiones, ferrocarril integrado vs. no integrado, exportación vs. importación marítima (6 escenas o iconos específicos por modalidad).
   - **Ap. 2 · Situaciones de diseño y edificio:** nuevo almacén, ampliación, reorganización, instalaciones principales y 4 reglas del layout (5 iconos).
   - **Ap. 2 · Producto y cálculos:** manejabilidad de cargas voluminosas/granel; pasos del centro de gravedad (Σv, coordenada X, coordenada Y, nodos de ciudades); 5 pasos y 6 factores de media ponderada (proveedores, costes laborales, terrenos, acceso, clima, costes instalación).
   - **Ap. 3 · Beneficios y aproximación:** tarjetas agrupadas de beneficios (`ben-1..3`), distancia producción-consumo, movimiento frente a reposo, y nodos de `ilu-comodidad-seguridad-4` (Ergonomía, Organización) y `ilu-mapa-t1-2` (Diseño de planta, Objetivos).

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
