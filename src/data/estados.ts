// Cómo se muestra el estado de un apartado o tema: emoji y texto.
import type { EstadoAvance } from '../lib/progreso';

export const ESTADOS_AVANCE: Record<EstadoAvance, { emoji: string; texto: string }> = {
  nuevo: { emoji: '⚪', texto: 'Sin empezar' },
  empezado: { emoji: '🟡', texto: 'A medias' },
  hecho: { emoji: '✅', texto: 'Hecho' },
};
