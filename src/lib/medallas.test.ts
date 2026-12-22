import { describe, expect, it } from 'vitest';
import { medallaDe, superada } from './medallas';

describe('medallas de los tests', () => {
  it.each([
    [undefined, 'nueva'], [0, 'repetir'], [4.99, 'repetir'], [5, 'aprobada'], [9.33, 'aprobada'], [10, 'perfecta'],
  ] as const)('nota %s → %s', (nota, medalla) => {
    expect(medallaDe(nota, 5)).toBe(medalla);
  });
  it('solo cuentan como superadas la aprobada y la perfecta', () => {
    expect((['nueva', 'repetir', 'aprobada', 'perfecta'] as const).filter(superada)).toEqual(['aprobada', 'perfecta']);
  });
});
