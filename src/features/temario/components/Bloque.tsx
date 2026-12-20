// Una sección (bloque): idea clave, concepto, explicación «En corto / Teoría completa», contenido según su tipo, ejemplo y ojo;
// y la capa del profesor: marca de examen, pausa con preguntas y puente a la siguiente sección.
import { useState } from 'react';
import type { To } from 'react-router';
import type { Bloque as BloqueTipo } from '../../../types/curso';
import { useMarcarAlVer } from '../hooks/useMarcarAlVer';
import Texto, { type Modo } from './Texto';
import Items from './Items';
import Tabla from './Tabla';
import Ilustracion from './ilustraciones/Ilustracion';
import Galeria from './Galeria';
import IdeaClave, { type EstiloPar } from './seccion/IdeaClave';
import Concepto from './seccion/Concepto';
import ConceptoDesglosado from './seccion/ConceptoDesglosado';
import EjemploConPasos from './seccion/EjemploConPasos';
import { ilustraciones } from '../../../data/indice';
import Explicacion from './seccion/Explicacion';
import EjemploOjo from './seccion/EjemploOjo';
import Puente from './profesor/Puente';
import Pausa from './profesor/Pausa';
import Marcas from './profesor/Marcas';
import SiglasSeccion from './seccion/SiglasSeccion';
import estilos from './Bloque.module.css';

interface Props {
  bloque: BloqueTipo;
  visto: boolean;
  /** Nivel del título: h2 si la sección cuelga directamente del título de la página. */
  nivel?: 'h2' | 'h3';
  /** «Sección N de M» encima del título, para saber en qué punto del apartado estás. */
  posicion?: { numero: number; total: number };
  /** Sección siguiente (una sección por pantalla): la tarjeta «A continuación» se convierte en el botón para ir. */
  siguiente?: { titulo: string; to: To };
}

// Idea clave y concepto van lado a lado si los dos son cortos (se leen de un vistazo).
const CORTO_IDEA = 170;
const CORTO_DEFINICION = 230;

export default function Bloque({ bloque, visto, nivel = 'h3', posicion, siguiente }: Props) {
  const Titulo = nivel;
  const [modo, setModo] = useState<Modo>('corto');
  const ref = useMarcarAlVer<HTMLElement>(bloque.id, visto);
  const tieneOficial = bloque.textoOficial.length > 0 || Boolean(bloque.items?.some((i) => i.textoOficial.length));
  const duo = Boolean(bloque.ideaClave && bloque.concepto && bloque.ideaClave.length <= CORTO_IDEA && bloque.concepto.definicion.length <= CORTO_DEFINICION);
  // Definición desglosada: la definición manda y sus palabras se convierten en las tarjetas de la ilustración.
  const nodosDesglose = bloque.desglose && bloque.concepto ? ilustraciones.find((i) => i.id === bloque.ilustracion)?.nodos : undefined;
  // Un estilo distinto para «idea clave + concepto» en cada sección (se turnan 4): enseña sin repetir el mismo molde.
  const ESTILOS: EstiloPar[] = ['tarjetas', 'pizarra', 'subrayador', 'postit'];
  const estiloPar = ESTILOS[((posicion?.numero ?? 1) - 1) % ESTILOS.length];
  const clase = [estilos.bloque, visto ? estilos.visto : estilos.porVer, bloque.tipo === 'destacado' ? estilos.destacado : ''].join(' ');

  return (
    <section ref={ref} id={bloque.id} className={clase} aria-label={bloque.titulo}>
      <header className={posicion ? estilos.encabezado : undefined}>
        {posicion ? <span className={estilos.posicion}>Sección {posicion.numero} de {posicion.total}</span> : null}
        <div className={estilos.cabecera}>
          <Titulo className={estilos.titulo}>{bloque.emoji} {bloque.titulo}</Titulo>
          <Marcas examen={bloque.examen} visto={visto} />
        </div>
      </header>
      {nodosDesglose && bloque.concepto && bloque.desglose ? (
        <>
          <ConceptoDesglosado concepto={bloque.concepto} desglose={bloque.desglose} nodos={nodosDesglose} />
          {bloque.ideaClave ? <p className={estilos.ideaFina}><span aria-hidden="true">💡</span> <strong>En una frase:</strong> {bloque.ideaClave}</p> : null}
        </>
      ) : (
        <div className={[duo ? estilos.duo : '', estilos[`par_${estiloPar}`]].filter(Boolean).join(' ')}>
          {bloque.ideaClave ? <IdeaClave texto={bloque.ideaClave} estilo={estiloPar} /> : null}
          {bloque.concepto ? <Concepto concepto={bloque.concepto} estilo={estiloPar} /> : null}
        </div>
      )}

      {nodosDesglose ? null : (
      <Explicacion>
        {tieneOficial ? (
          <div className={estilos.modos} role="group" aria-label="Cómo leer esta sección">
            <button type="button" aria-pressed={modo === 'corto'} className={modo === 'corto' ? estilos.modoActivo : estilos.modo} onClick={() => setModo('corto')}>⚡ En corto</button>
            <button type="button" aria-pressed={modo === 'oficial'} className={modo === 'oficial' ? estilos.modoActivo : estilos.modo} onClick={() => setModo('oficial')}>📖 Teoría completa</button>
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
      </Explicacion>
      )}

      {/* Las fotos de la sección van pegadas a su explicación, antes de las tarjetas, para que no queden sueltas. */}
      {bloque.fotos ? <Galeria fotos={bloque.fotos} /> : null}

      {bloque.transcripcion ? <blockquote className={estilos.transcripcion}><strong>📖 Lo que dice el curso:</strong> {bloque.transcripcion}</blockquote> : null}
      {/* Primero el dibujo (el mapa) y después las tarjetas (los detalles). */}
      {bloque.ilustracion && !nodosDesglose ? <Ilustracion id={bloque.ilustracion} /> : null}
      {bloque.items ? <Items tipo={bloque.tipo} items={bloque.items} modo={modo} disposicion={bloque.disposicion} /> : null}
      {bloque.tabla ? <Tabla tabla={bloque.tabla} /> : null}
      {nodosDesglose ? (
        <>
          <EjemploConPasos ejemplo={bloque.ejemplo} ojo={bloque.ojo} nodos={nodosDesglose} />
          {bloque.textoOficial.length ? (
            <details className={estilos.saberMas}>
              <summary>📖 Para saber más: la teoría completa</summary>
              <Texto modo="oficial" textoOficial={bloque.textoOficial} enCorto={[]} />
            </details>
          ) : null}
        </>
      ) : (
        <EjemploOjo ejemplo={bloque.ejemplo} ojo={bloque.ojo} />
      )}
      {bloque.siglas ? <SiglasSeccion lista={bloque.siglas} /> : null}
      {bloque.nota ? <p className={estilos.nota}>ℹ️ {bloque.nota}</p> : null}
      {bloque.pausa?.length ? <Pausa bloqueId={bloque.id} preguntas={bloque.pausa} /> : null}
      {bloque.puente || siguiente ? <Puente texto={bloque.puente} siguiente={siguiente} /> : null}
    </section>
  );
}
