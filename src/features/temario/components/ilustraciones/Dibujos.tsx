// Dibujos propios en SVG: el palé (2 y 4 entradas) y las alturas de los almacenes según su automatización.
import type { Ilustracion } from '../../../../types/ilustracion';
import Nodo from './Nodo';
import { estiloColor } from './estiloColor';
import estilos from './Ilustracion.module.css';

/** Lateral del palé en perspectiva: un tramo entre dos puntos de su fondo (0 = delante, 1 = detrás). */
function tramoLateral(desde: number, hasta: number): string {
  const punto = (t: number, y: number) => `${140 + 60 * t},${y - 30 * t}`;
  return [punto(desde, 52), punto(hasta, 52), punto(hasta, 78), punto(desde, 78)].join(' ');
}

/** Palé en perspectiva: tablero, 3 tacos delante y, de lado, cerrado (2 entradas) o con huecos (4 entradas). */
function Pale({ cuatroEntradas }: { cuatroEntradas: boolean }) {
  const tacosLaterales = cuatroEntradas ? [[0, 0.2], [0.4, 0.6], [0.8, 1]] : [[0, 1]];
  return (
    <svg viewBox="0 0 220 120" className={estilos.svg} aria-hidden="true">
      <polygon points="20,40 140,40 200,10 80,10" className={estilos.trazoClaro} />
      <rect x="20" y="40" width="120" height="12" className={estilos.trazo} />
      <polygon points="140,40 200,10 200,22 140,52" className={estilos.trazo} />
      {[20, 68, 116].map((x) => <rect key={x} x={x} y="52" width="24" height="26" className={estilos.trazo} />)}
      {tacosLaterales.map(([desde, hasta]) => <polygon key={desde} points={tramoLateral(desde, hasta)} className={estilos.trazo} />)}
      <rect x="20" y="78" width="120" height="10" className={estilos.trazo} />
      <polygon points="140,78 200,48 200,58 140,88" className={estilos.trazo} />
      <text x="80" y="108" textAnchor="middle" className={estilos.svgTexto}>⬆ entran por delante</text>
      {cuatroEntradas ? <text x="178" y="104" textAnchor="middle" className={estilos.svgTexto}>⬉ y de lado</text> : null}
    </svg>
  );
}

/** Tres almacenes: altura y anchura de pasillo según el grado de automatización. */
function Alturas({ ilustracion }: { ilustracion: Ilustracion }) {
  const edificios = [
    { alto: 70, pasillo: 34 },
    { alto: 150, pasillo: 18 },
    { alto: 210, pasillo: 8 },
  ];
  return (
    <div className={estilos.comparar}>
      {ilustracion.nodos.map((nodo, i) => {
        const { alto, pasillo } = edificios[i] ?? edificios[0];
        return (
          <div key={nodo.texto} className={estilos.columna} style={estiloColor(nodo.color)}>
            <svg viewBox="0 0 120 230" className={estilos.svgAlto} aria-hidden="true">
              <rect x={60 - pasillo / 2 - 30} y={220 - alto} width="30" height={alto} className={estilos.trazo} />
              <rect x={60 + pasillo / 2} y={220 - alto} width="30" height={alto} className={estilos.trazo} />
              {Array.from({ length: Math.floor(alto / 20) }, (_, n) => (
                <line key={n} x1={60 - pasillo / 2 - 30} x2={60 + pasillo / 2 + 30} y1={220 - (n + 1) * 20} y2={220 - (n + 1) * 20} className={estilos.linea} />
              ))}
              <line x1="0" x2="120" y1="220" y2="220" className={estilos.suelo} />
            </svg>
            <Nodo nodo={nodo} />
          </div>
        );
      })}
    </div>
  );
}

export function DibujoIlustracion({ ilustracion }: { ilustracion: Ilustracion }) {
  if (ilustracion.dibujo === 'alturas') return <Alturas ilustracion={ilustracion} />;
  return (
    <div className={estilos.comparar}>
      {ilustracion.nodos.map((nodo, i) => (
        <div key={nodo.texto} className={estilos.columna} style={estiloColor(nodo.color)}>
          <Pale cuatroEntradas={i > 0} />
          <Nodo nodo={nodo} />
        </div>
      ))}
    </div>
  );
}
