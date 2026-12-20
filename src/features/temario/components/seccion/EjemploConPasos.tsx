// 🏭 Ejemplo real contado como una mini historia con los mismos pasos de colores que las tarjetas
// de la definición, y ⚠️ el error típico al lado (sin pestañas: los dos se leen de un vistazo).
import { Fragment, type CSSProperties } from 'react';
import type { NodoIlustracion } from '../../../../types/ilustracion';
import ConSiglas from '../ConSiglas';
import estilos from './EjemploConPasos.module.css';

interface Props {
  ejemplo?: string;
  ojo?: string;
  nodos: NodoIlustracion[];
}

export default function EjemploConPasos({ ejemplo, ojo, nodos }: Props) {
  if (!ejemplo && !ojo) return null;
  return (
    <div className={ejemplo && ojo ? estilos.pareja : undefined}>
      {ejemplo ? (
        <div className={estilos.ejemplo}>
          <p className={estilos.etiqueta}><span aria-hidden="true">🏭</span> Ejemplo real</p>
          <p className={estilos.texto}><ConSiglas texto={ejemplo} /></p>
          <ol className={estilos.pasos} aria-label="Los pasos del ejemplo">
            {nodos.map((nodo, i) => (
              <Fragment key={nodo.texto}>
                {i > 0 ? <li className={estilos.flecha} aria-hidden="true">→</li> : null}
                <li className={estilos.paso} style={{ '--color-clave': `var(--ilu-${nodo.color})`, '--color-clave-fondo': `var(--ilu-${nodo.color}-fondo)` } as CSSProperties}>
                  <span className={estilos.numero} aria-hidden="true">{i + 1}</span>{nodo.texto}
                </li>
              </Fragment>
            ))}
          </ol>
        </div>
      ) : null}
      {ojo ? (
        <div className={estilos.ojo}>
          <p className={estilos.etiqueta}><span aria-hidden="true">⚠️</span> Ojo, error típico</p>
          <p className={estilos.texto}><ConSiglas texto={ojo} /></p>
        </div>
      ) : null}
    </div>
  );
}
