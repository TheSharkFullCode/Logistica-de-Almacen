// ☕ Pausa al final de una misión: el cuestionario único con su color ámbar. Aprobarla abre la siguiente misión.
import type { Pregunta } from '../../../../types/curso';
import { idPausa } from '../../../../lib/misiones';
import Cuestionario from '../../../evaluacion/components/Cuestionario';
import estilos from './Profesor.module.css';

export default function Pausa({ bloqueId, preguntas }: { bloqueId: string; preguntas: Pregunta[] }) {
  return (
    <aside className={estilos.pausa} aria-label="Pausa: comprueba lo que has aprendido">
      <Cuestionario id={idPausa(bloqueId)} preguntas={preguntas} titulo="☕ Pausa · ¿Lo tienes?" alAprobar="¡Misión superada! Abajo tienes el botón para seguir 👇" />
    </aside>
  );
}
