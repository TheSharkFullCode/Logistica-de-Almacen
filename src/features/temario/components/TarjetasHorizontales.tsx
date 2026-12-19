// Tarjetas en horizontal: insignia de color con el emoji a la izquierda y el texto a la derecha.
import type { Item } from '../../../types/curso';
import { estiloColor } from './ilustraciones/estiloColor';
import Texto, { type Modo } from './Texto';
import Galeria from './Galeria';
import estilos from './TarjetasHorizontales.module.css';

// Colores que se van alternando, del mismo juego que las ilustraciones.
const COLORES = ['azul', 'verde', 'naranja', 'morado', 'cian', 'rosa'];

export default function TarjetasHorizontales({ items, modo }: { items: Item[]; modo: Modo }) {
  return (
    <div className={estilos.rejilla}>
      {items.map((item, i) => (
        <article key={item.id} className={estilos.tarjeta} style={estiloColor(COLORES[i % COLORES.length])}>
          <span className={estilos.insignia} aria-hidden="true">{item.emoji}</span>
          <div className={estilos.cuerpo}>
            <h4 className={estilos.titulo}>{item.titulo}</h4>
            {item.foto ? <Galeria fotos={[item.foto]} /> : null}
            <Texto modo={modo} textoOficial={item.textoOficial} enCorto={item.enCorto} />
          </div>
        </article>
      ))}
    </div>
  );
}
