# 🎨 Revisión de diseño · ojo de profesor (19-12-2026)
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

> Recorrido de las **15 misiones** de los 4 apartados en modo profesor (PC 1366 px), medidas una a una.
> Modelo: las **fichas de Docker** (un concepto por caja numerada y con su color, imagen al lado, filas «etiqueta → explicación», pasos con flechas y una caja final para llevarte).
> 👨‍🏫 **El modo profesor no se toca:** sigue abriendo toda la web.

## ✨ Qué es esto
La teoría y la capa del profesor funcionan (Oscar subió del 5 al 8). Lo que falla es la **forma**: todo va apilado hacia abajo, las imágenes encima del texto, cajas de texto muy anchas y cosas que se cuentan dos veces. Resultado: misiones de **4.000 a 9.700 px** de alto.

## 🔴 Los 7 fallos de diseño (de mayor a menor)

### D1 · Imagen encima y texto debajo → scroll interminable
- **Dónde:** tarjetas a toda la fila («horizontal»), por ejemplo:
  - Tema 1.1 · Apartado 1 · **Zonas físicas** (6 tarjetas): **4.530 px**
  - Tema 1.2 · Apartado 1 · **Muelles** (5 tarjetas): **4.127 px**
  - Tema 1.2 · Apartado 1 · **Picking**: **2.651 px**
- **Qué falla:** cada tarjeta lleva icono, título, imagen centrada de 340-500 px, pie de foto y texto debajo: unos 700 px por tarjeta.
- **Arreglo (ficha Docker):** imagen a la izquierda (40 %) con su pie debajo y texto a la derecha (60 %). Esquemas apaisados: imagen arriba, pero a todo el ancho de la tarjeta y bajos.
- **Archivos:** `TarjetasHorizontales.tsx` + `.module.css`, `Galeria.module.css`.
- **Meta:** Zonas 4.530 → unos 2.000 px · Muelles 4.127 → unos 2.000 px.

### D2 · Pasos con foto apilados de uno en uno
- **Dónde:**
  - Tema 1.1 · Apartado 1 · **Trazabilidad, paso a paso** (3 pasos): **3.267 px**
  - Tema 1.2 · Apartado 1 · **Esquema de accesos, parte por parte** (5 partes): **4.019 px**
  - **¿Cuántos muelles hacen falta?** (Mañana / Tarde): **2.190 px**
  - **Rampas en el muelle** (2 fotos): **2.477 px**
- **Qué falla:** cada paso es una caja con la imagen de 380 px centrada y los puntos debajo. Mañana y Tarde, que se comparan, van una debajo de otra.
- **Arreglo:** cada paso en fila (imagen pequeña a la izquierda, 👀 y 📚 a la derecha), con el número del paso grande y una flecha ↓ entre pasos (flujo de Docker). Dos pasos que se comparan (mañana/tarde, antes/después) van uno al lado del otro.
- **Archivos:** `Items.tsx` (pasos con foto), `Bloque.module.css`.

### D3 · Lo mismo dicho dos veces: dibujo en rueda + tarjetas iguales
- **Dónde:** el dibujo enseña 4-6 círculos y debajo vienen 4-6 tarjetas con los mismos títulos:
  - Tema 1.1 · Apartado 2 · **Consecuencias** (2.228 px), **Factores**, **Tipos de existencias**
  - Tema 1.1 · Apartado 3 · **Mercancía**, **Localización**, **Función** (1.987 px)
- **Arreglo:** una sola pieza. Las tarjetas toman el icono y el color de su círculo, y la rueda se queda en una cabecera pequeña («🏢 Función → 4 tipos»). Se mantiene solo la rueda cuando no hay tarjetas.
- **Archivos:** `Bloque.tsx`, `Items.tsx`, `ilustraciones/`.

### D4 · Rejillas cojas y cajas medio vacías
- **Dónde:**
  - **Función:** 4 tarjetas en 3 columnas, con 1 suelta debajo.
  - **Zonas de acceso:** 6 tarjetas con fotos solo en 3; unas casillas se quedan con el 38 % de su altura vacío.
  - **Pausa y ejemplo/ojo:** cajas al 28-42 % de relleno.
- **Arreglo:** columnas según el número (2 → 2 · 3 → 3 · 4 → 2×2 · 5-6 → 3) y nunca una suelta. Las tarjetas sin foto van juntas y las que tienen foto llevan la foto pequeña a un lado.
- **Archivos:** `Bloque.module.css` (`.tarjetas`), `lib/disposicionAuto.ts` (+ test).

### D5 · Líneas de texto demasiado largas
- **Dónde:** todo el texto de las secciones mide **774 px** de ancho, unos 100 caracteres por línea.
- **Qué falla:** a partir de unos 75 caracteres, el ojo pierde la línea siguiente.
- **Arreglo:** máximo unos 70 caracteres para «En corto», ejemplo, ojo y puente. Las cajas de color siguen a todo el ancho.
- **Archivos:** `styles/variables.css` (`--ancho-lectura`), `Texto.tsx` / `Seccion.module.css`.

### D6 · Ruido alrededor de las imágenes y cajas largas de texto seguido
- **Dónde:** bajo cada imagen va «🔍 Pulsa para verla en grande», y el pie 👀 sale en gris diminuto pegado al texto. Las tarjetas de picking tienen 15-20 líneas seguidas a la derecha.
- **Arreglo:**
  - Una lupa 🔍 en la esquina de la imagen, en vez de la frase.
  - El pie 👀 como pie de foto debajo de ella.
  - Las líneas con etiqueta («Cómo funciona:», «Ejemplo:», «Ventaja:», «Ideal para:») como **filas etiqueta → explicación**, como la tabla de comandos de Docker, o como mini-cajas en 2×2.
- **Archivos:** `Galeria.tsx`, `lib/lineaTarjeta.ts`, `TarjetasHorizontales.tsx`.

### D7 · Cabeceras y piezas fijas muy altas
- **Dónde:**
  - La cabecera azul del apartado ocupa unos 250 px con el título a 2 líneas.
  - Idea clave y concepto van uno debajo de otro, en cajas anchas aunque tengan una línea.
- **Arreglo:**
  - Cabecera compacta en tema, apartado y cierre.
  - Idea clave y concepto lado a lado cuando los dos son cortos.
  - Título de la sección con «Sección N de M».
- **Archivos:** `Hero.tsx` + `.module.css`, `Bloque.tsx`, `seccion/`.

## 📋 Navegación y orden (lo que pidió Oscar)
- **N1 · Apartados y secciones con clic.** En el Temario y en la portada de cada tema, cada tema se despliega en sus apartados, y cada apartado en sus secciones. Un clic lleva a la sección. Lo cerrado, con 🔒.
- **N2 · Lo que aún no existe.** El tema 1.2 tiene 1 de sus 4 lecciones. Se añade una tarjeta 🚧 «Más apartados en preparación», cerrada. El tema 1.3 y los módulos 2 y 3 ya salen 🔒.
- **N3 · Qué es cada cosa.**
  - Leyenda de colores en «Antes de empezar»: 💡 idea · 🔑 concepto · 🏭 ejemplo · ⚠️ ojo · ☕ pausa · 🎯 examen.
  - Un color propio por tema también en el Temario.
  - «Entrar →» en todo lo que se puede pulsar.
- **N4 · Detalles.**
  - El nombre del PDF de Materiales se sale de la tarjeta.
  - En el móvil, la cabecera ocupa 3 filas.

## 🛣️ Orden de trabajo (una fase = un commit)
1. **F1 · Imagen al lado** (D1 + D6): tarjetas a toda la fila y pie de foto.
2. **F2 · Pasos en fila y en pareja** (D2).
3. **F3 · Una sola pieza** (D3) y **rejillas sin cojos** (D4).
4. **F4 · Lectura** (D5 + D7): ancho de línea, cabecera compacta, idea y concepto lado a lado, «Sección N de M».
5. **F5 · Navegación** (N1-N4).
6. **Comprobar:** volver a medir las 15 misiones (antes → después), verlas en PC y en móvil, y pasar `npm run check`.

## 📏 Medidas de partida (alto de cada misión, px)
| Apartado | M1 | M2 | M3 | M4 | M5 |
|---|---|---|---|---|---|
| 1.1-1 | 5.869 | 7.777 | 4.202 | 5.452 | 5.672 |
| 1.1-2 | 5.204 | 4.561 | 4.078 | | |
| 1.1-3 | 5.047 | 4.282 | 5.686 | | |
| 1.2-1 | 8.560 | **9.672** | 3.805 | 5.675 | |

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
