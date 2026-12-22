// Tests de la lógica del progreso guardado.
import { describe, expect, it } from 'vitest';
import { conModoProfesor, conNota, conTemaAlternado, conVisto, estadoInicial, fusionarProgreso, normalizar } from './progresoLogica';

describe('normalizar', () => {
  it('datos vacíos o rotos dan el estado inicial', () => {
    expect(normalizar(null)).toEqual(estadoInicial());
    expect(normalizar('basura')).toEqual(estadoInicial());
  });
  it('otra versión se descarta', () => expect(normalizar({ version: 99, vistos: ['a'] })).toEqual(estadoInicial()));
  it('campos con forma incorrecta se sustituyen', () => {
    const r = normalizar({ version: 3, vistos: 'x', notas: { a: 'diez' }, tema: 'oscuro' });
    expect(r).toEqual({ version: 3, vistos: [], notas: {}, tema: 'oscuro', modoProfesor: false });
  });
  it('el progreso de la versión 2 (antes de abrir el curso) empieza de cero', () => {
    expect(normalizar({ version: 2, vistos: ['a'], notas: { x: 8 }, tema: 'oscuro' })).toEqual(estadoInicial());
  });
});

describe('cambios', () => {
  it('marcar visto no duplica', () => {
    const e = conVisto(conVisto(estadoInicial(), 'b1'), 'b1');
    expect(e.vistos).toEqual(['b1']);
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

describe('modo alumno y modo desbloqueado', () => {
  it('empieza en modo alumno y se cambia sin tocar el progreso', () => {
    const conNotaGuardada = conNota(estadoInicial(), 'repaso-a', 8);
    expect(conNotaGuardada.modoProfesor).toBe(false);
    const activo = conModoProfesor(conNotaGuardada, true);
    expect(activo.modoProfesor).toBe(true);
    expect(activo.notas).toEqual({ 'repaso-a': 8 });
    expect(conModoProfesor(activo, false)).toEqual(conNotaGuardada);
  });
  it('se guarda y se lee; un progreso sin el campo no se pierde', () => {
    expect(normalizar({ version: 3, vistos: ['b'], notas: {}, tema: 'claro', modoProfesor: true }).modoProfesor).toBe(true);
    const viejo = normalizar({ version: 3, vistos: ['b'], notas: { q: 7 }, tema: 'claro' });
    expect(viejo).toEqual({ version: 3, vistos: ['b'], notas: { q: 7 }, tema: 'claro', modoProfesor: false });
  });
});

describe('juntar el navegador con la nube', () => {
  const aqui = { ...estadoInicial(), vistos: ['a', 'b'], notas: { x: 6, y: 9 }, tema: 'oscuro' as const };
  const nube = { ...estadoInicial(), vistos: ['b', 'c'], notas: { x: 8, z: 5 } };
  it('suma lo visto y se queda la mejor nota, sin perder nada de ningún lado', () => {
    const r = fusionarProgreso(aqui, nube);
    expect(r.vistos).toEqual(['b', 'c', 'a']);
    expect(r.notas).toEqual({ x: 8, y: 9, z: 5 });
    expect(r.tema).toBe('oscuro');
  });
  it('juntar dos veces da lo mismo', () => {
    const r = fusionarProgreso(aqui, nube);
    expect(fusionarProgreso(r, nube)).toEqual(r);
  });
});
