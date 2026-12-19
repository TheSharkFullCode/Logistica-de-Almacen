// Genera antigravity/galeria.html: todas las imágenes de public/fotos/, con el antes (antigravity/originales/) y el después.
// Uso (desde la raíz del proyecto): node antigravity/scripts/generar-galeria.mjs  → luego abre antigravity/galeria.html con doble clic.
import fs from 'node:fs';
import path from 'node:path';

const RAIZ = process.cwd();
const FOTOS = path.join(RAIZ, 'public', 'fotos');
const ORIGINALES = path.join(RAIZ, 'antigravity', 'originales');
const REGISTRO = path.join(RAIZ, 'antigravity', 'procesado.json');
const DATOS = path.join(RAIZ, 'src', 'data');

const listar = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? listar(path.join(dir, e.name)) : [path.join(dir, e.name)])) : []);
const registro = fs.existsSync(REGISTRO) ? JSON.parse(fs.readFileSync(REGISTRO, 'utf8')) : {};
const jsons = listar(DATOS).filter((p) => p.endsWith('.json')).map((p) => ({ archivo: path.relative(DATOS, p).split(path.sep).join('/'), texto: fs.readFileSync(p, 'utf8') }));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const imagenes = listar(FOTOS).filter((p) => /\.(png|jpe?g|webp|svg)$/i.test(p)).map((p) => path.relative(FOTOS, p).split(path.sep).join('/')).sort();
const grupos = {};
for (const rel of imagenes) (grupos[rel.includes('/') ? rel.split('/').slice(0, -1).join('/') : '(raíz)'] ??= []).push(rel);

const tarjeta = (rel) => {
  const usada = jsons.filter((j) => j.texto.includes(`/fotos/${rel}`)).map((j) => j.archivo);
  const r = registro[rel];
  const hayOriginal = fs.existsSync(path.join(ORIGINALES, rel));
  const estado = r ? (r.avisos?.length ? 'aviso' : 'hecha') : 'pendiente';
  return `<article class="t ${estado}" data-estado="${estado}">
  <div class="par">
    <figure><figcaption>Antes</figcaption>${hayOriginal ? `<img loading="lazy" src="originales/${esc(rel)}" alt="">` : '<div class="vacio">sin cambiar</div>'}</figure>
    <figure><figcaption>Después</figcaption><img loading="lazy" src="../public/fotos/${esc(rel)}" alt=""></figure>
  </div>
  <p class="ruta">${esc(rel)}</p>
  <p class="datos">${r ? `${r.antes ? `${r.antes.ancho}×${r.antes.alto} → ` : 'nueva · '}${r.despues.ancho}×${r.despues.alto} · ${r.despues.kb} KB` : 'pendiente de rehacer'}</p>
  ${r?.avisos?.length ? `<p class="avisos">⚠️ ${esc(r.avisos.join(' · '))}</p>` : ''}
  <p class="uso">${usada.length ? '📍 ' + esc(usada.join(', ')) : '🚫 sin uso en los datos'}</p>
</article>`;
};

const total = imagenes.length;
const hechas = imagenes.filter((r) => registro[r]).length;
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Galería de imágenes · antes y después</title>
<style>
body{font-family:system-ui,sans-serif;margin:0;background:#f3f4f6;color:#111827}
header{position:sticky;top:0;background:#1d4ed8;color:#fff;padding:12px 20px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;z-index:2}
header h1{font-size:18px;margin:0}header label{font-size:14px}
main{padding:20px;max-width:1400px;margin:auto}h2{margin:28px 0 12px;font-size:16px}
.rejilla{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px}
.t{background:#fff;border-radius:12px;padding:10px;box-shadow:0 2px 8px rgba(0,0,0,.08);border-top:4px solid #9ca3af}
.t.hecha{border-top-color:#16a34a}.t.aviso{border-top-color:#f59e0b}
.par{display:grid;grid-template-columns:1fr 1fr;gap:8px}figure{margin:0}figcaption{font-size:11px;color:#6b7280;margin-bottom:4px}
.par img,.vacio{width:100%;height:150px;object-fit:contain;background:repeating-conic-gradient(#e5e7eb 0 25%,#fff 0 50%) 0 0/16px 16px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;color:#9ca3af}
.oscuro .par img{background:#1f2937}.oscuro{background:#111827}.oscuro .t{background:#273244;color:#f3f4f6}
.ruta{font-family:monospace;font-size:12px;margin:8px 0 2px;word-break:break-all}.datos,.uso,.avisos{font-size:12px;margin:2px 0;color:#4b5563}.avisos{color:#b45309}
.oscuro .datos,.oscuro .uso{color:#d1d5db}
</style></head><body>
<header><h1>🖼️ Imágenes: ${hechas} de ${total} rehechas</h1>
<label><input type="checkbox" id="osc"> Fondo oscuro</label>
<label>Ver: <select id="filtro"><option value="">todas</option><option value="hecha">✅ hechas</option><option value="aviso">⚠️ con aviso</option><option value="pendiente">⏳ pendientes</option></select></label></header>
<main>${Object.entries(grupos).map(([g, lista]) => `<h2>📁 ${esc(g)} (${lista.length})</h2><div class="rejilla">${lista.map(tarjeta).join('')}</div>`).join('')}</main>
<script>
osc.onchange=()=>document.body.classList.toggle('oscuro',osc.checked);
filtro.onchange=()=>document.querySelectorAll('.t').forEach(t=>t.style.display=!filtro.value||t.dataset.estado===filtro.value?'':'none');
</script></body></html>`;
fs.writeFileSync(path.join(RAIZ, 'antigravity', 'galeria.html'), html);
console.log(`Galería: antigravity/galeria.html (${hechas}/${total} rehechas).`);
