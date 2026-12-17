// Un bloque de contenido: título, cambio «En corto / Texto oficial», contenido según su tipo y ejemplo.
import { useState } from 'react';
import type { Bloque as BloqueTipo } from '../../../types/curso';
import { useMarcarAlVer } from '../hooks/useMarcarAlVer';
import Texto, { type Modo } from './Texto';
import Items from './Items';
import Tabla from './Tabla';
import Ilustracion from './ilustraciones/Ilustracion';
import Galeria from './Galeria';
import estilos from './Bloque.module.css';

interface Props {
  bloque: BloqueTipo;
  visto: boolean;
}

export default function Bloque({ bloque, visto }: Props) {
  const [modo, setModo] = useState<Modo>('corto');
  const ref = useMarcarAlVer<HTMLElement>(bloque.id, visto);
  const tieneOficial = bloque.textoOficial.length > 0 || Boolean(bloque.items?.some((i) => i.textoOficial.length));
  const clase = [estilos.bloque, visto ? estilos.visto : estilos.porVer, bloque.tipo === 'destacado' ? estilos.destacado : ''].join(' ');

  return (
    <section ref={ref} className={clase} aria-label={bloque.titulo}>
      <div className={estilos.cabecera}>
        <h3 className={estilos.titulo}>{bloque.emoji} {bloque.titulo}</h3>
        {visto ? <span className={estilos.marcaVisto}>✅ Visto</span> : null}
      </div>
      {tieneOficial ? (
        <div className={estilos.modos} role="group" aria-label="Cómo leer este bloque">
          <button type="button" aria-pressed={modo === 'corto'} className={modo === 'corto' ? estilos.modoActivo : estilos.modo} onClick={() => setModo('corto')}>⚡ En corto</button>
          <button type="button" aria-pressed={modo === 'oficial'} className={modo === 'oficial' ? estilos.modoActivo : estilos.modo} onClick={() => setModo('oficial')}>📜 Texto oficial</button>
        </div>
      ) : null}

      {bloque.tipo === 'desplegable' ? (
        <details className={estilos.desplegable}>
          <summary>Ver más</summary>
          <Texto modo={modo} textoOficial={bloque.textoOficial} enCorto={bloque.enCorto} />
        </details>
      ) : (
        <Texto modo={modo} textoOficial={bloque.textoOficial} enCorto={bloque.enCorto} />
      )}

      {bloque.transcripcion ? <blockquote className={estilos.transcripcion}>🔊 {bloque.transcripcion}</blockquote> : null}
      {bloque.items ? <Items tipo={bloque.tipo} items={bloque.items} modo={modo} /> : null}
      {bloque.fotos ? <Galeria fotos={bloque.fotos} /> : null}
      {bloque.ilustracion ? <Ilustracion id={bloque.ilustracion} /> : null}
      {bloque.tabla ? <Tabla tabla={bloque.tabla} /> : null}
      {bloque.ejemplo ? <p className={estilos.ejemplo}>💡 <strong>Ejemplo:</strong> {bloque.ejemplo}</p> : null}
      {bloque.nota ? <p className={estilos.nota}>ℹ️ {bloque.nota}</p> : null}
    </section>
  );
}
