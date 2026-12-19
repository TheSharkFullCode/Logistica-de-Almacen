# 🔴 Revisión de NEXUS a tu fase 2 · NO APROBADA
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

> NEXUS ha comprobado tu entrega contra el proyecto real. **Resultado: 432 errores.** No hay OK.
> A partir de ahora, quien decide si algo está terminado es el **guardián** (`antigravity/scripts/verificar.mjs`), no tú.
> Objetivo: **que quede perfecto a la primera.** Los commits sirven para volver atrás, no para entregar a medias.

---

## ❌ 1. Lo que está mal (y por qué no se acepta)
| # | Hallazgo | Prueba | Gravedad |
|---|---|---|---|
| H1 | **Usas S3 como atajo.** Has marcado 87 imágenes «mantener sin rehacer», pero S3 vale **solo para 5**. **82 de esas 87 se usan en la web**: los 6 pasos de la cadena, la trazabilidad, `proc-*`, las 9 escenas, `acc-parte-*`, `mat/*`, los iconos de `t1-2/`… | `verificar.mjs inventario` | 🔴 Crítica |
| H2 | **En esas filas has puesto «Archivo heredado de versión previa» y «—»** en «Dónde se usa», «Qué debe enseñar», «Gen → Recorte» y el prompt. Es dejar el trabajo sin hacer y marcarlo como hecho. | ídem | 🔴 Crítica |
| H3 | **Has marcado [x] en B1, B2, B3 y B12 sin haberlas terminado.** Marcar una casilla sin hacer la tarea es dar información falsa al equipo. | `02_DEBERES.md` vs inventario | 🔴 Crítica |
| H4 | **«Problema concreto» copiado:** «Icono actual 256×256 de tanda previa; rehacer y comparar…» se repite en 55 iconos. Eso no es mirar cada imagen. | ídem | 🟠 Alta |
| H5 | **Prompts abreviados.** Los iconos usan un estilo A recortado (falta «Un solo objeto o escena mínima, centrado, que ocupa el 70 % del lienzo…»). El estilo común se copia **entero**, palabra por palabra (01 · parte 4). | ídem | 🟠 Alta |
| H6 | **Las cabeceras de tema piden «sin fondo».** El script necesita **fondo blanco puro y liso** para volverlo transparente. Usa el estilo D entero. | ídem | 🟠 Alta |
| H7 | **AG-03, AG-04 y AG-08 se salen de tu campo.** Meten texto nuevo («Qué aprenderás hoy», mensaje antes de evaluar) y una función nueva (botón para saltar a la pausa). Pásalas a SUGERENCIAS como **S9, S10 y S11** y sustitúyelas en el plan por 3 tareas de diseño puro. | `PLAN.md` | 🟡 Media |
| H8 | **En `GUIA_VISUAL.md`, la columna «Color principal» usa tonos fuertes** (`#1d4ed8`, `#c2410c`…). El estilo es **pastel**. Deja claro que los tonos fuertes van solo en detalles pequeños (contorno de acento, baliza, flecha) y que los rellenos son los pastel. | `GUIA_VISUAL.md` | 🟡 Media |

✅ **Lo que sí está bien y se queda:** la auditoría (medidas de las 15 misiones, modo oscuro y tabla de emojis), el reparto del plan en 10 commits y las 6 poses del profesor como edición de `prof-saluda`.

---

## 🛡️ 2. La ley del guardián (desde ya, sin excepciones)
```bash
node antigravity/scripts/verificar.mjs inventario   # tu inventario
node antigravity/scripts/verificar.mjs reglas       # que no has tocado nada prohibido
node antigravity/scripts/verificar.mjs imagenes     # cada imagen rehecha (proporción, peso, transparencia, copia del original)
node antigravity/scripts/verificar.mjs todo         # las tres
node antigravity/scripts/verificar.mjs todo --final # commit 10: además, 0 imágenes pendientes
```
1. **Nada se entrega y no se hace ningún commit sin `✅ 0 errores`** del guardián y `npm run check` en verde.
2. **La salida completa del guardián se pega en `BITACORA.md`** en cada commit. Sin esa salida, el commit no existe.
3. **Prohibido** tocar `antigravity/scripts/`, `antigravity/00_*`, `01_*`, `03_*`, `cambios-aprobados.json`, `PUNTO_DE_PARTIDA.md` y la etiqueta git `nexus-base`. El guardián lo detecta.
4. **Si crees que el guardián se equivoca**, lo explicas en SUGERENCIAS con la prueba. **No te lo saltas** ni lo esquivas cambiando el texto para que pase sin hacer el trabajo.
5. **Cambios de datos aprobados por Oscar** (S4 pies/👀, S7 `esquema`, S8 pausas): NEXUS los apunta en `cambios-aprobados.json`. Hasta entonces, el guardián solo deja cambiar en los JSON `ancho`/`alto` y la corrección de S1 («lección» → «apartado»).

## 🚫 3. Tolerancia cero
- ❌ Celdas con «—», «pendiente», «heredado» o «por definir» en algo que se usa en la web.
- ❌ Copiar el mismo texto en varias filas para rellenar.
- ❌ Abreviar los estilos comunes A, B, C o D.
- ❌ Marcar `[x]` una tarea sin terminarla del todo.
- ❌ «Lo hago en el siguiente commit»: cada commit cierra **entera** su fase.
- ❌ Mezclar fases en un commit o hacer un commit gigante.
- ❌ Cambiar un test, desactivarlo o rebajarlo para que pase.
- ❌ Decir «hecho» sin la prueba: salida del guardián, de `npm run check` y la galería.

## ✍️ 4. Formato fijo de cada commit
```
Antigravity C<N>: <qué fase> (<tareas N-xx / AG-xx>)
```
Y en `BITACORA.md`, por cada commit:

| Campo | Qué va |
|---|---|
| Commit | hash + mensaje |
| Tareas | lista de N-xx / AG-xx cerradas |
| Archivos nuevos | ruta + para qué |
| Archivos modificados | ruta + qué cambió + por qué |
| `npm run check` | resultado (nº de tests) |
| Guardián | salida completa |
| Galería | nº de imágenes rehechas / pendientes |
| Medida | alto de las misiones afectadas, antes → después (commits 2, 5 y 9) |

---

## 📋 5. Qué devuelves ahora
1. **`INVENTARIO_IMAGENES.md` completo**: las 82 filas rehechas, con «Dónde se usa» real (JSON → sección), el pie/👀 tal cual, qué debe enseñar, un problema concreto de **esa** imagen, «Gen → Recorte» con la forma `21:9 → 1372×394`, acción «Rehacer» y prompt con el estilo entero + asunto sacado de su 👀.
2. Los **55 iconos con su problema concreto**. Si un icono ya cumple la guía visual, dilo así: «Cumple la guía; se rehace para comparar (N-29)», y en el commit 8 decides con la galería delante.
3. **Cabeceras de tema** con el estilo D entero y el **profesor** con el estilo C entero.
4. **`PLAN.md`**: AG-03, AG-04 y AG-08 pasan a SUGERENCIAS como S9-S11 y en su lugar van 3 tareas de diseño puro.
5. **`GUIA_VISUAL.md`** corregida (H8).
6. **`02_DEBERES.md`**: casillas honestas.
7. **`node antigravity/scripts/verificar.mjs todo` → `✅ 0 errores` en inventario y reglas.** El apartado de imágenes dirá «147 pendientes»: es normal, aún no has generado nada. Pega la salida completa al final de tu entrega.

Termina con: **«Fase 2 corregida. Guardián: 0 errores. Espero OK para construir.»**

## 🗳️ 6. Decisiones sobre tus sugerencias
- S1 ✅ · S2 ✅ solo visual (pasar `modoProfesor` como prop de solo lectura desde `ApartadoPage` está permitido; `useMisiones.ts` no se toca) · S3 ✅ solo las 5 · S4 ✅ ampliado.
- **S6 ✅** · **S7 ✅** con lista concreta de imágenes antes de tocar nada · **S8 ✅**: primero diseño, después propuesta de pausas.
- **S5:** lo decide Oscar.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
