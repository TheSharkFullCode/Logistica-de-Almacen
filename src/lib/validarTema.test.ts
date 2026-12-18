// Tests de la validación de temas y secciones.
import { describe, expect, it } from 'vitest';
import { validarSeccion, validarTema } from './validarTema';
import { bloquePrueba, temaPrueba } from './datosPrueba';

const seccion = { ...bloquePrueba('s'), textoOficial: ['El almacén es una instalación preparada.'], ideaClave: 'idea' };
const conResumen = { ...temaPrueba, apartados: temaPrueba.apartados.map((a, i) => ({ ...a, numero: i + 1, resumen: ['r'], bloques: a.bloques.map((b) => ({ ...b, ideaClave: 'i' })) })) };

describe('validarSeccion', () => {
  it('sección correcta', () => expect(validarSeccion(seccion)).toEqual([]));
  it('exige idea clave', () => expect(validarSeccion({ ...seccion, ideaClave: ' ' })).toHaveLength(1));
  it('la definición debe estar tal cual en el texto oficial', () => {
    expect(validarSeccion({ ...seccion, concepto: { termino: 'Almacén', definicion: 'una instalación preparada' } })).toEqual([]);
    expect(validarSeccion({ ...seccion, concepto: { termino: 'Almacén', definicion: 'un sitio para guardar' } })).toHaveLength(1);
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
