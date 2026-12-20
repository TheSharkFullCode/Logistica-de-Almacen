// Base común de las piezas de una sección: etiqueta con emoji y contenido, con un estilo por tipo.
import type { ReactNode } from 'react';
import estilos from './Seccion.module.css';

export type VariantePieza = 'idea' | 'explicacion' | 'ejemplo' | 'ojo' | 'resumen' | 'siglas';

interface Props {
  variante: VariantePieza;
  /** Sin emoji ni etiqueta, la pieza va sin rótulo (p. ej. dentro de una pestaña que ya lo dice). */
  emoji?: string;
  etiqueta?: string;
  /** Mini-avatar opcional del profesor en la esquina (N-07). */
  avatar?: string;
  children: ReactNode;
}

export default function Pieza({ variante, emoji, etiqueta, avatar, children }: Props) {
  return (
    <div className={`${estilos.pieza} ${estilos[variante]}`}>
      {avatar ? <img className={estilos.miniAvatar} src={avatar} alt="" aria-hidden="true" /> : null}
      {etiqueta ? (
        <p className={estilos.etiqueta}>
          <span aria-hidden="true">{emoji}</span> {etiqueta}
        </p>
      ) : null}
      {children}
    </div>
  );
}
