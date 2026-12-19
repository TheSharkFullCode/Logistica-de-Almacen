# 🍌 Cómo se crean y se colocan las imágenes · método de NEXUS
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

> Así lo hemos hecho Oscar y NEXUS con las 71 imágenes de Nano Banana (T-72). Ahora lo haces tú, igual y paso a paso.
> NEXUS te deja **dos scripts ya probados** en `antigravity/scripts/`: uno procesa y coloca las imágenes y el otro genera la galería de revisión.
> Este documento completa `00_ORDENES_NEXUS.md` (bloque D) y `docs/IMAGENES_NANO_BANANA.md` (estilo y lista de las 71).

---

## 🔁 1. El ciclo de una imagen (siempre igual)
```
1 LEER       → la sección del JSON, su pie y su 👀: qué tiene que enseñar
2 PROMPT     → estilo común (A, B, C o D) + asunto concreto
3 GENERAR    → Nano Banana Pro, en la proporción de la tabla 4
4 REVISAR    → sin texto, mismo estilo y enseña lo que dice el 👀. Si no → se repite el paso 3
5 GUARDAR    → nano-banana/<nombre-exacto>.png
6 PROCESAR   → node antigravity/scripts/procesar-imagenes.mjs <nombre>
7 COLOCAR    → solo si es nueva: se apunta en el JSON o en el componente (tabla 6)
8 COMPROBAR  → galeria.html + npm run check
```
Las imágenes se trabajan **por tandas de carpeta** (raíz, `t1-2/`, iconos…), no de una en una. Un commit por tanda (ver el reparto en `00_ORDENES_NEXUS.md`).

---

## 📁 2. Dónde va cada cosa
| Carpeta | Qué hay | ¿Va a git? |
|---|---|---|
| `nano-banana/` | **Crudos** tal como salen de Nano Banana (1024 px o más). Nunca se usan en la web. | ❌ No: se añade `nano-banana/` a `.gitignore`, porque pesan cientos de MB |
| `public/fotos/` | Las imágenes **finales** que usa la web | ✅ |
| `public/fotos/iconos/` | `ico-*.png`: iconos de tarjetas y dibujos | ✅ |
| `public/fotos/escenas/` | `esc-*.jpg`: escenas al lado del texto | ✅ |
| `public/fotos/ilu/` | Dibujos de las ilustraciones (`ilustraciones.json`) | ✅ |
| `public/fotos/t1-2/` y `t1-2/iconos/` | Imágenes del tema 1.2 | ✅ |
| `public/fotos/mat/` | Materiales del tutor | ✅ |
| `public/fotos/profesor/` 🆕 | `prof-*.png`: las 6 poses del profesor | ✅ |
| `public/fotos/temas/` 🆕 | `tema-*.png`: cabecera de cada tema | ✅ |
| `antigravity/originales/` | Copia de cada imagen **antes** de sustituirla (el script la hace sola) | ✅ |
| `antigravity/procesado.json` | Registro de lo procesado (lo escribe el script) | ✅ |

## 🏷️ 3. Nombres
- **Para sustituir una imagen:** el crudo se llama **igual que la imagen actual, sin extensión**. Ejemplo: `public/fotos/t1-2/rampa-corte-lateral.jpg` → crudo `nano-banana/rampa-corte-lateral.png`. El script encuentra solo la ruta y el formato.
- **Para una imagen nueva:** con prefijo, en minúsculas, sin tildes y con guiones: `ico-` icono · `esc-` escena · `prof-` profesor · `tema-` cabecera de tema.
- **Para recortar** conservando la parte de arriba o de abajo: `nombre__arriba.png` o `nombre__abajo.png` (por defecto se conserva el centro).
- Si **el mismo concepto** sale en varios sitios, se usa **el mismo archivo** (♻️ en `docs/IMAGENES_NANO_BANANA.md`). No se duplica.

---

## 🎨 4. Prompts: estilo común + asunto
Copia el estilo, pega el asunto detrás y genera en la proporción indicada.

| Estilo | Para | Generar en | Resultado tras el script |
|---|---|---|---|
| **A · Icono** | `ico-*`, `t1-2/iconos/*`, `ilu/*` | 1:1 | PNG transparente 256×256 (`ilu/` al ×2 o ×4 de su tamaño) |
| **B · Escena / foto** | `esc-*`, raíz, `t1-2/*.jpg`, `mat/*` | La proporción admitida más cercana **por encima** de la del original: 4:3, 3:2, 16:9 o 21:9 (o su vertical) | JPG con la proporción exacta del original, al doble de tamaño si se puede (máx. 1600 px de ancho) |
| **C · Profesor** | `prof-*` | 1:1 | PNG transparente 512×512 |
| **D · Cabecera de tema** | `tema-*` | 4:3 | PNG transparente 800×600 |

**A · ICONO**
```
Icono ilustrado en estilo isométrico 3D suave, tipo infografía de logística de almacén.
Un solo objeto o escena mínima, centrado, que ocupa el 70 % del lienzo.
Colores pastel limpios (azul, naranja, verde, gris claro), contornos finos gris oscuro y sombreado suave.
Fondo blanco puro y liso, sin suelo, sin sombra proyectada, sin marco y sin círculo detrás.
Sin texto, sin letras, sin números y sin logotipos. Formato cuadrado 1:1.
Asunto:
```

**B · ESCENA**
```
Ilustración isométrica 3D suave de almacén logístico, estilo infografía didáctica:
colores pastel limpios, suelo gris claro con zonas pintadas, operarios con chaleco naranja y casco,
contornos finos y luz suave. Vista isométrica desde arriba (unos 30°). Fondo blanco.
Sin texto, sin carteles con letras, sin logotipos ni marcas reales. Formato [PROPORCIÓN].
Deja aire alrededor del motivo principal: la imagen se recortará a [ANCHO×ALTO del original].
Asunto:
```

**C · PROFESOR** (primera pose; las demás, **editando esta misma imagen**)
```
Personaje ilustrado en estilo isométrico 3D suave, tipo infografía de logística.
Instructor de almacén amable, de unos 40 años, con chaleco naranja reflectante, casco blanco y una tablet en la mano.
Cuerpo entero, de pie, mirando al frente. Colores pastel limpios, contornos finos gris oscuro, sombreado suave.
Fondo blanco puro y liso, sin suelo, sin sombra proyectada. Sin texto ni logotipos. Formato cuadrado 1:1.
Pose:
```
Poses: `prof-saluda` saluda con la mano · `prof-explica` señala con la mano abierta a su derecha · `prof-piensa` mano en la barbilla · `prof-avisa` mano levantada en señal de stop · `prof-examen` señala una diana pequeña · `prof-celebra` pulgar arriba y sonrisa.
Edición: «**Mismo personaje, misma ropa, mismos colores y mismo encuadre; cambia solo la pose a: …**».

**D · CABECERA DE TEMA**
```
Ilustración isométrica 3D suave, tipo infografía de logística de almacén, que resume el tema de un curso.
Colores pastel con predominio de [COLOR DEL TEMA], contornos finos gris oscuro, luz suave.
Fondo blanco puro y liso, sin suelo, sin marco. Sin texto, sin letras ni logotipos. Formato 4:3.
Asunto:
```

### ✍️ Cómo se escribe un buen asunto
- **Sale del 👀 y de la sección**, no de la imaginación. Si el 👀 dice «la recepción a la izquierda y la expedición a la derecha», el asunto lo dice igual.
- **Un solo mensaje por imagen.** Si la sección compara dos cosas, son dos imágenes en pareja, no una mezclada.
- **Objetos concretos** del almacén: palé, transpaleta, carretilla contrapesada, estantería de palés, muelle con rampa niveladora, camión articulado, operario con chaleco.
- **Nada de texto dentro.** Las etiquetas las pone la web (pie, tarjetas, 👀). Si para entender el esquema hace falta texto, se usan **colores o números de forma** (círculos de color), y su significado se explica en el pie (S4).

### 🔗 Parejas, tríos y series
- **Pareja o trío** (aire libre/cubierto, convencional/automatizado/automático, suelo/estanterías, mañana/tarde): se genera la primera y las demás **editándola**: «misma nave, mismo encuadre, cambia solo…».
- **Serie de pasos** (`cadena-paso-1…6`, `acc-parte-1…5`, `recoleccion-1…3`, `viaje-*`): la misma nave y el mismo ángulo en todos los pasos. En cada paso **se resalta solo lo nuevo** (en color vivo) y lo anterior queda en pastel apagado.

### 🔍 Revisión del crudo (antes de guardarlo)
- [ ] No hay ni una letra, número o logotipo.
- [ ] Mismo estilo que el resto: isométrico, pastel y contorno fino.
- [ ] Enseña exactamente lo que dice su 👀 o su tarjeta.
- [ ] El motivo deja aire para recortar a la proporción final.
- [ ] Los operarios llevan chaleco y casco. Nada peligroso ni mal hecho, salvo que la sección trate de un error.

---

## ⚙️ 5. Los scripts de NEXUS
**Una vez:** `npm install -D sharp`. Es un cambio mínimo en `package.json`: apúntalo en `INVENTARIO.md`.

**Procesar:**
```bash
node antigravity/scripts/procesar-imagenes.mjs --prueba        # enseña qué haría, sin escribir
node antigravity/scripts/procesar-imagenes.mjs                 # procesa todo nano-banana/
node antigravity/scripts/procesar-imagenes.mjs ico-retrasos    # solo esa
```
Qué hace con cada crudo:
1. Busca la imagen actual con el mismo nombre en `public/fotos/` y la sustituye **en la misma ruta, con el mismo formato y la misma proporción**. Si es nueva, la carpeta la decide el prefijo.
2. Copia el original en `antigravity/originales/` (solo la primera vez: el original verdadero nunca se pisa).
3. Iconos, `ilu/`, profesor y temas: quita el fondo blanco que toca los bordes (**sin borrar los blancos de dentro**, como un casco o una caja), recorta, centra con margen y exporta PNG transparente con paleta.
4. Escenas y fotos: recorta a la proporción exacta y exporta JPG a calidad 82 (PNG si el original era PNG).
5. **Avisa con ⚠️** si pesa demasiado, si la proporción cambió o si el `ancho`/`alto` de algún JSON no cuadra con la imagen.
6. Apunta todo en `antigravity/procesado.json`.

**Galería:**
```bash
node antigravity/scripts/generar-galeria.mjs   # → abre antigravity/galeria.html con doble clic
```
Enseña todas las imágenes agrupadas por carpeta: el antes y el después lado a lado, los tamaños, los avisos, dónde se usa cada una y un botón de fondo oscuro. Oscar revisa ahí.

**Si sale ⚠️:**
| Aviso | Qué haces |
|---|---|
| pesa demasiado | Regenera con menos detalle o baja la calidad (cambio anotado en la bitácora) |
| proporción distinta | Algo ha ido mal: revisa el crudo y vuelve a procesar |
| `ancho`/`alto` no cuadra | Pon en ese JSON el `ancho` y el `alto` reales de la imagen nueva. **Es el único campo de los JSON que puedes cambiar sin OK** (es de maquetación, no contenido). Anótalo. |
| sin destino | El nombre no coincide con ninguna imagen ni lleva prefijo: renombra el crudo |

---

## 🧩 6. Cómo se coloca una imagen NUEVA en la web
Si solo sustituyes una imagen (mismo nombre), **no se toca ningún JSON**. Esto es solo para imágenes nuevas.

| Dónde sale | Campo | Ejemplo |
|---|---|---|
| Foto o escena de una sección | `fotos` del bloque | `{ "src": "/fotos/escenas/esc-x.jpg", "alt": "Qué se ve", "ancho": 1200, "alto": 900, "pie": "🧑‍🔧 Convencional" }` |
| Paso de un esquema | `foto` del item (el `enCorto` explica 👀 lo que se ve y 📚 la teoría) | `"foto": { "src": "/fotos/t1-2/acc-parte-2.jpg", … }` |
| Icono de una tarjeta | `icono` del item | `"icono": "/fotos/iconos/ico-retrasos.png"` |
| Fila de iconos | `iconos` del item | `[{ "src": "/fotos/iconos/ico-a.png", "alt": "…" }]` |
| Dibujo (rueda o diagrama) | `imagen` del nodo o del centro en `src/data/ilustraciones.json` | `"imagen": "/fotos/ilu/almacen-recibir.png"` |
| Profesor y cabeceras de tema | En el componente: `Profesor.tsx`, la cabecera del tema | `'/fotos/profesor/prof-saluda.png'` |

Opciones de `fotos`: `esquema: true` (imagen con texto, a todo el ancho y ampliable) · `pequena: true` (acompañamiento) · `credito` (si no es propia).

**Reglas de colocación:**
- Cada imagen va **en la sección cuya teoría explica**. Nunca suelta ni de adorno.
- En una sección, **el dibujo resumen va antes de las tarjetas**.
- `alt` describe lo que se ve («Nave muy alta con transelevadores»), nunca «imagen de…». En el profesor, `alt=""` porque es decorativo.
- `pie` corto, con emoji, de 1 a 4 palabras.
- Si una imagen rehecha ya no lleva texto dentro, su `esquema: true` puede sobrar. Eso es una propuesta para SUGERENCIAS, no se quita solo.
- El test `src/data/indice.test.ts` («toda imagen que usan los datos existe en public/») falla si una ruta no existe. **Nunca se toca ese test.**

---

## 🆘 7. Si Nano Banana no te deja generar
Si no puedes generar imágenes desde Antigravity, no te pares:
1. Escribe en `antigravity/PEDIDO_IMAGENES.md` **todas** las imágenes pendientes, de una vez: nombre exacto del crudo · estilo · proporción · prompt completo, listo para copiar.
2. Oscar las genera todas y las deja en `nano-banana/`.
3. Tú sigues desde el paso 6 del ciclo.

**Nada de tandas de 3 o 5:** Oscar quiere el pedido entero de una vez.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
