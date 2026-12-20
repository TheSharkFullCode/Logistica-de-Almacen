# 📓 Bitácora de construcción (Fase 3)
> Registro de cada commit según `03_REVISION_NEXUS.md` (parte 4).

---

## Commit 1 · Preparar (`2026-12-20`)
| Campo | Detalle |
|---|---|
| **Commit** | `Antigravity C1: preparar entorno, originales, bitácora, inventario y galería (N-26, N-30)` |
| **Tareas** | `C1.1`–`C1.5` (`N-26`, `N-30`) |
| **Archivos nuevos** | `antigravity/originales/**` (147 originales), `antigravity/galeria.html`, `antigravity/BITACORA.md`, `antigravity/INVENTARIO.md`, `antigravity/GUIA_VISUAL.md` |
| **Archivos modificados** | `.gitignore` (`nano-banana/`), `package.json` + `package-lock.json` (`sharp` en `devDependencies`), `antigravity/INVENTARIO_IMAGENES.md` (`muelles-utilizacion` → entregas JIT), `antigravity/SUGERENCIAS.md` (S5, S9, S10, S11 aprobadas), `antigravity/02_DEBERES.md` (`C1.1`–`C1.5` marcadas) |
| **`npm run check`** | ✅ Verde: `tsc -b && eslint . && vitest run (18 archivos, 148 tests) && vite build` |
| **Guardián** | ```text
🛡️ Guardián NEXUS · todo · base nexus-base
ℹ️ [imagenes] 0 rehechas · 142 pendientes de 142 que hay que rehacer

✅ 0 errores.
``` |
| **Galería** | `0/147` rehechas (`142` pendientes de rehacer; `5` sin uso en S3) |
| **Medida** | N/A en Commit 1 (solo preparación) |

---

## Commit 2 · Base de estilos (`2026-12-20`)
| Campo | Detalle |
|---|---|
| **Commit** | `Antigravity C2: base de estilos, tipografía, espacios, tarjetas, foco y animaciones (N-17..N-21, AG-01, AG-02)` |
| **Tareas** | `C2.1`–`C2.5` (`N-17`–`N-21`, `AG-01`, `AG-02`) |
| **Archivos nuevos** | Ninguno |
| **Archivos modificados** | `src/styles/variables.css`, `src/styles/global.css`, `src/components/comun.module.css`, `src/features/temario/components/seccion/Seccion.module.css`, `antigravity/02_DEBERES.md`, `antigravity/INVENTARIO.md` |
| **`npm run check`** | ✅ Verde: `tsc -b && eslint . && vitest run (18 archivos, 148 tests) && vite build` |
| **Guardián** | ```text
🛡️ Guardián NEXUS · todo · base nexus-base
ℹ️ [imagenes] 0 rehechas · 142 pendientes de 142 que hay que rehacer

✅ 0 errores.
``` |
| **Galería** | `0/147` rehechas (`142` pendientes) |
| **Medida** | Sin cambios de maquetación estructural en C2 |

---

## Commit 3 · Cada tema, su aula (`2026-12-20`)
| Campo | Detalle |
|---|---|
| **Commit** | `Antigravity C3: colores por tema e ilustraciones de cabecera (N-12..N-16, S6)` |
| **Tareas** | `C3.1`–`C3.5` (`N-12`–`N-16`, `S6`) |
| **Archivos nuevos** | `public/fotos/temas/tema-t1-1.png` (138 KB), `tema-t1-2.png` (134 KB), `tema-t1-3.png` (132 KB) |
| **Archivos modificados** | `src/styles/variables.css`, `src/components/Hero.tsx`, `src/components/Hero.module.css`, `src/features/temario/PortadaTemaPage.tsx`, `src/features/temario/ApartadoPage.tsx`, `src/features/temario/CierreTemaPage.tsx`, `antigravity/INVENTARIO_IMAGENES.md`, `antigravity/procesado.json`, `antigravity/02_DEBERES.md`, `antigravity/INVENTARIO.md` |
| **Contrastes medidos** | Texto `#ffffff` sobre degradados: `t1-1` (`#1d4ed8` → `#4338ca`: **6,70:1** a **8,08:1** ✅) · `t1-2` (`#0f766e` → `#0e7490`: **5,48:1** a **5,36:1** ✅) · `t1-3` (`#4338ca` → `#6d28d9`: **8,08:1** a **8,33:1** ✅). Todos ≥ 4,5 (AA). |
| **`npm run check`** | ✅ Verde: `tsc -b && eslint . && vitest run (18 archivos, 148 tests) && vite build` |
| **Guardián** | ```text
🛡️ Guardián NEXUS · todo · base nexus-base
ℹ️ [imagenes] 0 rehechas · 142 pendientes de 145 que hay que rehacer

✅ 0 errores.
``` |
| **Galería** | `0/147` rehechas + `3/3` cabeceras de tema nuevas (`tema-t1-1..3.png`) |
| **Medida** | Sin cambios en altura de misiones en C3 |

---

## Commit 4 · El profesor visible (`2026-12-20`)
| Campo | Detalle |
|---|---|
| **Commit** | `Antigravity C4: profesor visible (6 poses), Profesor.tsx, guía, puentes y portada del tema (N-01..N-05, N-11)` |
| **Tareas** | `C4.1`–`C4.5` (`N-01`–`N-05`, `N-11`) |
| **Archivos nuevos** | `public/fotos/profesor/prof-saluda.png`, `prof-explica.png`, `prof-piensa.png`, `prof-avisa.png`, `prof-examen.png`, `prof-celebra.png` (512×512 PNG, 31–34 KB), `src/components/Profesor.tsx`, `src/components/Profesor.module.css`, `src/components/Profesor.spec.tsx` |
| **Archivos modificados** | `src/features/temario/components/profesor/GuiaEstudio.tsx`, `src/features/temario/components/profesor/Puente.tsx`, `src/features/temario/PortadaTemaPage.tsx`, `antigravity/INVENTARIO_IMAGENES.md`, `antigravity/procesado.json`, `antigravity/02_DEBERES.md`, `antigravity/INVENTARIO.md` |
| **`npm run check`** | ✅ Verde: `tsc -b && eslint . && vitest run (19 archivos, 150 tests) && vite build` |
| **Guardián** | ```text
🛡️ Guardián NEXUS · todo · base nexus-base
⚠️ [inventario] profesor/prof-avisa.png: no la encuentro usada en src/ (si no se usa, dilo en SUGERENCIAS)
⚠️ [inventario] profesor/prof-celebra.png: no la encuentro usada en src/ (si no se usa, dilo en SUGERENCIAS)
⚠️ [inventario] profesor/prof-examen.png: no la encuentro usada en src/ (si no se usa, dilo en SUGERENCIAS)
⚠️ [inventario] profesor/prof-piensa.png: no la encuentro usada en src/ (si no se usa, dilo en SUGERENCIAS)
ℹ️ [imagenes] 0 rehechas · 142 pendientes de 151 que hay que rehacer

✅ 0 errores.
``` |
| **Galería** | `0/147` rehechas + `3/3` temas + `6/6` poses del profesor |
| **Medida** | Pendiente de medir tras C5 (según parte 4) |

---

## Commit 5 · El profesor en todo el aula (`2026-12-20`)
| Campo | Detalle |
|---|---|
| **Commit** | `Antigravity C5: profesor en pausas, ojo, examen, resultados, chuleta y evaluación (N-06..N-10, AG-04, AG-05, S5, S10)` |
| **Tareas** | `C5.1`–`C5.4` (`N-06`–`N-10`, `AG-04`, `AG-05`, `S5`, `S10`) |
| **Archivos nuevos** | Ninguno |
| **Archivos modificados** | `Pausa.tsx`, `Pieza.tsx`, `Ojo.tsx`, `Seccion.module.css`, `Marcas.tsx`, `Chuleta.tsx`, `Profesor.module.css`, `FinMision.tsx`, `Misiones.module.css`, `ResultadoCuestionario.tsx`, `EvaluacionesPage.tsx`, `FinApartado.tsx`, `antigravity/02_DEBERES.md`, `antigravity/INVENTARIO.md` |
| **`npm run check`** | ✅ Verde: `tsc -b && eslint . && vitest run (19 archivos, 150 tests) && vite build` |
| **Guardián** | ```text
🛡️ Guardián NEXUS · todo · base nexus-base
⚠️ [inventario] profesor/prof-piensa.png: no la encuentro usada en src/ (si no se usa, dilo en SUGERENCIAS)
ℹ️ [imagenes] 0 rehechas · 142 pendientes de 151 que hay que rehacer

✅ 0 errores.
``` |
| **Galería** | `0/147` rehechas + `3/3` temas + `6/6` poses del profesor |
| **Medida** | Se mide en Commit 9 y Commit 10 tras el rediseño de distribución |

---

## Commit 6 (parcial) · Imágenes `ilu/` y `mat/` (`2026-12-20`)
| Campo | Detalle |
|---|---|
| **Commit** | `Antigravity C6 (parcial): 3 imágenes procesadas (ilu/ y mat/) y pedido de 139 pendientes (N-24..N-28)` |
| **Tareas** | `C6` parcial (`N-24`–`N-28`) |
| **Archivos nuevos** | `antigravity/PEDIDO_IMAGENES.md` |
| **Archivos modificados** | `public/fotos/ilu/almacen-edificio.png`, `public/fotos/ilu/almacen-manipular.png`, `public/fotos/mat/codigo-ean.jpg`, `antigravity/procesado.json`, `antigravity/galeria.html`, `antigravity/INVENTARIO.md` |
| **`npm run check`** | ✅ Verde: `tsc -b && eslint . && vitest run (19 archivos, 150 tests) && vite build` |
| **Guardián** | ```text
🛡️ Guardián NEXUS · todo · base nexus-base
⚠️ [inventario] profesor/prof-piensa.png: no la encuentro usada en src/ (si no se usa, dilo en SUGERENCIAS)
ℹ️ [imagenes] 3 rehechas · 139 pendientes de 151 que hay que rehacer

✅ 0 errores.
``` |
| **Galería** | `12/156` rehechas (`3` de raíz/`ilu`/`mat` + `3` temas + `6` poses del profesor) |
| **Medida** | Sin cambios de maquetación en C6 |

---

## Commit 9 · Distribución, «dónde estoy», «Tu camino», finales, inicio y móvil (`2026-12-20`)
*(C7 y C8 saltados por indicación de Oscar al mantener las imágenes actuales)*
| Campo | Detalle |
|---|---|
| **Commit** | `Antigravity C9: distribución, dónde estoy, Tu camino, finales, inicio, móvil y auditoría (N-22..N-38, S1, S2, S9, S11, AG-06..AG-10)` |
| **Tareas** | `C9.1`–`C9.9` (`N-22`, `N-23`, `N-32`–`N-38`, `S1`, `S2`, `S9`, `S11`, `AG-06`–`AG-10`) |
| **Archivos nuevos** | Ninguno |
| **Archivos modificados** | `Layout.tsx`, `Layout.module.css`, `EjemploOjo.tsx`, `Seccion.module.css`, `Galeria.module.css`, `PortadaPage.tsx`, `MiCursoPage.tsx`, `TemarioPage.tsx`, `TemarioPage.module.css`, `PortadaTemaPage.tsx`, `ApartadosTema.tsx`, `comun.module.css`, `ApartadoPage.tsx`, `Tema.module.css`, `MapaMisiones.tsx`, `Misiones.module.css`, `FinApartado.tsx`, `CierreTemaPage.tsx`, `Leyenda.module.css`, `Bloque.module.css`, `tema-1-2/apartado-1.json`, `tema-1-2/tema.json`, `antigravity/02_DEBERES.md`, `antigravity/INVENTARIO.md` |
| **`npm run check`** | ✅ Verde: `tsc -b && eslint . && vitest run (19 archivos, 150 tests) && vite build` |
| **Guardián** | ```text
🛡️ Guardián NEXUS · todo · base nexus-base
⚠️ [inventario] profesor/prof-piensa.png: no la encuentro usada en src/ (si no se usa, dilo en SUGERENCIAS)
ℹ️ [imagenes] 3 rehechas · 139 pendientes de 151 que hay que rehacer

✅ 0 errores.
``` |
| **Galería** | `12/156` rehechas |
| **Medida** | Medición completa de las 15 misiones en Commit 10 |

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
