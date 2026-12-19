// Procesa las imágenes generadas con Nano Banana (carpeta nano-banana/) y las coloca en public/fotos/.
// Uso (desde la raíz del proyecto):
//   node antigravity/scripts/procesar-imagenes.mjs            → procesa todo nano-banana/
//   node antigravity/scripts/procesar-imagenes.mjs ico-retrasos esc-almacen-cubierto   → solo esas
//   node antigravity/scripts/procesar-imagenes.mjs --prueba   → no escribe nada, solo enseña qué haría
// Opciones por imagen (en el nombre del archivo crudo, antes de la extensión):
//   nombre__arriba.png / nombre__abajo.png → al recortar, conserva la parte de arriba / abajo (por defecto, el centro)
// Qué hace:
//   1. Busca en public/fotos/ un archivo con el mismo nombre (sin mirar la extensión). Si existe, lo sustituye
//      en la misma ruta, con el mismo formato y la misma proporción. Si no existe, decide la carpeta por el prefijo.
//   2. Antes de sustituir, guarda el original en antigravity/originales/ (solo la primera vez).
//   3. Iconos, profesor y cabeceras de tema: quita el fondo blanco, recorta, centra con margen y exporta PNG transparente.
//      Escenas y fotos: recorta a la proporción exacta y exporta JPG (o PNG si el original era PNG).
//   4. Avisa si la proporción no cuadra con «ancho»/«alto» de los JSON de src/data/.
//   5. Apunta lo hecho en antigravity/procesado.json (lo usa generar-galeria.mjs).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const RAIZ = process.cwd();
const CRUDOS = path.join(RAIZ, 'nano-banana');
const FOTOS = path.join(RAIZ, 'public', 'fotos');
const ORIGINALES = path.join(RAIZ, 'antigravity', 'originales');
const REGISTRO = path.join(RAIZ, 'antigravity', 'procesado.json');
const DATOS = path.join(RAIZ, 'src', 'data');

const args = process.argv.slice(2);
const PRUEBA = args.includes('--prueba');
const SOLO = args.filter((a) => !a.startsWith('--'));

// 📐 Reglas por tipo (NO cambiar sin anotarlo en la bitácora)
const TIPOS = {
  icono: { carpeta: 'iconos', ext: '.png', lado: 256, margen: 0.08, maxKB: 40 },
  profesor: { carpeta: 'profesor', ext: '.png', lado: 512, margen: 0.04, maxKB: 80 },
  tema: { carpeta: 'temas', ext: '.png', ancho: 800, alto: 600, margen: 0.04, maxKB: 160 },
  escena: { carpeta: 'escenas', ext: '.jpg', ancho: 1200, alto: 900, maxKB: 180 },
  foto: { maxKB: 200, anchoMax: 1600 },
};

function listar(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? listar(p) : [p];
  });
}

const sinExt = (p) => path.basename(p, path.extname(p));
const existentes = listar(FOTOS);

function destinoDe(nombre) {
  const actual = existentes.find((p) => sinExt(p) === nombre);
  const transparente = (p) => /^(ico-|prof-|tema-)/.test(nombre) || p.includes(`${path.sep}iconos${path.sep}`) || p.includes(`${path.sep}ilu${path.sep}`);
  if (actual) {
    const ext = path.extname(actual).toLowerCase();
    if (nombre.startsWith('esc-')) return { ruta: actual, tipo: 'escena' };
    if (nombre.startsWith('ico-')) return { ruta: actual, tipo: 'icono' };
    if (transparente(actual) && ext === '.png') return { ruta: actual, tipo: 'transparente' };
    return { ruta: actual, tipo: 'foto' };
  }
  const prefijos = { 'ico-': 'icono', 'prof-': 'profesor', 'tema-': 'tema', 'esc-': 'escena' };
  const pref = Object.keys(prefijos).find((p) => nombre.startsWith(p));
  if (!pref) return null;
  const t = TIPOS[prefijos[pref]];
  return { ruta: path.join(FOTOS, t.carpeta, nombre + t.ext), tipo: prefijos[pref], nueva: true };
}

// 🧽 Quita el fondo blanco que toca los bordes (relleno desde fuera), sin borrar los blancos de dentro (cascos, cajas…)
async function quitarFondo(entrada) {
  const { data, info } = await sharp(entrada).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const blanco = (i) => data[i] > 236 && data[i + 1] > 236 && data[i + 2] > 236;
  const fuera = new Uint8Array(w * h);
  const cola = [];
  for (let x = 0; x < w; x++) cola.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) cola.push(y * w, y * w + w - 1);
  while (cola.length) {
    const p = cola.pop();
    if (fuera[p] || !blanco(p * 4)) continue;
    fuera[p] = 1;
    const x = p % w, y = (p / w) | 0;
    if (x > 0) cola.push(p - 1);
    if (x < w - 1) cola.push(p + 1);
    if (y > 0) cola.push(p - w);
    if (y < h - 1) cola.push(p + w);
  }
  for (let p = 0; p < w * h; p++) {
    if (fuera[p]) { data[p * 4 + 3] = 0; continue; }
    // borde suave: píxeles claros pegados al fondo quedan semitransparentes
    const x = p % w, y = (p / w) | 0;
    const vecino = (x > 0 && fuera[p - 1]) || (x < w - 1 && fuera[p + 1]) || (y > 0 && fuera[p - w]) || (y < h - 1 && fuera[p + w]);
    if (vecino) {
      const luz = (data[p * 4] + data[p * 4 + 1] + data[p * 4 + 2]) / 3;
      if (luz > 200) data[p * 4 + 3] = Math.round(255 * (255 - luz) / 55);
    }
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

async function transparenteA(entrada, ancho, alto, margen) {
  const limpio = await quitarFondo(entrada);
  const recortado = await sharp(limpio).trim({ threshold: 1 }).toBuffer();
  const interiorW = Math.round(ancho * (1 - 2 * margen));
  const interiorH = Math.round(alto * (1 - 2 * margen));
  const ajustado = await sharp(recortado).resize(interiorW, interiorH, { fit: 'inside', kernel: 'lanczos3' }).toBuffer();
  return sharp({ create: { width: ancho, height: alto, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: ajustado, gravity: 'center' }])
    .png({ palette: true, quality: 90, compressionLevel: 9 })
    .toBuffer();
}

async function recortarA(entrada, ancho, alto, ext, posicion) {
  let s = sharp(entrada).resize(ancho, alto, { fit: 'cover', position: posicion, kernel: 'lanczos3' });
  s = ext === '.png' ? s.png({ compressionLevel: 9 }) : s.flatten({ background: '#ffffff' }).jpeg({ quality: 82, mozjpeg: true });
  return s.toBuffer();
}

function proporcionesEnJson(rutaPublica) {
  const avisos = [];
  for (const f of listar(DATOS).filter((p) => p.endsWith('.json'))) {
    const texto = fs.readFileSync(f, 'utf8');
    const re = new RegExp(`"src":\\s*"${rutaPublica.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^}]*?"ancho":\\s*(\\d+)[^}]*?"alto":\\s*(\\d+)`, 'g');
    for (const m of texto.matchAll(re)) avisos.push({ archivo: path.relative(RAIZ, f), ancho: +m[1], alto: +m[2] });
  }
  return avisos;
}

const registro = fs.existsSync(REGISTRO) ? JSON.parse(fs.readFileSync(REGISTRO, 'utf8')) : {};
let crudos = listar(CRUDOS).filter((p) => /\.(png|jpe?g|webp)$/i.test(p));
if (SOLO.length) crudos = crudos.filter((p) => SOLO.includes(sinExt(p).split('__')[0]));
if (!crudos.length) { console.log('No hay imágenes en nano-banana/ (o no coinciden con los nombres pedidos).'); process.exit(0); }

let errores = 0;
for (const crudo of crudos) {
  const [nombre, opcion] = sinExt(crudo).split('__');
  const posicion = opcion === 'arriba' ? 'north' : opcion === 'abajo' ? 'south' : 'centre';
  const destino = destinoDe(nombre);
  if (!destino) { console.log(`❌ ${nombre}: no existe en public/fotos/ y su prefijo no dice dónde va (ico-, esc-, prof-, tema-).`); errores++; continue; }
  const rel = path.relative(FOTOS, destino.ruta);
  const ext = path.extname(destino.ruta).toLowerCase();
  let antes = null;
  if (!destino.nueva) {
    const m = await sharp(destino.ruta).metadata();
    antes = { ancho: m.width, alto: m.height, kb: Math.round(fs.statSync(destino.ruta).size / 1024) };
  }
  let buffer;
  const t = TIPOS[destino.tipo];
  if (destino.tipo === 'icono') buffer = await transparenteA(crudo, t.lado, t.lado, t.margen);
  else if (destino.tipo === 'profesor') buffer = await transparenteA(crudo, t.lado, t.lado, t.margen);
  else if (destino.tipo === 'tema') buffer = await transparenteA(crudo, t.ancho, t.alto, t.margen);
  else if (destino.tipo === 'transparente') {
    const factor = Math.max(antes.ancho, antes.alto) < 256 ? 4 : 2; // dibujos pequeños ×4, el resto ×2 (nitidez en pantallas retina)
    buffer = await transparenteA(crudo, antes.ancho * factor, antes.alto * factor, 0.04);
  } else if (destino.tipo === 'escena') buffer = await recortarA(crudo, t.ancho, t.alto, ext, posicion);
  else {
    const m = await sharp(crudo).metadata();
    const factor = Math.min(2, TIPOS.foto.anchoMax / antes.ancho, m.width / antes.ancho, m.height / antes.alto);
    const f = Math.max(1, factor);
    buffer = await recortarA(crudo, Math.round(antes.ancho * f), Math.round(antes.alto * f), ext, posicion);
  }
  const despues = await sharp(buffer).metadata();
  const kb = Math.round(buffer.length / 1024);
  const limite = (t ?? TIPOS.foto).maxKB ?? TIPOS.foto.maxKB;
  const avisos = [];
  if (kb > limite) avisos.push(`pesa ${kb} KB (máx. ${limite})`);
  if (antes && Math.abs(antes.ancho / antes.alto - despues.width / despues.height) > 0.01) avisos.push('proporción distinta a la original');
  for (const j of proporcionesEnJson('/fotos/' + rel.split(path.sep).join('/'))) {
    if (Math.abs(j.ancho / j.alto - despues.width / despues.height) > 0.01) avisos.push(`ancho/alto de ${j.archivo} (${j.ancho}×${j.alto}) no cuadra`);
  }
  console.log(`${avisos.length ? '⚠️ ' : '✅'} ${rel}  ${antes ? `${antes.ancho}×${antes.alto} (${antes.kb} KB)` : 'nueva'} → ${despues.width}×${despues.height} (${kb} KB)${avisos.length ? '  · ' + avisos.join(' · ') : ''}`);
  if (PRUEBA) continue;
  if (!destino.nueva) {
    const copia = path.join(ORIGINALES, rel);
    if (!fs.existsSync(copia)) { fs.mkdirSync(path.dirname(copia), { recursive: true }); fs.copyFileSync(destino.ruta, copia); }
  }
  fs.mkdirSync(path.dirname(destino.ruta), { recursive: true });
  fs.writeFileSync(destino.ruta, buffer);
  registro[rel.split(path.sep).join('/')] = { crudo: path.relative(RAIZ, crudo).split(path.sep).join('/'), antes, despues: { ancho: despues.width, alto: despues.height, kb }, avisos, fecha: new Date().toISOString().slice(0, 10) };
}
if (!PRUEBA) fs.writeFileSync(REGISTRO, JSON.stringify(registro, null, 2));
console.log(errores ? `\n${errores} imagen(es) sin destino.` : '\nListo.');
