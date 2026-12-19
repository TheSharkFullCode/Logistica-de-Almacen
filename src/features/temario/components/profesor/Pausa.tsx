// ☕ Pausa al final de una misión: una pregunta cada vez, corrección al momento y un resultado amable.
// Aprobarla abre la siguiente misión. Si ya estaba aprobada, se enseña recogida con la opción de repetirla.
import { useState } from 'react';
import type { Pregunta } from '../../../../types/curso';
import { barajar } from '../../../../lib/barajar';
import { aprobado, corregir, NOTA_MAXIMA } from '../../../../lib/corregir';
import { idPausa } from '../../../../lib/misiones';
import { fichaCurso } from '../../../../data/indice';
import { acciones, useProgreso } from '../../../../store/progresoStore';
import PreguntaPausa from './pausa/PreguntaPausa';
import ResultadoPausa from './pausa/ResultadoPausa';
import estilos from './pausa/Pausa.module.css';
import resultado from './pausa/Resultado.module.css';

const ordenar = (preguntas: Pregunta[]) => Object.fromEntries(preguntas.map((p) => [p.id, barajar(p.opciones.map((o) => o.id))]));

export default function Pausa({ bloqueId, preguntas }: { bloqueId: string; preguntas: Pregunta[] }) {
  const id = idPausa(bloqueId);
  const mejor = useProgreso().notas[id];
  const superada = mejor !== undefined && aprobado(mejor, fichaCurso.notaMinima);
  const [enJuego, setEnJuego] = useState(!superada);
  const [orden, setOrden] = useState(() => ordenar(preguntas));
  const [indice, setIndice] = useState(0);
  const [respuestas, setRespuestas] = useState<Record<string, string>>({});
  const [terminada, setTerminada] = useState(false);

  const pregunta = preguntas[indice];
  const elegir = (opcionId: string) => {
    if (!respuestas[pregunta.id]) setRespuestas((prev) => ({ ...prev, [pregunta.id]: opcionId }));
  };
  const avanzar = () => {
    if (indice < preguntas.length - 1) return setIndice(indice + 1);
    acciones.guardarNota(id, corregir(preguntas, respuestas).nota);
    setTerminada(true);
  };
  const repetir = () => {
    setOrden(ordenar(preguntas));
    setIndice(0);
    setRespuestas({});
    setTerminada(false);
    setEnJuego(true);
  };

  return (
    <aside className={estilos.pausa} aria-label="Pausa: comprueba lo que has aprendido">
      <div className={estilos.cabecera}>
        <p className={estilos.titulo}>☕ Pausa · ¿Lo tienes?</p>
        {enJuego && !terminada ? (
          <ol className={estilos.puntos} aria-label={`Pregunta ${indice + 1} de ${preguntas.length}`}>
            {preguntas.map((p, i) => {
              const r = respuestas[p.id];
              const clase = r ? (r === p.correcta ? estilos.puntoBien : estilos.puntoMal) : i === indice ? estilos.puntoActual : estilos.punto;
              return <li key={p.id} className={clase} />;
            })}
          </ol>
        ) : null}
      </div>

      {!enJuego ? (
        <div className={resultado.superada}>
          <p>✅ Ya superaste esta pausa · mejor resultado: <strong>{Math.round(((mejor ?? 0) / NOTA_MAXIMA) * preguntas.length)} de {preguntas.length}</strong></p>
          <button type="button" className={estilos.botonSecundario} onClick={repetir}>🔁 Repetir</button>
        </div>
      ) : terminada ? (
        <ResultadoPausa preguntas={preguntas} respuestas={respuestas} onRepetir={repetir} />
      ) : (
        <PreguntaPausa
          key={pregunta.id}
          numero={indice + 1}
          total={preguntas.length}
          pregunta={pregunta}
          orden={orden[pregunta.id]}
          elegida={respuestas[pregunta.id]}
          onElegir={elegir}
          onSiguiente={avanzar}
        />
      )}
    </aside>
  );
}
