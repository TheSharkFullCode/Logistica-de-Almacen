import { describe, expect, it } from 'vitest';
import { pasarTarjeta } from './mazo';

describe('mazo del modo estudio', () => {
  it('«Me la sé» saca la tarjeta del mazo', () => {
    expect(pasarTarjeta(['a', 'b', 'c'], true)).toEqual(['b', 'c']);
  });
  it('«Otra vez» la manda al final', () => {
    expect(pasarTarjeta(['a', 'b', 'c'], false)).toEqual(['b', 'c', 'a']);
  });
  it('la última que no te sabes sigue en el mazo', () => {
    expect(pasarTarjeta(['a'], false)).toEqual(['a']);
  });
  it('un mazo vacío sigue vacío', () => {
    expect(pasarTarjeta([], true)).toEqual([]);
  });
});
