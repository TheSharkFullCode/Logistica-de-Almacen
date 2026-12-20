// ➡️ Frase del profesor que enlaza una sección con la siguiente: así se ve el hilo del aprendizaje.
import ConSiglas from '../ConSiglas';
import estilos from './Profesor.module.css';

export default function Puente({ texto }: { texto: string }) {
  return (
    <p className={estilos.puente}>
      <span aria-hidden="true">➡️</span> <ConSiglas texto={texto} />
    </p>
  );
}
