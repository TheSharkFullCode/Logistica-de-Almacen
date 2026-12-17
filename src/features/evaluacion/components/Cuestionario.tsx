// Cuestionario reutilizable (repasos y evaluaciones): opciones barajadas, corrección y explicación.
import { useState } from 'react';
import type { Pregunta } from '../../../types/curso';
import { barajar } from '../../../lib/barajar';
import { aprobado, corregir, type Resultado } from '../../../lib/corregir';
import { fichaCurso } from '../../../data/indice';
import { acciones } from '../../../store/progresoStore';
import PreguntaCard from './PreguntaCard';
import estilos from './Cuestionario.module.css';

interface Props {
  id: string;
  preguntas: Pregunta[];
}

function prepararOrden(preguntas: Pregunta[]): Record<string, string[]> {
  return Object.fromEntries(preguntas.map((p) => [p.id, barajar(p.opciones.map((o) => o.id))]));
}

export default function Cuestionario({ id, preguntas }: Props) {
  const [orden, setOrden] = useState(() => prepararOrden(preguntas));
  const [respuestas, setRespuestas] = useState<Record<string, string>>({});
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [aviso, setAviso] = useState('');

  const responder = (preguntaId: string, opcionId: string) => {
    if (resultado) return;
    setAviso('');
    setRespuestas((prev) => ({ ...prev, [preguntaId]: opcionId }));
  };

  const comprobar = () => {
    const faltan = preguntas.filter((p) => !respuestas[p.id]).length;
    if (faltan > 0) {
      setAviso(`Te ${faltan === 1 ? 'falta 1 pregunta' : `faltan ${faltan} preguntas`} por responder.`);
      return;
    }
    const r = corregir(preguntas, respuestas);
    setResultado(r);
    acciones.guardarNota(id, r.nota);
  };

  const repetir = () => {
    setOrden(prepararOrden(preguntas));
    setRespuestas({});
    setResultado(null);
    setAviso('');
  };

  return (
    <div className={estilos.cuestionario}>
      {preguntas.map((pregunta, i) => (
        <PreguntaCard
          key={pregunta.id}
          numero={i + 1}
          pregunta={pregunta}
          orden={orden[pregunta.id]}
          elegida={respuestas[pregunta.id]}
          corregida={resultado !== null}
          onElegir={(opcionId) => responder(pregunta.id, opcionId)}
        />
      ))}

      {/* Región siempre montada para que los lectores de pantalla anuncien el resultado. */}
      <div role="status" aria-live="polite">
        {resultado ? (
          <div className={aprobado(resultado.nota, fichaCurso.notaMinima) ? estilos.resultadoBien : estilos.resultadoMal}>
            <strong>{aprobado(resultado.nota, fichaCurso.notaMinima) ? '🎉' : '💪'} {resultado.aciertos} de {resultado.total} · nota {resultado.nota}</strong>
            <button type="button" className={estilos.repetir} onClick={repetir}>🔁 Repetir</button>
          </div>
        ) : null}
      </div>
      {resultado ? null : (
        <div className={estilos.acciones}>
          <button type="button" className={estilos.comprobar} onClick={comprobar}>✅ Corregir</button>
          {aviso ? <p className={estilos.aviso} role="alert">{aviso}</p> : null}
        </div>
      )}
    </div>
  );
}
