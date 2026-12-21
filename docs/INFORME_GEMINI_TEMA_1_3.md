# 🤖 Informe de Gemini · Tema 1.3 (Equipos mecánicos)

- **Rama:** `gemini/tema-1-3` (desde `main`).
- **Verificación:** `npm run check` en verde (**20 archivos · 153 tests**, TypeScript, ESLint, Vitest y build; incluye `imagenesUnicas.test.ts` ampliado a `t1-3`).
- **Cambios clave:** creados `tema.json`, `apartado-1.json` (3 bloques, 2 misiones, 1 pausa, 6 filas de chuleta, 8 preguntas) y `apartado-2.json` (7 bloques, 3 misiones, 2 pausas, tabla real «Operario a producto», 8 filas de chuleta con marca `🎯 Clave · Actividad 1.4` y 10 preguntas); añadido `ilu-mapa-t1-3` a `ilustraciones.json`, sigla `ROI` a `siglas.json`, 8 términos nuevos de `t1-3` a `glosario.json` (total 10 tarjetas), `act-1-4` apuntando a `t1-3` / `t1-3-l2` en `actividades.json`, `t1-3` marcado `completo` en `curso.json` y registrado en `indice.ts`.

## 🔗 Sección del bruto → bloque en la web
| Sección del bruto (`bruto/`) | Bloque en la web (id) | Apartado · misión |
|---|---|---|
| `t1-3-l1-transporte-horizontal` | `t1-3-l1-transporte-horizontal` | Ap. 1 · Misión 1 |
| `t1-3-l1-transporte-vertical` | `t1-3-l1-transporte-vertical` | Ap. 1 · Misión 1 |
| `t1-3-l1-transporte-mixto` | `t1-3-l1-transporte-mixto` | Ap. 1 · Misión 2 |
| `t1-3-l2-convencionales` | `t1-3-l2-convencionales` | Ap. 2 · Misión 1 |
| `t1-3-l2-compactas` | `t1-3-l2-compactas` | Ap. 2 · Misión 1 |
| `t1-3-l2-drive-in-through` | `t1-3-l2-drive-in-through` | Ap. 2 · Misión 2 (`act-1-4` + 🎯 Clave) |
| `t1-3-l2-push-back` | `t1-3-l2-push-back` | Ap. 2 · Misión 2 |
| `t1-3-l2-dinamicas` | `t1-3-l2-dinamicas` | Ap. 2 · Misión 3 |
| `t1-3-l2-convencional-exito` | `t1-3-l2-convencional-exito` | Ap. 2 · Misión 3 |
| `t1-3-l2-tabla-operario-producto` | `t1-3-l2-tabla-operario-producto` | Ap. 2 · Misión 3 (tabla 8 sistemas) |
| `leccion-3-fin.json` | `tema.json` (`cierre`) | Cierre · 10 tarjetas + test 18 preg. |

## 🖼️ Imágenes del tema 1.3 (estado y prompts para Nano Banana)
> ⚠️ **Cuota de Nano Banana agotada (`HTTP 429 RESOURCE_EXHAUSTED`, reinicio en ~3h21m):** no se han creado esquemas de cajas ni reutilizado imágenes de otros conceptos para tapar el hueco (cumpliendo la regla y el test anti-repetidos). La cabecera usa la imagen existente `public/fotos/temas/tema-t1-3.png`. Quedan listos los 11 prompts isométricos 4:3 (mismo ESTILO BASE que `docs/PROMPTS_NANO_BANANA_TEMA_1_2.md`) para generar y colocar en `public/fotos/t1-3/`:

| Archivo previsto (`public/fotos/t1-3/`) | Concepto | Qué debe verse (prompt Nano Banana 4:3) | Dónde va |
|---|---|---|---|
| `carrusel-horizontal.jpg` | Carrusel horizontal | Carrusel rotatorio modular de baja altura para cajas estándar con valla perimetral y puesto frontal con luces Pick-to-Light | `t1-3-l1-transporte-horizontal` |
| `vml-lanzadera.jpg` | VML o lanzadera | Armario vertical automático con sección abierta mostrando la lanzadera extrayendo una bandeja hacia la mesa ergonómica del operario con pantalla | `t1-3-l1-transporte-vertical` |
| `asrs-transelevador.jpg` | AS/RS (pallets) | Pasillo estrecho y alto con transelevador automático guardando pallets en estantería de gran densidad | `t1-3-l1-transporte-mixto` (`mix-asrs`) |
| `miniload.jpg` | Miniload (mini-carga) | Transelevador ligero robotizado manipulando cajas/cubetas pequeñas en estantería compacta de alta rotación | `t1-3-l1-transporte-mixto` (`mix-miniload`) |
| `convencional-simple.jpg` | Convencional fondo simple | Estantería de paletización de un solo pallet de fondo con carretilla accediendo directamente a cualquier pallet | `t1-3-l2-convencionales` (`conv-simple`) |
| `convencional-doble.jpg` | Convencional fondo doble | Dos estanterías unidas (2 pallets de fondo por lado) con carretilla de horquillas telescópicas alcanzando el pallet trasero | `t1-3-l2-convencionales` (`conv-doble`) |
| `estanterias-compactas.jpg` | Estanterías compactas | Calles interiores paralelas con carriles de apoyo en altura y una carretilla circulando por dentro de la calle con un pallet | `t1-3-l2-compactas` |
| `drive-in-abcd-dcba.jpg` | Drive In (LIFO) | Calle compacta de un único pasillo con pallets A, B, C, D en fila y carretilla entrando y saliendo por el mismo frente (último en entrar, primero en salir) | `t1-3-l2-drive-in-through` (`dit-in`) |
| `drive-through-abcd.jpg` | Drive Through (FIFO) | Calle compacta con dos pasillos opuestos: una carretilla carga por un extremo y otra descarga por el extremo opuesto | `t1-3-l2-drive-in-through` (`dit-through`) |
| `estanterias-push-back.jpg` | Push-back | Estantería por acumulación de hasta 4 pallets en fondo apoyados sobre carros móviles que se empujan por carriles desde un único pasillo | `t1-3-l2-push-back` |
| `estanterias-dinamicas.jpg` | Dinámicas (gravedad) | Estantería compacta ligeramente inclinada (3–4 %) con cama de rodillos donde los pallets bajan por gravedad desde la carga superior hasta el tope inferior | `t1-3-l2-dinamicas` |

## 🧪 Recorrido en navegador
Verificadas las 6 rutas (`/temario`, `/tema/t1-3`, `/tema/t1-3/t1-3-l1`, `/tema/t1-3/t1-3-l2`, `/tema/t1-3/fin`, `/actividades`) en **escritorio (1280×800)** y **móvil (390×844)**, en modo **claro** y **oscuro** (con Modo profesor):
- **Errores de consola:** `0`.
- **Imágenes rotas:** `0`.
- **Contenido verificado:** 2 apartados, 10 secciones, 5 misiones, 3 pausas, sigla `ROI`, tabla «Operario a producto» (8 filas), insignia `🎯 Clave · Actividad 1.4` en chuleta, botón «Repasar la teoría» de `act-1-4` apuntando a `/tema/t1-3/t1-3-l2`, mapa `ilu-mapa-t1-3`, 10 tarjetas de glosario y test final de 18 preguntas.
- **Arreglo aplicado tras el recorrido:** añadido `flex-wrap: wrap;` a `.puntos` en `src/features/evaluacion/components/Cuestionario.module.css` para que los 18 puntos de progreso del test final no sobresalgan en móvil de 390 px.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
