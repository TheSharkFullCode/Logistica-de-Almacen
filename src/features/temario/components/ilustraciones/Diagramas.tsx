// Los tres tipos de diagrama: flujo (pasos con flechas), rueda (idea central y sus partes) y comparar (columnas).
import { Fragment, type CSSProperties } from 'react';
import type { Ilustracion } from '../../../../types/ilustracion';
import Nodo from './Nodo';
import estilos from './Ilustracion.module.css';

export function Flujo({ ilustracion }: { ilustracion: Ilustracion }) {
  return (
    <ol className={estilos.flujo}>
      {ilustracion.nodos.map((nodo, i) => (
        <Fragment key={nodo.texto}>
          {i > 0 ? <li className={estilos.flecha} aria-hidden="true">➜</li> : null}
          <li className={estilos.paso}>
            <span className={estilos.numero}>{i + 1}</span>
            <Nodo nodo={nodo} />
          </li>
        </Fragment>
      ))}
    </ol>
  );
}

// Con más de 4 partes se reparten en dos filas iguales (6 → 3 + 3) para que ninguna quede suelta.
const porFila = (n: number) => (n <= 4 ? n : Math.ceil(n / 2));

export function Rueda({ ilustracion }: { ilustracion: Ilustracion }) {
  return (
    <div className={estilos.rueda}>
      {ilustracion.centro ? (
        <div className={estilos.centro}>
          {ilustracion.centro.imagen ? (
            <img className={estilos.centroImagen} src={ilustracion.centro.imagen} alt="" loading="lazy" />
          ) : (
            <span className={estilos.centroEmoji} aria-hidden="true">{ilustracion.centro.emoji}</span>
          )}
          <strong>{ilustracion.centro.texto}</strong>
        </div>
      ) : null}
      <ul className={estilos.radios} style={{ '--por-fila': porFila(ilustracion.nodos.length), '--min-celda': '6.5rem' } as CSSProperties}>
        {ilustracion.nodos.map((nodo) => (
          <li key={nodo.texto}><Nodo nodo={nodo} /></li>
        ))}
      </ul>
    </div>
  );
}

export function Comparar({ ilustracion }: { ilustracion: Ilustracion }) {
  return (
    <ul className={estilos.comparar}>
      {ilustracion.nodos.map((nodo) => (
        <li key={nodo.texto} className={estilos.columna}><Nodo nodo={nodo} /></li>
      ))}
    </ul>
  );
}
