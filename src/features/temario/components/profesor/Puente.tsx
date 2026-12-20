// ➡️ Frase del profesor que enlaza una sección con la siguiente. Con «siguiente», la tarjeta entera es el botón para ir.
import { Link, type To } from 'react-router';
import ConSiglas from '../ConSiglas';
import estilos from './Profesor.module.css';

interface Props {
  texto?: string;
  siguiente?: { titulo: string; to: To };
}

export default function Puente({ texto, siguiente }: Props) {
  const contenido = (
    <>
      <span className={estilos.puenteIcono} aria-hidden="true">→</span>
      <p className={estilos.puenteTexto}>
        <strong className={estilos.puenteEtiqueta}>{siguiente ? `A continuación · ${siguiente.titulo}` : 'A continuación'}</strong>
        {texto ? <ConSiglas texto={texto} /> : null}
      </p>
      {siguiente ? <span className={estilos.puenteBoton} aria-hidden="true">Siguiente →</span> : null}
    </>
  );
  return siguiente ? (
    <Link to={siguiente.to} className={`${estilos.puente} ${estilos.puenteEnlace}`}>{contenido}</Link>
  ) : (
    <div className={estilos.puente}>{contenido}</div>
  );
}
