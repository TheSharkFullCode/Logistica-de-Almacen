// 💡 La frase esencial de la sección.
import Pieza from './Pieza';
import estilos from './Seccion.module.css';
import ConSiglas from '../ConSiglas';

export default function IdeaClave({ texto }: { texto: string }) {
  return (
    <Pieza variante="idea" emoji="💡" etiqueta="Idea clave">
      <p className={estilos.ideaTexto}><ConSiglas texto={texto} /></p>
    </Pieza>
  );
}
