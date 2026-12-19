// Base común de las piezas de una sección: etiqueta con emoji y contenido, con un estilo por tipo.
import type { ReactNode } from 'react';
import estilos from './Seccion.module.css';

export type VariantePieza = 'idea' | 'explicacion' | 'ejemplo' | 'ojo' | 'resumen' | 'siglas';

interface Props {
  variante: VariantePieza;
  /** Sin emoji ni etiqueta, la pieza va sin rótulo (p. ej. dentro de una pestaña que ya lo dice). */
  emoji?: string;
  etiqueta?: string;
  children: ReactNode;
}

export default function Pieza({ variante, emoji, etiqueta, children }: Props) {
  return (
    <div className={`${estilos.pieza} ${estilos[variante]}`}>
      {etiqueta ? (
        <p className={estilos.etiqueta}>
          <span aria-hidden="true">{emoji}</span> {etiqueta}
        </p>
      ) : null}
      {children}
    </div>
  );
}
