// Tests de la validación de temas y secciones.
import { describe, expect, it } from 'vitest';
import { validarSeccion, validarTema } from './validarTema';
import { bloquePrueba, temaPrueba } from './datosPrueba';

const seccion = { ...bloquePrueba('s'), textoOficial: ['El almacén es una instalación preparada.'], ideaClave: 'idea' };
const conResumen = { ...temaPrueba, apartados: temaPrueba.apartados.map((a, i) => ({ ...a, numero: i + 1, resumen: ['r'], bloques: a.bloques.map((b) => ({ ...b, ideaClave: 'i' })) })) };

describe('validarSeccion', () => {
  it('sección correcta', () => expect(validarSeccion(seccion)).toEqual([]));
  it('exige idea clave', () => expect(validarSeccion({ ...seccion, ideaClave: ' ' })).toHaveLength(1));
  it('el «en corto» no puede repetir la idea clave con otras palabras', () => {
    const idea = 'Almacenamos porque nunca se consume justo en el momento en que se fabrica.';
    expect(validarSeccion({ ...seccion, ideaClave: idea, enCorto: ['Almacenamos porque nunca se consume en el mismo instante en que se fabrica.'] })).toHaveLength(1);
    expect(validarSeccion({ ...seccion, ideaClave: idea, enCorto: ['El tiempo entre preparar algo y consumirlo nunca es cero.'] })).toEqual([]);
  });
  it('las palabras clave del concepto deben estar en la definición', () => {
    const concepto = { termino: 'Almacén', definicion: 'una instalación preparada' };
    expect(validarSeccion({ ...seccion, concepto: { ...concepto, claves: ['instalación'] } })).toEqual([]);
    expect(validarSeccion({ ...seccion, concepto: { ...concepto, claves: ['estantería'] } })).toHaveLength(1);
  });
  it('la definición debe estar tal cual en el texto oficial', () => {
    expect(validarSeccion({ ...seccion, concepto: { termino: 'Almacén', definicion: 'una instalación preparada' } })).toEqual([]);
    expect(validarSeccion({ ...seccion, concepto: { termino: 'Almacén', definicion: 'un sitio para guardar' } })).toHaveLength(1);
  });
});

describe('secciones con palabras propias (módulos 2 y 3)', () => {
  const propia = { ...seccion, textoOficial: [], enCorto: ['algo'], concepto: { termino: 'Red', definicion: 'almacenar y transportar' } };
  it('sin texto oficial, exige la página del PDF', () => {
    expect(validarSeccion(propia)).toHaveLength(1);
    expect(validarSeccion({ ...propia, paginas: '16–17' })).toEqual([]);
  });
  it('con texto oficial se sigue exigiendo la cita literal aunque haya página', () => {
    expect(validarSeccion({ ...propia, textoOficial: ['otro texto'], paginas: '3' })).toHaveLength(1);
  });
  it('la pregunta rápida necesita respuestas correctas que existan', () => {
    const rapida = { pregunta: '¿?', opciones: ['a', 'b'], correctas: [1], explicacion: 'x' };
    expect(validarSeccion({ ...seccion, rapida })).toEqual([]);
    expect(validarSeccion({ ...seccion, rapida: { ...rapida, correctas: [2] } })).toHaveLength(1);
    expect(validarSeccion({ ...seccion, rapida: { ...rapida, correctas: [] } })).toHaveLength(1);
  });
});

describe('validarTema', () => {
  it('tema bien formado', () => expect(validarTema(conResumen)).toEqual([]));
  it('apartado sin resumen', () => {
    const tema = { ...conResumen, apartados: [{ ...conResumen.apartados[0], resumen: [] }, conResumen.apartados[1]] };
    expect(validarTema(tema)).toContain('apartado a1: sin resumen');
  });
  it('numeración de apartados', () => {
    const tema = { ...conResumen, apartados: [conResumen.apartados[1], conResumen.apartados[0]] };
    expect(validarTema(tema).some((e) => e.includes('es el 1º'))).toBe(true);
  });
  it('sin objetivos', () => expect(validarTema({ ...conResumen, objetivos: [] })).toContain('tema t: sin objetivos'));
});

describe('id reservado', () => {
  it('un apartado no puede llamarse «fin»', () => {
    const tema = { ...conResumen, apartados: [{ ...conResumen.apartados[0], id: 'fin' }, conResumen.apartados[1]] };
    expect(validarTema(tema).some((e) => e.includes('reservado'))).toBe(true);
  });
});

describe('capa del profesor', () => {
  const pregunta = {
    id: 'p1', tipo: 'test' as const, enunciado: '¿?', correcta: 'a', explicacion: 'x', origen: 'nexus' as const,
    opciones: [{ id: 'a', texto: 'A' }, { id: 'b', texto: 'B' }],
  };
  const conApartado = (cambios: object, cambiosBloque: object = {}) => ({
    ...conResumen,
    apartados: [
      { ...conResumen.apartados[0], ...cambios, bloques: [{ ...conResumen.apartados[0].bloques[0], ...cambiosBloque }, conResumen.apartados[0].bloques[1]] },
      conResumen.apartados[1],
    ],
  });
  it('guía, puente, pausa y chuleta bien hechos: sin errores', () => {
    const guia = { aprenderas: ['a'], orden: ['b'], comoEstudiar: ['c'] };
    const chuleta = [{ emoji: '🏭', concepto: 'Almacén', clave: 'recibe y guarda' }];
    expect(validarTema(conApartado({ guia, chuleta }, { puente: 'Ahora…', pausa: [pregunta], examen: true }))).toEqual([]);
  });
  it('guía con una lista vacía', () => {
    expect(validarTema(conApartado({ guia: { aprenderas: [], orden: ['b'], comoEstudiar: ['c'] } }))).toContain('apartado a1: la guía de estudio tiene una lista vacía');
  });
  it('fila de chuleta incompleta', () => {
    expect(validarTema(conApartado({ chuleta: [{ emoji: '🏭', concepto: ' ', clave: 'x' }] }))).toContain('apartado a1: fila 1 de la chuleta incompleta');
  });
  it('puente vacío', () => {
    expect(validarTema(conApartado({}, { puente: ' ' }))).toContain('sección a: «puente» vacío');
  });
  it('pregunta de pausa mal hecha y con id repetido', () => {
    const errores = validarTema(conApartado({ repaso: [pregunta] }, { pausa: [{ ...pregunta, correcta: 'z' }] }));
    expect(errores.some((e) => e.includes('p1'))).toBe(true);
    expect(errores.length).toBeGreaterThanOrEqual(2);
  });
});
