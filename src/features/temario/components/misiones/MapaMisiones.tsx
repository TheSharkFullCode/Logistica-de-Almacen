// 🗺️ Camino de misiones del apartado: ✅ superadas, la actual resaltada y 🔒 las cerradas.
import { Link } from 'react-router';
import type { Mision } from '../../../../lib/misiones';
import estilos from './Misiones.module.css';

interface Props {
  misiones: Mision[];
  abiertas: number;
  visible: number;
  ruta: string;
}

export default function MapaMisiones({ misiones, abiertas, visible, ruta }: Props) {
  return (
    <nav className={estilos.mapa} aria-label="Misiones del apartado">
      <p className={estilos.mapaTitulo}>🗺️ Tu camino · <strong>Misión {visible + 1} de {misiones.length}</strong></p>
      <ol className={estilos.camino}>
        {misiones.map((m, i) => {
          // Superada = su pausa está aprobada (la siguiente ya está abierta). Abierta = la última que puedes hacer.
          const estado = i === visible ? 'actual' : i < abiertas - 1 ? 'superada' : i < abiertas ? 'abierta' : 'cerrada';
          const marca = estado === 'superada' ? '✅' : estado === 'cerrada' ? '🔒' : String(m.numero);
          const contenido = (
            <>
              <span className={estilos.punto} aria-hidden="true">{marca}</span>
              <span className={estilos.etiqueta}>{m.bloques[0].titulo}</span>
            </>
          );
          return (
            <li key={m.numero} className={`${estilos.paso} ${estilos[estado]}`}>
              {estado === 'cerrada' ? (
                <span className={estilos.enlace} aria-disabled="true" title="Se abre al aprobar la pausa anterior">
                  {contenido}<span className="sr-only"> (cerrada)</span>
                </span>
              ) : (
                <Link to={{ pathname: ruta, hash: m.bloques[0].id }} className={estilos.enlace} aria-current={estado === 'actual' ? 'step' : undefined}>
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
