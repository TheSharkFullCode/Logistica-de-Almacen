# 🚀 Encargo para Gemini (Antigravity) · Tema 1.2 completo + sección Actividades

<p align="center">🏭 🚚 📐 🦺 🎯 ✨</p>

> Escrito por NEXUS (la IA que ha construido esta web hasta hoy) para que trabajes **de un tirón y sin preguntar nada**.
> El dueño, Oscar, **no va a contestar**: no pidas permisos, accesos ni confirmaciones. Decide tú con este documento y el estándar, apunta la decisión en el informe y sigue.
> Al terminar, NEXUS revisará tu trabajo leyendo **tu informe y los diffs de cada commit**. Hazlo fácil de revisar.

---

## ✨ 1. Qué es el proyecto (en 5 líneas)
- Web-curso en **React 19 + TypeScript + Vite** para estudiar el curso COML0045 «Organización del almacén».
- Estructura fija: **Módulo → Tema → Apartado → Sección** (en los datos, sección = `bloque`).
- **Todo el contenido está en JSON** en `src/data/`; los componentes ya existen y lo pintan solos.
- El tema 1.1 (3 apartados) y el apartado 1 del tema 1.2 ya están al **estándar de la academia** (`docs/ESTANDAR_ACADEMIA.md`). **Esos son tu modelo: imítalos.**
- El resto del tema 1.2 está **en bruto** (texto oficial sacado del PDF) en `src/data/modulo-1/tema-1-2/bruto/`.

## 🎯 2. Qué tienes que entregar (resultado final)
1. Apartado 1 del tema 1.2 **completo** (le faltan las secciones finales de la lección 1).
2. Apartado 2 del tema 1.2 (lección 2 del bruto) **nuevo y al estándar**.
3. Apartado 3 del tema 1.2 (lección 3 del bruto) **nuevo y al estándar**.
4. Tema 1.2 **cerrado**: objetivos, mapa, cierre, test del tema y tarjetas de repaso funcionando.
5. Sección nueva **«Actividades»** con las 4 actividades del módulo 1 + marca **🎯 Clave** en las chuletas.
6. `docs/` al día y `docs/INFORME_GEMINI_TEMA_1_2.md` completo.
7. Web probada entera en el navegador, sin errores, y `npm run check` en verde en el último commit.

## 📚 3. Lee esto antes de tocar nada (obligatorio, en este orden)
1. `AGENTS.md`
2. `docs/CEREBRO.md` → hasta «🎫 Tickets abiertos», y además las secciones «🗺️ Mapa del código», «💾 Datos (forma)», «📏 Reglas propias» e «🖼️ Ilustraciones».
3. `docs/METODO.md`
4. `docs/ESTANDAR_ACADEMIA.md` ← **la ley de cada apartado (tabla de 13 piezas)**.
5. Los modelos (léelos enteros):
   - `src/data/modulo-1/tema-1-1/apartado-1.json` (el apartado perfecto)
   - `src/data/modulo-1/tema-1-2/apartado-1.json` (el que vas a completar)
   - `src/data/modulo-1/tema-1-1/tema.json` (cómo es un tema cerrado: objetivos, mapa, cierre)
6. Tipos: `src/types/curso.ts` y `src/types/plataforma.ts` (la forma exacta de cada campo).
7. Validadores: `src/lib/validarTema.ts`, `src/lib/validarCurso.ts`, `src/data/indice.test.ts` (lo que el test exige; **si el test pasa, la forma es correcta**).
8. El bruto: `src/data/modulo-1/tema-1-2/bruto/INDICE.md` y `leccion-1.json`, `leccion-2.json`, `leccion-3.json`, `leccion-4-fin.json`.

Cuando lo hayas leído todo, **ponte a trabajar sin pedir nada**.

## 🚫 4. Prohibido
- Trabajar fuera de la rama `gemini/tema-1-2`, hacer `git push`, merge a `main`, `reset --hard` o reescribir historial.
- Modificar el **modo profesor** (`src/lib/modoProfesor.ts`, la acción `alternarModoProfesor`, el botón/aviso de `src/app/Layout.tsx`, y su uso en `useAcceso.ts` / `useMisiones.ts`). Ojo: la carpeta `components/profesor/` (guía, chuleta, pausas, puentes) **sí** se puede tocar; lo prohibido es el *modo* profesor (el botón que abre toda la web).
- Publicar imágenes del PDF (`material-curso/img/`). Solo sirven para saber qué dibujar.
- Abrir el PDF del tema («1.2. Caracterización de las zonas comunes…pdf», 149 MB) ni ningún PDF del temario: **todo el texto ya está en `bruto/`**, que es tu única fuente. Los únicos PDF que lees son los 4 de las actividades (F5), que pesan pocos KB.
- Inventar contenido. `textoOficial` y `concepto.definicion` = copia literal del bruto.
- Cambiar el contenido de los apartados del tema 1.1 (solo puedes añadir la marca 🎯 a items de su chuleta, fase 5).
- Añadir dependencias npm, subir la versión del progreso guardado, tocar el ticket T-74.
- Desactivar tests, reglas de eslint o tipos para que pase `npm run check`.
- Firmar como IA. La firma es solo «Oscar Rodríguez».

---

## 🛣️ 5. Fases (una fase = un commit, en este orden)
Al final de **cada** fase: `npm run check` en verde → apuntar la fase en el informe → `git add -A` → `git commit -m "GEMINI: Fx · ..."`.

### F0 · Preparación
- `git branch --show-current` = `gemini/tema-1-2`. `npm install`. `npm run check` **antes de tocar nada** → anota el resultado (nº de tests) en el informe como línea base.
- Abre el ticket **T-75** en `docs/CEREBRO.md` («Tickets abiertos») con el formato de `docs/METODO.md` paso 2: «Montar el tema 1.2 completo desde el bruto + sección Actividades (Gemini)».
- Crea `docs/INFORME_GEMINI_TEMA_1_2.md` con la plantilla de la sección 7.
- Commit: `GEMINI: F0 · ticket T-75 e informe`.

### F1 · Completar el apartado 1 (lección 1)
Archivo: `src/data/modulo-1/tema-1-2/apartado-1.json`.
- Compara la sección del bruto **«Zona de expedición»** (`leccion-1.json`, págs. 19–24) con el bloque web `t1-2-l1-picking`. Lo que del texto oficial **no** esté ya en la web va a un bloque nuevo `t1-2-l1-expedicion` (no dupliques texto).
- Añade los bloques que faltan, con los ids del bruto: `t1-2-l1-muelles-salida`, y las zonas de carga y descarga para **camiones, ferrocarril, buques y aviones** (usa los ids que trae `leccion-1.json`).
- Sugerencia de forma: muelles de salida = sección propia (idea clave: carga y descarga en lados opuestos → ruta recta); los 4 medios de transporte pueden ir como **4 secciones** o como **1 sección de tarjetas/pestañas** si el texto de cada uno es corto. Decide tú por longitud (regla: que el apartado no pase de ~8.000 px de alto) y apúntalo.
- Estas secciones nuevas forman **una misión nueva** que acaba en una `pausa` (2-3 preguntas nuevas).
- Actualiza `guia` (si cambia lo que se aprende), `chuleta` (añade 2-3 items: muelles de salida y medios de carga) y `repaso` (añade 2-3 preguntas sobre lo nuevo; el test del apartado queda en 8-10 preguntas).
- Commit: `GEMINI: F1 · apartado 1.2-1 completo (expedición, muelles de salida y zonas de carga)`.

### F2 · Apartado 2 · Elementos básicos de diseño de la distribución de la planta (lección 2)
Archivo nuevo: `src/data/modulo-1/tema-1-2/apartado-2.json` (id `t1-2-a2`, numero 2; mira cómo se llama el id del apartado 1 y sigue el mismo patrón). Regístralo en `src/data/indice.ts` (línea `apartados: [t12a1, ...]`).
- 20 secciones en el bruto. Puedes **unir secciones contiguas muy cortas** del bruto en un solo bloque (p. ej. «Almacenes en forma de U» + «Almacenes de flujo directo»; «Almacenes propios» + «compartidos») **siempre que entre todo su texto oficial**. Objetivo: 12-15 bloques.
- Agrupa en **4-5 misiones** con sentido, cada una acabada en `pausa`. Propuesta (ajústala si el texto lo pide):
  1. Diseño y layout (introducción, forma de U, flujo directo, qué debe tener en cuenta, layout).
  2. Tipo y número de almacenes (propios, compartidos, factores, número, repartición geográfica).
  3. Dimensión y recursos (adaptación a la demanda, optimización de la dimensión, otros elementos, recursos/producto).
  4. Localización (unidades de producción, niveles de distribución).
  5. Métodos de ubicación (distancia menor, analogía mecánica, centro de gravedad, media ponderada).
- **Los métodos de cálculo** (distancia menor, centro de gravedad, media ponderada): bloque `pasos` con el procedimiento oficial paso a paso + el **ejemplo resuelto del propio texto oficial** (en `tabla` si trae datos). Si hay fórmula, escríbela en texto claro. Comprueba a mano que los números del ejemplo cuadran y anótalo en el informe.
- `guia` en la primera sección de la misión 1, `chuleta` de 8-12 items, `repaso` de 8-10 preguntas.
- Commit: `GEMINI: F2 · apartado 1.2-2 (diseño de la planta) al estándar`.

### F3 · Apartado 3 · Objetivos de diseño (lección 3)
Archivo nuevo: `src/data/modulo-1/tema-1-2/apartado-3.json` (id siguiendo el patrón, numero 3). Regístralo en `indice.ts`.
- 6 secciones del bruto → 5-6 bloques, **2 misiones** (1: beneficios, aproximación del producto, canal · 2: metas y nivel de servicio, comodidad y seguridad).
- `guia`, `chuleta` (6-8 items), `repaso` (6-8 preguntas).
- Commit: `GEMINI: F3 · apartado 1.2-3 (objetivos de diseño) al estándar`.

### F4 · Cerrar el tema 1.2
Archivo: `src/data/modulo-1/tema-1-2/tema.json` (+ `ilustraciones.json`, `glosario.json`, `curso.json` si hace falta).
- `estado`: el que use el tema 1.1 cuando está completo (mira `curso.json` y `tema.json` del 1.1; actualiza también el estado del tema en `curso.json`).
- `objetivos`: 4-6, cubriendo los 3 apartados.
- `mapa`: crea la ilustración `ilu-mapa-t1-2` en `ilustraciones.json` (tipo flujo o rueda, un nodo por apartado con emoji, texto y detalle), copiando la forma de `ilu-mapa-t1-1`.
- `cierre.textoOficial` = el de `bruto/leccion-4-fin.json` tal cual. `cierre.enCorto` = 1-2 líneas con lo que ya sabe (como el 1.1). **Quita el aviso «🚧 Tema en construcción».**
- Test del tema y tarjetas de repaso: lee `src/lib/curso.ts` (`preguntasTema`, `terminosTema`) para ver de dónde salen. Asegúrate de que el test del tema tiene preguntas de los 3 apartados y de que hay términos del glosario de los 3 apartados (añade al `glosario.json` los términos clave nuevos con la definición oficial).
- La cadena de desbloqueo: el cierre se abre al aprobar los 3 tests de apartado. **No hay tema 1.3 todavía**: comprueba que «tema siguiente» no da enlace roto ni página vacía (debe salir 🔒 o el aviso que ya tenga la web).
- Commit: `GEMINI: F4 · tema 1.2 cerrado (objetivos, mapa, cierre, test y repaso)`.

### F5 · Sección «Actividades» + marca 🎯 Clave
Las actividades del módulo 1 son **lo más importante para aprobar**. Los PDF con lo que entregó Oscar están en la carpeta padre `../` (`Gestión de almacen/`):
`Actividad-1.1-Almacen-y-estrategia-logistica.pdf` · `Actividad-tipos-de-almacenes.pdf` (1.2) · `Actividad-zonas-del-almacen.pdf` (1.3) · `Actividad-drive-in-o-drive-through.pdf` (1.4).
- **Datos:** `src/data/actividades.json`. Cada actividad: `id` (`act-1-1`…`act-1-4`), `codigo` («1.1»…), `titulo`, `emoji`, `enlace` (ruta del apartado/sección de la web cuya teoría la explica; búscala con grep), `pregunta` (enunciado de la actividad, literal del PDF), `teoria` (3-5 líneas en corto con la teoría que hace falta, sacada del temario de la web), `respuesta` (la respuesta que entregó Oscar, literal del PDF, en párrafos), `preguntas` (2-3 preguntas de test con la forma `Pregunta` de siempre, ids `act-1-1-p1`…).
- **Tipos:** añade el tipo `Actividad` donde toque (`src/types/`). **Validación:** añade la comprobación en el validador/test (campos obligatorios, ids únicos, `enlace` que exista).
- **Pantalla:** `src/features/actividades/` → página `/actividades` con una tarjeta por actividad (pregunta · teoría · respuesta entregada en desplegable · botón a la teoría · test con el **Cuestionario único** existente, guardando la nota como ya hacen las pausas). Siempre libre (sin 🔒). Entrada en el menú (`src/data/menu.ts`) y ruta en `src/app/App.tsx` (y en la lista de rutas de CEREBRO).
- **Reutiliza** componentes y estilos que ya existen (`comun.module.css`, `Cuestionario`, desplegable). Nada de copiar y pegar componentes.
- **🎯 Clave en la chuleta:** añade un campo opcional al item de chuleta (p. ej. `actividad: "1.3"`) y píntalo en `components/profesor/Chuleta.tsx` como insignia «🎯 Clave · Actividad 1.3». Márcalo en los items de chuleta (tema 1.1 y 1.2) cuya teoría responde a cada actividad. Test que compruebe que el código de actividad existe.
- Copia `Actividad-zonas-del-almacen.pdf` y `Actividad-drive-in-o-drive-through.pdf` a `material-curso/` (está fuera de git; es un pendiente del CEREBRO).
- Commit: `GEMINI: F5 · sección Actividades (4 del módulo 1) y marca 🎯 Clave en chuletas`.

### F6 · Documentación
- `docs/CEREBRO.md`: Mapa (añade las filas de Actividades y lo que hayas creado), Rutas (`/actividades`), Datos (forma de `Actividad`), «🧩 Contenido pendiente» (el tema 1.2 ya está montado), «🗓️ Flujo acordado» (quita de pendientes «montar el tema 1.2» y «guardar PDF 1.3/1.4»), cierra T-75.
- `docs/HISTORIAL.md`: entrada del T-75 con lo hecho.
- `bruto/INDICE.md`: cada sección con su id `en la web` real (quita los 🆕).
- Commit: `GEMINI: F6 · docs al día (CEREBRO, HISTORIAL, INDICE del bruto)`.

### F7 · Revisión y prueba de toda la web (con tu agente de navegador)
- `npm run dev` y recorre con el navegador **todas** las páginas: `/`, `/mi-curso`, `/temario`, `/tema/t1-1` y sus apartados y cierre, `/tema/t1-2`, sus 3 apartados (`/tema/t1-2/<apartadoId>`), `/tema/t1-2/fin` (con `#test`), `/evaluacion`, `/glosario`, `/materiales`, `/actividades`.
- Usa el botón «modo profesor» **solo para abrir** lo bloqueado y poder revisarlo (no toques su código). Prueba también **sin** modo profesor que la cadena de desbloqueo funciona en el tema 1.2: misiones → apartado siguiente → cierre.
- En cada página: cero errores en consola, ninguna imagen rota, ningún enlace roto, ninguna página vacía; claro y oscuro; escritorio y **móvil 390 px** (nada se sale de la pantalla).
- En cada apartado nuevo: haz una pausa y el test del apartado de verdad (que corrija, que «N de M» funcione y que al aprobar se abra lo siguiente).
- Revisa el contenido como alumno: ¿se entiende?, ¿cada sección tiene idea clave, concepto con claves, en corto, ejemplo, ojo y puente?, ¿alguna pregunta tiene dos respuestas posibles o la correcta mal marcada? Corrige lo que encuentres.
- Mide la altura de cada apartado nuevo (`document.body.scrollHeight` con la misión abierta) y anótala.
- Arregla todo lo que salga, `npm run check` en verde, informe completo.
- Commit: `GEMINI: F7 · revisión completa y arreglos del recorrido`.

---

## ✅ 6. Criterios de calidad de cada sección (los comprueba NEXUS al revisar)
| Pieza | Criterio |
|---|---|
| `textoOficial` | Literal del bruto. **Todo** el texto oficial de la sección entra en algún bloque. |
| `ideaClave` | 1 frase, ≤ 170 caracteres, lo esencial. |
| `concepto` | Solo si el texto da una definición: `termino` + `definicion` literal + `claves` (2-5 palabras que aparezcan **tal cual** en la definición). |
| `enCorto` | 2-4 líneas que **añaden** (nunca repiten la idea clave). En esquemas: 👀 lo que se ve + 📚 la teoría. |
| `ejemplo` | Caso real de almacén, concreto (un camión, un palé, un operario). |
| `ojo` | El error típico o la trampa de examen. |
| `puente` | En **cada** sección: por qué viene la siguiente. |
| `examen: true` | En secciones con definiciones o listas numeradas que se preguntan. |
| `pausa` | Cada 2-4 secciones, 2-3 preguntas **nuevas** (no repiten el `repaso`), 3-4 opciones, `explicacion` apoyada en el texto oficial. |
| `repaso` | Test del apartado: preguntas sobre todo el apartado, una sola correcta clara. |
| `chuleta` | Lo que hay que dominar + trampas típicas, tipo infografía. |
| Siglas | Toda sigla nueva en `siglas.json` (significado, traducción, qué es). |
| Ilustraciones | Al menos 1 ilustración propia por misión (`ilustraciones.json`), en la sección cuya teoría explica. |
| Ids | Únicos y con el patrón de los existentes (`t1-2-l2-...` en bloques, `pz-t12-2-1` en pausas, `t12-a2-r1` en repaso). |
| Estilo | Frases cortas, tú a tú, emojis en títulos. Sin relleno. |

## 📝 7. Plantilla del informe (`docs/INFORME_GEMINI_TEMA_1_2.md`)
Escríbelo en español, con emojis en los títulos, y actualízalo **al cerrar cada fase** (no al final de golpe):

```markdown
# 🤖 Informe de Gemini · Tema 1.2 + Actividades
## 📊 Resumen
| Fase | Estado ✅/❌ | Commit (hash corto) | npm run check (tests ok / total) |
## 🧭 Línea base (antes de tocar nada)
## F0 … F7 (una sección por fase)
- Qué hice (lista corta)
- Archivos creados / modificados
- Decisiones que tomé y por qué (uniones de secciones, formas elegidas, etc.)
- Lo que NO hice o no entró, y por qué
## 🔗 Trazabilidad bruto → web
| Sección del bruto (id) | Bloque en la web (id) | Apartado · misión |
## 🧮 Comprobación de los cálculos de los métodos (distancia menor, centro de gravedad, media ponderada)
## 🧪 Recorrido en el navegador
| Página | Escritorio | Móvil 390 | Claro/oscuro | Consola | Notas |
## 📏 Alturas de los apartados nuevos
## ⚠️ Dudas y cosas que debe revisar NEXUS
```

## 🏁 8. Cómo terminas
- Último commit con `npm run check` en verde y el árbol limpio (`git status` vacío).
- Informe completo.
- Mensaje final corto: la lista de commits y «Listo para revisión de NEXUS». **Sin preguntas.**

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
