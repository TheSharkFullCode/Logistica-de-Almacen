// 🛡️ Guardián de NEXUS: comprueba que el trabajo de Antigravity cumple las reglas. No se puede saltar.
// Uso (desde la raíz del proyecto):
//   node antigravity/scripts/verificar.mjs inventario   → INVENTARIO_IMAGENES.md completo y sin atajos
//   node antigravity/scripts/verificar.mjs reglas       → nada prohibido tocado (docs, modo profesor, tests, textos oficiales…)
//   node antigravity/scripts/verificar.mjs imagenes     → imágenes rehechas: proporción, peso, transparencia, copia del original
//   node antigravity/scripts/verificar.mjs todo         → las tres
//   añade --final para exigir además que no quede NINGUNA imagen pendiente (commit 10)
// Sale con código 1 si hay un solo error. La salida se pega entera en BITACORA.md.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';

const BASE = 'nexus-base'; // etiqueta git que pone NEXUS: punto de partida de Antigravity (no se mueve)
const RAIZ = process.cwd();
const FOTOS = path.join(RAIZ, 'public', 'fotos');
const ORIGINALES = path.join(RAIZ, 'antigravity', 'originales');
const args = process.argv.slice(2);
const modo = args.find((a) => !a.startsWith('--')) ?? 'todo';
const FINAL = args.includes('--final');
const errores = [];
const avisos = [];
const err = (zona, msg) => errores.push(`❌ [${zona}] ${msg}`);
const av = (zona, msg) => avisos.push(`⚠️ [${zona}] ${msg}`);

const listar = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? listar(path.join(dir, e.name)) : [path.join(dir, e.name)])) : []);
const rel = (p, desde = FOTOS) => path.relative(desde, p).split(path.sep).join('/');
const sh = (c) => execSync(c, { cwd: RAIZ, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const sinTildes = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const VACIAS = new Set('misma mismo serie resaltando color vivo resto pastel apagado encuadre imagen vista donde sobre entre desde hacia mientras otro otra otros otras todos todas cada cuando tiene tienen sus esta este estos estas pero como para porque segun'.split(' '));
const palabras = (t) => new Set((sinTildes(t).match(/[a-z]{5,}/g) ?? []).filter((w) => !VACIAS.has(w)).map((w) => w.slice(0, 6)));
const cobertura = (de, en) => { const a = palabras(de); if (!a.size) return 1; const b = palabras(en); return [...a].filter((w) => b.has(w)).length / a.size; };
const md5 = (p) => crypto.createHash('md5').update(fs.readFileSync(p)).digest('hex');

// Las 5 imágenes sin uso (S3: se conservan y NO se rehacen). Ninguna más.
const SIN_USO = new Set(['operario-escalera.jpg', 't1-2/clasificacion-pareja.jpg', 't1-2/infra-productividad-seguridad.jpg', 't1-2/muelles-factores.jpg', 't1-2/rampa-claves-seguridad.jpg']);
const NUEVAS = ['profesor/prof-saluda.png', 'profesor/prof-explica.png', 'profesor/prof-piensa.png', 'profesor/prof-avisa.png', 'profesor/prof-examen.png', 'profesor/prof-celebra.png', 'temas/tema-t1-1.png', 'temas/tema-t1-2.png', 'temas/tema-t1-3.png'];
const DE_NANO_BANANA = (r) => r.startsWith('iconos/') || r.startsWith('escenas/'); // las 71 de Oscar (N-29)
const TRANSPARENTE = (r) => /^(iconos|ilu|profesor|temas|t1-2\/iconos)\//.test(r);

function imagenesActuales() {
  return listar(FOTOS).filter((p) => /\.(png|jpe?g|webp|svg)$/i.test(p)).map((p) => rel(p));
}
function imagenesUsadas() {
  const textos = listar(path.join(RAIZ, 'src')).filter((p) => /\.(json|tsx?|css)$/.test(p)).map((p) => fs.readFileSync(p, 'utf8')).join('\n');
  return new Set([...textos.matchAll(/\/fotos\/([A-Za-z0-9_./-]+\.(?:png|jpe?g|webp|svg))/g)].map((m) => m[1]));
}

// ───────────────────────── 1. INVENTARIO ─────────────────────────
function verificarInventario() {
  const Z = 'inventario';
  const archivo = path.join(RAIZ, 'antigravity', 'INVENTARIO_IMAGENES.md');
  if (!fs.existsSync(archivo)) return err(Z, 'No existe antigravity/INVENTARIO_IMAGENES.md');
  const lineas = fs.readFileSync(archivo, 'utf8').split('\n').filter((l) => /^\|\s*\d+\s*\|/.test(l));
  const filas = new Map();
  const prompts = new Map();
  for (const l of lineas) {
    const c = l.split('|').slice(1, -1).map((x) => x.trim());
    const ruta = c[1].replace(/`/g, '').replace(/^fotos\//, '');
    if (filas.has(ruta)) err(Z, `${ruta}: aparece dos veces`);
    filas.set(ruta, c);
  }
  const usadas = imagenesUsadas();
  const repeticiones = new Map();
  for (const c of filas.values()) if (c[6]) repeticiones.set(c[6], (repeticiones.get(c[6]) ?? 0) + 1);
  const vacio = (s) => !s || /^[—–-]+$/.test(s) || /pendiente|por definir|tbd|heredado/i.test(s);
  for (const r of imagenesActuales()) {
    const c = filas.get(r);
    if (!c) { err(Z, `${r}: no tiene fila en el inventario`); continue; }
    if (c.length < 10) { err(Z, `${r}: faltan columnas (hay ${c.length}, se esperan 10)`); continue; }
    const [, , , donde, , ensena, problema, gen, accion, prompt] = c;
    if (SIN_USO.has(r)) {
      if (!/S3/.test(accion)) err(Z, `${r}: es una de las 5 sin uso → su acción debe ser «S3 · mantener sin rehacer»`);
      if (usadas.has(r)) err(Z, `${r}: figura como sin uso pero SÍ se usa en src/`);
      continue;
    }
    if (/S3|sin rehacer/i.test(accion)) err(Z, `${r}: marcada S3/sin rehacer, pero S3 solo vale para las 5 sin uso. Se rehace.`);
    if (!/rehacer/i.test(accion)) err(Z, `${r}: la acción debe empezar por «Rehacer»`);
    if (!usadas.has(r)) av(Z, `${r}: no la encuentro usada en src/ (si no se usa, dilo en SUGERENCIAS)`);
    if (vacio(donde) || !/\.(json|tsx)|apartado|tema|material|ilustraciones/i.test(donde)) err(Z, `${r}: «Dónde se usa» vacío o sin archivo/sección real («${donde.slice(0, 40)}»)`);
    if (vacio(ensena) || ensena.length < 15) err(Z, `${r}: «Qué debe enseñar» vacío o demasiado corto`);
    else if (/representaci[oó]n visual|ilustraci[oó]n did[aá]ctica|correspondiente a|\.(png|jpe?g)/i.test(ensena)) err(Z, `${r}: «Qué debe enseñar» es una plantilla («${ensena.slice(0, 50)}»). Di QUÉ se ve: objetos, personas y qué pasa`);
    if (vacio(problema) || problema.length < 20) err(Z, `${r}: «Problema concreto» vacío o genérico`);
    else if (repeticiones.get(problema) > 3) err(Z, `${r}: «Problema concreto» copiado en ${repeticiones.get(problema)} filas: mira ESTA imagen y di qué le falla a ella`);
    if (!/\d+\s*:\s*\d+.*→\s*\d+\s*[×x]\s*\d+/.test(gen)) err(Z, `${r}: «Gen → Recorte» debe tener la forma «16:9 → 1372×394»`);
    if (vacio(prompt) || prompt.length < 150) err(Z, `${r}: prompt vacío o demasiado corto (${prompt.length} caracteres, mínimo 150)`);
    else {
      if (!/asunto/i.test(prompt)) err(Z, `${r}: el prompt no lleva «Asunto:» tras el estilo común`);
      if (!/sin texto/i.test(prompt)) err(Z, `${r}: el prompt no dice «sin texto»`);
      if (!/fondo blanco/i.test(prompt)) err(Z, `${r}: el prompt no dice «fondo blanco» (lo necesita el script)`);
      if (TRANSPARENTE(r) && !/un solo objeto/i.test(prompt)) err(Z, `${r}: el prompt no usa el estilo A entero de 01 · parte 4 (falta «Un solo objeto…»)`);
      if (!TRANSPARENTE(r) && !/isom[eé]trica desde arriba|30\s*°/i.test(prompt)) err(Z, `${r}: el prompt no usa el estilo B entero de 01 · parte 4 (falta «Vista isométrica desde arriba (unos 30°)»)`);
      const asunto = prompt.split(/asunto:?/i).pop().trim();
      if (asunto.length < 25) err(Z, `${r}: el asunto del prompt es demasiado pobre («${asunto}»)`);
      if (prompts.has(asunto) && !/♻️/.test(accion + prompts.get(asunto).accion)) err(Z, `${r}: mismo asunto que ${prompts.get(asunto).r}. Cada imagen enseña lo suyo (o márcala ♻️ si es el mismo concepto)`);
      prompts.set(asunto, { r, accion });
      const ojo = (c[4].match(/👀[^·]*/) ?? [''])[0];
      const cob = cobertura(ensena + ' ' + ojo, asunto);
      if (cob < 0.25) err(Z, `${r}: el asunto no enseña lo que dicen «Qué debe enseñar» y el 👀 (coinciden ${Math.round(cob * 100)} % de las palabras clave, mínimo 25 %)`);
      if (ojo && cobertura(ojo, ensena) < 0.25) err(Z, `${r}: «Qué debe enseñar» contradice o ignora su 👀 («${ojo.slice(0, 60)}…»)`);
    }
  }
  for (const r of filas.keys()) if (!fs.existsSync(path.join(FOTOS, r)) && !NUEVAS.includes(r)) err(Z, `${r}: está en el inventario pero no existe en public/fotos/`);
  for (const n of NUEVAS) {
    const c = filas.get(n);
    if (!c) { err(Z, `${n}: falta la fila de la imagen nueva`); continue; }
    const prompt = c[c.length - 1];
    if (/prof-saluda|tema-/.test(n)) {
      if (prompt.length < 150) err(Z, `${n}: prompt demasiado corto: usa el estilo ${n.includes('tema') ? 'D' : 'C'} entero de 01 · parte 4`);
      if (!/fondo blanco/i.test(prompt)) err(Z, `${n}: el prompt debe pedir «fondo blanco puro y liso» (el script lo vuelve transparente)`);
      if (!/sin texto/i.test(prompt)) err(Z, `${n}: el prompt no dice «sin texto»`);
    } else if (!/edici[oó]n de .?prof-saluda/i.test(prompt)) err(Z, `${n}: debe generarse editando prof-saluda («Edición de prof-saluda.png: mismo personaje…»)`);
  }
}

// ───────────────────────── 2. REGLAS ─────────────────────────
const PROTEGIDOS = [
  /^docs\//, /^AGENTS\.md$/, /^CLAUDE\.md$/, /^README\.md$/, /^INSTRUCCIONES_ANTIGRAVITY\.md$/,
  /^antigravity\/0[0-9]_.*\.md$/, /^antigravity\/scripts\//, /^antigravity\/cambios-aprobados\.json$/, /^antigravity\/PUNTO_DE_PARTIDA\.md$/,
  /^src\/lib\/modoProfesor\.ts$/, /^src\/lib\/desbloqueo\.ts$/, /^src\/lib\/misiones\.ts$/, /^src\/lib\/corregir\.ts$/, /^src\/lib\/progreso\.ts$/,
  /^src\/store\//, /useAcceso\.ts$/, /useMisiones\.ts$/, /^src\/lib\/validar(Curso|Tema)\.ts$/, /^src\/lib\/parecido\.ts$/,
  /\.test\.tsx?$/, /^vite\.config\.ts$/, /^tsconfig.*\.json$/, /^eslint\.config\.js$/,
];
// Oscar autoriza (20-12-2026) a Antigravity a decidir estos textos y campos de maquetación sin pedir permiso.
// Siguen PROTEGIDOS: textoOficial, concepto (definición y claves), ideaClave, preguntas y respuestas, glosario y siglas.
const CLAVES_LIBRES = new Set(['ancho', 'alto', 'pie', 'alt', 'esquema', 'pequena', 'enCorto', 'puente', 'foto', 'fotos', 'icono', 'iconos', 'imagen', 'guia']);
const libre = (ruta) => ruta.split('/').some((k) => CLAVES_LIBRES.has(k));
// Las pausas se pueden MOVER de sección (S8), pero sus preguntas no se cambian.
function sacarPausas(o, lista = []) {
  if (Array.isArray(o)) o.forEach((x) => sacarPausas(x, lista));
  else if (o && typeof o === 'object') {
    if ('pausa' in o) { lista.push(JSON.stringify(o.pausa)); delete o.pausa; }
    Object.values(o).forEach((x) => sacarPausas(x, lista));
  }
  return lista;
}

function aprobados() {
  const f = path.join(RAIZ, 'antigravity', 'cambios-aprobados.json');
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : [];
}

function compararJson(antes, despues, archivo, ruta, lista) {
  const Z = 'reglas';
  const permitido = () => libre(ruta) || lista.some((a) => a.archivo === archivo && (a.ruta === ruta || ruta.startsWith(a.ruta + '/')));
  if (typeof antes !== typeof despues || Array.isArray(antes) !== Array.isArray(despues)) {
    if (!permitido()) err(Z, `${archivo} ${ruta || '/'}: cambia de tipo`);
    return;
  }
  if (antes && typeof antes === 'object') {
    const claves = new Set([...Object.keys(antes), ...Object.keys(despues)]);
    for (const k of claves) {
      const r = `${ruta}/${k}`;
      if (!(k in despues)) { if (!permitido() && !libre(r) && !lista.some((a) => a.archivo === archivo && a.ruta === r)) err(Z, `${archivo} ${r}: campo BORRADO`); continue; }
      if (!(k in antes)) { if (!permitido() && !libre(r) && !lista.some((a) => a.archivo === archivo && a.ruta === r)) err(Z, `${archivo} ${r}: campo NUEVO sin aprobar`); continue; }
      compararJson(antes[k], despues[k], archivo, r, lista);
    }
    return;
  }
  if (antes === despues) return;
  const clave = ruta.split('/').pop();
  if (CLAVES_LIBRES.has(clave) || libre(ruta)) return;
  if (typeof antes === 'string' && antes.replace(/lecci[oó]n/g, 'apartado').replace(/Lecci[oó]n/g, 'Apartado') === despues) return; // S1
  if (permitido()) return;
  err(Z, `${archivo} ${ruta}: valor cambiado sin aprobar («${String(antes).slice(0, 50)}» → «${String(despues).slice(0, 50)}»)`);
}

function verificarReglas() {
  const Z = 'reglas';
  try { sh(`git rev-parse --verify --quiet ${BASE}`); } catch { return err(Z, `No encuentro el commit base ${BASE}`); }
  const cambios = sh(`git diff --name-status -M ${BASE}`).trim().split('\n').filter(Boolean).map((l) => l.split('\t'));
  const lista = aprobados();
  for (const [estado, a, b] of cambios) {
    const archivo = b ?? a;
    if (estado.startsWith('D')) { err(Z, `${a}: BORRADO (R1 prohíbe borrar)`); continue; }
    if (estado.startsWith('R')) { err(Z, `${a} → ${b}: RENOMBRADO (R1 prohíbe renombrar)`); continue; }
    if (archivo === 'antigravity/02_DEBERES.md') {
      const viejo = sh(`git show ${BASE}:${archivo}`).replace(/\[x\]/gi, '[ ]');
      const nuevo = fs.readFileSync(path.join(RAIZ, archivo), 'utf8').replace(/\[x\]/gi, '[ ]').replace(/\s*\*\([^)]*\)\*/g, '');
      if (viejo.replace(/\s*\*\([^)]*\)\*/g, '').replace(/\s+/g, ' ') !== nuevo.replace(/\s+/g, ' ')) err(Z, `${archivo}: solo se pueden marcar casillas, no cambiar las tareas`);
      continue;
    }
    if (PROTEGIDOS.some((re) => re.test(archivo))) { err(Z, `${archivo}: archivo PROTEGIDO modificado`); continue; }
    if (/^src\/data\/.*\.json$/.test(archivo)) {
      const viejo = JSON.parse(sh(`git show ${BASE}:${archivo}`));
      const nuevo = JSON.parse(fs.readFileSync(path.join(RAIZ, archivo), 'utf8'));
      const pv = sacarPausas(viejo).sort(), pn = sacarPausas(nuevo).sort();
      if (JSON.stringify(pv) !== JSON.stringify(pn)) err(Z, `${archivo}: las preguntas de las pausas han cambiado (solo se pueden mover de sección, no editar, añadir ni quitar)`);
      compararJson(viejo, nuevo, archivo, '', lista);
    }
    if (archivo === 'package.json') {
      const viejo = JSON.parse(sh(`git show ${BASE}:package.json`));
      const nuevo = JSON.parse(fs.readFileSync(path.join(RAIZ, 'package.json'), 'utf8'));
      if (nuevo.devDependencies) delete nuevo.devDependencies.sharp;
      if (JSON.stringify(viejo) !== JSON.stringify(nuevo)) err(Z, 'package.json: solo se permite añadir sharp a devDependencies');
    }
    if (archivo === '.gitignore') {
      const viejo = sh(`git show ${BASE}:.gitignore`).split('\n');
      const nuevo = fs.readFileSync(path.join(RAIZ, '.gitignore'), 'utf8').split('\n');
      const anadidas = nuevo.filter((l) => !viejo.includes(l) && l.trim());
      if (viejo.some((l) => l.trim() && !nuevo.includes(l))) err(Z, '.gitignore: se ha quitado una línea');
      if (anadidas.some((l) => !/^nano-banana\/?$/.test(l.trim()))) err(Z, `.gitignore: solo se permite añadir «nano-banana/» (hay: ${anadidas.join(', ')})`);
    }
  }
  // public/fotos: nada se borra
  const base = sh(`git ls-tree -r --name-only ${BASE} public/fotos`).trim().split('\n').filter(Boolean);
  for (const f of base) if (!fs.existsSync(path.join(RAIZ, f))) err(Z, `${f}: imagen BORRADA`);
}

// ───────────────────────── 3. IMÁGENES ─────────────────────────
async function verificarImagenes() {
  const Z = 'imagenes';
  let sharp;
  try { sharp = (await import('sharp')).default; } catch { return err(Z, 'Falta sharp: npm install -D sharp'); }
  const actuales = imagenesActuales();
  const copias = new Set(listar(ORIGINALES).map((p) => rel(p, ORIGINALES)));
  const base = new Set(sh(`git ls-tree -r --name-only ${BASE} public/fotos`).trim().split('\n').filter(Boolean).map((f) => f.replace(/^public\/fotos\//, '')));
  if (copias.size && copias.size < base.size) err(Z, `antigravity/originales/ tiene ${copias.size} de ${base.size} imágenes (commit 1: copiar las ${base.size})`);
  const inventario = fs.existsSync(path.join(RAIZ, 'antigravity', 'INVENTARIO_IMAGENES.md')) ? fs.readFileSync(path.join(RAIZ, 'antigravity', 'INVENTARIO_IMAGENES.md'), 'utf8') : '';
  const pendientes = [];
  let rehechas = 0;
  for (const r of actuales) {
    const p = path.join(FOTOS, r);
    const m = await sharp(p).metadata();
    const kb = fs.statSync(p).size / 1024;
    const esNueva = !base.has(r);
    if (esNueva && !NUEVAS.includes(r)) av(Z, `${r}: imagen nueva que no está en la lista de las 9 (anótala en el inventario y en INVENTARIO.md)`);
    if (!esNueva) {
      const orig = path.join(ORIGINALES, r);
      if (!fs.existsSync(orig)) { if (copias.size) err(Z, `${r}: falta su copia en antigravity/originales/`); pendientes.push(r); continue; }
      if (md5(orig) === md5(p)) {
        if (!SIN_USO.has(r)) {
          const fila = inventario.split('\n').find((l) => l.includes(`fotos/${r}\``));
          if (!(DE_NANO_BANANA(r) && fila && /se mantiene/i.test(fila))) pendientes.push(r);
        }
        continue;
      }
      if (SIN_USO.has(r)) err(Z, `${r}: es de las 5 sin uso (S3) y se ha cambiado`);
      const mo = await sharp(orig).metadata();
      if (Math.abs(mo.width / mo.height - m.width / m.height) > 0.012) err(Z, `${r}: proporción ${m.width}×${m.height} distinta a la original ${mo.width}×${mo.height} (R9)`);
      if (!r.startsWith('iconos/') && !r.startsWith('t1-2/iconos/') && m.width < mo.width) err(Z, `${r}: más pequeña que la original (${m.width} < ${mo.width} px)`);
      if (path.extname(r) !== path.extname(orig)) err(Z, `${r}: cambió de formato`);
      rehechas++;
    }
    const limite = r.startsWith('iconos/') || r.startsWith('t1-2/iconos/') ? 40 : r.startsWith('profesor/') ? 80 : r.startsWith('temas/') ? 160 : r.startsWith('escenas/') ? 180 : 200;
    if (kb > limite) err(Z, `${r}: pesa ${Math.round(kb)} KB (máx. ${limite})`);
    if (r.startsWith('escenas/') && (m.width !== 1200 || m.height !== 900) && (esNueva || md5(path.join(ORIGINALES, r)) !== md5(p))) err(Z, `${r}: las escenas son 1200×900 (tiene ${m.width}×${m.height})`);
    if (TRANSPARENTE(r)) {
      if (!m.hasAlpha) { err(Z, `${r}: debe ser PNG transparente`); continue; }
      const { data, info } = await sharp(p).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      const a = (x, y) => data[(y * info.width + x) * 4 + 3];
      if ([a(0, 0), a(info.width - 1, 0), a(0, info.height - 1), a(info.width - 1, info.height - 1)].some((v) => v > 10)) err(Z, `${r}: las esquinas no son transparentes (se verá un cuadro en modo oscuro)`);
    }
  }
  for (const n of NUEVAS) if (FINAL && !fs.existsSync(path.join(FOTOS, n))) err(Z, `${n}: falta la imagen nueva`);
  const msg = `${rehechas} rehechas · ${pendientes.length} pendientes de ${actuales.length - SIN_USO.size} que hay que rehacer`;
  if (FINAL && pendientes.length) err(Z, `Quedan ${pendientes.length} imágenes sin rehacer: ${pendientes.slice(0, 15).join(', ')}${pendientes.length > 15 ? '…' : ''}`);
  else avisos.push(`ℹ️ [imagenes] ${msg}`);
}

// ───────────────────────── salida ─────────────────────────
if (['inventario', 'todo'].includes(modo)) verificarInventario();
if (['reglas', 'todo'].includes(modo)) verificarReglas();
if (['imagenes', 'todo'].includes(modo)) await verificarImagenes();
console.log(`🛡️ Guardián NEXUS · ${modo}${FINAL ? ' --final' : ''} · base ${BASE}`);
for (const a of avisos) console.log(a);
for (const e of errores.slice(0, 200)) console.log(e);
if (errores.length > 200) console.log(`… y ${errores.length - 200} errores más`);
console.log(errores.length ? `\n🔴 ${errores.length} errores. No se entrega ni se hace commit hasta 0.` : '\n✅ 0 errores.');
process.exit(errores.length ? 1 : 0);
