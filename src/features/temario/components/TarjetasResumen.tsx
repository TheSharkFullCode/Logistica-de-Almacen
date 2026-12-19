// Resumen tipo infografía: mini tarjetas en rejilla, cada una con su imagen, su color y lo esencial en 1-2 líneas.
// Para repasar de un vistazo lo que otra sección explica con toda la teoría.
import type { Item } from '../../../types/curso';
import { estiloColor } from './ilustraciones/estiloColor';
import Texto, { type Modo } from './Texto';
import Galeria from './Galeria';
import estilos from './TarjetasResumen.module.css';

const COLORES = ['naranja', 'ambar', 'azul', 'morado', 'verde', 'cian'];

export default function TarjetasResumen({ items, modo }: { items: Item[]; modo: Modo }) {
  return (
    <ol className={estilos.rejilla}>
      {items.map((item, i) => (
        <li key={item.id} className={estilos.tarjeta} style={estiloColor(COLORES[i % COLORES.length])}>
          {item.foto ? <div className={estilos.foto}><Galeria fotos={[item.foto]} /></div> : null}
          <div className={estilos.cabecera}>
            <span className={estilos.insignia} aria-hidden="true">{item.emoji}</span>
            <h4 className={estilos.titulo}>{item.titulo}</h4>
          </div>
          <div className={estilos.texto}>
            <Texto modo={modo} textoOficial={item.textoOficial} enCorto={item.enCorto} />
          </div>
        </li>
      ))}
    </ol>
  );
}
