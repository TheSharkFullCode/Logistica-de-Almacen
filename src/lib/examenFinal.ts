// 🎲 Examen final al azar: junta las preguntas de los exámenes de los tres módulos y del final, sin repetir, y saca unas cuantas.
import type { Pregunta } from '../types/curso';
import type { Evaluacion } from '../types/plataforma';
import { barajar } from './barajar';

export function bancoFinal(evaluaciones: Evaluacion[]): Pregunta[] {
  const banco = new Map<string, Pregunta>();
  evaluaciones.filter((e) => e.tipo !== 'inicial').forEach((e) => e.preguntas.forEach((p) => {
    // La plataforma repite preguntas entre exámenes: cuenta el enunciado, no el id.
    if (!banco.has(p.enunciado)) banco.set(p.enunciado, p);
  }));
  return [...banco.values()];
}

export const sacarExamen = (banco: Pregunta[], cuantas: number, aleatorio?: () => number): Pregunta[] => barajar(banco, aleatorio).slice(0, cuantas);
