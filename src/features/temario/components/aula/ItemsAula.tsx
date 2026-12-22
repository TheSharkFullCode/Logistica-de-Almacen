// Items de una sección del aula nueva: viñetas desplegables, pasos con flechas o tarjetas con su escena.
import type { CSSProperties } from 'react';
import type { Bloque, Item } from '../../../../types/curso';
import { estiloColor } from '../ilustraciones/estiloColor';
import ConSiglas from '../ConSiglas';
import Escena from './Escena';
import estilos from './Aula.module.css';

// Columnas en pantalla ancha: 6 en 3+3, 9 en 3+3+3, 7 u 8 en filas de 4, y hasta 5 en una sola fila. Así no queda una tarjeta suelta.
const columnas = (n: number) => (n === 6 || n === 9 ? 3 : n > 6 ? 4 : n);

const COLORES = ['naranja', 'azul', 'verde', 'rosa', 'morado', 'cian', 'ambar', 'rojo'];

function Texto({ item }: { item: Item }) {
  return <div>{item.enCorto.map((linea) => <p key={linea} className={estilos.itemTexto}><ConSiglas texto={linea} /></p>)}</div>;
}

const imagen = (item: Item) => (item.escena ? <Escena archivo={item.escena} alt={item.titulo} emoji={item.emoji} /> : null);

// Icono propio si lo tiene; si no, su emoji.
const marca = (item: Item) => (item.icono ? <img src={item.icono} alt="" loading="lazy" /> : item.emoji);

export default function ItemsAula({ bloque }: { bloque: Bloque }) {
  const items = bloque.items ?? [];
  if (bloque.disposicion === 'desplegable') {
    return (
      <div className={estilos.vinetas}>
        {items.map((item, i) => (
          <details key={item.id} open={i === 0} className={estilos.vineta} style={estiloColor(COLORES[i % COLORES.length])}>
            <summary><span className={estilos.vinetaEmoji} aria-hidden="true">{marca(item)}</span><span>{item.titulo}</span><span className={estilos.vinetaFlecha} aria-hidden="true">›</span></summary>
            <div className={item.escena ? `${estilos.vinetaCuerpo} ${estilos.conEscena}` : estilos.vinetaCuerpo}>{imagen(item)}<Texto item={item} /></div>
          </details>
        ))}
      </div>
    );
  }
  const pasos = bloque.tipo === 'pasos';
  const clases = [estilos.tarjetas, pasos ? estilos.pasos : '', items.length <= 2 ? estilos.pocas : ''].filter(Boolean).join(' ');
  return (
    <ol className={clases} style={{ '--columnas': columnas(items.length) } as CSSProperties}>
      {items.map((item, i) => (
        <li key={item.id} className={estilos.tarjeta} style={estiloColor(COLORES[i % COLORES.length])}>
          {imagen(item)}
          <div>
            <h3><span className={estilos.tarjetaMarca} aria-hidden="true">{pasos ? i + 1 : marca(item)}</span>{item.titulo}</h3>
            <Texto item={item} />
          </div>
        </li>
      ))}
    </ol>
  );
}
