# 🛰️ Instrucciones para Antigravity
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

> Proyecto: web-curso **COML0045 · Organización del almacén** (React 19 + TypeScript + Vite 8 · Vitest).
> Punto de partida: **19-12-2026**, commit `de0211e · Navegación: apartados y secciones desplegables (🔒/🚧), tarjeta `, **148 tests en verde**.
> Trabajas a partir de **dos reglas**. Las dos son obligatorias.

---

## 🧱 Regla 1 · El proyecto ya está empezado: lo hecho se queda como está
- Todo lo que ya existe se queda como está: código, JSON del temario, estilos, imágenes, tests, `docs/` y commits.
- **Solo añades.** Nada de refactorizar, renombrar, reformatear, mover, borrar ni "mejorar" lo que ya funciona.
- Si algo nuevo te obliga a tocar un archivo que ya existía, haz el **cambio mínimo** y anótalo en la bitácora (Regla 2) con el motivo y el antes/después. Si dudas, pregunta a Oscar **antes**.
- 👨‍🏫 El **modo profesor** no se toca (abre toda la web para revisarla).
- `npm run check` tiene que seguir en verde. **Nunca** desactives, borres ni cambies un test para que pase.
- Las normas del proyecto siguen mandando: `AGENTS.md`, `docs/CEREBRO.md` (Reglas y Decisiones) y `docs/ESTANDAR_ACADEMIA.md` (cómo es cada apartado).

## 📒 Regla 2 · Documentar todo en una carpeta nueva: `antigravity/`
Créala en la raíz del proyecto. **No escribas en `docs/`**: esa carpeta es la documentación original y se queda como está.

| Archivo | Qué lleva | Cuándo |
|---|---|---|
| `antigravity/PUNTO_DE_PARTIDA.md` | Foto del proyecto **antes de que toques nada**: fecha, último commit, nº de tests, árbol de `src/` (sin `node_modules` ni `dist`), temas y apartados que ya hay, y lo que estaba pendiente. | Lo primero. Una sola vez. Después **no se modifica**. |
| `antigravity/BITACORA.md` | Una entrada por cada trabajo: fecha · qué pidió Oscar · qué hiciste · archivos nuevos · archivos existentes tocados (y por qué) · resultado de `npm run check` · commit. | Al terminar cada fase. |
| `antigravity/INVENTARIO.md` | Dos listas siempre al día: 🆕 **archivos nuevos** (para qué sirve cada uno) y ✏️ **archivos que ya existían y has modificado** (qué cambió). | Al terminar cada fase. |

Así se ve en todo momento **desde dónde partió** el proyecto y **todo lo nuevo** que se ha construido.

---

## ▶️ Cómo empezar (en este orden)
1. Lee `AGENTS.md`, `docs/CEREBRO.md` hasta «🎫 Tickets abiertos» y `docs/ESTANDAR_ACADEMIA.md`. **No leas el proyecto entero.**
2. Crea `antigravity/PUNTO_DE_PARTIDA.md`.
3. Explica a Oscar **en corto** lo que vas a hacer, y empieza.
4. Trabaja por fases: **una fase = un commit**, con `npm run check` en verde antes de cada commit. Los commits los haces tú; Oscar solo hace `git push`.

## 🎯 Lo que está pendiente
Temario del **tema 1.2, lecciones 2, 3 y 4**, siguiendo la receta de `docs/ESTANDAR_ACADEMIA.md` (punto 5):
1. Oscar pasa las capturas. Cada lección pasa a JSON (`src/data/modulo-1/tema-1-2/apartado-N.json`) con el **texto oficial tal cual**.
2. Cuando el tema esté completo, se clasifica en apartados y secciones y se le aplica el **estándar de la academia** entero: guía, misiones con pausa, puentes, 🎯 examen, conceptos con claves, chuleta y test. Las siglas van en `siglas.json`.

## 🙋 Normas de Oscar
- Respuestas cortas y al grano, con pasos de uno en uno. Los textos largos le agobian.
- Si hacen falta imágenes, pídeselas **todas de una vez** (las hace con Nano Banana y las deja en `nano-banana/`), con los prompts y el estilo de `docs/IMAGENES_NANO_BANANA.md`. Nada de tandas de 3 o 5.
- Todo el contenido sale del curso: no se inventa nada.
- Firma: solo **Oscar Rodríguez**.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
