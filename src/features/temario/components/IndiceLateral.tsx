// Índice del tema siempre a mano: apartados con su estado, secciones del apartado abierto y el cierre.
import { Link } from 'react-router';
import type { Tema } from '../../../types/curso';
import { estadoAvance, progresoApartado } from '../../../lib/progreso';
import { ESTADOS_AVANCE } from '../../../data/estados';
import { rutaApartado, rutaCierre, rutaTema } from '../rutas';
import { usePantallaAncha } from '../hooks/usePantallaAncha';
import { acciones } from '../../../store/progresoStore';
import estilos from './Navegacion.module.css';

interface Props {
  tema: Tema;
  vistos: ReadonlySet<string>;
  /** Apartado abierto; sin él, el índice marca el cierre del tema. */
  apartadoId?: string;
}

export default function IndiceLateral({ tema, vistos, apartadoId }: Props) {
  const abiertoAlEmpezar = usePantallaAncha();
  return (
    <details open={abiertoAlEmpezar} className={estilos.indice}>
      <summary className={estilos.indiceTitulo}>📋 Índice del tema {tema.codigo}</summary>
      <Link to={rutaTema(tema.id)} className={estilos.enlace}>🏠 Inicio del tema</Link>
      <ol className={estilos.lista}>
        {tema.apartados.map((apartado) => {
          const estado = ESTADOS_AVANCE[estadoAvance(progresoApartado(apartado, vistos))];
          const actual = apartado.id === apartadoId;
          const ruta = rutaApartado(tema.id, apartado.id);
          return (
            <li key={apartado.id}>
              <Link to={ruta} aria-current={actual ? 'page' : undefined} className={actual ? estilos.enlaceActivo : estilos.enlace}>
                <span aria-hidden="true" title={estado.texto}>{estado.emoji}</span>
                <span className="sr-only">{estado.texto}: </span> {apartado.numero}. {apartado.titulo}
              </Link>
              {actual ? (
                <ul className={estilos.secciones}>
                  {apartado.bloques.map((bloque) => (
                    <li key={bloque.id}>
                      {/* Pulsar una sección la da por vista, igual que leerla bajando. */}
                      <Link to={{ pathname: ruta, hash: bloque.id }} className={estilos.seccion} onClick={() => acciones.marcarVisto(bloque.id)}>
                        <span aria-hidden="true">{vistos.has(bloque.id) ? '✓' : '·'}</span> {bloque.titulo}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
        <li>
          <Link to={rutaCierre(tema.id)} aria-current={apartadoId ? undefined : 'page'} className={apartadoId ? estilos.enlace : estilos.enlaceActivo}>
            🏁 Cierre del tema
          </Link>
        </li>
      </ol>
    </details>
  );
}
