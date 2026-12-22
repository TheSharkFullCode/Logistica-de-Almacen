// 🔓 Modo desbloqueado: abre toda la web para leerla y revisarla sin hacer los ejercicios.
// No toca notas ni vistos: al apagarlo, la cadena de desbloqueo vuelve tal cual estaba.
import type { Acceso } from './desbloqueo';

const ABIERTO: Acceso = { abierto: true };

/** Acceso a un tema, apartado o cierre: abierto si el modo desbloqueado está activo. */
export function accesoProfesor(acceso: Acceso, activo: boolean): Acceso {
  return activo ? ABIERTO : acceso;
}

/** Misiones abiertas de un apartado: todas si el modo desbloqueado está activo. */
export function misionesProfesor(abiertas: number, total: number, activo: boolean): number {
  return activo ? total : abiertas;
}
