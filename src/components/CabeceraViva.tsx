// Cabecera viva de una página: degradado propio, foto o profesor a la derecha y lo que se le ponga dentro.
import type { ReactNode } from 'react';
import type { PoseProfesor } from './Profesor';
import estilos from './CabeceraViva.module.css';

interface Props {
  titulo: string;
  texto: ReactNode;
  color?: 'azul' | 'violeta' | 'cian' | 'naranja';
  foto?: string;
  profesor?: PoseProfesor;
  /** Más baja y con el título más pequeño, para que el contenido empiece antes. */
  compacta?: boolean;
  children?: ReactNode;
}

export default function CabeceraViva({ titulo, texto, color = 'azul', foto, profesor, compacta, children }: Props) {
  return (
    <header className={`${estilos.cabecera} ${estilos[color]} ${compacta ? estilos.compacta : ''}`}>
      {foto ? <img className={estilos.foto} src={foto} alt="" aria-hidden="true" /> : null}
      {profesor ? <img className={estilos.profesor} src={`/fotos/profesor/prof-${profesor}.png`} alt="" aria-hidden="true" /> : null}
      <div className={estilos.contenido}>
        <h1>{titulo}</h1>
        <p>{texto}</p>
        {children}
      </div>
    </header>
  );
}
