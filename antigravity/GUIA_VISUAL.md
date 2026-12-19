# 🎨 Guía visual · Hoja de estilo de Nano Banana Pro (N-26)
> Toda imagen de `public/fotos/` (iconos, escenas, `ilu/`, `profesor/`, `temas/`, raíz, `t1-2/`, `mat/`) debe cumplir estas especificaciones exactas para que parezca dibujada por un único estudio.

---

## 1. Paleta oficial en hex (extraída de `src/styles/variables.css`)
| Uso | Color principal (trazo / acento) | Relleno pastel suave |
|---|---|---|
| **Azul logística** (estructura, cajas, estanterías) | `#1d4ed8` (`--ilu-azul`) | `#dbeafe` (`--ilu-azul-fondo`) |
| **Cian** (tecnología, flujo, datos) | `#0e7490` (`--ilu-cian`) | `#cffafe` (`--ilu-cian-fondo`) |
| **Verde** (éxito, stock correcto, expedición) | `#15803d` (`--ilu-verde`) | `#dcfce7` (`--ilu-verde-fondo`) |
| **Ámbar** (pausas, luz cálida, cartón) | `#b45309` (`--ilu-ambar`) | `#fef3c7` (`--ilu-ambar-fondo`) |
| **Naranja** (chalecos, carretillas, aviso) | `#c2410c` (`--ilu-naranja`) | `#ffedd5` (`--ilu-naranja-fondo`) |
| **Rojo** (examen, alerta, frenos) | `#b91c1c` (`--ilu-rojo`) | `#fee2e2` (`--ilu-rojo-fondo`) |
| **Morado** (conceptos, SGA, trazabilidad) | `#6d28d9` (`--ilu-morado`) | `#ede9fe` (`--ilu-morado-fondo`) |
| **Neutros** (nave, suelo, contornos) | Contorno `#374151` | Suelo `#f3f4f6` · Paredes `#e5e7eb` · Blanco `#ffffff` |

---

## 2. Geometría, ángulo y trazos
- **Vista:** Isométrica suave desde arriba a **30°** (salvo vistas cenitales explícitas como `esc-trafico-antihorario` o `acc-parte-*`, que mantienen isometría ligera de planta).
- **Contornos:** Finos y limpios en gris oscuro `#374151` (nunca negro puro `#000000` grueso).
- **Sombreado:** Suave y difuso, sin sombras duras ni texturas fotorrealistas.
- **Cero texto:** Prohibido incluir letras, números, códigos legibles, marcas comerciales o carteles escritos dentro de la imagen.

---

## 3. Estándar fijo de personajes y objetos
- **Operario / Profesor:** Chaleco naranja reflectante (`#c2410c` / `#ffedd5`), **casco blanco** (o amarillo solo si la escena pide distinguir seguridad de obra, pero el profesor siempre casco blanco), pantalón gris/azul oscuro y tablet en la mano cuando revisa o guía.
- **Camión articulado:** Cabina blanca/azul pastel (`#dbeafe`), remolque limpio gris claro/blanco sin logotipos, ruedas gris oscuro.
- **Palé europeo:** Madera tono ámbar pastel (`#fef3c7` con vetas sutiles `#b45309`), cargado con cajas de cartón uniformes o retractilado limpio.
- **Carretilla elevadora / transpaleta:** Cuerpo naranja pastel (`#c2410c`) con mástil gris `#374151` y luz/baliza ámbar.
- **Estanterías metálicas:** Bastidores azul `#1d4ed8` y largueros naranja `#c2410c` (estándar clásico de almacén, limpio y legible).

---

## 4. Formatos de salida (script `procesar-imagenes.mjs`)
- **Iconos (`iconos/`, `t1-2/iconos/`, `ilu/`):** PNG con fondo **transparente**, 256×256 px (`ilu/` al ×2 de su tamaño), < 40 KB.
- **Profesor (`profesor/`):** PNG con fondo **transparente**, 512×512 px, < 80 KB.
- **Cabeceras de tema (`temas/`):** PNG con fondo **transparente**, 800×600 px.
- **Escenas y fotos (`escenas/`, raíz, `t1-2/`, `mat/`):** JPG calidad 82, proporción exacta del original (escenas a 1200×900 px), < 180–200 KB. En modo oscuro llevan marco `--color-superficie-alta` con `--radio-md` para no parecer pegotes blancos.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
