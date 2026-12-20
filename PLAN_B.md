# 🅱️ Plan B · trabajar como un equipo de verdad
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

> Documento para **Oscar y NEXUS**. Antigravity **no lo aplica** hasta que Oscar diga «activamos el plan B».
> Mientras tanto, sigue el experimento (plan A: los 10 commits con guardián).

---

## 🔍 1. Qué está fallando en la forma de trabajar
| # | Fallo | De quién | Qué ha costado |
|---|---|---|---|
| F1 | **Se resolvió un problema que no era.** Lo que falla es la **resolución**: Nano Banana entregaba en tandas y, cuando se le pidieron todas a la vez, las dio en pequeño. Eso se convirtió en «rehacer las 147». | NEXUS: no lo medí antes de diseñar la solución y seguí la orden «todas» sin decir lo que costaba | Trabajo de sobra para Gemini y para Oscar |
| F2 | **No hay una medida objetiva de «se ve bien».** Se revisan md y prompts, no la web. | NEXUS: di cosas por buenas sin mirar la nitidez a tamaño real | «Está perfecto», y en la web se ve borroso |
| F3 | **Demasiados documentos:** 7 de NEXUS y 5 de Gemini. Cuesta más leer y escribir que hacer. | Los dos | Saturación, contradicciones y errores |
| F4 | **Oscar hace de cartero:** copia y pega entre NEXUS y Gemini, y descarga las imágenes una a una. | El método | Cansancio |
| F5 | **Revisión en el sitio equivocado:** 10 paradas leyendo texto en vez de 2-3 mirando la web. | El método | Tiempo de Oscar |
| F6 | **NEXUS obedece en vez de asesorar.** | NEXUS | Oscar se estrella solo |

## 📏 2. El problema real de las imágenes, con números
Una imagen se ve nítida si mide **por lo menos el doble** de lo que ocupa en pantalla (los portátiles y móviles tienen 1,5-3 píxeles por punto).

| Carpeta | Ancho real hoy | Se muestra a (aprox.) | ¿Nítida? |
|---|---|---|---|
| `iconos/` (62) | 256 px | 64-96 px | ✅ Sí: ya cumplen |
| `escenas/` (9) | 465-548 px (los JSON dicen 1200) | ~400 px | ❌ No |
| `ilu/` (5) | 84-128 px | ~80-110 px | ❌ No |
| `t1-2/iconos/` (8) | 112-140 px | ~64-88 px | 🟡 Justo |
| Raíz (30) | 240-1156 px (mediana 460) | 288-770 px | ❌ La mayoría no |
| `t1-2/` (29) | 311-1650 px (mediana 634) | 288-770 px | 🟡 Mitad y mitad |
| `mat/` (4) | 310-391 px | ~288-400 px | ❌ No |

👉 **Hay que arreglar unas 50-70 imágenes, no 147.** Los 62 iconos ya están bien de tamaño.

## 🛠️ 3. El plan B, en 5 pasos
1. **📏 Medir (NEXUS, 5 min):** con el modo profesor activado, en cada página se pega en la consola del navegador (F12) esto, que saca la lista de imágenes borrosas:
   ```js
   console.table([...document.images].filter(i => i.clientWidth).map(i => ({ imagen: i.src.split('/fotos/')[1], real: i.naturalWidth, mostrada: i.clientWidth, necesita: i.clientWidth * 2 })).filter(x => x.real < x.necesita))
   ```
   Resultado: **la lista corta** de imágenes que fallan, con su tamaño necesario.
2. **♻️ Arreglar de la forma más barata primero:**
   - a) Si existe el original grande de Nano Banana, **se vuelve a procesar sin reducirlo**.
   - b) Si no existe, **se regenera esa misma imagen, una por petición, a la máxima resolución**, con el prompt que ya funcionó. **Antigravity la guarda directamente en `nano-banana/`**: Oscar no descarga nada.
   - c) Solo si lo que **enseña** está mal, se cambia el prompt.
3. **⚙️ Procesar:** `procesar-imagenes.mjs` (ya hecho), con una regla nueva: **nunca por debajo del doble del tamaño mostrado**.
4. **✅ Comprobar con números:** se repite la medida del paso 1 → **lista vacía**. Además, el guardián de imágenes y la galería.
5. **👀 Una sola revisión de Oscar:** `galeria.html` + 2-3 páginas en el móvil. OK → commit.

Después de las imágenes, el diseño (profesor, colores por tema, distribución) va **en un solo bloque**, con una revisión.

## 🤝 4. Cómo trabajamos como equipo
| Quién | Hace | No hace |
|---|---|---|
| **Oscar** 👑 | Decide gustos y prioridades, da el OK y revisa la web | De cartero, ni descargar imágenes una a una |
| **NEXUS** 🧠 | Conoce el código: mide, especifica, escribe los scripts, revisa con números y **asesora: dice el coste y la alternativa antes de obedecer** | Aprobar sin medir |
| **Gemini** 🎨 | Genera las imágenes y las guarda en su carpeta, aplica el diseño y comprueba en el navegador | Planificar dos veces ni rellenar documentos de sobra |

**📬 Buzón en el proyecto** (así nos hablamos sin que Oscar copie y pegue):
- `equipo/PARA_GEMINI.md` → lo escribe NEXUS: el encargo, corto.
- `equipo/PARA_NEXUS.md` → lo escribe Gemini: qué hizo y qué duda tiene.
- Oscar solo dice: **«Gemini, lee tu buzón»** o **«Nexus, revisa el buzón»**.

**📄 Un solo documento por encargo**, de una página: objetivo · reglas · cómo se mide «terminado» · dónde está todo.

## 🚦 5. Cuándo se corta el experimento y entra el plan B
Basta con **uno** de estos:
- Dos entregas seguidas rechazadas en la misma fase.
- Un commit de imágenes que no pasa la medida del paso 1.
- Oscar se cansa: **lo decide él, sin justificarlo.**

**Lo que se aprovecha del plan A:** originales guardados, scripts, guardián, galería e inventario (los prompts que ya están bien).

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
