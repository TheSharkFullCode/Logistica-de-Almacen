// Misiones: el apartado se parte en etapas que terminan en una pausa ☕. Solo se ve una misión cada vez
// y la siguiente se abre al aprobar la pausa de la anterior. Así no se puede bajar y saltarse las pausas.
import type { Bloque } from '../types/curso';
import { aprobado } from './corregir';

export interface Mision {
  numero: number;
  bloques: Bloque[];
  /** Sección donde está la pausa que cierra la misión (la última misión puede no tenerla). */
  pausaDe?: string;
}

/** Destinos que están al final del apartado, después de la última misión. */
const DESTINOS_FINALES = ['repaso', 'chuleta'];

export const idPausa = (bloqueId: string) => `pausa-${bloqueId}`;

export function partirEnMisiones(bloques: Bloque[]): Mision[] {
  const misiones: Mision[] = [];
  let actual: Bloque[] = [];
  for (const bloque of bloques) {
    actual.push(bloque);
    if (bloque.pausa?.length) {
      misiones.push({ numero: misiones.length + 1, bloques: actual, pausaDe: bloque.id });
      actual = [];
    }
  }
  if (actual.length) misiones.push({ numero: misiones.length + 1, bloques: actual });
  return misiones;
}

/** Cuántas misiones están abiertas: la primera siempre, y cada una más por pausa aprobada. */
export function misionesAbiertas(misiones: Mision[], notas: Record<string, number>, notaMinima: number): number {
  let abiertas = 1;
  for (const mision of misiones.slice(0, -1)) {
    const nota = mision.pausaDe ? notas[idPausa(mision.pausaDe)] : notaMinima;
    if (nota === undefined || !aprobado(nota, notaMinima)) break;
    abiertas += 1;
  }
  return Math.min(abiertas, misiones.length);
}

/**
 * Índice de la misión que se enseña: la del destino (#seccion) si está abierta; si no, la que estabas viendo
 * (`enCurso`, para no saltar sola al aprobar una pausa); y si no, la última abierta.
 */
export function misionVisible(misiones: Mision[], abiertas: number, destino?: string, enCurso?: number): number {
  if (destino) {
    const indice = DESTINOS_FINALES.includes(destino)
      ? misiones.length - 1
      : misiones.findIndex((m) => m.bloques.some((b) => b.id === destino));
    if (indice >= 0 && indice < abiertas) return indice;
  }
  if (enCurso !== undefined && enCurso >= 0 && enCurso < abiertas) return enCurso;
  return abiertas - 1;
}

/** Secciones (ids) de las misiones abiertas: las demás salen con 🔒 en los índices. `todas` = modo desbloqueado. */
export function bloquesAbiertos(bloques: Bloque[], notas: Record<string, number>, notaMinima: number, todas = false): Set<string> {
  const misiones = partirEnMisiones(bloques);
  const abiertas = todas ? misiones.length : misionesAbiertas(misiones, notas, notaMinima);
  return new Set(misiones.slice(0, abiertas).flatMap((m) => m.bloques.map((b) => b.id)));
}
