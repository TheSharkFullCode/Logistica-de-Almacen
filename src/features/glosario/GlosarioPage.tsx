// Glosario: todos los términos del curso con buscador, y la lista de siglas con su significado.
import { useState } from 'react';
import Hero from '../../components/Hero';
import comun from '../../components/comun.module.css';
import { glosario, siglas } from '../../data/indice';
import estilos from './GlosarioPage.module.css';

function normalizarTexto(texto: string): string {
  return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

export default function GlosarioPage() {
  const [busqueda, setBusqueda] = useState('');
  const filtro = normalizarTexto(busqueda.trim());
  const terminos = [...glosario]
    .sort((a, b) => a.termino.localeCompare(b.termino, 'es'))
    .filter((t) => normalizarTexto(`${t.termino} ${t.definicion}`).includes(filtro));

  return (
    <>
      <Hero titulo="📖 Glosario" subtitulo={`${glosario.length} palabras clave del curso, explicadas en una línea.`} />
      <label className={estilos.buscador}>
        <span className="sr-only">Buscar en el glosario</span>
        <input type="search" placeholder="🔍 Buscar: picking, FIFO, palé…" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
      </label>
      {terminos.length === 0 ? <p className={comun.tenue}>No hay ningún término con «{busqueda}».</p> : null}
      <dl className={comun.rejilla}>
        {terminos.map((t) => (
          <div key={t.id} className={comun.tarjeta}>
            <dt className={estilos.termino}>{t.termino}</dt>
            <dd className={estilos.definicion}>{t.definicion}</dd>
          </div>
        ))}
      </dl>

      <section id="siglas" className={comun.seccion}>
        <h2>🔤 Siglas</h2>
        <p className={comun.tenue}>Qué significa cada sigla, su traducción y qué es.</p>
        <dl className={comun.rejilla}>
          {siglas.map((s) => (
            <div key={s.sigla} className={comun.tarjeta}>
              <dt className={estilos.termino}>{s.sigla}</dt>
              <dd className={estilos.definicion}><em>{s.original}</em> · {s.traduccion}</dd>
              <dd className={estilos.definicion}>{s.queEs}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
