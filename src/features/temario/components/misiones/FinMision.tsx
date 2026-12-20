// Al terminar una misión: botón a la siguiente si la pausa está aprobada, o el candado explicando qué falta.
import { Link } from 'react-router';
import type { Mision } from '../../../../lib/misiones';
import estilos from './Misiones.module.css';

interface Props {
  actual: Mision;
  siguiente: Mision;
  abierta: boolean;
  ruta: string;
}

export default function FinMision({ actual, siguiente, abierta, ruta }: Props) {
  if (!abierta) {
    return (
      <div className={estilos.candado} role="status">
        <span className={estilos.candadoIcono} aria-hidden="true">🔒</span>
        <div>
          <strong>La misión {siguiente.numero} está cerrada</strong>
          <p>Aprueba la pausa ☕ de arriba para abrirla. Si fallas, lee las explicaciones y repítela.</p>
        </div>
      </div>
    );
  }
  return (
    <Link to={{ pathname: ruta, hash: siguiente.bloques[0].id }} className={estilos.siguiente}>
      <img className={estilos.siguienteAvatar} src="/fotos/profesor/prof-celebra.png" alt="" aria-hidden="true" />
      <span>
        <small>¡Misión {actual.numero} superada!</small>
        <strong>Misión {siguiente.numero}: {siguiente.bloques[0].titulo} →</strong>
      </span>
    </Link>
  );
}
