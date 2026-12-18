// Datos pequeños para los tests de lib/: un tema con dos apartados.
import type { Apartado, Bloque, Tema } from '../types/curso';

export function bloquePrueba(id: string, enCorto: string[] = []): Bloque {
  return { id, tipo: 'texto', titulo: id, emoji: '📦', estado: 'completo', textoOficial: ['x'], enCorto };
}

export function apartadoPrueba(id: string, ids: string[]): Apartado {
  return { id, numero: 1, titulo: id, emoji: '📘', bloques: ids.map((b) => bloquePrueba(b)), resumen: [], repaso: [] };
}

export const temaPrueba: Tema = {
  id: 't',
  codigo: '1.1',
  titulo: 't',
  emoji: '🏭',
  estado: 'completo',
  objetivos: ['saber'],
  cierre: { textoOficial: ['fin'], enCorto: [] },
  apartados: [apartadoPrueba('a1', ['a', 'b']), apartadoPrueba('a2', ['c', 'd'])],
};
