// Cabecera grande de página con degradado.
import type { ReactNode } from 'react';
import estilos from './Hero.module.css';

interface Props {
  titulo: string;
  etiqueta?: string;
  subtitulo?: string;
  /** Nombre de la variable de degradado: principal, m1, m2, m3. */
  degradado?: string;
  children?: ReactNode;
}

export default function Hero({ titulo, etiqueta, subtitulo, degradado = 'principal', children }: Props) {
  return (
    <header className={estilos.hero} style={{ background: `var(--degradado-${degradado})` }}>
      {etiqueta ? <span className={estilos.etiqueta}>{etiqueta}</span> : null}
      <h1 className={estilos.titulo}>{titulo}</h1>
      {subtitulo ? <p className={estilos.subtitulo}>{subtitulo}</p> : null}
      {children}
    </header>
  );
}
