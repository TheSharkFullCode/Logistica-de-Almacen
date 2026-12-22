// El camino de un módulo: sus temas unidos por una línea, con lo visto y los tests superados de cada uno.
import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import type { Modulo } from '../../types/curso';
import { superada } from '../../lib/medallas';
import { progresoTema } from '../../lib/progreso';
import type { RetosTema } from '../evaluacion/useRetos';
import { rutaTema } from '../temario/rutas';
import estilos from './CaminoModulo.module.css';

export default function CaminoModulo({ modulo, retos, vistos }: { modulo: Modulo; retos: RetosTema[]; vistos: ReadonlySet<string> }) {
  const delModulo = retos.filter((r) => modulo.temas.some((t) => t.id === r.tema.id));
  return (
    <article className={estilos.modulo} style={{ '--mod': `var(--color-m${modulo.numero})`, '--mod-degradado': `var(--degradado-m${modulo.numero})` } as CSSProperties}>
      <h3>{modulo.emoji} Módulo {modulo.numero}<small>{modulo.titulo}</small></h3>
      <ol>
        {delModulo.map(({ tema, acceso, repasos, final }) => {
          const visto = progresoTema(tema, vistos);
          const tests = [...repasos, final];
          const hechos = tests.filter((t) => superada(t.medalla)).length;
          const aprobado = superada(final.medalla);
          const contenido = (
            <>
              <span className={`${estilos.hito} ${aprobado ? estilos.aprobado : ''}`} aria-hidden="true">{aprobado ? '✓' : acceso.abierto ? tema.codigo : '🔒'}</span>
              <span className={estilos.datos}>
                <strong>{tema.titulo}</strong>
                <span className={estilos.pista} aria-hidden="true"><span style={{ width: `${visto}%` }} /></span>
                <small>{acceso.abierto ? `${visto}% visto · ${hechos} de ${tests.length} tests` : acceso.motivo}</small>
              </span>
            </>
          );
          return <li key={tema.id}>{acceso.abierto ? <Link to={rutaTema(tema.id)}>{contenido}</Link> : <div className={estilos.cerrado}>{contenido}</div>}</li>;
        })}
      </ol>
    </article>
  );
}
