// Una pregunta con sus opciones; tras corregir marca la correcta, la elegida y muestra la explicación.
import type { Pregunta } from '../../../types/curso';
import estilos from './Cuestionario.module.css';
import ConSiglas from '../../temario/components/ConSiglas';

interface Props {
  numero: number;
  pregunta: Pregunta;
  orden: string[];
  elegida: string | undefined;
  corregida: boolean;
  onElegir: (opcionId: string) => void;
}

function claseOpcion(id: string, { pregunta, elegida, corregida }: Pick<Props, 'pregunta' | 'elegida' | 'corregida'>): string {
  if (!corregida) return id === elegida ? `${estilos.opcion} ${estilos.elegida}` : estilos.opcion;
  if (id === pregunta.correcta) return `${estilos.opcion} ${estilos.correcta}`;
  if (id === elegida) return `${estilos.opcion} ${estilos.incorrecta}`;
  return estilos.opcion;
}

export default function PreguntaCard({ numero, pregunta, orden, elegida, corregida, onElegir }: Props) {
  const acertada = elegida === pregunta.correcta;
  return (
    <div className={estilos.pregunta} role="group" aria-labelledby={`enunciado-${pregunta.id}`}>
      <p id={`enunciado-${pregunta.id}`} className={estilos.enunciado}>{numero}. <ConSiglas texto={pregunta.enunciado} /></p>
      <div className={estilos.opciones}>
        {orden.map((opcionId) => {
          const opcion = pregunta.opciones.find((o) => o.id === opcionId);
          return opcion ? (
            <button
              key={opcion.id}
              type="button"
              aria-pressed={opcion.id === elegida}
              disabled={corregida}
              className={claseOpcion(opcion.id, { pregunta, elegida, corregida })}
              onClick={() => onElegir(opcion.id)}
            >
              <ConSiglas texto={opcion.texto} />
            </button>
          ) : null;
        })}
      </div>
      {corregida ? (
        <p className={acertada ? estilos.explicacionBien : estilos.explicacionMal}>
          {acertada ? '✅ ¡Bien!' : '❌ No es esa.'} <ConSiglas texto={pregunta.explicacion} />
        </p>
      ) : null}
    </div>
  );
}
