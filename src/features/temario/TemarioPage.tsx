// Temario: los módulos con sus temas, estado y progreso. Cada tema se abre al aprobar el test del anterior.
import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import AnilloProgreso from '../../components/AnilloProgreso';
import { fichaCurso, temas } from '../../data/indice';
import { FONDO_TEMARIO } from '../../data/temario';
import { progresoCurso } from '../../lib/progreso';
import { useProgreso } from '../../store/progresoStore';
import TarjetaTema from './components/indice/TarjetaTema';
import estilos from './TemarioPage.module.css';

export default function TemarioPage() {
  const vistos = new Set(useProgreso().vistos);

  return (
    <>
      <header className={estilos.cabecera}>
        <img src={FONDO_TEMARIO} alt="" aria-hidden="true" />
        <h1>📚 Temario</h1>
        <p>Cada tema se abre al aprobar el test del anterior. El progreso solo sube con lo que estudias de verdad.</p>
        <nav aria-label="Ir a un módulo" className={estilos.saltos}>
          {fichaCurso.modulos.map((modulo) => (
            <Link key={modulo.id} to={{ hash: modulo.id }}>{modulo.emoji} Módulo {modulo.numero}</Link>
          ))}
        </nav>
      </header>

      {fichaCurso.modulos.map((modulo) => (
        <section key={modulo.id} id={modulo.id} className={estilos.modulo} style={{ '--degradado-modulo': `var(--degradado-m${modulo.numero})` } as CSSProperties}>
          <div className={estilos.banda}>
            <span className={estilos.numero} aria-hidden="true">{modulo.numero}</span>
            <div>
              <span className={estilos.etiqueta}>{modulo.emoji} Módulo {modulo.numero} · semanas {modulo.semanas.join(' y ')}</span>
              <h2>{modulo.titulo}</h2>
            </div>
            <AnilloProgreso valor={progresoCurso(modulo.temas.map((t) => t.id), temas, vistos)} etiqueta="Visto del módulo" />
          </div>
          {modulo.temas.length === 0 ? <p>🔒 Los temas de este módulo llegarán cuando avances en el curso.</p> : null}
          <div className={estilos.temas}>
            {modulo.temas.map((resumen) => <TarjetaTema key={resumen.id} resumen={resumen} vistos={vistos} />)}
          </div>
        </section>
      ))}
    </>
  );
}
