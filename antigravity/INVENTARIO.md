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

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
