# 🛰️ Instrucciones para Antigravity · Auditoría y mejora visual de la academia
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

> **Proyecto:** web-curso **COML0045 · Organización del almacén** (React 19 + TypeScript + Vite 8 · Vitest).
> **Estado al entregarte el proyecto (19-12-2026):** tema 1.1 completo (3 apartados) y tema 1.2 con el apartado 1. Todos siguen el estándar de la academia. Hay 148 tests en verde y unas 139 imágenes en `public/fotos/`.
> **Tu papel:** eres **profesor experto en formación online y diseño instruccional**. Tienes que conseguir que la web se parezca todo lo posible a un curso online con instructor en el que el alumno aprende solo.
> **Tu misión en orden:** 1) documentarte → 2) auditar → 3) entregar el plan y **parar** → 4) construir solo tras el «OK».

---

## 🎯 0. Objetivo nº 1: rehacer TODAS las imágenes
- Hay que rehacer con **Nano Banana Pro** las **~139 imágenes** de la web, todas sin excepción: `public/fotos/iconos/` (62), `escenas/` (9), `ilu/` (5), `t1-2/` (29), `mat/` (4) y la raíz de `public/fotos/` (30).
- Hoy muchas están mal recortadas, cortadas, borrosas o con estilos mezclados. El resultado tiene que ser un juego **bonito, nítido y con un estilo único**, como el de una academia online profesional.
- Las fotos reales y los esquemas con texto también se rehacen, en versión ilustrada y sin texto dentro. Si al recrear uno cambiara lo que enseña, se propone en `SUGERENCIAS.md` antes de cambiarlo.
- Los **emojis** también se revisan: que sean coherentes, se vean bien y sean bonitos.

---

## ✨ 1. Qué es el proyecto
- Es una academia online del curso COML0045, con esta estructura: **Módulo → Tema → Apartado → Sección**.
- La teoría es el **texto oficial del curso, tal cual**. Encima va una capa de profesor: guía, misiones con pausas, puentes, 🎯 «cae en el examen», conceptos con palabras clave, chuleta y tests.
- La cadena de desbloqueo es: misión → apartado → cierre del tema → tema siguiente.
- El botón 👨‍🏫 **Modo profesor** abre toda la web para revisarla.
- Todo el contenido está en JSON (`src/data/`). La web solo lo pinta.

## 🔒 2. Reglas fijas (no se negocian)
| # | Regla |
|---|---|
| R1 | **Lo hecho no se borra.** No borres código, datos, imágenes, tests ni documentación. No refactorices ni renombres por gusto. |
| R2 | **`docs/` no se modifica.** Es la documentación original del proyecto. Lo tuyo va en la carpeta nueva `antigravity/` (punto 5). |
| R3 | **El texto oficial del curso no se toca** (`textoOficial`, definiciones de `concepto`, preguntas y respuestas). Tampoco se inventa teoría. |
| R4 | **Tu campo de trabajo es el diseño:** imágenes, iconos, emojis, maquetación, distribución y estilos. |
| R5 | **Quitar o poner contenido o funciones no lo decides tú.** Va como propuesta en `antigravity/SUGERENCIAS.md` y esperas el «OK» de Oscar. |
| R6 | **El modo profesor no se toca.** |
| R7 | **`npm run check` en verde** antes de cada commit (`tsc -b && eslint . && vitest run && vite build`). Ningún test se borra, se desactiva ni se cambia para que pase. |
| R8 | **No construyes nada hasta recibir el «OK»** al plan de la fase 2. |
| R9 | **Una imagen que se sustituye mantiene la misma ruta, nombre, formato y proporción.** El original se guarda antes en `antigravity/originales/` (misma estructura de carpetas). Así no hay que tocar código y todo se puede deshacer. |

---

## 📚 3. FASE 0 · Documentarte (obligatoria, antes de nada)
Lee **enteros** estos archivos, en este orden:
1. `AGENTS.md`
2. `docs/CEREBRO.md`: estado, mapa del código, reglas, decisiones y tickets.
3. `docs/METODO.md`: cómo se trabaja.
4. `docs/ESTANDAR_ACADEMIA.md`: cómo debe ser cada apartado.
5. `docs/REVISION_DISENO.md`: los fallos de diseño ya detectados y arreglados, con sus medidas.
6. `docs/PLAN_DISENO.md`
7. `docs/IMAGENES_NANO_BANANA.md`: estilo común de iconos (A) y escenas (B), tamaños y lista de imágenes.
8. `docs/HISTORIAL.md` y `docs/decisiones/`
9. `README.md`

Después recorre la web completa con `npm run dev` y el 👨‍🏫 Modo profesor activado. Mírala en PC (1366 px) y en móvil (390 px): inicio, temario, portada de cada tema, cada apartado y misión, cierre, evaluación, glosario y materiales.

**Prohibido** leer `node_modules` o `dist`. Para localizar código usa el Mapa de `docs/CEREBRO.md` y búsquedas puntuales.

## 🔍 4. FASE 1 · Auditoría completa (sin tocar código)
Revisa la web con ojo de profesor de academia online.

**A · Imágenes (prioridad 1):** revisa **todas** las de `public/fotos/` (`iconos/`, `escenas/`, `ilu/`, `t1-2/`, `mat/` y raíz). Para cada una anota: dónde se usa, qué falla (mal recortada, borrosa, cortada, mal encuadrada, estilo distinto al resto, no explica la teoría de su sección) y qué hay que hacer.
- Todas se rehacen con **Nano Banana Pro**, con el estilo común de `docs/IMAGENES_NANO_BANANA.md`: isométrico suave, pastel, **sin texto dentro** y el mismo icono para el mismo concepto en todo el curso.
- Cada imagen tiene que explicar la teoría de la sección donde está.
- Sin excepciones: las fotos reales y los esquemas con texto también se rehacen (punto 0).

**B · Emojis e iconos:** comprueba que son coherentes (mismo concepto = mismo emoji o icono), que se ven bien en claro y en oscuro, y propón cuáles conviene pasar a icono ilustrado.

**C · Distribución pedagógica:** recorrido del alumno, orden, ritmo, longitud de cada misión, jerarquía visual, espacios y legibilidad. Señala en cada página dónde se pierde el alumno o dónde sobra scroll.

## 📝 5. FASE 2 · Entregar la documentación y PARAR
Crea la carpeta `antigravity/` en la raíz con estos archivos y **devuélvelos a Oscar para revisión**. No toques código ni imágenes todavía.

| Archivo | Contenido |
|---|---|
| `PUNTO_DE_PARTIDA.md` | Foto del proyecto antes de tocar nada: fecha, último commit, nº de tests, árbol de `src/` y de `public/fotos/`, qué temas y apartados existen. **No se modifica después.** |
| `RESUMEN_PROYECTO.md` | Lo que has entendido: qué es, cómo está construido, qué reglas sigue y qué vas a tocar y qué no. Sirve para comprobar que no se te escapa nada. |
| `AUDITORIA.md` | Los hallazgos de la fase 1 (A, B y C), con página, elemento, fallo y gravedad. |
| `INVENTARIO_IMAGENES.md` | Tabla de **todas** las imágenes: ruta · dónde se usa · problema · acción (rehacer / mantener / sugerencia) · prompt completo para Nano Banana Pro. |
| `PLAN.md` | Lista de tareas que te pones tú. Para cada una: qué es, dónde está (archivo y página), cómo la vas a cambiar y cómo se comprueba. Se reparte en **10 commits** (punto 6). |
| `SUGERENCIAS.md` | Todo lo que implique quitar o poner contenido o funciones, o cambiar algo fuera de tu campo. Cada punto con motivo y espacio para el «OK / NO» de Oscar. |

Cuando lo entregues, termina con: **«Fase 2 entregada. Espero OK para construir.»**

## 🏗️ 6. FASE 3 · Construir (solo tras el «OK»)
- Sigue `PLAN.md` en **10 commits**, uno por bloque de trabajo, para poder volver atrás si algo no gusta. Ejemplo de reparto, que ajustas en el plan:
  1. Copia de los originales en `antigravity/originales/` + docs
  2. Iconos tema 1.1
  3. Iconos tema 1.2
  4. Escenas
  5. Ilustraciones (`ilu/`)
  6. Imágenes de `t1-2/` y raíz
  7. Emojis e iconos coherentes
  8. Distribución: páginas de tema
  9. Distribución: apartados y misiones
  10. Repaso final, medición y docs
- Antes de cada commit: `npm run check` en verde.
- Los commits los haces tú. **Oscar solo hace `git push`.**
- Después de cada commit, pon al día en `antigravity/`:
  - `BITACORA.md`: fecha · tarea · archivos nuevos · archivos modificados (y por qué) · resultado del check · commit.
  - `INVENTARIO.md`: 🆕 archivos nuevos · ✏️ archivos que ya existían y has modificado.
- Si aparece algo que no está en el plan aprobado → `SUGERENCIAS.md` y esperas.
- Al final, haz una sola medición: el alto de cada misión antes → después, en PC y móvil. La comparas con las medidas de `docs/REVISION_DISENO.md`.

## 🚫 7. Fuera de tu alcance
- Pasar temario nuevo (tema 1.2, lecciones 2-4): lo hace Oscar con NEXUS.
- Cambiar textos oficiales, preguntas, la cadena de desbloqueo o el modo profesor.
- Publicar la web.

## 🙋 8. Cómo hablar con Oscar
- Corto, claro y al grano, en pasos de uno en uno. Los textos largos le agobian.
- Antes de cada fase, dile en 3-4 líneas lo que vas a hacer.
- Si necesitas algo de él, pídeselo **todo de una vez**.
- La firma del proyecto es solo **Oscar Rodríguez**.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
