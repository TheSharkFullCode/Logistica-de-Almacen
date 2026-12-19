# 💡 Sugerencias para Oscar (actualizado con C-06, C-07, N-06, N-16, N-23, N-32)
> Decisiones ya tomadas en `00_ORDENES_NEXUS.md`: **S1 OK** · **S2 OK solo visual** · **S3 mantener sin rehacer** · **S4 OK ampliado**.
> Los puntos nuevos (S5–S8) esperan tu **«OK»** o **«NO»**.

---

### S1 · Corregir texto `"lección 1"` → `"apartado 1"` en Tema 1.2 ✅ OK (aprobado)
- **Dónde:** `src/data/modulo-1/tema-1-2/apartado-1.json` (puente final) y `src/data/modulo-1/tema-1-2/tema.json` (aviso `🚧`).

### S2 · Distinguir en «Tu camino» abiertas por Modo profesor vs aprobadas ✅ OK (solo visual)
- **Dónde:** `src/features/temario/components/misiones/MapaMisiones.tsx` y `Misiones.module.css`.
- **Nota (C-06):** Si para distinguir «abierta por modo profesor» de «aprobada» hace falta pasar la prop `modoProfesor` (o un booleano `abiertaPorProfesor`) a `MapaMisiones` desde `ApartadoPage`, lo añadiré sin tocar `useMisiones.ts`.

### S3 · Los 5 archivos de imagen sin uso en `public/fotos/` ✅ OK (mantener sin rehacer)
- **Archivos:** `operario-escalera.jpg`, `t1-2/clasificacion-pareja.jpg`, `t1-2/infra-productividad-seguridad.jpg`, `t1-2/muelles-factores.jpg`, `t1-2/rampa-claves-seguridad.jpg`. Se respaldan en `antigravity/originales/` y no se rehacen.

### S4 · Pies (`pie`) y `👀` al rehacer imágenes sin texto dentro ✅ OK (ampliado)
- **Alcance (C-07):** Cubre **toda imagen con `pie` o con `👀` en su `enCorto`**. Si alguna imagen rehecha sin texto dentro requiere ajustar su `pie` o `👀` para que cuadre al 100 % (sin tocar `textoOficial`), se propondrá aquí antes de editar el JSON.

---

### S5 · Frase nueva del profesor en la cabecera de las pausas (N-06) 🆕
- **Dónde:** `src/features/temario/components/profesor/Pausa.tsx`.
- **Propuesta:** Añadir en la cabecera con el avatar `prof-piensa.png` la frase: **«¿Lo tienes? Vamos a comprobarlo.»** (mientras no haya OK, se usa solo el título que ya existe).
- **Tu decisión:** `[ OK / NO ]`

### S6 · Acento de Apartado 3 (`cian`) dentro de Tema 1.2 (`teal`) (N-16) 🆕
- **Dónde:** `src/styles/variables.css` (`[data-unidad='t1-2'] [data-apartado='3']`).
- **Motivo:** Cuando lleguen las lecciones 2-4 del Tema 1.2, el tema usa marco `teal` (`#0f766e`) y el Apartado 3 usa acento `cian` (`#0e7490`), que son casi idénticos y no se distinguen bien en guía, camino y chuleta.
- **Propuesta:** En `t1-2`, usar ámbar/naranja suave o índigo para el acento del Apartado 3 (sin tocar los papeles de color de las cajas).
- **Tu decisión:** `[ OK / NO ]`

### S7 · Quitar `esquema: true` cuando la imagen rehecha ya no tenga texto dentro (01 · parte 6) 🆕
- **Dónde:** Bloques de `src/data/` que hoy marcan `esquema: true` para poder leer texto incrustado en grande.
- **Propuesta:** Mantener la ampliación al clic (lupa 🔍), pero si una ilustración nueva sin texto se lee mejor en disposición lateral (40/60) que ocupando todo el ancho arriba, propondré qué bloques concretos ganan en compactación tras generar las imágenes.
- **Tu decisión:** `[ OK / NO ]`

### S8 · Partir misiones que superen 3.000 px en PC tras el rediseño compacto (N-32) ✅ OK (primero diseño)
- **Dónde:** Especialmente `t1-2-l1` Misión 1 (6.816 px) y Misión 2 (6.713 px), y `t1-1-l1` M1/M2/M5 (~5.360–5.605 px).
- **Motivo:** En el Commit 9 se aplica primero todo el diseño compacto; si alguna misión sigue pasando de 3.000 px en PC, se propone aquí el punto exacto donde añadir una pausa antes de tocar ningún JSON.

### S9 · Tarjeta de bienvenida del primer día en Inicio (`PortadaPage.tsx`, ex AG-03) 🆕
- **Dónde:** `src/features/portada/PortadaPage.tsx`.
- **Propuesta:** Cuando el progreso del alumno sea 0 %, mostrar junto al profesor (`prof-saluda`) un texto corto de bienvenida («Qué aprenderás hoy · Paso 1») encima del botón «Seguir donde lo dejaste →».
- **Tu decisión:** `[ OK / NO ]`

### S10 · Mensaje tranquilizador del profesor antes de evaluar (`EvaluacionesPage.tsx`, ex AG-04) 🆕
- **Dónde:** `src/features/evaluacion/EvaluacionesPage.tsx`.
- **Propuesta:** Añadir una frase breve con mini-avatar `prof-explica` recordando que la mejor nota se guarda y los tests se pueden repetir, para que la evaluación no asuste al alumno.
- **Tu decisión:** `[ OK / NO ]`

### S11 · Botón «Ir a la pausa / Volver arriba» en móvil (`ApartadoPage.tsx`, ex AG-08) 🆕
- **Dónde:** `src/features/temario/ApartadoPage.tsx`.
- **Propuesta:** Añadir en móvil (390 px) un botón flotante o al pie de secciones largas para saltar rápido a la pausa de la misión o volver al índice sin tanto scroll.
- **Tu decisión:** `[ OK / NO ]`

### S12 · Bug en Windows (`cmd.exe`) al comprobar `nexus-base^{commit}` en `antigravity/scripts/verificar.mjs` 🆕
- **Dónde:** `antigravity/scripts/verificar.mjs`, línea 149 (`sh(\`git cat-file -e ${BASE}^{commit}\`)`).
- **Prueba:** `git tag` y `git log -n 1 --decorate` confirman que la etiqueta `nexus-base` existe en `6054fc4`, pero `execSync` en Windows usa `cmd.exe`, que interpreta `^` como carácter de escape y ejecuta `nexus-base{commit}`, devolviendo `❌ [reglas] No encuentro el commit base nexus-base`.
- **Propuesta:** Que NEXUS (o con vuestro OK) cambie `git cat-file -e ${BASE}^{commit}` por `git rev-parse --verify ${BASE}` (sin `^`) para que `verificar.mjs reglas` funcione en Windows. (No he tocado `antigravity/scripts/` por la regla 3).
- **Tu decisión:** `[ OK / NO ]`

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
