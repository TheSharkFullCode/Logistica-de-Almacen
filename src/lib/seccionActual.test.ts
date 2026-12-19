// Tests de qué sección cuenta como «la que estás leyendo» según su posición en pantalla.
import { describe, expect, it } from 'vitest';
import { seccionActual } from './seccionActual';

const pos = (tops: number[]) => tops.map((top, i) => ({ id: `s${i + 1}`, top }));

describe('seccionActual', () => {
  it('al principio de la página, la primera', () => expect(seccionActual(pos([120, 900, 1800]), 300)).toBe('s1'));
  it('la última que ya ha cruzado la línea de lectura', () => expect(seccionActual(pos([-900, -100, 250, 1200]), 300)).toBe('s3'));
  it('si todas han pasado, la última', () => expect(seccionActual(pos([-3000, -2000, -800]), 300)).toBe('s3'));
  it('sin secciones, ninguna', () => expect(seccionActual([], 300)).toBeUndefined());
});
