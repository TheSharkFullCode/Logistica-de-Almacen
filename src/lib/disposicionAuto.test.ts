// Tests de la regla que elige filas o columnas según lo largo que sea el texto.
import { describe, expect, it } from 'vitest';
import { columnasRejilla, esLargo } from './disposicionAuto';

const texto = (n: number) => 'x'.repeat(n);

describe('esLargo', () => {
  it('tarjetas cortas → columnas', () => expect(esLargo([texto(80), texto(120), texto(100)])).toBe(false));
  it('media larga → filas', () => expect(esLargo([texto(160), texto(170)])).toBe(true));
  it('una sola tarjeta muy larga ya obliga a filas', () => expect(esLargo([texto(60), texto(60), texto(250)])).toBe(true));
  it('sin textos → columnas', () => expect(esLargo([])).toBe(false));
});

describe('columnasRejilla', () => {
  it('nunca deja una tarjeta suelta', () => {
    expect([1, 2, 3, 4, 5, 6, 9].map(columnasRejilla)).toEqual([1, 2, 3, 2, 3, 3, 3]);
  });
});
