// Resultado de la pausa, sin decimales: «3 de 3 · ¡Misión superada!» con confeti, o qué repasar y repetir.
import type { Pregunta } from '../../../../../types/curso';
import { aprobado, corregir } from '../../../../../lib/corregir';
import { fichaCurso } from '../../../../../data/indice';
import ConSiglas from '../../ConSiglas';
import Confeti from './Confeti';
import estilos from './Resultado.module.css';
import botones from './Pausa.module.css';

interface Props {
  preguntas: Pregunta[];
  respuestas: Record<string, string>;
  onRepetir: () => void;
}

export default function ResultadoPausa({ preguntas, respuestas, onRepetir }: Props) {
  const { aciertos, total, nota, falladas } = corregir(preguntas, respuestas);
  const bien = aprobado(nota, fichaCurso.notaMinima);
  return (
    <div className={bien ? estilos.resultadoBien : estilos.resultadoMal} role="status">
      {bien ? <Confeti /> : null}
      <p className={estilos.marcador}>{bien ? '🎉' : '💪'} {aciertos} de {total}</p>
      <p className={estilos.mensaje}>
        {bien ? '¡Misión superada! Abajo tienes el botón para seguir 👇' : `Aún no: necesitas acertar más de la mitad para abrir la siguiente misión.`}
      </p>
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
