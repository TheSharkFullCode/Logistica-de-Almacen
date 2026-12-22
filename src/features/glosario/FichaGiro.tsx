// Una ficha del glosario en su tarjeta que gira.
import TarjetaGiro from '../../components/TarjetaGiro';
import type { Ficha } from './fichas';
import estilos from './FichaGiro.module.css';

interface Props {
  ficha: Ficha;
  volteada: boolean;
  onVoltear: () => void;
  grande?: boolean;
}

export default function FichaGiro({ ficha, volteada, onVoltear, grande }: Props) {
  return (
    <TarjetaGiro
      volteada={volteada}
      onVoltear={onVoltear}
      grande={grande}
      frente={
        <>
          <span className={estilos.etiqueta}>{ficha.etiqueta}</span>
          <strong className={grande ? estilos.terminoGrande : estilos.termino}>{ficha.frente}</strong>
          <span className={estilos.pista}>↻ Toca para girar</span>
          <span className={estilos.marca} aria-hidden="true">{ficha.emoji}</span>
        </>
      }
      dorso={
        <>
          <strong className={estilos.repite}>{ficha.frente}</strong>
          {ficha.dorso.map((texto, i) => (
            <span key={texto} className={`${ficha.dorso.length > 1 && i === 0 ? estilos.resaltado : ''} ${grande ? estilos.definicionGrande : estilos.definicion}`}>{texto}</span>
          ))}
        </>
      }
    />
  );
}
