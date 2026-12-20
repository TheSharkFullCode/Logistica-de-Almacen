// 🔑 Tarjeta de definición: el término en grande, la definición oficial tal cual (bien legible)
// y sus palabras clave resaltadas con subrayador. Es lo que se pregunta en el examen.
import type { Concepto as ConceptoTipo } from '../../../../types/curso';
import { partirPorClaves } from '../../../../lib/resaltar';
import ConSiglas from '../ConSiglas';
import type { EstiloPar } from './IdeaClave';
import estilos from './Seccion.module.css';

export default function Concepto({ concepto, estilo = 'tarjetas' }: { concepto: ConceptoTipo; estilo?: EstiloPar }) {
  return (
    <div className={[estilos.conceptoTarjeta, estilos[`concepto_${estilo}`]].filter(Boolean).join(' ')}>
      <p className={estilos.etiqueta}><span aria-hidden="true">🔑</span> Esto se pregunta así</p>
      <p className={estilos.termino}>{concepto.termino}</p>
      <p className={estilos.definicion}>
        «{partirPorClaves(concepto.definicion, concepto.claves ?? []).map((trozo, i) =>
          trozo.clave ? (
            <mark key={i} className={estilos.subrayado}><ConSiglas texto={trozo.texto} /></mark>
          ) : (
            <ConSiglas key={i} texto={trozo.texto} />
          ),
        )}»
      </p>
    </div>
  );
}
