// Fila de iconos con su nombre debajo (p. ej. los 3 factores de un paso), como en una ficha infografía.
import type { IconoConTexto } from '../../../types/curso';
import ConSiglas from './ConSiglas';
import estilos from './Items.module.css';

export default function FilaIconos({ iconos }: { iconos: IconoConTexto[] }) {
  return (
    <ul className={estilos.filaIconos}>
      {iconos.map((icono) => (
        <li key={icono.src}>
          <img src={icono.src} alt="" loading="lazy" />
          <span><ConSiglas texto={icono.texto} /></span>
        </li>
      ))}
    </ul>
  );
}
