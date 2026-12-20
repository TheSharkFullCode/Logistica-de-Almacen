// 🔑 Concepto desglosado: la definición oficial a todo el ancho con sus palabras clave en colores,
// y debajo una tarjeta por palabra (icono, número, nombre y detalle) del mismo color. Así se ve que
// «recepción» = «recibir» = ese icono, sin repetir la misma lista cuatro veces.
import type { CSSProperties } from 'react';
import type { Concepto } from '../../../../types/curso';
import type { NodoIlustracion } from '../../../../types/ilustracion';
import { partirPorClaves } from '../../../../lib/resaltar';
import ConSiglas from '../ConSiglas';
import estilos from './ConceptoDesglosado.module.css';

interface Props {
  concepto: Concepto;
  /** Palabras clave de la definición, en el mismo orden que las tarjetas. */
  desglose: string[];
  /** Una tarjeta por palabra del desglose (salen de la ilustración de la sección). */
  nodos: NodoIlustracion[];
}

const color = (nodo: NodoIlustracion) => ({ '--color-clave': `var(--ilu-${nodo.color})`, '--color-clave-fondo': `var(--ilu-${nodo.color}-fondo)` }) as CSSProperties;

export default function ConceptoDesglosado({ concepto, desglose, nodos }: Props) {
  const claves = concepto.claves ?? [];
  return (
    <div className={estilos.desglose}>
      <div className={estilos.definicionCaja}>
        <p className={estilos.etiqueta}><span aria-hidden="true">🔑</span> Esto se pregunta así</p>
        <p className={estilos.termino}>{concepto.termino}</p>
        <p className={estilos.definicion}>
          «{partirPorClaves(concepto.definicion, claves).map((trozo, i) => {
            if (!trozo.clave) return <ConSiglas key={i} texto={trozo.texto} />;
            const n = desglose.indexOf(trozo.texto);
            return n >= 0 && nodos[n] ? (
              <mark key={i} className={estilos.claveColor} style={color(nodos[n])}>
                <ConSiglas texto={trozo.texto} /><sup className={estilos.numero}>{n + 1}</sup>
              </mark>
            ) : (
              <mark key={i} className={estilos.claveNormal}><ConSiglas texto={trozo.texto} /></mark>
            );
          })}»
        </p>
      </div>
      <ol className={estilos.tarjetas} aria-label={`Las ${nodos.length} partes de la definición`}>
        {nodos.map((nodo, i) => (
          <li key={nodo.texto} className={estilos.tarjeta} style={color(nodo)}>
            <span className={estilos.insignia} aria-hidden="true">{i + 1}</span>
            {nodo.imagen ? <img className={estilos.icono} src={nodo.imagen} alt="" aria-hidden="true" /> : <span className={estilos.emoji} aria-hidden="true">{nodo.emoji}</span>}
            <strong className={estilos.nombre}>{nodo.texto}</strong>
            {nodo.detalle ? <span className={estilos.detalle}>{nodo.detalle}</span> : null}
            <span className={estilos.palabra}>«{desglose[i]}»</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
