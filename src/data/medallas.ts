// Cómo se enseña cada medalla: emoji y texto.
import type { Medalla } from '../lib/medallas';

export const MEDALLAS: Record<Medalla, { emoji: string; texto: string }> = {
  nueva: { emoji: '⚪', texto: 'Sin hacer' },
  repetir: { emoji: '💪', texto: 'A repetir' },
  aprobada: { emoji: '✅', texto: 'Aprobado' },
  perfecta: { emoji: '🏆', texto: 'Perfecto' },
};
