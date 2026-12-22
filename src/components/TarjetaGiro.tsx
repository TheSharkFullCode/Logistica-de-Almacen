// 🃏 Tarjeta que se da la vuelta: delante el concepto, detrás su definición.
import type { ReactNode } from 'react';
import estilos from './TarjetaGiro.module.css';

interface Props {
  frente: ReactNode;
  dorso: ReactNode;
  volteada: boolean;
  onVoltear: () => void;
  /** Tarjeta grande del modo estudio. */
  grande?: boolean;
}

export default function TarjetaGiro({ frente, dorso, volteada, onVoltear, grande }: Props) {
  return (
    <button type="button" aria-pressed={volteada} className={`${estilos.tarjeta} ${volteada ? estilos.volteada : ''} ${grande ? estilos.grande : ''}`} onClick={onVoltear}>
      <span className={estilos.giro}>
        <span className={`${estilos.cara} ${estilos.frente}`} aria-hidden={volteada}>{frente}</span>
        <span className={`${estilos.cara} ${estilos.dorso}`} aria-hidden={!volteada}>{dorso}</span>
      </span>
    </button>
  );
}
