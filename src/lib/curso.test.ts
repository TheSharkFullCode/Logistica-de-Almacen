// Tests de las consultas de navegación por temas y apartados.
import { describe, expect, it } from 'vitest';
import { apartadoParaContinuar, buscarApartado, preguntasTema, seccionesApartado, seccionesTema, siguienteTemaCurso, terminosTema, vecinosApartado } from './curso';
import { temaPrueba as tema } from './datosPrueba';
import type { FichaCurso, Termino } from '../types/plataforma';

describe('apartados', () => {
  it('busca por id', () => expect(buscarApartado(tema, 'a2')?.id).toBe('a2'));
  it('id desconocido = undefined', () => expect(buscarApartado(tema, 'zz')).toBeUndefined());
  it('el primero no tiene anterior', () => {
    expect(vecinosApartado(tema, 'a1')).toEqual({ posicion: 1, total: 2, anterior: undefined, siguiente: tema.apartados[1] });
  });
  it('el último no tiene siguiente', () => {
    expect(vecinosApartado(tema, 'a2')).toEqual({ posicion: 2, total: 2, anterior: tema.apartados[0], siguiente: undefined });
  });
});

describe('cierre del tema', () => {
  it('junta las preguntas de todos los apartados', () => {
    const pregunta = { id: 'p', tipo: 'test' as const, enunciado: '?', opciones: [], correcta: 'a', explicacion: '', origen: 'curso' as const };
    const conPreguntas = { ...tema, apartados: tema.apartados.map((a) => ({ ...a, repaso: [{ ...pregunta, id: a.id }] })) };
    expect(preguntasTema(conPreguntas).map((p) => p.id)).toEqual(['a1', 'a2']);
  });
  it('solo los términos del glosario de ese tema', () => {
    const glosario: Termino[] = [
      { id: 'x', termino: 'X', definicion: 'x', apareceEn: 't' },
      { id: 'y', termino: 'Y', definicion: 'y', apareceEn: 'otro' },
    ];
    expect(terminosTema(glosario, 't').map((t) => t.id)).toEqual(['x']);
  });
});

describe('por dónde seguir', () => {
  it('primer apartado sin terminar', () => expect(apartadoParaContinuar(tema, new Set(['a', 'b']))?.id).toBe('a2'));
  it('todo visto = ninguno', () => expect(apartadoParaContinuar(tema, new Set(['a', 'b', 'c', 'd']))).toBeUndefined());
  it('tema siguiente en el orden del curso', () => {
    const ficha = { modulos: [{ temas: [{ id: 't' }, { id: 'u' }] }, { temas: [{ id: 'v' }] }] } as unknown as FichaCurso;
    expect(siguienteTemaCurso(ficha, 'u')?.id).toBe('v');
    expect(siguienteTemaCurso(ficha, 'v')).toBeUndefined();
  });
});

describe('secciones', () => {
  it('cuenta las de un apartado y las del tema', () => {
    expect(seccionesApartado(tema.apartados[0])).toBe(2);
    expect(seccionesTema(tema)).toBe(4);
  });
});
