// Pinta los items de un bloque según su tipo: tarjetas, pasos numerados o pestañas.
import { useState, type KeyboardEvent } from 'react';
import type { Disposicion, Item, TipoBloque } from '../../../types/curso';
import Texto, { type Modo } from './Texto';
import Galeria from './Galeria';
import TarjetasHorizontales from './TarjetasHorizontales';
import TarjetasResumen from './TarjetasResumen';
import { esLargo } from '../../../lib/disposicionAuto';
import estilos from './Bloque.module.css';

interface Props {
  tipo: TipoBloque;
  items: Item[];
  modo: Modo;
  disposicion?: Disposicion;
}

function Pestanas({ items, modo }: Pick<Props, 'items' | 'modo'>) {
  const [activa, setActiva] = useState(items[0]?.id);
  const item = items.find((i) => i.id === activa) ?? items[0];

  // Flechas izquierda/derecha para cambiar de pestaña con el teclado.
  const mover = (evento: KeyboardEvent<HTMLButtonElement>) => {
    const paso = evento.key === 'ArrowRight' ? 1 : evento.key === 'ArrowLeft' ? -1 : 0;
    if (paso === 0) return;
    const indice = (items.findIndex((i) => i.id === item.id) + paso + items.length) % items.length;
    setActiva(items[indice].id);
    document.getElementById(`pestana-${items[indice].id}`)?.focus();
  };

  return (
    <div>
      <div className={estilos.pestanas} role="tablist">
        {items.map((i) => (
          <button
            key={i.id}
            id={`pestana-${i.id}`}
            type="button"
            role="tab"
            aria-selected={i.id === item.id}
            aria-controls={`panel-${i.id}`}
            tabIndex={i.id === item.id ? 0 : -1}
            className={i.id === item.id ? `${estilos.pestana} ${estilos.pestanaActiva}` : estilos.pestana}
            onClick={() => setActiva(i.id)}
            onKeyDown={mover}
          >
            {i.emoji} {i.titulo}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${item.id}`} aria-labelledby={`pestana-${item.id}`} className={estilos.panel}>
        <Texto modo={modo} textoOficial={item.textoOficial} enCorto={item.enCorto} />
      </div>
    </div>
  );
}

// Un esquema no cabe en una tarjeta estrecha: esa tarjeta ocupa toda la fila para que se lea.
const esAncho = (item: Item) => Boolean(item.foto?.esquema && !item.foto.pequena);

export default function Items({ tipo, items, modo, disposicion }: Props) {
  if (tipo === 'pestanas') return <Pestanas items={items} modo={modo} />;
  // Sin disposición escrita en el JSON, unas tarjetas con texto largo pasan solas a filas horizontales.
  const textoDe = (item: Item) => (item.enCorto.length ? item.enCorto : item.textoOficial).join(' ');
  const filas = disposicion === 'horizontal' || (!disposicion && tipo === 'tarjetas' && esLargo(items.map(textoDe)));
  if (filas) return <TarjetasHorizontales items={items} modo={modo} />;
  if (disposicion === 'resumen') return <TarjetasResumen items={items} modo={modo} />;
  const clase = tipo === 'pasos' ? estilos.pasos : estilos.tarjetas;
  return (
    <div className={clase}>
      {items.map((item) => (
        <article key={item.id} className={esAncho(item) ? `${estilos.item} ${estilos.itemAncho}` : estilos.item}>
          <h4 className={estilos.itemTitulo}>{item.emoji} {item.titulo}</h4>
          {item.foto ? <Galeria fotos={[item.foto]} /> : null}
          <Texto modo={modo} textoOficial={item.textoOficial} enCorto={item.enCorto} />
        </article>
      ))}
    </div>
  );
}
