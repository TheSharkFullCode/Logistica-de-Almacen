// Cálculo del progreso: solo cuentan los bloques recorridos de verdad (saltar a un tema no suma).
import type { Apartado, Tema } from '../types/curso';

const CIEN = 100;

/** Porcentaje entero (0-100) de vistos sobre total, redondeado hacia abajo: 100 solo si está todo visto. */
export function porcentaje(vistos: number, total: number): number {
  if (total <= 0) return 0;
  const valor = Math.floor((Math.min(vistos, total) / total) * CIEN);
  return Math.max(0, valor);
}

/** Ids de todos los bloques (secciones) de un apartado. */
export function idsBloquesApartado(apartado: Apartado): string[] {
  return apartado.bloques.map((bloque) => bloque.id);
}

/** Ids de todos los bloques de un tema. */
export function idsBloquesTema(tema: Tema): string[] {
  return tema.apartados.flatMap(idsBloquesApartado);
}

function contarVistos(ids: string[], vistos: ReadonlySet<string>): number {
  return ids.filter((id) => vistos.has(id)).length;
}

export function progresoApartado(apartado: Apartado, vistos: ReadonlySet<string>): number {
  const ids = idsBloquesApartado(apartado);
  return porcentaje(contarVistos(ids, vistos), ids.length);
}

export function progresoTema(tema: Tema, vistos: ReadonlySet<string>): number {
  const ids = idsBloquesTema(tema);
  return porcentaje(contarVistos(ids, vistos), ids.length);
}

export type EstadoAvance = 'nuevo' | 'empezado' | 'hecho';

/** Estado de un apartado o tema a partir de su porcentaje: sin empezar, a medias o terminado. */
export function estadoAvance(valor: number): EstadoAvance {
  if (valor >= CIEN) return 'hecho';
  return valor > 0 ? 'empezado' : 'nuevo';
}

/**
 * Progreso de todo el curso: media del progreso de TODOS los temas del temario (curso.json).
 * Un tema que aún no tiene contenido cuenta como 0 %, así la barra no llega a 100 antes de tiempo.
 */
export function progresoCurso(idsTemasCurso: string[], temas: Tema[], vistos: ReadonlySet<string>): number {
  if (idsTemasCurso.length === 0) return 0;
  const suma = idsTemasCurso.reduce((total, id) => {
    const tema = temas.find((t) => t.id === id);
    return total + (tema ? progresoTema(tema, vistos) : 0);
  }, 0);
  return Math.floor(suma / idsTemasCurso.length);
}

/** Devuelve la lista de vistos con el bloque añadido, sin duplicados y sin mutar la original. */
export function marcarVisto(vistos: readonly string[], bloqueId: string): string[] {
  return vistos.includes(bloqueId) ? [...vistos] : [...vistos, bloqueId];
}
