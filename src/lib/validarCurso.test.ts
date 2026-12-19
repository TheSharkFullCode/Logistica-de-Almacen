// Tests del validador: detecta datos mal formados.
import { describe, expect, it } from 'vitest';
import type { Bloque, Pregunta } from '../types/curso';
import type { Ilustracion } from '../types/ilustracion';
import { validarBloque, validarGlosario, validarIdsUnicos, validarIlustraciones, validarPregunta } from './validarCurso';

const base: Bloque = { id: 'b', tipo: 'texto', titulo: 'T', emoji: '📦', estado: 'completo', textoOficial: ['x'], enCorto: [] };
const pregunta: Pregunta = {
  id: 'p', tipo: 'test', enunciado: '¿?', correcta: 'a', explicacion: 'x', origen: 'curso',
  opciones: [{ id: 'a', texto: 'A' }, { id: 'b', texto: 'B' }],
};

describe('validarBloque', () => {
  it('un bloque correcto no da errores', () => expect(validarBloque(base)).toEqual([]));
  it('tarjetas sin items', () => expect(validarBloque({ ...base, tipo: 'tarjetas' })).toHaveLength(1));
  it('pendiente sin nota', () => expect(validarBloque({ ...base, estado: 'pendiente' })).toHaveLength(1));
  it('tabla con fila incompleta', () => {
    expect(validarBloque({ ...base, tipo: 'tabla', tabla: { columnas: ['a', 'b'], filas: [['1']] } })).toHaveLength(1);
  });
  it('disposición desconocida o en un bloque sin tarjetas', () => {
    const items = [{ id: 'i', titulo: 'I', emoji: '📦', textoOficial: [], enCorto: ['x'] }];
    expect(validarBloque({ ...base, tipo: 'tarjetas', items, disposicion: 'diagonal' as 'horizontal' })).toHaveLength(1);
    expect(validarBloque({ ...base, disposicion: 'horizontal' })).toHaveLength(1);
    expect(validarBloque({ ...base, tipo: 'tarjetas', items, disposicion: 'horizontal' })).toEqual([]);
    expect(validarBloque({ ...base, tipo: 'pasos', items, disposicion: 'resumen' })).toEqual([]);
  });
  it('audio completo sin transcripción', () => expect(validarBloque({ ...base, tipo: 'audio' })).toHaveLength(1));
  it('foto fuera de public/fotos y sin texto alternativo', () => {
    expect(validarBloque({ ...base, fotos: [{ src: 'x.jpg', alt: ' ', ancho: 1, alto: 1 }] })).toHaveLength(2);
  });
});

describe('validarPregunta', () => {
  it('correcta', () => expect(validarPregunta(pregunta)).toEqual([]));
  it('respuesta que no existe', () => expect(validarPregunta({ ...pregunta, correcta: 'z' })).toHaveLength(1));
  it('verdadero/falso con 3 opciones', () => {
    const opciones = [...pregunta.opciones, { id: 'c', texto: 'C' }];
    expect(validarPregunta({ ...pregunta, tipo: 'verdaderoFalso', opciones })).toHaveLength(1);
  });
});

describe('validarIdsUnicos', () => {
  it('detecta repetidos', () => expect(validarIdsUnicos(['a', 'b', 'a'])).toEqual(['id repetido: a']));
});

describe('validarGlosario', () => {
  it('detecta un término que apunta a algo que no existe', () => {
    expect(validarGlosario([{ id: 'x', termino: 'X', definicion: 'd', apareceEn: 'nada' }], ['t1-1'])).toHaveLength(1);
  });
});

describe('validarBloque con datos rotos', () => {
  it('sin enCorto da un mensaje, no un error de JavaScript', () => {
    const roto = { ...base, enCorto: undefined } as unknown as Bloque;
    expect(validarBloque(roto)).toEqual(['bloque b: le falta textoOficial o enCorto']);
  });
});

describe('validarIlustraciones con imágenes', () => {
  const base: Ilustracion = {
    id: 'ilu-x', tipo: 'rueda', titulo: 'X',
    centro: { emoji: '🏭', texto: 'Almacén', imagen: 'fotos/edificio.png' },
    nodos: [{ emoji: '📥', texto: 'Recibir', color: 'azul', imagen: '/otra/recibir.png' }],
  };
  it('imagen de nodo o de centro fuera de public/fotos', () => {
    expect(validarIlustraciones([base], [])).toHaveLength(2);
  });
  it('imágenes en public/fotos: sin errores', () => {
    const bien: Ilustracion = {
      ...base,
      centro: { emoji: '🏭', texto: 'Almacén', imagen: '/fotos/ilu/edificio.png' },
      nodos: [{ emoji: '📥', texto: 'Recibir', color: 'azul', imagen: '/fotos/ilu/recibir.png' }],
    };
    expect(validarIlustraciones([bien], [])).toEqual([]);
  });
});
