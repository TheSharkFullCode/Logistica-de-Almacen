# 🛣️ Hoja de ruta · Módulos 2 y 3

<p align="center">🚀   🎓   📦   🚚   🏆   ✨</p>

Un commit por fase. El módulo 1 no cambia.

| Fase | Qué | Estado |
|---|---|---|
| 1 | 🎨 **Aula nueva:** pantalla despejada, ambiente por módulo y piezas nuevas | ✅ |
| 2 | 🚚 **Tema 2.1** montado (16 secciones, 5 pausas, 19 preguntas de test) | ✅ |
| 3 | 📦 **Tema 2.2** (24 secciones, 6 pausas, 22 preguntas de test, 11 lotes de imágenes) | ✅ |
| 4 | 📊 **Tema 3.1** (30 secciones, 5 pausas, 31 preguntas de test, 12 lotes de imágenes) | ✅ |
| 5 | 🧑‍🤝‍🧑 **Tema 3.2** (20 secciones, 4 pausas, 17 preguntas de test, 8 lotes de imágenes) | ✅ |
| 6 | 🦺 **Tema 3.3** (17 secciones, 3 pausas, 22 preguntas de test, 11 lotes de imágenes) | ✅ |
| 7 | 🖼️ Imágenes en su carpeta: 2.1 a 3.3 (`PROMPTS_NANO_BANANA_TEMA_*.md`) y 1.3 (`INFORME_GEMINI_TEMA_1_3.md`) | ⬜ |
| 8 | 🎯 La etiqueta de la chuleta del módulo 1 dice de qué test viene | ⬜ |

## 🍳 Receta de cada tema nuevo
1. Leer las páginas del PDF y escribir el tema con palabras propias, con la página en `paginas` (el PDF no permite copiar el texto).
2. `tema.json` + `apartado-N.json` en `src/data/modulo-N/tema-N-N/`: cada sección lleva `ideaClave`, `enCorto`, `ejemplo`, `ojo` (se ve como 📌 Consejo) y `rapida`. Una `pausa` cada 2-4 secciones.
3. Alternar formas: `tarjetas`, `pasos` y `disposicion: "desplegable"`. Dos secciones seguidas no llevan la misma.
4. Cada concepto con su `escena`: se describe en un md en lotes de 5 y aparece sola al guardar el archivo.
5. Registrar en `indice.ts` y `curso.json`; glosario, siglas y mapa. `npm run check`.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
