// Corrección de preguntas (tests, repasos y evaluaciones): aciertos y nota sobre 10.
import type { Pregunta } from '../types/curso';

export const NOTA_MAXIMA = 10;
/** La nota se guarda con 2 decimales. */
const FACTOR_DECIMALES = 100;

export interface Resultado {
  aciertos: number;
  total: number;
  nota: number;
  falladas: string[];
}

export function esCorrecta(pregunta: Pregunta, respuesta: string | undefined): boolean {
  return respuesta === pregunta.correcta;
}

/** Corrige un conjunto de preguntas. respuestas: id de pregunta → id de opción elegida. */
export function corregir(preguntas: Pregunta[], respuestas: Record<string, string>): Resultado {
  const falladas = preguntas.filter((p) => !esCorrecta(p, respuestas[p.id])).map((p) => p.id);
  const total = preguntas.length;
  const aciertos = total - falladas.length;
  const nota = total === 0 ? 0 : Math.round((aciertos / total) * NOTA_MAXIMA * FACTOR_DECIMALES) / FACTOR_DECIMALES;
  return { aciertos, total, nota, falladas };
}

export function aprobado(nota: number, notaMinima: number): boolean {
  return nota >= notaMinima;
}

/** Pasa una nota guardada (sobre 10) a aciertos, para enseñarla como «N de M» sin decimales. */
export function aciertosDeNota(nota: number, total: number): number {
  return Math.round((nota / NOTA_MAXIMA) * total);
}
