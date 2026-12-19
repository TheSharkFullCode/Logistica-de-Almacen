// Tarjetas en horizontal: cada una ocupa toda la fila. Cabecera con insignia, título y número;
// debajo el texto con su palabra clave resaltada y el ejemplo en un recuadro aparte. Si hay foto, va al lado (pequeña)
// con «👀 lo que se ve» de pie.
import type { Item } from '../../../types/curso';
import { clasificarLinea } from '../../../lib/lineaTarjeta';
import { estiloColor } from './ilustraciones/estiloColor';
import ConSiglas from './ConSiglas';
import Texto, { type Modo } from './Texto';
import Galeria from './Galeria';
import FilaIconos from './FilaIconos';
import estilos from './TarjetasHorizontales.module.css';

// Colores que se van alternando, del mismo juego que las ilustraciones.
const COLORES = ['azul', 'verde', 'naranja', 'morado', 'cian', 'rosa'];

function Linea({ linea }: { linea: string }) {
  const { tipo, etiqueta, texto } = clasificarLinea(linea);
  if (tipo === 'imagen') return null;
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

// Solo una tira muy apaisada va arriba; lo demás, al lado del texto (como en una ficha infografía).
const PROPORCION_APAISADA = 2.4;
const fotoArriba = (item: Item) => Boolean(item.foto?.esquema && item.foto.ancho / item.foto.alto >= PROPORCION_APAISADA);

// Foto con «👀 lo que se ve» debajo (al lado del texto o arriba si es un esquema apaisado).
function ColumnaFoto({ item }: { item: Item }) {
  const queSeVe = item.enCorto.map(clasificarLinea).find((l) => l.tipo === 'imagen');
  return (
    <div className={estilos.columnaFoto}>
      {item.foto ? <Galeria fotos={[item.foto]} /> : null}
      {queSeVe ? <p className={estilos.queSeVe}>👀 <ConSiglas texto={queSeVe.texto} /></p> : null}
    </div>
  );
}

export default function TarjetasHorizontales({ items, modo }: { items: Item[]; modo: Modo }) {
  return (
    <div className={estilos.rejilla}>
      {items.map((item, i) => (
        <article key={item.id} className={estilos.tarjeta} style={estiloColor(COLORES[i % COLORES.length])}>
          <header className={estilos.cabecera}>
            <span className={item.icono ? `${estilos.insignia} ${estilos.insigniaIcono}` : estilos.insignia} aria-hidden="true">
              {item.icono ? <img src={item.icono} alt="" loading="lazy" /> : item.emoji}
            </span>
            <h4 className={estilos.titulo}>{item.titulo}</h4>
            <span className={estilos.numero} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          </header>
          <div className={[estilos.cuerpo, item.foto && !fotoArriba(item) ? estilos.cuerpoConFoto : ''].join(' ')}>
            {item.foto ? <ColumnaFoto item={item} /> : null}
            <div className={estilos.texto}>
              {item.iconos ? <FilaIconos iconos={item.iconos} /> : null}
              {modo === 'corto' && item.enCorto.length > 0
                ? item.enCorto.map((linea, n) => <Linea key={`${n}-${linea}`} linea={linea} />)
                : <Texto modo={modo} textoOficial={item.textoOficial} enCorto={item.enCorto} />}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
