// Resultado del cuestionario, sin decimales: «3 de 3» con confeti al aprobar, o qué repasar y repetir.
import type { Pregunta } from '../../../types/curso';
import { aprobado, corregir } from '../../../lib/corregir';
import { fichaCurso } from '../../../data/indice';
import ConSiglas from '../../temario/components/ConSiglas';
import Profesor from '../../../components/Profesor';
import Confeti from './Confeti';
import estilos from './Resultado.module.css';
import botones from './Cuestionario.module.css';

interface Props {
  preguntas: Pregunta[];
  respuestas: Record<string, string>;
  alAprobar: string;
  onRepetir: () => void;
}

export default function ResultadoCuestionario({ preguntas, respuestas, alAprobar, onRepetir }: Props) {
  const { aciertos, total, nota, falladas } = corregir(preguntas, respuestas);
  const bien = aprobado(nota, fichaCurso.notaMinima);
  return (
    <div className={bien ? estilos.resultadoBien : estilos.resultadoMal} role="status">
      {bien ? <Confeti /> : null}
      <Profesor pose={bien ? 'celebra' : 'piensa'} tamano="pequeno">
        <p className={estilos.marcador}>{bien ? '🎉' : '💪'} {aciertos} de {total}</p>
        <p className={estilos.mensaje}>
          {bien ? alAprobar : 'Aún no: necesitas acertar al menos la mitad para aprobar.'}
        </p>
      </Profesor>
      {falladas.length ? (
        <ul className={estilos.repasar} aria-label="Repasa">
          <li className={estilos.repasarTitulo}>{falladas.length === 1 ? '📌 Repasa la que fallaste:' : '📌 Repasa las que fallaste:'}</li>
          {preguntas.filter((p) => falladas.includes(p.id)).map((p) => (
            <li key={p.id}>
              <ConSiglas texto={p.enunciado} /> → <strong><ConSiglas texto={p.opciones.find((o) => o.id === p.correcta)?.texto ?? ''} /></strong>
            </li>
          ))}
        </ul>
      ) : null}
      <button type="button" className={bien ? botones.botonSecundario : botones.boton} onClick={onRepetir}>🔁 Repetir</button>
    </div>
  );
}
