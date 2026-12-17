// Barra de progreso accesible con su porcentaje.
import estilos from './BarraProgreso.module.css';

interface Props {
  valor: number;
  etiqueta: string;
  /** Sobre degradado (texto blanco) o sobre superficie normal. */
  sobreDegradado?: boolean;
  /** Color del relleno (una variable CSS, p. ej. var(--color-m1)). Por defecto, el degradado principal. */
  color?: string;
}

export default function BarraProgreso({ valor, etiqueta, sobreDegradado = false, color }: Props) {
  return (
    <div className={sobreDegradado ? `${estilos.caja} ${estilos.sobreDegradado}` : estilos.caja}>
      <div className={estilos.cabecera}>
        <span>{etiqueta}</span>
        <strong>{valor}%</strong>
      </div>
      <div className={estilos.pista} role="progressbar" aria-label={etiqueta} aria-valuenow={valor} aria-valuemin={0} aria-valuemax={100}>
        <span className={estilos.relleno} style={{ width: `${valor}%`, background: color }} />
      </div>
    </div>
  );
}
