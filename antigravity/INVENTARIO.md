# 📋 Inventario de archivos tocados (Fase 3)
> 🆕 Archivos nuevos creados · ✏️ Archivos que ya existían y se han modificado.

## Commit 1 · Preparar
- ✏️ `.gitignore` — Añadida la línea `nano-banana/`.
- ✏️ `package.json` y `package-lock.json` — Añadido `sharp` en `devDependencies`.
- 🆕 `antigravity/originales/**` — Copia exacta de las 147 imágenes originales de `public/fotos/`.
- 🆕 `antigravity/galeria.html` — Galería de revisión generada (`0/147` rehechas).
- 🆕 `antigravity/BITACORA.md` — Registro de commits, tests y salidas del guardián.
- 🆕 `antigravity/INVENTARIO.md` — Este inventario de archivos tocados.
- ✏️ `antigravity/INVENTARIO_IMAGENES.md` — Corregido `muelles-utilizacion.jpg` («entregas JIT»).
- ✏️ `antigravity/SUGERENCIAS.md` — Marcadas S5, S9, S10 y S11 como aprobadas (`OK`).
- ✏️ `antigravity/02_DEBERES.md` — Marcadas `C1.1` a `C1.5`.

## Commit 2 · Base de estilos (`N-17` a `N-21`, `AG-01`, `AG-02`)
- ✏️ `src/styles/variables.css` — Escala tipográfica `--texto-*` (`--texto-2xl: 2rem`) y alias `--esp-1`..`--esp-8`.
- ✏️ `src/styles/global.css` — Jerarquía `h1/h2/h3`, `:focus-visible` accesible y animación `.animarAula` en `prefers-reduced-motion: no-preference`.
- ✏️ `src/components/comun.module.css` — `.tarjeta` con transición, sombra/elevación en hover y flecha `.entrar`.
- ✏️ `src/features/temario/components/seccion/Seccion.module.css` — `.pestanaActiva` con `--degradado-principal` para contraste AA en modo oscuro (`AG-01`).
- ✏️ `antigravity/02_DEBERES.md` — Marcadas `C2.1` a `C2.5`.

## Commit 3 · Cada tema, su aula (`N-12` a `N-16`)
- 🆕 `public/fotos/temas/tema-t1-1.png`, `tema-t1-2.png`, `tema-t1-3.png` — Ilustraciones de cabecera por tema (800×600 PNG transparente).
- ✏️ `src/styles/variables.css` — Variables `--tema-*` para `t1-1`, `t1-2`, `t1-3` en claro/oscuro y ajuste S6 (`[data-unidad='t1-2'] [data-apartado='3']`).
- ✏️ `src/components/Hero.tsx` + `Hero.module.css` — Prop `imagen` a la derecha de la cabecera del tema.
- ✏️ `src/features/temario/PortadaTemaPage.tsx`, `ApartadoPage.tsx`, `CierreTemaPage.tsx` — Paso de `imagen` del tema a `<Hero>`.
- ✏️ `antigravity/procesado.json` — Registro de `tema-t1-1..3` procesadas.
- ✏️ `antigravity/02_DEBERES.md` — Marcadas `C3.1` a `C3.5`.

## Commit 4 · El profesor visible (`N-01` a `N-05`, `N-11`)
- 🆕 `public/fotos/profesor/prof-saluda.png`, `prof-explica.png`, `prof-piensa.png`, `prof-avisa.png`, `prof-examen.png`, `prof-celebra.png` (512×512 PNG transparente, 32–34 KB).
- 🆕 `src/components/Profesor.tsx` + `Profesor.module.css` + `Profesor.spec.tsx` (test Vitest de props y render).
- ✏️ `src/features/temario/components/profesor/GuiaEstudio.tsx` — Profesor grande (`saluda`) presentando la guía.
- ✏️ `src/features/temario/components/profesor/Puente.tsx` — Profesor pequeño (`explica`, 40 px) en los puentes.
- ✏️ `src/features/temario/PortadaTemaPage.tsx` — Profesor grande (`saluda`) presentando los objetivos del tema.
- ✏️ `antigravity/procesado.json` y `antigravity/02_DEBERES.md` (`C4.1`–`C4.5`).

## Commit 5 · El profesor en todo el aula (`N-06` a `N-10`, `AG-04`, `AG-05`, `S5`, `S10`)
- ✏️ `src/features/temario/components/profesor/Pausa.tsx` — Cabecera con `prof-piensa.png` y frase aprobada S5.
- ✏️ `src/features/temario/components/seccion/Pieza.tsx`, `Ojo.tsx`, `Seccion.module.css` — Mini-avatar `prof-avisa.png` (32 px) en cajas ⚠️.
- ✏️ `src/features/temario/components/profesor/Marcas.tsx`, `Profesor.module.css` — Mini-avatar `prof-examen.png` en 🎯 y ficha de profesor cuadriculada en `Chuleta.tsx`.
- ✏️ `src/features/temario/components/misiones/FinMision.tsx`, `Misiones.module.css` — Avatar `prof-celebra.png` al superar misión.
- ✏️ `src/features/evaluacion/components/ResultadoCuestionario.tsx` — `prof-celebra` / `prof-piensa` según resultado.
- ✏️ `src/features/evaluacion/EvaluacionesPage.tsx` — Mensaje tranquilizador con `prof-explica` (S10).
- ✏️ `src/features/temario/components/FinApartado.tsx` — Pasos «1️⃣ Repasa la chuleta → 2️⃣ Haz el test» (`AG-05`).
- ✏️ `antigravity/02_DEBERES.md` (`C5.1`–`C5.4`).

## Commit 6 (parcial) · Imágenes `ilu/` y `mat/` (`N-24`..`N-28`)
- ✏️ `public/fotos/ilu/almacen-edificio.png` (128×94 → 512×376 PNG), `public/fotos/ilu/almacen-manipular.png` (84×84 → 336×336 PNG), `public/fotos/mat/codigo-ean.jpg` (336×273 → 672×546 JPG).
- 🆕 `antigravity/PEDIDO_IMAGENES.md` — Pedido completo de las 139 imágenes pendientes.
- ✏️ `antigravity/procesado.json` y `antigravity/galeria.html` (`12/156` rehechas).

## Commit 9 · Distribución, «dónde estoy», «Tu camino», finales, inicio, móvil y auditoría (`N-22`, `N-23`, `N-32`–`N-38`, `S1`, `S2`, `S9`, `S11`, `AG-06`–`AG-10`)
- ✏️ `src/app/Layout.tsx`, `Layout.module.css` — Menú móvil en filas sin barra horizontal, botones ≥ 44 px e insignia blanca en emojis activos (`N-23`, `N-36`, `N-38`).
- ✏️ `src/features/temario/components/seccion/EjemploOjo.tsx`, `Seccion.module.css` — Insignia blanca redonda en pestañas activas (`N-23`).
- ✏️ `src/features/temario/components/Galeria.module.css` — Marco `--color-superficie-alta` en modo oscuro para fotos/esquemas (`N-22`).
- ✏️ `src/features/portada/PortadaPage.tsx` — Recepción con `prof-saluda`, bienvenida primer día (`S9`) y «Seguir donde lo dejaste →» (`N-37`).
- ✏️ `src/features/mi-curso/MiCursoPage.tsx` — Barra de progreso global y resumen de temas/apartados (`AG-06`).
- ✏️ `src/features/temario/TemarioPage.tsx`, `TemarioPage.module.css`, `PortadaTemaPage.tsx`, `ApartadosTema.tsx`, `comun.module.css` — `align-items: start`, `"1 apartado"`, espacio antes de `Entrar →` y `overflow-wrap: anywhere` (`N-36`).
- ✏️ `src/features/temario/ApartadoPage.tsx`, `Tema.module.css`, `MapaMisiones.tsx`, `Misiones.module.css` — Barra fija «Dónde estoy» (`N-33`), acceso rápido móvil (`S11`), estados `✅ ▶️ 🔒 👁️` en `MapaMisiones` (`N-34`, `S2`).
- ✏️ `src/features/temario/components/FinApartado.tsx`, `CierreTemaPage.tsx` — Celebración del profesor y orden numerado en cierre (`N-35`, `AG-10`).
- ✏️ `src/features/temario/components/profesor/Leyenda.module.css`, `Bloque.module.css` — Compactación de bloques y leyenda (`N-32`, `AG-07`).
- ✏️ `src/data/modulo-1/tema-1-2/apartado-1.json`, `tema.json` — S1 («lección 1» → «apartado 1»).
- ✏️ `antigravity/02_DEBERES.md` (`C9.1`–`C9.9`).

## Commit 10 · Cierre (`N-39`, `N-40`)
- ✏️ `antigravity/galeria.html` — Galería final (`12/156` rehechas).
- ✏️ `antigravity/BITACORA.md` — Medición final de las 15 misiones (antes → después, PC y móvil), recorrido claro/oscuro y salida del guardián.
- ✏️ `antigravity/02_DEBERES.md` (`C10.1`–`C10.5`).
- ✏️ `antigravity/INVENTARIO.md` — Inventario cerrado.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
