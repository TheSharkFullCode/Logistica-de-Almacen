// Etiqueta con la medalla de un test y, si está hecho, el mejor resultado («8 de 10»).
import { MEDALLAS } from '../../../data/medallas';
import { aciertosDeNota } from '../../../lib/corregir';
import type { Medalla } from '../../../lib/medallas';
import estilos from './EtiquetaMedalla.module.css';

export default function EtiquetaMedalla({ medalla, nota, total }: { medalla: Medalla; nota?: number; total: number }) {
  const { emoji, texto } = MEDALLAS[medalla];
  return <span className={`${estilos.medalla} ${estilos[medalla]}`}>{emoji} {texto}{nota === undefined ? '' : ` · ${aciertosDeNota(nota, total)} de ${total}`}</span>;
}
