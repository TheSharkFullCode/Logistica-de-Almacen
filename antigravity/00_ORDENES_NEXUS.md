# 🧑‍🏫 Órdenes de NEXUS para Antigravity · léelo antes que tu PLAN
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

> **Quién manda aquí:** NEXUS ha construido este proyecto y lo conoce entero. Estas órdenes **prevalecen sobre tu `PLAN.md`**.
> Las reglas R1-R9 de `INSTRUCCIONES_ANTIGRAVITY.md` siguen vigentes, sin excepción.
> 📎 **Documentos hermanos:** `01_COMO_CREAR_IMAGENES.md` (cómo se hacen y colocan las imágenes, con scripts) y `02_DEBERES.md` (la lista de tareas en orden).
> **Cómo se trabaja:**
> 1. Primero cumples la parte 1 (corregir tus md).
> 2. Después rehaces `PLAN.md` con las tareas N-01 a N-40 de este documento.
> 3. Luego añades **tus propias tareas** (parte 8).
> 4. Devuelves todo y **esperas el OK**. No se construye nada antes.

---

## 🎯 0. La idea que tiene que verse en cada pantalla
**El alumno no lee una web: tiene un profesor al lado que le enseña.**
Todo el diseño sirve a esa frase:
- **Hay un profesor visible.** Te recibe, te guía, te avisa, te pregunta y te felicita.
- **Cada tema tiene su propia aula:** su color, su ambiente y sus imágenes.
- **El alumno sabe en todo momento dónde está, qué le falta y qué viene después.**
- **Nada parece pegado ni recortado:** un solo estilo de imagen, nítido y coherente en todo el curso.

### 📖 Vocabulario (no confundir)
| Término | Qué es | ¿Se toca? |
|---|---|---|
| **Capa del profesor** | Los componentes de `src/features/temario/components/profesor/`: `GuiaEstudio`, `Puente`, `Pausa`, `Chuleta`, `Marcas` (+ `Profesor.module.css`, `Leyenda.module.css`) y `misiones/FinMision.tsx` | ✅ **Sí, su aspecto** (no su texto ni su lógica) |
| **Modo profesor** | El botón 👨‍🏫 de la cabecera que abre toda la web (`lib/modoProfesor.ts`, `hooks/useAcceso.ts`, `hooks/useMisiones.ts`, `progresoLogica.ts`) | ❌ **No se toca** |
| **Papel de color** | Azul idea · morado concepto · verde ejemplo · naranja ojo · ámbar pausa · rojo examen | ❌ **Los papeles no cambian de color** |

---

## 🔧 1. Correcciones obligatorias a tus md (antes de nada)
| # | Archivo | Qué falla | Qué tienes que hacer |
|---|---|---|---|
| C-01 | `INVENTARIO_IMAGENES.md` | La columna «Problema» repite la misma frase en 140 imágenes. Eso no es una auditoría. | Mira **cada** imagen y escribe su fallo concreto: «cortada por la derecha», «texto en inglés», «borrosa a 2×», «vertical, rompe la fila», «el operario no lleva casco», «no se ve qué es la zona de cuarentena»… |
| C-02 | `INVENTARIO_IMAGENES.md` | Faltan columnas | Añade **Pie / 👀 actual** (el texto que la acompaña hoy en el JSON), **Qué debe enseñar** (1 línea) y **Proporción de generación → recorte** (ver N-24). |
| C-03 | `INVENTARIO_IMAGENES.md` | Prompts genéricos | Cada prompt describe **lo que dice su 👀 y su sección**, en el orden en que se lee. En un esquema por pasos, el prompt del paso N enseña solo el paso N. |
| C-04 | `AUDITORIA.md` · C | No hay revisión pedagógica | Mide el **alto de las 15 misiones** (PC 1366 y móvil 390) y compáralo con `docs/REVISION_DISENO.md`. Por cada página escribe: dónde se pierde el alumno, dónde sobra scroll, dónde no sabe qué hacer después. |
| C-05 | `AUDITORIA.md` | Claro/oscuro solo en `t1-1-l1` | Revisa en los dos modos **todas** las páginas: inicio, temario, 2 portadas de tema, 4 apartados, cierre, evaluación, glosario, materiales y Mi curso. |
| C-06 | `SUGERENCIAS.md` · S2 | Toca `useMisiones.ts` | S2 aprobada **solo en lo visual**, dentro de `MapaMisiones.tsx` y `Misiones.module.css`. Si para distinguir «abierta» de «aprobada» necesitas un dato que hoy no llega al componente, lo propones en SUGERENCIAS y paras. |
| C-07 | `SUGERENCIAS.md` · S4 | Cubre 7 esquemas | Se amplía a **toda imagen con `pie` o con 👀 en su `enCorto`**. Si la imagen nueva no casa con su texto, propones el texto nuevo (el `textoOficial` nunca). |
| C-08 | `PLAN.md` | Reparto de commits | Lo sustituyes por el reparto de la parte 7. |

Decisiones ya tomadas: **S1 OK** · **S2 OK solo visual** · **S3 mantener sin rehacer** · **S4 OK ampliado**.

---

## 🧑‍🏫 2. Bloque A · El profesor visible (lo más importante del diseño)
Hoy la capa del profesor son cajas de texto con emoji. Tiene que verse a **una persona que enseña**.

| # | Tarea | Dónde | Cómo | Comprobación |
|---|---|---|---|---|
| N-01 | **Crear al profesor** | `public/fotos/profesor/` (carpeta nueva) | Personaje con Nano Banana Pro, estilo A (isométrico suave, pastel): instructor/a de almacén con chaleco naranja, casco blanco y tablet. **Siempre el mismo personaje.** Genera la primera pose y crea las demás **editando esa misma imagen** («mismo personaje, misma ropa, cambia solo la pose»). | El personaje es el mismo en todas las poses. |
| N-02 | **6 poses** | `prof-saluda.png` · `prof-explica.png` (señala a un lado) · `prof-piensa.png` (mano en la barbilla) · `prof-avisa.png` (mano levantada) · `prof-examen.png` (señala una diana) · `prof-celebra.png` (pulgar arriba) | PNG transparente, 512×512, menos de 80 KB cada una. | Se ven bien sobre blanco y sobre `#1f2937`. |
| N-03 | **Componente nuevo** | `src/components/Profesor.tsx` + `Profesor.module.css` | Props: `pose`, `children` (el bocadillo) y `tamano` (`grande` / `pequeno`). Pinta al profesor a la izquierda y un **bocadillo de diálogo** (con piquito hacia él) a la derecha. En el móvil, el profesor pasa encima y pequeño (56 px). `alt=""` porque es decorativo. | Test de render nuevo (Vitest + Testing Library si ya está; si no, test de las props). |
| N-04 | **Guía «Antes de empezar»** | `profesor/GuiaEstudio.tsx` | El profesor (`saluda`, grande) presenta la guía en su bocadillo. El texto **no cambia**. | Misión 1 de los 4 apartados. |
| N-05 | **Puentes** | `profesor/Puente.tsx` | Bocadillo pequeño con `explica` (40 px), alineado a la izquierda, como una frase dicha al pasar de sección. | Todos los puentes. |
| N-06 | **Pausas** | `profesor/Pausa.tsx` | Cabecera con `piensa`: «¿Lo tienes? Vamos a comprobarlo.» **Esa frase es texto nuevo: va a SUGERENCIAS.** Mientras no haya OK, se usa solo el título que ya existe. | Las pausas. |
| N-07 | **Ojo / error típico** | `seccion/Ojo.tsx` (`EjemploOjo.tsx` si va junto) | Mini-avatar `avisa` (32 px) en la esquina de la caja naranja. El color de la caja no cambia. | Todas las cajas ⚠️. |
| N-08 | **🎯 Cae en el examen** | `profesor/Marcas.tsx` | Mini-avatar `examen` junto a la marca roja. | Secciones con `examen: true`. |
| N-09 | **Fin de misión y resultados** | `misiones/FinMision.tsx`, `evaluacion/components/ResultadoCuestionario.tsx` | `celebra` si se aprueba y `piensa` si no (la nota no cambia; solo cambia la imagen). | Aprobar y suspender una pausa. |
| N-10 | **Chuleta** | `profesor/Chuleta.tsx` | Cabecera «Lo que tienes que llevarte» con `explica` y aspecto de **ficha de profesor**: borde lateral grueso con el acento del apartado y fondo cuadriculado muy suave. | Chuleta de los 4 apartados. |
| N-11 | **Portada del tema** | `PortadaTemaPage.tsx` | Bloque de bienvenida con `saluda` y los `objetivos` del tema en el bocadillo (el texto ya existe en `tema.json`). | `/tema/t1-1` y `/tema/t1-2`. |

**Regla del profesor:** como mucho **un profesor grande por pantalla**. Los demás, mini-avatares. Si hay demasiados, cansa.

---

## 🎨 3. Bloque B · Cada tema, su aula (colores)
Hoy solo `t1-2` tiene color propio: `[data-unidad='t1-2']` en `src/styles/variables.css`, líneas 154-168. Lo **amplías**, no lo duplicas.

| # | Tarea | Dónde | Cómo |
|---|---|---|---|
| N-12 | **Variables de tema** | `variables.css`, junto al bloque `[data-unidad]` | Cada unidad define `--tema-color`, `--tema-color-suave` (fondo 8-12 %), `--tema-degradado`, `--tema-icono` (ruta de su ilustración de cabecera) y las que ya existen (`--degradado-principal`, `--degradado-boton`, `--color-acento`, `--color-indice-activo(-fondo)`), en claro **y** en oscuro. |
| N-13 | **Paleta propuesta** (dentro de la familia del módulo: M1 azul, M2 naranja, M3 verde) | — | **t1-1** azul cobalto `#1d4ed8 → #4338ca` · **t1-2** teal (el actual) `#0f766e → #0e7490` · **t1-3** índigo `#4338ca → #6d28d9`. M2 en naranjas/ámbar y M3 en verdes, cuando lleguen. Comprueba el contraste del texto blanco sobre cada degradado: **≥ 4,5** (AA). Apunta el valor medido. |
| N-14 | **Dónde se nota el tema** | `Hero.tsx` (compacto), `TemarioPage.tsx` (tarjeta del tema: ya lleva `data-unidad`), `PortadaTemaPage.tsx`, `IndiceLateral.tsx`, `NavApartados.tsx`, `CierreTemaPage.tsx` | Franja superior y degradado de cabecera con el color del tema. Ilustración de cabecera del tema (N-15) a la derecha del título. Índice activo y botones con el color del tema. |
| N-15 | **Ilustración de cabecera por tema** | `public/fotos/temas/tema-t1-1.png`, `tema-t1-2.png`, `tema-t1-3.png` (nuevas) | Estilo B, sin fondo, 800×600. **t1-1:** nave de almacén vista por fuera con camión. **t1-2:** planta del almacén con zonas pintadas y muelles. **t1-3:** la que diga su título en `curso.json`. | Se ven en la cabecera, en claro y en oscuro. |
| N-16 | **Jerarquía de color (no negociable)** | — | **Tema** = marco (cabecera, franja, índice, botones). **Apartado** = acento del camino, la guía y la chuleta (ya existe: 1 azul · 2 morado · 3 cian · 4 verde). **Papel** = cajas de contenido. Ninguno pisa a otro. Si el acento del apartado choca con el tema (por ejemplo cian dentro de teal), propón el cambio en SUGERENCIAS. |

---

## 🖌️ 4. Bloque C · Estilos del aula
| # | Tarea | Dónde | Cómo |
|---|---|---|---|
| N-17 | **Escala tipográfica** | `variables.css` + `global.css` | Poppins se queda. Títulos h1 2rem / h2 1.5rem / h3 1.2rem a 600-700, cuerpo 1rem con interlineado 1.65 y `--ancho-lectura` (46rem) sin tocar. Crea variables `--texto-xs…--texto-2xl` y úsalas donde hoy hay tamaños sueltos (búscalos con grep `font-size:` en `*.module.css`). |
| N-18 | **Espaciado y radios** | idem | Escala de espacios en múltiplos de 4 px (`--esp-1` 0.25rem … `--esp-8` 3rem). Los radios ya existen (`--radio-sm/md/lg`): que **todas** las tarjetas usen `--radio-lg` y los chips `--radio-pildora`. |
| N-19 | **Tarjetas con relieve de aula** | `comun.module.css` (`.tarjeta`) | Borde de 1 px `--color-borde`, `--sombra` al pasar el ratón y elevación de 2 px con `--transicion`. Nada de sombras distintas en cada componente. |
| N-20 | **Foco visible y accesible** | `global.css` | `:focus-visible` con `--sombra-brillo` en enlaces, botones y opciones del cuestionario. Navega con Tab una pausa entera. |
| N-21 | **Animaciones suaves** | global | Aparición (fade + 8 px) del bocadillo del profesor y de cada misión. Todo dentro de `@media (prefers-reduced-motion: no-preference)`. |
| N-22 | **Modo oscuro de verdad** | `variables.css` | Las imágenes con fondo blanco no pueden quedar como cuadros blancos en oscuro: fondo transparente en PNG, y en JPG un marco `--color-superficie-alta` con radio. Revisa las 147. |
| N-23 | **Emojis** | `Layout.module.css`, `Seccion.module.css`, `Misiones.module.css` | Cada emoji sobre un fondo de color va en una **insignia blanca redonda** (24 px, sombra suave) para que se lea siempre. Mismo concepto = mismo emoji: haz en `AUDITORIA.md` una tabla emoji → significado → dónde sale, y unifica lo que no cuadre. Los emojis que salen en el texto de los JSON son contenido: los cambios van a SUGERENCIAS. |

---

## 🖼️ 5. Bloque D · Imágenes: cómo se hacen (procedimiento fijo)
| # | Tarea | Cómo |
|---|---|---|
| N-24 | **Formato de generación** | Nano Banana Pro solo genera ciertas proporciones (1:1, 4:3, 3:2, 16:9, 21:9 y sus verticales). Genera en la más cercana **por encima** y **recorta** a la proporción exacta del original. Las tiras de más de 2,4:1 (`cadena-paso-*`, `acc-parte-*`…) se generan en 21:9 con el motivo centrado y aire arriba y abajo para recortar. |
| N-25 | **Tamaños de salida** | Iconos: PNG transparente 256×256, menos de 40 KB. Escenas: JPG 1200×900 a calidad 82, menos de 180 KB. Resto: misma proporción, como mínimo el tamaño original y si se puede **el doble** (nitidez en pantallas retina), menos de 200 KB. |
| N-26 | **Hoja de estilo visual** | Escribe `antigravity/GUIA_VISUAL.md` antes de generar nada: paleta pastel en hex, sacada de `--ilu-*` de `variables.css`; ángulo isométrico de 30°; grosor de contorno; cómo es el operario (chaleco naranja, casco blanco); cómo son el camión, el palé, la carretilla y la estantería. **Toda imagen cumple esa hoja.** |
| N-27 | **Antes de cada imagen** | Lee su sección en el JSON, su `pie` y su 👀. La imagen enseña **exactamente eso**. Si el 👀 dice «a la izquierda la zona de recepción», en la imagen la recepción está a la izquierda. |
| N-28 | **Esquemas por pasos** | Los pasos de un esquema (`cadena-paso-1…6`, `acc-parte-1…5`, `recoleccion-1…3`, `viaje-*`) se generan como **serie**: misma nave, mismo encuadre, y en cada paso se resalta solo lo nuevo. |
| N-29 | **Orden de trabajo** | 1) Las **76** que no son de Nano Banana: raíz, `t1-2/`, `t1-2/iconos/`, `mat/` e `ilu/`. 2) Las **71** que hizo Oscar hoy (62 iconos + 9 escenas): rehazlas y, si la nueva **no mejora** a la actual, se queda la actual y lo anotas en el inventario («se mantiene: la actual ya cumple»). |
| N-30 | **Galería de revisión** | `antigravity/galeria.html` (archivo nuevo, se abre con doble clic): todas las imágenes en una página, **antes y después** lado a lado, con su ruta y su sección. Oscar revisa ahí en un solo vistazo y no imagen por imagen. |
| N-31 | **Pies y 👀** | Si una imagen cambia lo que se ve, el pie o el 👀 deja de cuadrar. Propón el texto nuevo en SUGERENCIAS (S4) y no lo cambies sin OK. |

---

## 🧭 6. Bloque E · Distribución: que se note la clase
| # | Tarea | Dónde | Cómo |
|---|---|---|---|
| N-32 | **Misiones más cortas** | medición C-04 | Objetivo: ninguna misión pasa de **3.000 px** en PC. Si se puede con diseño (columnas, imagen al lado, tarjetas compactas), hazlo. Si hace falta partir una misión o mover una pausa, eso es estructura: va a SUGERENCIAS con la propuesta exacta. |
| N-33 | **«Dónde estoy» siempre visible** | `ApartadoPage.tsx`, `MapaMisiones.tsx` | Barra fija fina arriba del apartado con «Tema 1.2 · Apartado 1 · Misión 2 de 4» y el progreso de la misión. En el móvil, una línea. |
| N-34 | **«Tu camino» legible** | `MapaMisiones.tsx` + `Misiones.module.css` | Nada de títulos cortados con «…»: título en 2 líneas como máximo, y `title` con el texto completo. Estados claros: ✅ aprobada · ▶️ actual · 🔒 cerrada · 👁️ abierta por el modo profesor (S2). |
| N-35 | **Final de apartado y de tema** | `FinApartado.tsx`, `CierreTemaPage.tsx` | Que se note el final: el profesor `celebra`, un resumen de lo aprendido (con el texto que ya existe) y un botón grande «Siguiente apartado →» o «Ir al test del tema →». |
| N-36 | **Fallos de tu auditoría** | los de la tabla C | Menú móvil sin barra fea (en 2 filas o con un degradado que avise de que hay más), tarjetas del temario con `align-items: start`, «1 apartado» en singular, separación antes de «Entrar →», PDF sin cortar a mitad de palabra (`overflow-wrap: anywhere` con `hyphens`), índice lateral `position: sticky` sin hueco. |
| N-37 | **Inicio como recepción de academia** | `PortadaPage.tsx`, `MiCursoPage.tsx` | El profesor `saluda` y un botón principal «Seguir donde lo dejaste →» que lleva a `apartadoParaSeguir` (`lib/desbloqueo.ts`, ya existe: **se usa, no se cambia**). |
| N-38 | **Móvil primero en el aula** | todas | A 390 px: profesor encima del bocadillo, tarjetas a una columna, imagen encima del texto solo en móvil, botones de 44 px de alto como mínimo. |

---

## 📦 7. Reparto obligatorio de los 10 commits
| Commit | Contenido | Tareas |
|---|---|---|
| 1 | Copia en `antigravity/originales/`, `BITACORA.md`, `INVENTARIO.md`, `GUIA_VISUAL.md` y `galeria.html` vacía | N-26, N-30 (base) |
| 2 | Base de estilos: tipografía, espacios, tarjetas, foco, animaciones | N-17 a N-21 |
| 3 | Colores por tema + ilustraciones de cabecera | N-12 a N-16 |
| 4 | El profesor: personaje, 6 poses, `Profesor.tsx` y su test, guía, puentes y portada del tema | N-01 a N-05, N-11 |
| 5 | Profesor en pausas, ojo, examen, fin de misión, resultados y chuleta | N-06 a N-10 |
| 6 | Imágenes de la raíz de `public/fotos/` + `mat/` + `ilu/` | N-24, N-25, N-27, N-28 |
| 7 | Imágenes de `t1-2/` + `t1-2/iconos/` | idem |
| 8 | Las 71 de Nano Banana (iconos y escenas) + modo oscuro de las imágenes | N-22, N-29 |
| 9 | Distribución: misiones, «dónde estoy», «Tu camino», finales, inicio, móvil, emojis y fallos de la auditoría | N-23, N-32 a N-38 |
| 10 | Medición final (15 misiones, antes → después, PC y móvil), `galeria.html` completa, bitácora e inventario cerrados | N-39, N-40 |

- **N-39 · Medición final:** misma tabla que `docs/REVISION_DISENO.md`, con una columna «después».
- **N-40 · Recorrido final:** las 16 páginas, PC y móvil, claro y oscuro. Resultado esperado: 0 errores de consola, 0 imágenes rotas y 0 desbordamientos. Pega el resultado en la bitácora.

Antes de **cada** commit: `npm run check` en verde. Si un test falla, arreglas tu cambio, **nunca el test**.

---

## ➕ 8. Tus propias tareas (obligatorio)
Cuando tengas claras N-01 a N-40, añade a `PLAN.md` **al menos 10 tareas tuyas** (`AG-01`, `AG-02`…), con el mismo formato: qué, dónde, cómo y cómo se comprueba. Que sean de profesor de academia online. Ejemplos de por dónde ir:
- cómo se presenta una evaluación para que no asuste,
- cómo se ve el progreso para que motive,
- qué ve el alumno el primer día,
- cómo se repasa antes del examen.

Las que toquen contenido o lógica van a SUGERENCIAS.

## ✅ 9. Qué es «terminado»
- Cada pantalla responde a la frase de la parte 0.
- Ninguna regla R1-R9 rota y el modo profesor funciona igual que antes.
- `npm run check` en verde y 148 tests o más (los tuyos se suman).
- Oscar puede revisar todas las imágenes en `galeria.html` de un vistazo.
- `BITACORA.md` e `INVENTARIO.md` dicen exactamente qué cambió y por qué.

## 📨 10. Qué devuelves ahora
1. Los md corregidos (C-01 a C-08).
2. `PLAN.md` nuevo con N-01 a N-40 + tus AG-xx, repartido en los 10 commits.
3. `GUIA_VISUAL.md` (solo el documento: todavía no generas imágenes).
4. `SUGERENCIAS.md` al día con las frases nuevas del profesor (N-06) y lo que salga de N-16, N-23 y N-32.

Termina con: **«Fase 2 corregida. Espero OK para construir.»**

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
