// Una pregunta del cuestionario: opciones en cuadrícula y, al elegir, ✅ / ❌ con la explicación al momento.
import type { Pregunta } from '../../../types/curso';
import ConSiglas from '../../temario/components/ConSiglas';
import estilos from './Cuestionario.module.css';

interface Props {
  numero: number;
  total: number;
  pregunta: Pregunta;
  orden: string[];
  elegida?: string;
  onElegir: (opcionId: string) => void;
  onSiguiente: () => void;
  /** Pone A, B, C, D delante de cada opción. */
  letras?: boolean;
}

export default function PreguntaPaso({ numero, total, pregunta, orden, elegida, onElegir, onSiguiente, letras }: Props) {
  const acertada = elegida === pregunta.correcta;
  const correcta = pregunta.opciones.find((o) => o.id === pregunta.correcta);
  const clase = (id: string) => {
    if (!elegida) return estilos.opcion;
    if (id === pregunta.correcta) return `${estilos.opcion} ${estilos.opcionBien}`;
    return id === elegida ? `${estilos.opcion} ${estilos.opcionMal}` : `${estilos.opcion} ${estilos.opcionApagada}`;
  };
  return (
    <div role="group" aria-labelledby={`pp-${pregunta.id}`}>
      <p className={estilos.contador}>Pregunta {numero} de {total}</p>
      <p id={`pp-${pregunta.id}`} className={estilos.enunciado}><ConSiglas texto={pregunta.enunciado} /></p>
      <div className={pregunta.opciones.length === 2 ? `${estilos.opciones} ${estilos.dos}` : estilos.opciones}>
        {orden.map((opcionId, i) => {
          const opcion = pregunta.opciones.find((o) => o.id === opcionId);
          return opcion ? (
            <button key={opcion.id} type="button" className={clase(opcion.id)} disabled={Boolean(elegida)} aria-pressed={opcion.id === elegida} onClick={() => onElegir(opcion.id)}>
              {letras ? <span className={estilos.letra} aria-hidden="true">{'ABCDEF'[i]}</span> : null}
              {opcion.texto}
            </button>
          ) : null;
        })}
      </div>
      <div role="status" aria-live="polite">
        {elegida ? (
          <div className={acertada ? estilos.explicacionBien : estilos.explicacionMal}>
            <strong>{acertada ? '✅ ¡Bien!' : `❌ No es esa. La correcta: «${correcta?.texto ?? ''}»`}</strong>
            <p><ConSiglas texto={pregunta.explicacion} /></p>
            <button type="button" className={estilos.boton} onClick={onSiguiente}>
              {numero < total ? 'Siguiente pregunta →' : 'Ver resultado →'}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
