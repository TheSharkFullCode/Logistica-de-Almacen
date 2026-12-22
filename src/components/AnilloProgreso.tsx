// Anillo de progreso accesible: se llena al abrir la página.
import estilos from './AnilloProgreso.module.css';

const RADIO = 42;
const VUELTA = 2 * Math.PI * RADIO;

export default function AnilloProgreso({ valor, etiqueta }: { valor: number; etiqueta: string }) {
  return (
    <div className={estilos.progreso}>
      <div className={estilos.anillo} role="progressbar" aria-label={etiqueta} aria-valuenow={valor} aria-valuemin={0} aria-valuemax={100}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle className={estilos.pista} cx="50" cy="50" r={RADIO} />
          {valor > 0 ? <circle className={estilos.relleno} cx="50" cy="50" r={RADIO} strokeDasharray={VUELTA} strokeDashoffset={VUELTA * (1 - valor / 100)} /> : null}
        </svg>
        <strong>{valor}%</strong>
      </div>
      <span>{etiqueta}</span>
    </div>
  );
}
