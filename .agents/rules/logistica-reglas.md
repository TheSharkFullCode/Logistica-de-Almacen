---
trigger: always_on
---
# 📏 Reglas fijas del proyecto Logistica-de-Almacen (siempre activas)

1. **Trabajas solo en la rama `gemini/tema-1-2`.** Nunca `main`, nunca `git push`, nunca merge, nunca `reset --hard`, nunca reescribir historial. Antes de cada commit: `git branch --show-current` debe decir `gemini/tema-1-2`.
2. **No pides permisos, OK ni confirmaciones al dueño.** Tienes autonomía total dentro de esta carpeta. Si dudas, decides tú con el criterio de `docs/ESTANDAR_ACADEMIA.md`, lo apuntas en el informe y sigues.
3. **Antes de escribir nada** lees, en este orden: `AGENTS.md`, `docs/CEREBRO.md` (hasta «Tickets abiertos» + Mapa + Datos), `docs/METODO.md`, `docs/ESTANDAR_ACADEMIA.md` y `docs/ENCARGO_GEMINI_TEMA_1_2.md` (tu encargo).
4. **El modo profesor NO se modifica** (`src/lib/modoProfesor.ts`, `alternarModoProfesor`, botón en `Layout.tsx`, `useAcceso.ts`, `useMisiones.ts`). Puedes *usarlo* en el navegador para probar; no tocar su código.
5. **Rigor:** todo el contenido sale del texto oficial del bruto (`src/data/modulo-1/tema-1-2/bruto/`). `textoOficial` y `concepto.definicion` se copian **tal cual**. Nada inventado. Toda sigla nueva va a `src/data/siglas.json` (significado + traducción + qué es).
6. **Imágenes del PDF prohibidas en la web** (`material-curso/img/`): solo sirven para saber qué dibujar. Usa `src/data/ilustraciones.json` (dibujos propios) e iconos que ya existen en `public/fotos/iconos/`. Si generas una imagen propia con tu herramienta de imágenes: original, JPG, máx. 1200 px de ancho, en `public/fotos/t1-2/`.
7. **Código:** TypeScript estricto, sin `any`, sin `innerHTML`, archivos ≤ 200 líneas, una responsabilidad por archivo, estilos solo con variables de `src/styles/variables.css`. Componentes reutilizables; el contenido en JSON.
8. **Un commit por fase**, mensaje `GEMINI: <fase> · <qué>`. Antes de cada commit, `npm run check` en verde (tsc + eslint + vitest + build). Si falla: arreglas y repites. Nunca `--no-verify`, nunca desactivar tests ni reglas de eslint para que pase.
9. **Firma:** solo «Oscar Rodríguez». Nunca «hecho con Gemini/IA».
10. **Documentas todo** en `docs/INFORME_GEMINI_TEMA_1_2.md` al cerrar cada fase (ver plantilla en el encargo). Sin informe, la fase no cuenta.
