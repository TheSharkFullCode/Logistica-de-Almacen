// 🏅 Medalla de un test según tu mejor nota.
import { aprobado, NOTA_MAXIMA } from './corregir';

export type Medalla = 'nueva' | 'repetir' | 'aprobada' | 'perfecta';

export function medallaDe(nota: number | undefined, notaMinima: number): Medalla {
  if (nota === undefined) return 'nueva';
  if (nota >= NOTA_MAXIMA) return 'perfecta';
  return aprobado(nota, notaMinima) ? 'aprobada' : 'repetir';
}

export const superada = (medalla: Medalla) => medalla === 'aprobada' || medalla === 'perfecta';
