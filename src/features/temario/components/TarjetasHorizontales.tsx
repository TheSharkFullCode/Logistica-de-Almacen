// Tarjetas en horizontal: cada una ocupa toda la fila. Cabecera con insignia, título y número;
// debajo el texto con su palabra clave resaltada y el ejemplo en un recuadro aparte.
import type { Item } from '../../../types/curso';
import { clasificarLinea } from '../../../lib/lineaTarjeta';
import { estiloColor } from './ilustraciones/estiloColor';
import ConSiglas from './ConSiglas';
import Texto, { type Modo } from './Texto';
import Galeria from './Galeria';
import estilos from './TarjetasHorizontales.module.css';

// Colores que se van alternando, del mismo juego que las ilustraciones.
const COLORES = ['azul', 'verde', 'naranja', 'morado', 'cian', 'rosa'];

function Linea({ linea }: { linea: string }) {
  const { tipo, etiqueta, texto } = clasificarLinea(linea);
  if (tipo === 'ejemplo') {
    return (
      <p className={estilos.ejemplo}>
        <span className={estilos.ejemploTitulo}>🏭 Ejemplo</span>
        <ConSiglas texto={texto} />
      </p>
    );
  }
  return (
    <p className={estilos.linea}>
      {etiqueta ? <strong className={estilos.etiqueta}>{etiqueta} </strong> : null}
      <ConSiglas texto={texto} />
    </p>
  );
}

export default function TarjetasHorizontales({ items, modo }: { items: Item[]; modo: Modo }) {
  return (
    <div className={estilos.rejilla}>
      {items.map((item, i) => (
        <article key={item.id} className={estilos.tarjeta} style={estiloColor(COLORES[i % COLORES.length])}>
          <header className={estilos.cabecera}>
            <span className={estilos.insignia} aria-hidden="true">{item.emoji}</span>
            <h4 className={estilos.titulo}>{item.titulo}</h4>
            <span className={estilos.numero} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          </header>
          <div className={estilos.cuerpo}>
            {item.foto ? <Galeria fotos={[item.foto]} /> : null}
            {modo === 'corto' && item.enCorto.length > 0
              ? item.enCorto.map((linea, n) => <Linea key={`${n}-${linea}`} linea={linea} />)
              : <Texto modo={modo} textoOficial={item.textoOficial} enCorto={item.enCorto} />}
          </div>
        </article>
      ))}
    </div>
  );
}
