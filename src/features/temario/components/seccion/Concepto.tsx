// 📖 Definición copiada tal cual del temario oficial, con su fuente.
import type { Concepto as ConceptoTipo } from '../../../../types/curso';
import { fichaCurso } from '../../../../data/indice';
import Pieza from './Pieza';
import estilos from './Seccion.module.css';

export default function Concepto({ concepto }: { concepto: ConceptoTipo }) {
  return (
    <Pieza variante="concepto" emoji="📖" etiqueta="Concepto">
      <p className={estilos.termino}>{concepto.termino}</p>
      <blockquote className={estilos.definicion}>«{concepto.definicion}»</blockquote>
      <p className={estilos.fuente}>Fuente: temario oficial {fichaCurso.codigo} · {fichaCurso.nombre}</p>
    </Pieza>
  );
}
