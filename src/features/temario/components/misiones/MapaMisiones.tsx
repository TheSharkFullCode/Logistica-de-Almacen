// 🗺️ Camino de misiones del apartado: ✅ superadas, la actual resaltada y 🔒 las cerradas.
import { Link } from 'react-router';
import type { Mision } from '../../../../lib/misiones';
import estilos from './Misiones.module.css';

interface Props {
  misiones: Mision[];
  abiertas: number;
  aprobadas?: number;
  modoProfesor?: boolean;
  visible: number;
  ruta: string;
}

export default function MapaMisiones({ misiones, abiertas, aprobadas, modoProfesor, visible, ruta }: Props) {
  const reales = aprobadas ?? abiertas;
  return (
    <nav className={estilos.mapa} aria-label="Misiones del apartado">
      <p className={estilos.mapaTitulo}>🗺️ Tu camino · <strong>Misión {visible + 1} de {misiones.length}</strong></p>
      <ol className={estilos.camino}>
        {misiones.map((m, i) => {
          const superadaReal = i < reales - 1;
          const estado = i === visible
            ? 'actual'
            : superadaReal
              ? 'superada'
              : i < abiertas
                ? (modoProfesor && i >= reales ? 'abiertaProfesor' : 'abierta')
                : 'cerrada';
          const marca = estado === 'actual'
            ? '▶️'
            : estado === 'superada'
              ? '✅'
              : estado === 'abiertaProfesor'
                ? '👁️'
                : estado === 'cerrada'
                  ? '🔒'
                  : String(m.numero);
          const titulo = m.bloques[0].titulo;
          const contenido = (
            <>
              <span className={estilos.punto} aria-hidden="true">{marca}</span>
              <span className={estilos.etiqueta}>{titulo}</span>
            </>
          );
          return (
            <li key={m.numero} className={`${estilos.paso} ${estilos[estado]}`}>
              {estado === 'cerrada' ? (
                <span className={estilos.enlace} aria-disabled="true" title={`${titulo} (se abre al aprobar la pausa anterior)`}>
                  {contenido}<span className="sr-only"> (cerrada)</span>
                </span>
              ) : (
                <Link to={{ pathname: ruta, hash: m.bloques[0].id }} className={estilos.enlace} title={titulo} aria-current={estado === 'actual' ? 'step' : undefined}>
                  {contenido}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
