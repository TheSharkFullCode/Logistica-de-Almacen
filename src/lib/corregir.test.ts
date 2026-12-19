// Tests de la corrección de preguntas.
import { describe, expect, it } from 'vitest';
import type { Pregunta } from '../types/curso';
import { aciertosDeNota, aprobado, corregir } from './corregir';

const pregunta = (id: string, correcta: string): Pregunta => ({
  id, tipo: 'test', enunciado: id, correcta, explicacion: 'x', origen: 'curso',
  opciones: [{ id: 'a', texto: 'A' }, { id: 'b', texto: 'B' }],
});
const preguntas = [pregunta('p1', 'a'), pregunta('p2', 'b'), pregunta('p3', 'a'), pregunta('p4', 'b')];

describe('corregir', () => {
  it('cuenta aciertos y nota sobre 10', () => {
    expect(corregir(preguntas, { p1: 'a', p2: 'a', p3: 'a', p4: 'a' })).toEqual({ aciertos: 2, total: 4, nota: 5, falladas: ['p2', 'p4'] });
  });
  it('sin responder cuenta como fallo', () => expect(corregir(preguntas, {}).nota).toBe(0));
  it('sin preguntas da 0', () => expect(corregir([], {}).nota).toBe(0));
});

describe('aprobado', () => {
  it('5 es apto', () => expect(aprobado(5, 5)).toBe(true));
  it('4,99 no es apto', () => expect(aprobado(4.99, 5)).toBe(false));
});

describe('aciertosDeNota', () => {
  it('pasa la nota guardada a «N de M» sin decimales', () => {
    expect(aciertosDeNota(6.67, 3)).toBe(2);
    expect(aciertosDeNota(10, 5)).toBe(5);
    expect(aciertosDeNota(0, 4)).toBe(0);
  });
});
