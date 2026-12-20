// 💡 La frase esencial de la sección.
import Pieza from './Pieza';
import estilos from './Seccion.module.css';
import ConSiglas from '../ConSiglas';

/** Estilo de presentación: se turna entre secciones para que dos seguidas no se vean iguales. */
export type EstiloPar = 'tarjetas' | 'pizarra' | 'subrayador' | 'postit';

export default function IdeaClave({ texto, estilo = 'tarjetas' }: { texto: string; estilo?: EstiloPar }) {
  return (
    <Pieza variante="idea" emoji="💡" etiqueta="Idea clave" clase={estilos[`idea_${estilo}`]}>
      <p className={estilos.ideaTexto}><ConSiglas texto={texto} /></p>
    </Pieza>
  );
}
