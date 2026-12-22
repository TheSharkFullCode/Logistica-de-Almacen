// Índice del tema siempre a mano: apartados con su estado, secciones del apartado abierto y el cierre.
import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import type { Tema } from '../../../types/curso';
import { estadoAvance, progresoApartado } from '../../../lib/progreso';
import { ESTADOS_AVANCE } from '../../../data/estados';
import { rutaApartado, rutaCierre, rutaTema } from '../rutas';
import { usePantallaAncha } from '../hooks/usePantallaAncha';
import { acciones } from '../../../store/progresoStore';
import { useAcceso } from '../hooks/useAcceso';
import estilos from './Navegacion.module.css';

interface Props {
  tema: Tema;
  vistos: ReadonlySet<string>;
  /** Apartado abierto; sin él, el índice marca el cierre del tema. */
  apartadoId?: string;
  /** Sección que se está leyendo (se resalta) y aviso al pulsar una. */
  seccionActual?: string;
  onElegirSeccion?: (id: string) => void;
  /** Secciones de misiones aún cerradas: salen con 🔒 y no se pueden abrir. */
  bloqueadas?: ReadonlySet<string>;
  /** true = siempre empieza abierto (aula nueva: ya lo abre su botón). */
  abierto?: boolean;
}

// Si la sección resaltada se sale de la caja del índice, el índice se desplaza para enseñarla.
function useVerSeccionActual(caja: React.RefObject<HTMLDetailsElement | null>, seccionActual?: string) {
  useEffect(() => {
    const contenedor = caja.current;
    const fila = contenedor?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!contenedor || !fila) return;
    const c = contenedor.getBoundingClientRect();
    const f = fila.getBoundingClientRect();
    const margen = 16;
    if (f.top < c.top) contenedor.scrollBy({ top: f.top - c.top - margen });
    else if (f.bottom > c.bottom) contenedor.scrollBy({ top: f.bottom - c.bottom + margen });
  }, [caja, seccionActual]);
}

export default function IndiceLateral({ tema, vistos, apartadoId, seccionActual, onElegirSeccion, bloqueadas, abierto = false }: Props) {
  const abiertoAlEmpezar = usePantallaAncha();
  const caja = useRef<HTMLDetailsElement>(null);
  useVerSeccionActual(caja, seccionActual);
  const acceso = useAcceso();
  const cierre = acceso.cierre(tema);
  return (
    <details ref={caja} open={abierto || abiertoAlEmpezar} className={estilos.indice}>
      <summary className={estilos.indiceTitulo}>📋 Índice del tema {tema.codigo}</summary>
      <Link to={rutaTema(tema.id)} className={estilos.enlace}>🏠 Inicio del tema</Link>
      <ol className={estilos.lista}>
        {tema.apartados.map((apartado) => {
          const estado = ESTADOS_AVANCE[estadoAvance(progresoApartado(apartado, vistos))];
          const actual = apartado.id === apartadoId;
          const ruta = rutaApartado(tema.id, apartado.id);
          const permiso = acceso.apartado(tema, apartado.id);
          if (!permiso.abierto) {
            return (
              <li key={apartado.id}>
                <span className={`${estilos.enlace} ${estilos.enlaceCerrado}`} title={permiso.motivo}>
                  🔒 {apartado.numero}. {apartado.titulo}<span className="sr-only"> (cerrado: {permiso.motivo})</span>
                </span>
              </li>
            );
          }
          return (
            <li key={apartado.id}>
              <Link to={ruta} aria-current={actual ? 'page' : undefined} className={actual ? estilos.enlaceActivo : estilos.enlace}>
                <span aria-hidden="true" title={estado.texto}>{estado.emoji}</span>
                <span className="sr-only">{estado.texto}: </span> {apartado.numero}. {apartado.titulo}
              </Link>
              {actual ? (
                <ul className={estilos.secciones}>
                  {apartado.bloques.map((bloque) => {
                    const activa = bloque.id === seccionActual;
                    const vista = vistos.has(bloque.id);
                    // Pulsar una sección la da por vista (igual que leerla bajando) y la selecciona.
                    const pulsar = () => {
                      acciones.marcarVisto(bloque.id);
                      onElegirSeccion?.(bloque.id);
                    };
                    if (bloqueadas?.has(bloque.id)) {
                      return (
                        <li key={bloque.id}>
                          <span className={`${estilos.seccion} ${estilos.seccionBloqueada}`} title="Se abre al aprobar la pausa anterior">
                            <span aria-hidden="true" className={estilos.marca}>🔒</span>
                            <span className="sr-only">Cerrada: </span>
                            <span>{bloque.titulo}</span>
                          </span>
                        </li>
                      );
                    }
                    return (
                      <li key={bloque.id}>
                        <Link
                          to={{ pathname: ruta, hash: bloque.id }}
                          aria-current={activa ? 'location' : undefined}
                          className={activa ? `${estilos.seccion} ${estilos.seccionActiva}` : estilos.seccion}
                          onClick={pulsar}
                        >
                          <span aria-hidden="true" className={vista ? `${estilos.marca} ${estilos.marcaVista}` : estilos.marca}>{vista ? '✓' : ''}</span>
                          <span className="sr-only">{vista ? 'Vista: ' : 'Sin ver: '}</span>
                          <span>{bloque.titulo}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </li>
          );
        })}
        <li>
          {cierre.abierto ? (
            <Link to={rutaCierre(tema.id)} aria-current={apartadoId ? undefined : 'page'} className={apartadoId ? estilos.enlace : estilos.enlaceActivo}>
              🏁 Cierre del tema
            </Link>
          ) : (
            <span className={`${estilos.enlace} ${estilos.enlaceCerrado}`} title={cierre.motivo}>
              🔒 Cierre del tema<span className="sr-only"> (cerrado: {cierre.motivo})</span>
            </span>
          )}
        </li>
      </ol>
    </details>
  );
}
