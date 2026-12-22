// Cabecera grande de página con degradado.
import type { ReactNode } from 'react';
import estilos from './Hero.module.css';

interface Props {
  titulo: string;
  etiqueta?: string;
  subtitulo?: string;
  /** Nombre de la variable de degradado: principal o boton. */
  degradado?: string;
  /** Cabecera baja para las páginas de dentro (tema, apartado, cierre): el contenido empieza antes. */
  compacto?: boolean;
  /** Ilustración decorativa del tema a la derecha de la cabecera. */
  imagen?: string;
  children?: ReactNode;
}

export default function Hero({ titulo, etiqueta, subtitulo, degradado = 'principal', compacto, imagen, children }: Props) {
  const clase = compacto ? `${estilos.hero} ${estilos.compacto}` : estilos.hero;
  return (
    <header className={imagen ? `${clase} ${estilos.conImagen}` : clase} style={compacto ? undefined : { background: `var(--degradado-${degradado})` }}>
      <div className={estilos.contenido}>
        {etiqueta ? <span className={estilos.etiqueta}>{etiqueta}</span> : null}
        <h1 className={estilos.titulo}>{titulo}</h1>
        {subtitulo ? <p className={estilos.subtitulo}>{subtitulo}</p> : null}
        {children}
      </div>
      {imagen ? <img className={estilos.ilustracion} src={imagen} alt="" aria-hidden="true" onError={(e) => { e.currentTarget.style.display = 'none'; }} /> : null}
    </header>
  );
}
