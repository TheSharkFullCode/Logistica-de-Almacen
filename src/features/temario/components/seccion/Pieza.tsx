// Base común de las piezas de una sección: etiqueta con emoji y contenido, con un estilo por tipo.
import type { ReactNode } from 'react';
import estilos from './Seccion.module.css';

export type VariantePieza = 'idea' | 'concepto' | 'explicacion' | 'ejemplo' | 'ojo' | 'resumen' | 'siglas';

interface Props {
  variante: VariantePieza;
  emoji: string;
  etiqueta: string;
  children: ReactNode;
}

export default function Pieza({ variante, emoji, etiqueta, children }: Props) {
  return (
    <div className={`${estilos.pieza} ${estilos[variante]}`}>
      <p className={estilos.etiqueta}>
        <span aria-hidden="true">{emoji}</span> {etiqueta}
      </p>
      {children}
    </div>
  );
}
