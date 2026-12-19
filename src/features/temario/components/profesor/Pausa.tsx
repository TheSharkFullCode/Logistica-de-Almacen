// ☕ Pausa al final de una sección: preguntas rápidas para comprobar que se ha entendido antes de seguir.
import type { Pregunta } from '../../../../types/curso';
import Cuestionario from '../../../evaluacion/components/Cuestionario';
import { idPausa } from '../../../../lib/misiones';
import estilos from './Profesor.module.css';

export default function Pausa({ bloqueId, preguntas }: { bloqueId: string; preguntas: Pregunta[] }) {
  return (
    <aside className={estilos.pausa} aria-label="Pausa: comprueba lo que has aprendido">
      <p className={estilos.pausaTitulo}>☕ Pausa · ¿Lo tienes?</p>
      <p className={estilos.pausaTexto}>
        Antes de seguir, {preguntas.length === 1 ? 'una pregunta rápida' : `${preguntas.length} preguntas rápidas`}. Si fallas, lee la explicación y repasa lo anterior: es la señal de que algo no ha quedado claro.
      </p>
      <Cuestionario id={idPausa(bloqueId)} preguntas={preguntas} />
    </aside>
  );
}
