// ➡️ Frase del profesor que enlaza una sección con la siguiente: así se ve el hilo del aprendizaje.
import ConSiglas from '../ConSiglas';
import estilos from './Profesor.module.css';

export default function Puente({ texto }: { texto: string }) {
  return (
    <div className={estilos.puente}>
      <span className={estilos.puenteIcono} aria-hidden="true">→</span>
      <p className={estilos.puenteTexto}><strong className={estilos.puenteEtiqueta}>A continuación</strong> <ConSiglas texto={texto} /></p>
    </div>
  );
}
