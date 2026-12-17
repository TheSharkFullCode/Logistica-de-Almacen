// Tests del cálculo de progreso.
import { describe, expect, it } from 'vitest';
import type { Leccion, Tema } from '../types/curso';
import { marcarVisto, porcentaje, progresoCurso, progresoLeccion, progresoTema } from './progreso';

const bloque = (id: string) => ({ id, tipo: 'texto' as const, titulo: id, emoji: '📦', estado: 'completo' as const, textoOficial: ['x'], enCorto: [] });
const leccion = (id: string, ids: string[]): Leccion => ({ id, numero: 1, titulo: id, emoji: '📘', bloques: ids.map(bloque), repaso: [] });
const tema: Tema = { id: 't', codigo: '1.1', titulo: 't', emoji: '🏭', estado: 'completo', lecciones: [leccion('l1', ['a', 'b']), leccion('l2', ['c', 'd'])] };

describe('porcentaje', () => {
  it('redondea a entero', () => expect(porcentaje(1, 3)).toBe(33));
  it('total 0 da 0', () => expect(porcentaje(0, 0)).toBe(0));
  it('nunca pasa de 100', () => expect(porcentaje(5, 4)).toBe(100));
  it('100 solo cuando está todo visto', () => expect(porcentaje(199, 200)).toBe(99));
});

describe('progreso', () => {
  it('lección a medias', () => expect(progresoLeccion(tema.lecciones[0], new Set(['a']))).toBe(50));
  it('tema: solo cuentan los bloques vistos', () => expect(progresoTema(tema, new Set(['a', 'c']))).toBe(50));
  it('saltar a un tema sin ver bloques no suma', () => expect(progresoTema(tema, new Set())).toBe(0));
  it('ids que no son del curso no suman', () => expect(progresoCurso(['t'], [tema], new Set(['zzz']))).toBe(0));
  it('curso completo', () => expect(progresoCurso(['t'], [tema], new Set(['a', 'b', 'c', 'd']))).toBe(100));
  it('un tema sin contenido todavía cuenta como 0 %', () => {
    expect(progresoCurso(['t', 'sin-contenido'], [tema], new Set(['a', 'b', 'c', 'd']))).toBe(50);
  });
});

describe('marcarVisto', () => {
  it('no duplica y no muta', () => {
    const original = ['a'];
    expect(marcarVisto(original, 'a')).toEqual(['a']);
    expect(marcarVisto(original, 'b')).toEqual(['a', 'b']);
    expect(original).toEqual(['a']);
  });
});
