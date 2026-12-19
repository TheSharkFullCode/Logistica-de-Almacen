// Tests de la lógica del progreso guardado.
import { describe, expect, it } from 'vitest';
import { conNota, conTareaAlternada, conTemaAlternado, conVisto, estadoInicial, normalizar } from './progresoLogica';

describe('normalizar', () => {
  it('datos vacíos o rotos dan el estado inicial', () => {
    expect(normalizar(null)).toEqual(estadoInicial());
    expect(normalizar('basura')).toEqual(estadoInicial());
  });
  it('otra versión se descarta', () => expect(normalizar({ version: 99, vistos: ['a'] })).toEqual(estadoInicial()));
  it('campos con forma incorrecta se sustituyen', () => {
    const r = normalizar({ version: 2, vistos: 'x', tareas: ['t'], notas: { a: 'diez' }, tema: 'oscuro' });
    expect(r).toEqual({ version: 2, vistos: [], tareas: ['t'], notas: {}, tema: 'oscuro' });
  });
  it('la versión 1 (pruebas antiguas) empieza de cero, pero conserva claro/oscuro', () => {
    expect(normalizar({ version: 1, vistos: ['a'], tareas: ['t'], notas: { x: 8 }, tema: 'oscuro' })).toEqual({ ...estadoInicial(), tema: 'oscuro' });
  });
});

describe('cambios', () => {
  it('marcar visto no duplica', () => {
    const e = conVisto(conVisto(estadoInicial(), 'b1'), 'b1');
    expect(e.vistos).toEqual(['b1']);
  });
  it('alternar tarea la marca y desmarca', () => {
    const marcada = conTareaAlternada(estadoInicial(), 't1');
    expect(marcada.tareas).toEqual(['t1']);
    expect(conTareaAlternada(marcada, 't1').tareas).toEqual([]);
  });
  it('solo se guarda la nota si mejora', () => {
    const e = conNota(conNota(estadoInicial(), 'q', 7), 'q', 5);
    expect(e.notas.q).toBe(7);
    expect(conNota(e, 'q', 9).notas.q).toBe(9);
  });
  it('el tema por defecto es el claro y se alterna', () => {
    expect(estadoInicial().tema).toBe('claro');
    expect(conTemaAlternado(estadoInicial()).tema).toBe('oscuro');
  });
});
