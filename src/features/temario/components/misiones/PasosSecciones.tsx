// 🔵 Progreso desplegado de la misión: un punto por sección (✓ vista · ● actual · ○ por ver), clicable.
import { Link } from 'react-router';
import type { Bloque } from '../../../../types/curso';
import estilos from './Misiones.module.css';

interface Props {
  bloques: Bloque[];
  actual: string;
  vistos: Set<string>;
  ruta: string;
}

export default function PasosSecciones({ bloques, actual, vistos, ruta }: Props) {
  const n = bloques.findIndex((b) => b.id === actual);
  return (
    <nav className={estilos.pasosSecciones} aria-label="Secciones de esta misión">
      <span className={estilos.pasosTexto}>Sección {n + 1} de {bloques.length}</span>
      <ol className={estilos.puntos}>
        {bloques.map((b, i) => {
          const clase = b.id === actual ? estilos.puntoActual : vistos.has(b.id) ? estilos.puntoVisto : estilos.puntoPendiente;
          return (
            <li key={b.id}>
              <Link to={{ pathname: ruta, hash: b.id }} className={clase} title={`${i + 1}. ${b.titulo}`} aria-current={b.id === actual ? 'step' : undefined}>
                <span className="sr-only">{i + 1}. {b.titulo}</span>
                {b.id !== actual && vistos.has(b.id) ? <span aria-hidden="true">✓</span> : null}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
