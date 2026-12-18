// 📖 Definición copiada tal cual del temario oficial.
import type { Concepto as ConceptoTipo } from '../../../../types/curso';
import Pieza from './Pieza';
import estilos from './Seccion.module.css';

export default function Concepto({ concepto }: { concepto: ConceptoTipo }) {
  return (
    <Pieza variante="concepto" emoji="📖" etiqueta="Concepto">
      <p className={estilos.termino}>{concepto.termino}</p>
      <blockquote className={estilos.definicion}>«{concepto.definicion}»</blockquote>
    </Pieza>
  );
}
