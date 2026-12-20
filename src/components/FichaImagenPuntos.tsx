// 🖼️ Ficha «imagen grande + puntos numerados»: para secciones con 3-5 ideas que una imagen resume.
// Título con la palabra clave en color, imagen vertical a la izquierda y cada punto en su tarjeta con un hexágono numerado.
import type { CSSProperties, ReactNode } from 'react';
import estilos from './FichaImagenPuntos.module.css';

export interface PuntoFicha {
  etiqueta: string;
  contenido: ReactNode;
}

interface Props {
  /** Palabra o palabras clave del título, en color. */
  clave: string;
  /** Resto del título, en el color normal del texto. */
  resto?: string;
  imagen: string;
  /** Texto alternativo; vacío si la imagen es decorativa. */
  alt?: string;
  puntos: PuntoFicha[];
  idTitulo?: string;
  children?: ReactNode;
}

// Colores de los hexágonos, en orden (se repiten si hay más puntos).
const COLORES = ['var(--ficha-1)', 'var(--ficha-2)', 'var(--ficha-3)', 'var(--ficha-4)', 'var(--ficha-5)'];

export default function FichaImagenPuntos({ clave, resto, imagen, alt = '', puntos, idTitulo, children }: Props) {
  return (
    <div className={estilos.ficha}>
      <h2 id={idTitulo} className={estilos.titulo}>
        <span className={estilos.clave}>{clave}</span>{resto ? ` ${resto}` : null}
      </h2>
      <div className={estilos.cuerpo}>
        <div className={estilos.imagenCaja}>
          <img className={estilos.imagen} src={imagen} alt={alt} aria-hidden={alt ? undefined : true} />
        </div>
        <ol className={estilos.puntos}>
          {puntos.map((p, i) => (
            <li key={p.etiqueta} className={estilos.punto} style={{ '--color-punto': COLORES[i % COLORES.length] } as CSSProperties}>
              <span className={estilos.hexagono} aria-hidden="true">{i + 1}</span>
              <div className={estilos.tarjeta}>
                <h3 className={estilos.etiqueta}>{p.etiqueta}</h3>
                {p.contenido}
              </div>
            </li>
          ))}
        </ol>
      </div>
      {children ? <div className={estilos.pie}>{children}</div> : null}
    </div>
  );
}
