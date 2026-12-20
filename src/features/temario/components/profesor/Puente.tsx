// ➡️ Frase del profesor que enlaza una sección con la siguiente: así se ve el hilo del aprendizaje.
import ConSiglas from '../ConSiglas';
import Profesor from '../../../../components/Profesor';
import estilos from './Profesor.module.css';

export default function Puente({ texto }: { texto: string }) {
  return (
    <div className={estilos.puente}>
      <Profesor pose="explica" tamano="pequeno">
        <p><span aria-hidden="true">➡️</span> <ConSiglas texto={texto} /></p>
      </Profesor>
    </div>
  );
}
