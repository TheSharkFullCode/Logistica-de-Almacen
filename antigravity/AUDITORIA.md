# 🔍 Auditoría completa (Fase 1 · Corregida C-04, C-05, N-23)
> Inspección realizada en PC (`1366×768`) y móvil (`390×844`) con 👨‍🏫 **Modo profesor** activado, revisión completa de **claro y oscuro en las 13 rutas** y medición exacta de las **15 misiones**.
> **Resultado técnico base:** 0 errores de consola, 0 imágenes rotas, 0 desbordamientos horizontales (`scrollWidth <= innerWidth`) y 148 tests en verde.

---

## A · Imágenes (Prioridad 1)
1. **Mezcla de estilos (Alta):** Conviven 62 iconos 3D pastel (`iconos/`) y 9 escenas (`escenas/`) con 30 fotos/capturas antiguas en raíz, 29 recortes/fotos reales en `t1-2/`, 4 en `mat/` y 8 iconos recortados en `t1-2/iconos/`.
2. **Esquemas y fotos con texto incrustado (Alta):** Impiden adaptarse al modo oscuro, pierden legibilidad en móvil y rompen la estética única.
3. **Modo oscuro (Alta):** En modo oscuro, las fotos/esquemas con fondo blanco o gris claro generan rectángulos brillantes (`esc-almacen-aire-libre`, `esc-almacen-cubierto`, `picking-integrado`, `picking-independiente`, `recoleccion-1..3`, `infra-accesos`, `rampa-*`, etc.), y los 8 iconos de `t1-2/iconos/` aparecen dentro de cajas cuadradas blancas por `--color-fondo-icono: #ffffff`.
4. **Resolución y proporciones (Media):** Las 9 escenas de `escenas/` miden entre `465×349` y `548×411` aunque sus JSON declaran `1200×900`; los 5 iconos de `ilu/` miden `84×84` (`almacen-*`); y varios recortes antiguos (`proc-packing`, `viaje-6-oficinas`) miden menos de 350 px.

*(Detalle de las 147 imágenes + 9 nuevas en `antigravity/INVENTARIO_IMAGENES.md`.)*

---

## B · Emojis e iconos (N-23)
1. **Contraste sobre botón azul/teal activo (Media):** En `t1-1-l1` y `t1-2-l1`, la pestaña activa `🏭 Ejemplo real` (y `📎 Materiales del tutor` en móvil) tiene bajo contraste para el emoji sobre el fondo de color. Solución: **insignia blanca redonda de 24 px** con sombra suave detrás de cada emoji sobre color.
2. **Tabla de coherencia emoji → significado → dónde sale:**
| Emoji | Significado único en la academia | Dónde sale | Estado |
|---|---|---|---|
| 💡 | Idea clave de sección | `Seccion/IdeaClave`, `Leyenda` | ✅ Coherente |
| 🔑 | Concepto oficial («Esto se pregunta así») | `Seccion/Concepto`, `Leyenda` | ✅ Coherente |
| 🏭 | Ejemplo real | `Seccion/Ejemplo`, `EjemploOjo`, `Leyenda` | ✅ Coherente (falta insignia en pestaña activa) |
| ⚠️ | Ojo / error típico | `Seccion/Ojo`, `EjemploOjo`, `Leyenda` | ✅ Coherente |
| ☕ | Pausa intermedia (misión) | `Pausa`, `Leyenda` | ✅ Coherente |
| 🎯 | Cae en el examen / Chuleta | `Marcas`, `Chuleta`, `Leyenda` | ✅ Coherente |
| ➡️ | Puente entre secciones | `Puente` | ✅ Coherente |
| 🗺️ | Camino de misiones / Mapa del tema | `MapaMisiones`, `CierreTemaPage` | ✅ Coherente |
| 👀 | Lo que se ve en la imagen | `enCorto` de pasos y fotos | ✅ Coherente |
| 📚 | La teoría detrás de la imagen | `enCorto` de pasos y fotos | ✅ Coherente |
| 🔒 / ✅ | Bloqueado / Superado | `Temario`, `Indice`, `MapaMisiones` | ⚠️ En Modo profesor `✅` confunde abierta con superada (ver S2) |
| ⏱️ | Tiempo de estudio en minutos | `PortadaTema`, `Temario`, `Apartado` | ✅ Coherente |

---

## C · Revisión pedagógica y medición de las 15 misiones (C-04)

### 1. Altura de las 15 misiones (antes → partida actual, PC `1366×768` y Móvil `390×844`)
*(Comparativa frente a `docs/REVISION_DISENO.md` · Meta N-32: **≤ 3.000 px en PC**)*

| Apartado | Misión | Título en «Tu camino» | `REVISION_DISENO.md` (PC) | Actual PC `1366` | Actual Móvil `390` | ¿Supera 3.000 px PC? |
|---|---|---|---|---|---|---|
| `t1-1-l1` | M1 | Definición de almacén | 5.869 | **5.362** | **8.821** | 🔴 Sí (+2.362) |
| `t1-1-l1` | M2 | Componentes del almacén: zonas físicas principales | 7.777 | **5.605** | **10.321** | 🔴 Sí (+2.605) |
| `t1-1-l1` | M3 | Elementos materiales del almacén | 4.202 | **3.645** | **5.932** | 🔴 Sí (+645) |
| `t1-1-l1` | M4 | Componentes organizativos | 5.452 | **4.326** | **7.621** | 🔴 Sí (+1.326) |
| `t1-1-l1` | M5 | Objetivos del almacén | 5.672 | **5.550** | **10.010** | 🔴 Sí (+2.550) |
| `t1-1-l2` | M1 | La importancia de la clasificación de existencias… | 5.204 | **5.045** | **7.722** | 🔴 Sí (+2.045) |
| `t1-1-l2` | M2 | Hacia una clasificación efectiva | 4.561 | **4.154** | **7.244** | 🔴 Sí (+1.154) |
| `t1-1-l2` | M3 | Formas de clasificación según existencias | 4.078 | **4.182** | **7.728** | 🔴 Sí (+1.182) |
| `t1-1-l3` | M1 | Cómo se clasifican los almacenes | 5.047 | **5.339** | **8.999** | 🔴 Sí (+2.339) |
| `t1-1-l3` | M2 | Tipos de almacenes según la localización | 4.282 | **3.900** | **7.282** | 🔴 Sí (+900) |
| `t1-1-l3` | M3 | Tipos de almacenes según el grado de automatización | 5.686 | **5.385** | **9.372** | 🔴 Sí (+2.385) |
| `t1-2-l1` | M1 | Los dos factores que decide la infraestructura | 8.560 | **6.816** | **11.370** | 🔴 Sí (+3.816) |
| `t1-2-l1` | M2 | Muelles: dónde y cómo se colocan | 9.672 | **6.713** | **11.010** | 🔴 Sí (+3.713) |
| `t1-2-l1` | M3 | Zona de protección (recepción): sus 3 áreas | 3.805 | **3.784** | **6.622** | 🔴 Sí (+784) |
| `t1-2-l1` | M4 | Zonificación: cada producto según lo que se mueve | 5.675 | **5.498** | **9.449** | 🔴 Sí (+2.498) |

> **Diagnóstico clave (N-32):** Las **15 misiones superan los 3.000 px en PC** (media de 5.021 px; `t1-2-l1` M1 y M2 rondan los 6.800 px). Parte se reduce con maquetación compacta (bloques, márgenes, chuleta/guía), pero en misiones de 3-4 secciones densas con muchas tarjetas (`t1-2-l1` M1/M2) proponemos en `SUGERENCIAS.md` dividir o añadir una pausa intermedia si el diseño no basta para bajar de 3.000 px.

### 2. Recorrido pedagógico por página (dónde se pierde el alumno / sobra scroll / no sabe qué hacer)
| Página | Dónde se pierde / qué falla | Gravedad |
|---|---|---|
| **Móvil (todas)** | El menú horizontal recorta «Evaluación» y oculta «Glosario»/«Materiales» detrás de un scroll con flechas en Windows | **Media** |
| **`/` Inicio** | Falta presencia del profesor dando la bienvenida y un acceso directo claro a «Seguir donde lo dejaste →» usando `apartadoParaSeguir` | **Media** |
| **`/mi-curso`** | Los porcentajes y tareas son claros, pero falta enlace directo para retomar la lección pendiente desde el resumen | **Baja** |
| **`/temario`** | Al desplegar apartados en una tarjeta, las vecinas se estiran con hueco blanco; dice `"1 apartados"` en `t1-2` | **Media** |
| **`/tema/t1-1` y `t1-2`** | No hay bienvenida visual del profesor con los objetivos; en `t1-1` falta espacio antes de `Entrar →`; `t1-2` dice `"1 apartados"` | **Media** |
| **Apartados (`l1`..`l4`)** | 1) No hay barra fija arriba con «Tema · Apartado · Misión N de M». 2) Títulos largos en «Tu camino» truncados con `...`. 3) Índice lateral con scroll interno propio y hueco debajo. 4) En `t1-2-l1` el puente final dice «lección 1». 5) El profesor no es visible (solo texto/emojis) | **Alta** |
| **`/tema/t1-1/fin`** | El cierre no tiene celebración visual del profesor ni botón protagonista de paso al test del tema / siguiente tema | **Media** |
| **`/evaluacion`** | Tarjeta de evaluación inicial a todo el ancho y tests en 2 columnas; correcto en claro y oscuro, pero sin mensaje tranquilizador del profesor | **Baja** |
| **`/glosario`** | 36 tarjetas muy claras en PC y móvil; sin incidencias | **—** |
| **`/materiales`** | El nombre `CODIFICACION_TRAZABILIDAD.pdf` se parte a mitad de palabra (`CODIFICACION_TRAZABILIDA` / `D.pdf`) | **Baja** |

---

## D · Revisión completo Modo Claro / Modo Oscuro (C-05)
- **Páginas sin incidencias en claro y oscuro:** `/`, `/mi-curso`, `/temario`, `/tema/t1-1`, `/tema/t1-2`, `/tema/t1-1/fin`, `/evaluacion`, `/glosario`, `/materiales`, `t1-1-l2`.
- **Incidencias detectadas en modo oscuro:**
  1. `t1-1-l1`: `ilu/almacen-recibir..expedir` con interior blanco circular; `recoleccion-1..3.jpg` con fondo gris claro (`#D8DCE0`); pestaña activa `🏭 Ejemplo real` con contraste justo.
  2. `t1-1-l3`: `esc-almacen-aire-libre.jpg` y `esc-almacen-cubierto.jpg` en rectángulos blancos puros (`#FFFFFF`); `esc-almacen-convencional/automatizado/automatico.jpg` con fondo gris claro.
  3. `t1-2-l1` (la más afectada):
     - **Tabla de Picking:** los 8 iconos de `t1-2/iconos/` aparecen en **cajas blancas cuadradas** (`--color-fondo-icono: #ffffff`).
     - **Pestaña activa «En el suelo»:** texto muy oscuro sobre fondo teal oscuro (difícil de leer).
     - **Pestaña activa «🏭 Ejemplo real»:** texto blanco sobre fondo verde menta claro (bajo contraste).
     - **Imágenes con bloques claros:** `infra-accesos`, `acc-parte-1..5`, `rampa-corte-lateral`, `componentes-muelle-ext-int`, `muelles-utilizacion`, `esc-almacenaje-suelo`, `picking-integrado`, `picking-independiente`.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
