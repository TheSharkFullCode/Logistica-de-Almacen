// Tests de barajar y de las consultas del curso.
import { describe, expect, it } from 'vitest';
import { barajar } from './barajar';
import { buscarTema, idsTemasCurso, moduloDeTema, temaParaContinuar } from './curso';
import { fichaCurso, temas } from '../data/indice';

describe('barajar', () => {
  it('mantiene los mismos elementos y no muta', () => {
    const original = [1, 2, 3, 4];
    const resultado = barajar(original);
    expect([...resultado].sort()).toEqual(original);
    expect(original).toEqual([1, 2, 3, 4]);
  });
  it('con aleatorio 0 rota de forma predecible', () => expect(barajar([1, 2, 3], () => 0)).toEqual([2, 3, 1]));
});

describe('consultas del curso', () => {
  it('lista todos los temas del temario', () => expect(idsTemasCurso(fichaCurso)).toEqual(['t1-1', 't1-2', 't1-3', 't2-1', 't2-2', 't3-1', 't3-2', 't3-3']));
  it('encuentra el módulo de un tema', () => expect(moduloDeTema(fichaCurso, 't1-1')?.id).toBe('m1'));
  it('busca un tema por id', () => expect(buscarTema(temas, 't1-1')?.codigo).toBe('1.1'));
  it('tema para continuar: el primero con bloques sin ver', () => expect(temaParaContinuar(temas, new Set())?.id).toBe('t1-1'));
});
