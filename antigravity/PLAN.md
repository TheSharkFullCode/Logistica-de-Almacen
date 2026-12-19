# 🗺️ Plan de trabajo completo · 10 commits (N-01..N-40 + AG-01..AG-10)
> Corregido según `00_ORDENES_NEXUS.md` (partes 7 y 8) y `02_DEBERES.md`.
> **No se construye nada hasta recibir el OK de Oscar.** Antes de cada commit: `npm run check` en verde.

---

## 📦 Reparto obligatorio en 10 commits

### Commit 1 · Preparar entorno, originales y base documental
- **Tareas:** `C1.1`–`C1.5` (`N-26`, `N-30`).
- **Qué / Dónde:** Añadir `nano-banana/` a `.gitignore`, instalar `sharp` como `devDependency` (`npm install -D sharp`), copiar las 147 imágenes actuales a `antigravity/originales/`, crear `BITACORA.md` e `INVENTARIO.md`, y ejecutar `generar-galeria.mjs`.
- **Comprobación:** `antigravity/galeria.html` muestra las 147 imágenes y `npm run check` en verde.

### Commit 2 · Base de estilos del aula (`N-17` a `N-21` + `AG-01`, `AG-02`)
- **Qué / Dónde:** `src/styles/variables.css`, `src/styles/global.css`, `src/components/comun.module.css` y `*.module.css`.
- **Cómo:**
  - `N-17`: Escala tipográfica `--texto-xs`..`--texto-2xl` (sustituyendo `font-size` sueltos) y títulos `h1 2rem / h2 1.5rem / h3 1.2rem`.
  - `N-18`: Escala `--esp-1`..`--esp-8` (múltiplos de 4 px), todas las tarjetas con `--radio-lg` y chips con `--radio-pildora`.
  - `N-19`: `.tarjeta` común con borde 1 px `--color-borde`, `--sombra` y elevación `--elevar` en hover.
  - `N-20`: `:focus-visible` con `--sombra-brillo` en enlaces, botones y opciones de cuestionario.
  - `N-21`: Fade + 8 px en bocadillos y misiones dentro de `@media (prefers-reduced-motion: no-preference)`.
  - `AG-01`: Corregir contraste de pestañas activas en modo oscuro (`En el suelo` y `🏭 Ejemplo real` en `t1-2`).
- **Comprobación:** `npm run check`, tabulación completa por una pausa y revisión claro/oscuro.

### Commit 3 · Cada tema, su aula (`N-12` a `N-16`)
- **Qué / Dónde:** `src/styles/variables.css` (`[data-unidad='t1-1'|'t1-2'|'t1-3']`), `Hero.tsx`, `TemarioPage.tsx`, `PortadaTemaPage.tsx`, `IndiceLateral.tsx`, `NavApartados.tsx`, `CierreTemaPage.tsx`, y `public/fotos/temas/tema-t1-1..3.png`.
- **Cómo:** Variables `--tema-color`, `--tema-color-suave`, `--tema-degradado`, `--tema-icono` (con contraste blanco medido ≥ 4,5 AA); generar las 3 ilustraciones de cabecera (800×600 PNG transparente) y mostrarlas a la derecha del título del tema.
- **Comprobación:** `npm run check` + contraste ≥ 4,5 apuntado en `BITACORA.md` + verificación en claro/oscuro.

### Commit 4 · El profesor visible: personaje, componente, guía, puentes y portada (`N-01` a `N-05`, `N-11` + `AG-03`)
- **Qué / Dónde:** `public/fotos/profesor/prof-*.png` (6 poses 512×512 PNG), `src/components/Profesor.tsx` + `Profesor.module.css` + `Profesor.test.tsx`, `GuiaEstudio.tsx`, `Puente.tsx`, `PortadaTemaPage.tsx`.
- **Cómo:** Generar `prof-saluda` y editarla para las otras 5 poses; crear `<Profesor pose tamano>` con bocadillo y pico hacia él (en móvil pasa encima a 56 px, `alt=""`); integrarlo en guía (`saluda` grande), puentes (`explica` 40 px) y portada del tema (`saluda` + objetivos).
- **Comprobación:** `npm run check` (incluyendo test de `Profesor.tsx`) y máximo 1 profesor grande por pantalla.

### Commit 5 · El profesor en pausas, ojo, examen, resultados y chuleta (`N-06` a `N-10` + `AG-04`, `AG-05`)
- **Qué / Dónde:** `Pausa.tsx`, `Ojo.tsx`, `Marcas.tsx`, `FinMision.tsx`, `ResultadoCuestionario.tsx`, `Chuleta.tsx`.
- **Cómo:** Avatar `piensa` en pausas, mini-avatar `avisa` (32 px) en `Ojo`, `examen` en `Marcas`, `celebra`/`piensa` en resultados y fin de misión, `explica` + estética de ficha de profesor (borde lateral grueso + fondo cuadriculado sutil) en `Chuleta`. `AG-04`: mensaje tranquilizador y motivador antes de evaluaciones (`EvaluacionesPage.tsx`).
- **Comprobación:** `npm run check` + probar aprobar y suspender una pausa.

### Commit 6 · Imágenes: raíz `public/fotos/` + `mat/` + `ilu/` (`N-24`, `N-25`, `N-27`, `N-28`)
- **Qué / Dónde:** 29 imágenes usadas de raíz (`bobinas`, `cadena-paso-1..6`, `estanterias-palets`, `fases-preparacion-pedidos`, `funcionalidades-sga`, `muelles-de-carga`, `operario-casco`, `pasillo-estanterias`, `proc-*`, `recoleccion-1..3`, `tipos-de-stock`, `viaje-1..6`), 4 de `mat/` y 5 de `ilu/`.
- **Cómo:** Generar crudos sin texto siguiendo `GUIA_VISUAL.md` y series con mismo encuadre; procesar con `procesar-imagenes.mjs`; actualizar `galeria.html`.
- **Comprobación:** `npm run check`, cero ⚠️ en `procesado.json` y revisión lado a lado en `galeria.html`.

### Commit 7 · Imágenes: `t1-2/` + `t1-2/iconos/` (`N-24`, `N-25`, `N-27`, `N-28`)
- **Qué / Dónde:** 25 imágenes usadas de `public/fotos/t1-2/` y 8 iconos de `public/fotos/t1-2/iconos/` (PNG transparente 256×256 sin caja blanca).
- **Cómo:** Series `acc-parte-1..5` con misma nave/ángulo, pareja `muelles-manana/tarde`, y esquemas sin texto explicados por su `👀`.
- **Comprobación:** `npm run check` + revisión de `t1-2-l1` en claro/oscuro y `galeria.html`.

### Commit 8 · Las 71 de Nano Banana + modo oscuro de imágenes (`N-22`, `N-29`)
- **Qué / Dónde:** 62 iconos de `public/fotos/iconos/` y 9 escenas de `public/fotos/escenas/` (subir escenas reales a `1200×900`); marco `--color-superficie-alta` + `--radio-md` para JPG en modo oscuro y quitar `--color-fondo-icono: #ffffff` en tablas.
- **Cómo:** Rehacer según `N-29` (mantener la actual si la nueva no mejora, anotándolo en `INVENTARIO_IMAGENES.md`).
- **Comprobación:** `npm run check` + cero cuadros blancos en modo oscuro en las 13 páginas.

### Commit 9 · Distribución, emojis, inicio y fallos de auditoría (`N-23`, `N-32` a `N-38` + `AG-06`..`AG-10`)
- **Qué / Dónde:** `PortadaPage.tsx`, `MiCursoPage.tsx`, `TemarioPage.tsx`, `PortadaTemaPage.tsx`, `ApartadoPage.tsx`, `MapaMisiones.tsx`, `FinApartado.tsx`, `CierreTemaPage.tsx`, `Layout.module.css`, `MaterialesPage.module.css`, `Tema.module.css`.
- **Cómo:**
  - `N-23`: Insignia blanca redonda (24 px) tras emojis sobre color.
  - `N-32`: Compactar misiones para acercarlas a ≤ 3.000 px en PC (si alguna sigue por encima, proponer pausa en S8).
  - `N-33`: Barra fija «Tema · Apartado · Misión N de M» con progreso.
  - `N-34`: «Tu camino» en 2 líneas máx. (sin `...`) + `title` completo + estados claros (`✅ ▶️ 🔒 👁️`).
  - `N-35` y `N-37`: Inicio como recepción (`prof-saluda` + «Seguir donde lo dejaste →» a `apartadoParaSeguir`) y finales de apartado/tema con `prof-celebra`.
  - `N-36` y `N-38`: Menú móvil sin barra fea, `align-items: start` en `/temario`, `"1 apartado"`, espacio antes de `Entrar →`, `overflow-wrap: anywhere` en PDFs, índice `sticky` sin hueco, botones móvil ≥ 44 px.
- **Comprobación:** `npm run check` + inspección PC 1366 y móvil 390.

### Commit 10 · Medición final, galería completa y cierre (`N-39`, `N-40`)
- **Qué / Dónde:** `antigravity/BITACORA.md`, `antigravity/INVENTARIO.md`, `antigravity/galeria.html`.
- **Cómo:** Medir las 15 misiones (antes → después en PC y móvil), recorrer las 16 páginas en claro/oscuro (0 errores consola, 0 imágenes rotas, 0 desbordamientos) y verificar que el Modo profesor sigue intacto.
- **Comprobación:** `npm run check` en verde y entrega final.

---

## ➕ Mis 10 tareas propias de profesor de academia online (`AG-01` a `AG-10`)
| # | Qué es | Dónde está | Cómo se hace | Cómo se comprueba |
|---|---|---|---|---|
| **AG-01** | Arreglar contraste de pestañas activas en modo oscuro (`En el suelo` y `🏭 Ejemplo real`) | `Seccion.module.css`, `Bloque.module.css` | Asegurar texto claro `#ffffff` sobre degradado oscuro y borde contrastado en pestañas activas | Inspección visual modo oscuro en `t1-1-l1` y `t1-2-l1` |
| **AG-02** | Añadir indicador visual de scroll/despliegue en tarjetas interactivas | `comun.module.css` | Unificar transición de hover y foco en `.tarjeta` y botones `Entrar →` | Navegar con ratón y teclado en `/temario` y `/materiales` |
| **AG-03** | Unificar jerarquía visual de tarjetas y estados en Temario y Portada del tema | `Tema.module.css`, `TemarioPage.module.css` | Alinear altura de tarjetas, badges de estado (`✅`, `🔒`, `🚧`) y espaciado interior con `--esp-*` | Inspección visual de `/temario` y `/tema/t1-1` en claro y oscuro |
| **AG-04** | Equilibrar rejilla y contraste de tarjetas en Evaluación (sin texto nuevo) | `EvaluacionesPage.tsx`, `comun.module.css` | Mejorar separación vertical, bordes `--color-borde` y jerarquía visual entre evaluación inicial y tests de tema | Revisar `/evaluacion` en PC y móvil |
| **AG-05** | Ficha de repaso rápido antes del test del apartado | `FinApartado.tsx`, `Chuleta.tsx` | Enlazar visualmente «1. Repasa la chuleta → 2. Haz el test» con pasos numerados claros | Revisar el final de los 4 apartados |
| **AG-06** | Barra de progreso motivadora con hitos en «Mi curso» | `MiCursoPage.tsx` | Mostrar junto al % global cuántos apartados y temas quedan para el siguiente hito | Revisar `/mi-curso` en PC y móvil |
| **AG-07** | Leyenda de colores colapsable/compacta tras la Misión 1 | `GuiaEstudio.tsx`, `Leyenda.module.css` | Compactar la leyenda en fila de chips para no alargar la Misión 1 | Medir altura de Misión 1 tras el cambio |
| **AG-08** | Ajustar tamaño táctil (≥ 44 px) y alineación en móvil de `NavApartados` y pestañas `EjemploOjo` | `Navegacion.module.css`, `Seccion.module.css` | Asegurar `min-height: 44px`, padding uniforme y buen respiro entre botones a 390 px | Probar en 390 px en `t1-1-l1` y `t1-2-l1` |
| **AG-09** | Separación visual clara entre «Qué se ve (👀)» y «Teoría (📚)» en pasos con foto | `Items.module.css` | Alinear icono 👀/📚 en mini-filas limpias con mejor aire vertical | Revisar pasos de `t1-1-l1` y `t1-2-l1` |
| **AG-10** | Repaso guiado antes del examen del tema en Cierre | `CierreTemaPage.tsx` | Ordenar visualmente: 1) Resumen → 2) Tarjetas de repaso → 3) Test del tema, con pasos numerados | Revisar `/tema/t1-1/fin` en claro y oscuro |

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
