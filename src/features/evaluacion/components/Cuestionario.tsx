// Cuestionario único de la web (pausas, test del apartado, test del tema y evaluaciones):
// una pregunta cada vez, ✅/❌ y explicación al momento, y un resultado «N de M» sin decimales.
// Si ya estaba aprobado, se enseña recogido con la opción de repetirlo. Se guarda la mejor nota.
import { useState } from 'react';
import type { Pregunta } from '../../../types/curso';
import { barajar } from '../../../lib/barajar';
import { aciertosDeNota, aprobado, corregir } from '../../../lib/corregir';
import { fichaCurso } from '../../../data/indice';
import { acciones, useProgreso } from '../../../store/progresoStore';
import PreguntaPaso from './PreguntaPaso';
import ResultadoCuestionario from './ResultadoCuestionario';
import estilos from './Cuestionario.module.css';
import resultado from './Resultado.module.css';

interface Props {
  id: string;
  preguntas: Pregunta[];
  /** Título de la cabecera, p. ej. «☕ Pausa · ¿Lo tienes?». */
  titulo?: string;
  /** Qué se consigue al aprobar, p. ej. «¡Misión superada! Abajo tienes el botón para seguir 👇». */
  alAprobar?: string;
  /** Versión grande (exámenes y actividades): barra de avance, pregunta en grande y opciones A, B, C, D. */
  grande?: boolean;
  /** Examen al azar: saca otras preguntas al empezar y en cada repetición (en vez de usar siempre las de `preguntas`). */
  sortear?: () => Pregunta[];
}

const ordenar = (preguntas: Pregunta[]) => Object.fromEntries(preguntas.map((p) => [p.id, barajar(p.opciones.map((o) => o.id))]));

export default function Cuestionario({ id, preguntas: fijas, titulo, alAprobar = '¡Aprobado! 🎉', grande, sortear }: Props) {
  const [sorteadas, setSorteadas] = useState(sortear);
  const preguntas = sorteadas ?? fijas;
  const mejor = useProgreso().notas[id];
  const superado = mejor !== undefined && aprobado(mejor, fichaCurso.notaMinima);
  const [enJuego, setEnJuego] = useState(!superado);
  const [orden, setOrden] = useState(() => ordenar(preguntas));
  const [indice, setIndice] = useState(0);
  const [respuestas, setRespuestas] = useState<Record<string, string>>({});
  const [terminado, setTerminado] = useState(false);

  const pregunta = preguntas[indice];
  const elegir = (opcionId: string) => {
    if (!respuestas[pregunta.id]) setRespuestas((prev) => ({ ...prev, [pregunta.id]: opcionId }));
  };
  const avanzar = () => {
    if (indice < preguntas.length - 1) return setIndice(indice + 1);
    acciones.guardarNota(id, corregir(preguntas, respuestas).nota);
    setTerminado(true);
  };
  const repetir = () => {
    const nuevas = sortear?.();
    setSorteadas(nuevas);
    setOrden(ordenar(nuevas ?? fijas));
    setIndice(0);
    setRespuestas({});
    setTerminado(false);
    setEnJuego(true);
  };

  return (
    <div className={grande ? `${estilos.cuestionario} ${estilos.grande}` : estilos.cuestionario}>
      {grande && enJuego && !terminado ? (
        <div className={estilos.avance} aria-hidden="true"><span style={{ width: `${(Object.keys(respuestas).length / preguntas.length) * 100}%` }} /></div>
      ) : null}
      <div className={estilos.cabecera}>
        {titulo ? <p className={estilos.titulo}>{titulo}</p> : <span />}
        {enJuego && !terminado ? (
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
          <p>✅ Ya lo aprobaste · mejor resultado: <strong>{aciertosDeNota(mejor ?? 0, preguntas.length)} de {preguntas.length}</strong></p>
          <button type="button" className={estilos.botonSecundario} onClick={repetir}>🔁 Repetir</button>
        </div>
      ) : terminado ? (
        <ResultadoCuestionario preguntas={preguntas} respuestas={respuestas} alAprobar={alAprobar} onRepetir={repetir} />
      ) : (
        <PreguntaPaso
          key={pregunta.id}
          numero={indice + 1}
          total={preguntas.length}
          pregunta={pregunta}
          orden={orden[pregunta.id]}
          elegida={respuestas[pregunta.id]}
          onElegir={elegir}
          onSiguiente={avanzar}
          letras={grande}
        />
      )}
    </div>
  );
}
