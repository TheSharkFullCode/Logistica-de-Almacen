import { describe, expect, it } from 'vitest';
import { apuntesVacios, conMarcaAlternada, conNotaPropia, normalizarApuntes } from './apuntesLogica';

describe('apuntes del alumno', () => {
  it('marcar y desmarcar una sección', () => {
    const marcada = conMarcaAlternada(apuntesVacios(), 's1');
    expect(marcada.marcadas).toEqual(['s1']);
    expect(conMarcaAlternada(marcada, 's1').marcadas).toEqual([]);
  });
  it('guarda la nota y la borra si queda vacía', () => {
    const conNota = conNotaPropia(apuntesVacios(), 's1', 'repasar');
    expect(conNota.notas).toEqual({ s1: 'repasar' });
    expect(conNotaPropia(conNota, 's1', '  ').notas).toEqual({});
  });
  it('datos rotos del navegador: no rompe', () => {
    expect(normalizarApuntes('x')).toEqual(apuntesVacios());
    expect(normalizarApuntes({ marcadas: ['a', 3], notas: { a: 'hola', b: 1 } })).toEqual({ marcadas: ['a'], notas: { a: 'hola' } });
  });
});
