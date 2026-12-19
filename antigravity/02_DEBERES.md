# ✅ Deberes de Antigravity · la lista para no perderse
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

> Solo tareas, en orden. Cada una remite al documento donde está explicada: **00** = `00_ORDENES_NEXUS.md` · **01** = `01_COMO_CREAR_IMAGENES.md` · **INS** = `INSTRUCCIONES_ANTIGRAVITY.md`.
> Marca `[x]` cuando termines una tarea y no pases a la siguiente fase sin terminar la anterior.
> 🛑 = paras y esperas el OK de Oscar.
> 🛡️ **Ley del guardián** (`03_REVISION_NEXUS.md`): ninguna casilla, entrega o commit sin `node antigravity/scripts/verificar.mjs todo` → `✅ 0 errores`.

## 🧠 Antes de cada tarea (siempre)
- [ ] ¿Rompe alguna regla R1-R9 (INS)? Si la rompe, no se hace.
- [ ] ¿Toca contenido o lógica? Entonces va a `SUGERENCIAS.md` y no se hace sin OK.
- [ ] ¿Toca el **Modo profesor** (botón 👨‍🏫)? Entonces no se hace.

---

## 📚 FASE A · Leer (ya hecha: repásala)
- [x] A1 · Releer INS, **00**, **01** y estos deberes.
- [x] A2 · Repasar `docs/CEREBRO.md` (Mapa y Reglas) y `docs/IMAGENES_NANO_BANANA.md`.

## 🔧 FASE B · Corregir tus md (00 · parte 1)
- [ ] B1 · C-01: un problema **concreto** por imagen en `INVENTARIO_IMAGENES.md`.
- [ ] B2 · C-02: columnas nuevas: pie/👀 actual · qué debe enseñar · proporción de generación → recorte.
- [ ] B3 · C-03: un prompt por imagen sacado de su 👀 (01 · parte 4).
- [x] B4 · C-04: medir el alto de las 15 misiones (PC y móvil) y escribir dónde se pierde el alumno.
- [x] B5 · C-05: revisar en claro y en oscuro **todas** las páginas.
- [x] B6 · C-06 y C-07: ajustar S2 (solo visual) y ampliar S4 a todas las imágenes con pie o 👀.
- [x] B7 · C-08: rehacer `PLAN.md` con N-01 a N-40 y el reparto de 10 commits (00 · parte 7).
- [ ] B8 · Añadir al `PLAN.md` **10 tareas tuyas** como mínimo (AG-01…), con qué · dónde · cómo · cómo se comprueba (00 · parte 8).
- [x] B9 · Escribir `antigravity/GUIA_VISUAL.md` (N-26): paleta en hex, ángulo, contornos, cómo son el operario, el camión, el palé, la carretilla y la estantería.
- [x] B10 · Poner al día `SUGERENCIAS.md`: frases nuevas del profesor (N-06), choques de color (N-16), emojis del contenido (N-23) y misiones que haya que partir (N-32).
- [x] B11 · Si no puedes generar imágenes: preparar `PEDIDO_IMAGENES.md` con **todas** (01 · parte 7) *(disponible el subagente `image-generator` con Nano Banana y todos los prompts ya listos en `INVENTARIO_IMAGENES.md`)*.
- [ ] B13 · Leer `03_REVISION_NEXUS.md` entero y corregir H1-H8.
- [ ] B14 · `verificar.mjs inventario` → ✅ 0 errores.
- [ ] B15 · `verificar.mjs reglas` → ✅ 0 errores.
- [ ] 🛑 **B12 · Entregar:** «Fase 2 corregida. Guardián: 0 errores. Espero OK para construir.» + salida completa del guardián.

---

## 🏗️ FASE C · Construir (solo después del OK)
Antes de cada commit: `npm run check` en verde + `verificar.mjs todo` → ✅ 0 errores → commit con el mensaje `Antigravity C<N>: …` → `BITACORA.md` (con la salida del guardián) e `INVENTARIO.md` al día. Oscar hace el `git push`.

### Commit 1 · Preparar
- [ ] C1.1 · Añadir `nano-banana/` a `.gitignore` (01 · parte 2).
- [ ] C1.2 · `npm install -D sharp` (01 · parte 5).
- [ ] C1.3 · Copiar **las 147** imágenes de `public/fotos/` a `antigravity/originales/`, con la misma estructura de carpetas.
- [ ] C1.4 · Crear `BITACORA.md` e `INVENTARIO.md`.
- [ ] C1.5 · `node antigravity/scripts/generar-galeria.mjs` → comprobar que `galeria.html` abre y enseña las 147.

### Commit 2 · Base de estilos (N-17 a N-21)
- [ ] C2.1 · Escala tipográfica `--texto-*` y sustituir los `font-size` sueltos.
- [ ] C2.2 · Escala de espacios `--esp-*` y radios iguales en todas las tarjetas.
- [ ] C2.3 · `.tarjeta` común con borde, sombra y elevación.
- [ ] C2.4 · `:focus-visible` en enlaces, botones y opciones del cuestionario.
- [ ] C2.5 · Animaciones dentro de `prefers-reduced-motion: no-preference`.

### Commit 3 · Cada tema, su aula (N-12 a N-16)
- [ ] C3.1 · Variables `--tema-*` en `[data-unidad='t1-1']`, `t1-2` y `t1-3`, en claro y en oscuro.
- [ ] C3.2 · Medir el contraste del texto blanco sobre cada degradado (≥ 4,5) y apuntarlo.
- [ ] C3.3 · Generar `tema-t1-1`, `tema-t1-2` y `tema-t1-3` (estilo D) y procesarlas.
- [ ] C3.4 · Color del tema en cabecera, franja, índice y botones. Ilustración del tema en la cabecera.
- [ ] C3.5 · Comprobar que los papeles de color (idea, concepto…) **no han cambiado**.

### Commit 4 · El profesor (N-01 a N-05, N-11)
- [ ] C4.1 · Generar `prof-saluda` (estilo C) y las otras 5 poses **editándola**.
- [ ] C4.2 · Procesarlas → `public/fotos/profesor/`.
- [ ] C4.3 · Crear `src/components/Profesor.tsx` + `Profesor.module.css` + su test.
- [ ] C4.4 · Profesor en la guía «Antes de empezar», en los puentes y en la portada del tema.
- [ ] C4.5 · Comprobar que solo hay un profesor grande por pantalla y que en el móvil se ve bien (390 px).

### Commit 5 · El profesor en todo el aula (N-06 a N-10)
- [ ] C5.1 · Pausas (`piensa`), ojo (`avisa`), examen (`examen`).
- [ ] C5.2 · Fin de misión y resultados (`celebra` si aprueba / `piensa` si suspende).
- [ ] C5.3 · Chuleta con aspecto de ficha de profesor.
- [ ] C5.4 · Aprobar y suspender una pausa para ver las dos caras.

### Commit 6 · Imágenes: raíz + `mat/` + `ilu/` (01 · ciclo)
- [ ] C6.1 · Generar los crudos con el prompt del inventario y guardarlos en `nano-banana/` con el nombre exacto.
- [ ] C6.2 · Revisar cada crudo con la lista de 01 · parte 4.
- [ ] C6.3 · `procesar-imagenes.mjs --prueba` → sin ❌ → `procesar-imagenes.mjs`.
- [ ] C6.4 · Resolver los ⚠️ (01 · parte 5).
- [ ] C6.5 · Las series (`cadena-paso-*`, `recoleccion-*`, `viaje-*`), con la misma nave y el mismo ángulo.
- [ ] C6.6 · Galería al día y revisada.

### Commit 7 · Imágenes: `t1-2/` + `t1-2/iconos/`
- [ ] C7.1 · Igual que C6.1-C6.4.
- [ ] C7.2 · Las series `acc-parte-*` y la pareja mañana/tarde.
- [ ] C7.3 · Galería al día y revisada.

### Commit 8 · Las 71 de Nano Banana + modo oscuro (N-22, N-29)
- [ ] C8.1 · Rehacer los 62 iconos y las 9 escenas. **Si la nueva no mejora a la actual, se queda la actual** y lo anotas en el inventario.
- [ ] C8.2 · Las escenas actuales miden unos 465-548 px de ancho (sus JSON dicen 1200×900): todas a 1200×900 reales.
- [ ] C8.3 · Ninguna imagen se ve como un cuadro blanco en modo oscuro.
- [ ] C8.4 · Galería al día: 147 de 147.

### Commit 9 · Distribución (N-23, N-32 a N-38)
- [ ] C9.1 · Emojis en insignia blanca y tabla emoji → significado unificada.
- [ ] C9.2 · Misiones de menos de 3.000 px en PC (lo que se pueda con diseño; el resto, a SUGERENCIAS).
- [ ] C9.3 · Barra fija «Tema · Apartado · Misión N de M».
- [ ] C9.4 · «Tu camino» sin «…» y con estados claros (✅ ▶️ 🔒 👁️).
- [ ] C9.5 · Finales de apartado y de tema bien marcados.
- [ ] C9.6 · Inicio con el profesor y «Seguir donde lo dejaste →».
- [ ] C9.7 · Fallos de la auditoría: menú móvil, tarjetas del temario, «1 apartado», «Entrar →», PDF e índice lateral.
- [ ] C9.8 · Móvil a 390 px: botones de 44 px, una columna.
- [ ] C9.9 · Lo aprobado de SUGERENCIAS.

### Commit 10 · Cierre (N-39, N-40)
- [ ] C10.0 · `verificar.mjs todo --final` → ✅ 0 errores (0 imágenes pendientes).
- [ ] C10.1 · Medición final de las 15 misiones: antes → después, PC y móvil.
- [ ] C10.2 · Recorrido de las 16 páginas, claro y oscuro: 0 errores de consola, 0 imágenes rotas, 0 desbordamientos.
- [ ] C10.3 · Comprobar que el Modo profesor funciona igual que antes (abre todo; al apagarlo, todo como estaba).
- [ ] C10.4 · `galeria.html` final, y `BITACORA.md` e `INVENTARIO.md` cerrados.
- [ ] 🛑 **C10.5 · Entregar a Oscar:** resumen en 5 líneas + dónde ver cada cosa.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
