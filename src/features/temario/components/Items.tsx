// Pinta los items de un bloque según su tipo: tarjetas, pasos numerados o pestañas.
import { useState, type CSSProperties, type KeyboardEvent } from 'react';
import type { Disposicion, Item, TipoBloque } from '../../../types/curso';
import Texto, { type Modo } from './Texto';
import Galeria from './Galeria';
import TarjetasHorizontales from './TarjetasHorizontales';
import TarjetasResumen from './TarjetasResumen';
import FilaIconos from './FilaIconos';
import { columnasRejilla, esLargo } from '../../../lib/disposicionAuto';
import estilos from './Bloque.module.css';
import propios from './Items.module.css';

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
      <div role="tabpanel" id={`panel-${item.id}`} aria-labelledby={`pestana-${item.id}`} className={item.foto ? `${estilos.panel} ${propios.panelConFoto}` : estilos.panel}>
        {item.foto ? <Galeria fotos={[item.foto]} /> : null}
        <div><Texto modo={modo} textoOficial={item.textoOficial} enCorto={item.enCorto} /></div>
      </div>
    </div>
  );
}

// Un esquema no cabe en una tarjeta estrecha: esa tarjeta ocupa toda la fila para que se lea.
const esAncho = (item: Item) => Boolean(item.foto?.esquema && !item.foto.pequena);

// Título con su icono propio (si lo tiene) o su emoji.
function TituloItem({ item }: { item: Item }) {
  return (
    <h4 className={estilos.itemTitulo}>
      {item.icono ? <img className={propios.itemIcono} src={item.icono} alt="" loading="lazy" /> : <span aria-hidden="true">{item.emoji}</span>} {item.titulo}
    </h4>
  );
}

// Una tarjeta o un paso. Un paso con foto va en fila: la foto a la izquierda y la explicación a la derecha.
function Tarjeta({ item, modo, enFila }: { item: Item; modo: Modo; enFila: boolean }) {
  const clase = [estilos.item, esAncho(item) && !enFila ? estilos.itemAncho : '', enFila && item.foto ? propios.itemFila : ''].join(' ');
  return (
    <article className={clase}>
      <TituloItem item={item} />
      <div className={propios.itemCuerpo}>
        {item.foto ? <Galeria fotos={[item.foto]} /> : null}
        <div>
          {item.iconos ? <FilaIconos iconos={item.iconos} /> : null}
          <Texto modo={modo} textoOficial={item.textoOficial} enCorto={item.enCorto} />
        </div>
      </div>
    </article>
  );
}

// Pasos en secuencia: los marcados como «pareja» van lado a lado con el siguiente (dos cosas que se comparan).
function agrupar(items: Item[]): Item[][] {
  const grupos: Item[][] = [];
  items.forEach((item, i) => (i > 0 && items[i - 1].pareja ? grupos[grupos.length - 1].push(item) : grupos.push([item])));
  return grupos;
}

export default function Items({ tipo, items, modo, disposicion }: Props) {
  if (tipo === 'pestanas') return <Pestanas items={items} modo={modo} />;
  // Sin disposición escrita en el JSON, unas tarjetas con texto largo pasan solas a filas horizontales.
  const textoDe = (item: Item) => (item.enCorto.length ? item.enCorto : item.textoOficial).join(' ');
  const filas = disposicion === 'horizontal' || (!disposicion && tipo === 'tarjetas' && esLargo(items.map(textoDe)));
  if (filas) return <TarjetasHorizontales items={items} modo={modo} />;
  if (disposicion === 'resumen') return <TarjetasResumen items={items} modo={modo} />;
  if (tipo === 'pasos') {
    return (
      <div className={propios.pasos}>
        {agrupar(items).map((grupo) => (
          <div key={grupo[0].id} className={grupo.length > 1 ? propios.pareja : propios.paso}>
            {grupo.map((item) => <Tarjeta key={item.id} item={item} modo={modo} enFila={grupo.length === 1} />)}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className={estilos.tarjetas} style={{ '--columnas': columnasRejilla(items.length) } as CSSProperties}>
      {items.map((item) => <Tarjeta key={item.id} item={item} modo={modo} enFila={false} />)}
    </div>
  );
}
