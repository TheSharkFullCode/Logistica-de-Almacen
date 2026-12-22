// Tests de las misiones: el apartado se parte en etapas que terminan en una pausa, y cada una se abre al aprobar la anterior.
import { describe, expect, it } from 'vitest';
import type { Bloque, Pregunta } from '../types/curso';
import { bloquePrueba } from './datosPrueba';
import { bloquesAbiertos, idPausa, misionVisible, misionesAbiertas, partirEnMisiones } from './misiones';

const pregunta = { id: 'p' } as Pregunta;
const conPausa = (id: string): Bloque => ({ ...bloquePrueba(id), pausa: [pregunta] });
const bloques = [bloquePrueba('a'), conPausa('b'), bloquePrueba('c'), conPausa('d'), bloquePrueba('e')];
const misiones = partirEnMisiones(bloques);

describe('partirEnMisiones', () => {
  it('cada misión acaba en una sección con pausa; lo que sobra es la última', () => {
    expect(misiones.map((m) => m.bloques.map((b) => b.id))).toEqual([['a', 'b'], ['c', 'd'], ['e']]);
    expect(misiones.map((m) => m.pausaDe)).toEqual(['b', 'd', undefined]);
  });
  it('sin pausas, todo es una sola misión', () => {
    expect(partirEnMisiones([bloquePrueba('a'), bloquePrueba('b')])).toHaveLength(1);
  });
});

describe('misionesAbiertas', () => {
  it('al empezar, solo la primera', () => expect(misionesAbiertas(misiones, {}, 5)).toBe(1));
  it('aprobar una pausa abre la siguiente', () => expect(misionesAbiertas(misiones, { [idPausa('b')]: 6.67 }, 5)).toBe(2));
  it('suspender no abre nada', () => expect(misionesAbiertas(misiones, { [idPausa('b')]: 3.33 }, 5)).toBe(1));
  it('todas aprobadas: todas abiertas', () => {
    expect(misionesAbiertas(misiones, { [idPausa('b')]: 10, [idPausa('d')]: 5 }, 5)).toBe(3);
  });
});

describe('misionVisible', () => {
  it('sin destino: la última abierta (donde lo dejaste)', () => expect(misionVisible(misiones, 2)).toBe(1));
  it('al aprobar una pausa no se salta solo: sigue en la que estabas', () => expect(misionVisible(misiones, 2, undefined, 0)).toBe(0));
  it('la que estabas no puede ser una cerrada', () => expect(misionVisible(misiones, 1, undefined, 2)).toBe(0));
  it('destino en una misión abierta: esa', () => expect(misionVisible(misiones, 2, 'a')).toBe(0));
  it('destino en una misión cerrada: la última abierta', () => expect(misionVisible(misiones, 1, 'e')).toBe(0));
  it('#repaso y #chuleta llevan a la última misión si está abierta', () => {
    expect(misionVisible(misiones, 3, 'repaso')).toBe(2);
    expect(misionVisible(misiones, 1, 'chuleta')).toBe(0);
  });
});

describe('bloquesAbiertos', () => {
  it('al empezar, solo las secciones de la misión 1', () => expect([...bloquesAbiertos(bloques, {}, 5)]).toEqual(['a', 'b']));
  it('con la pausa aprobada, también la misión 2', () => expect(bloquesAbiertos(bloques, { [idPausa('b')]: 7 }, 5).has('d')).toBe(true));
  it('en modo desbloqueado, todas', () => expect(bloquesAbiertos(bloques, {}, 5, true).size).toBe(5));
});
