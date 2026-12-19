# 🧭 Resumen del proyecto (entendimiento antes de construir)

## ✨ Qué es
Web-curso interactiva de **COML0045 · Organización del almacén**, pensada como una academia online con instructor para estudiar por pasos, aprobar pausas/tests y convertirse en experto sin abrumar al alumno.

## 🧰 Cómo está construido
- **Stack:** React 19 + TypeScript + Vite 8 + Vitest + CSS Modules con variables en `src/styles/variables.css`.
- **Datos separados del código (ADR-001):** Todo el temario, materiales, glosario, siglas e ilustraciones viven en JSON dentro de `src/data/`, validados automáticamente por tests (`indice.test.ts`, `validarCurso.ts`, `validarTema.ts`, `parecido.ts`).
- **Estructura fija:** Módulo → Tema → Apartado → Sección (`bloque`).
- **Capa del profesor:** Cada apartado sigue `docs/ESTANDAR_ACADEMIA.md` (guía «Antes de empezar», misiones con pausas ☕, puentes ➡️, marcas 🎯 de examen, conceptos 🔑 con palabras clave subrayadas, chuleta final y test del apartado).
- **Cadena de desbloqueo y Modo profesor:** Misión → Apartado → Cierre → Tema siguiente. El botón 👨‍🏫 **Modo profesor** abre toda la web para revisarla sin alterar el progreso guardado.

## 🔒 Qué reglas sigo (y qué NO toco)
- **Sí es mi campo (diseño):** rehacer con **Nano Banana Pro** todas las imágenes de `public/fotos/` en estilo isométrico 3D suave pastel **sin texto dentro** (conservando ruta, nombre, formato y proporción, con copia previa en `antigravity/originales/`), mejorar coherencia visual de iconos/emojis, y pulir maquetación, espaciado, contraste (claro/oscuro) y distribución pedagógica (PC 1366 px y móvil 390 px).
- **NO toco:** `docs/` (intacto; lo mío va en `antigravity/`), textos oficiales (`textoOficial`, definiciones de `concepto`, preguntas/respuestas), la cadena de desbloqueo, el Modo profesor ni contenido pendiente (tema 1.2 lecciones 2-4).
- **No borro** código, datos, imágenes ni tests existentes (R1). Cualquier cambio de texto o función va a `antigravity/SUGERENCIAS.md` esperando tu «OK».
- **Verificación:** `npm run check` en verde antes de cada uno de los **10 commits**.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
