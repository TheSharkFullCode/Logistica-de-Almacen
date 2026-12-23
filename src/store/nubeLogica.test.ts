import { describe, expect, it } from 'vitest';
import { datosAlEntrar, datosAlSalir, paraNube, traducirError, type Datos } from './nubeLogica';
import { estadoInicial } from './progresoLogica';

const aqui: Datos = {
  progreso: { ...estadoInicial(), vistos: ['a'], notas: { x: 9 }, tema: 'oscuro', modoProfesor: true },
  apuntes: { marcadas: ['m1'], notas: { n: 'de aquí' } },
};
const fila = { progreso: { version: 3, vistos: ['b'], notas: { x: 6, y: 7 } }, apuntes: { marcadas: ['m2'], notas: { n: 'de la nube' } } };

describe('datos al entrar en la cuenta', () => {
  it('lo estudiado antes de entrar se suma a la cuenta', () => {
    const r = datosAlEntrar(aqui, null, false, 'ana', fila);
    expect(r.progreso.vistos).toEqual(['b', 'a']);
    expect(r.progreso.notas).toEqual({ x: 9, y: 7 });
    expect(r.apuntes).toEqual({ marcadas: ['m2', 'm1'], notas: { n: 'de aquí' } });
  });
  it('en un ordenador compartido no se mezcla el progreso de otra persona', () => {
    const r = datosAlEntrar(aqui, 'luis', true, 'ana', fila);
    expect(r.progreso.vistos).toEqual(['b']);
    expect(r.progreso.notas).toEqual({ x: 6, y: 7 });
    expect(r.apuntes.notas).toEqual({ n: 'de la nube' });
    expect(r.progreso.modoProfesor).toBe(false);
  });
  it('un apunte borrado en otro aparato no reaparece, salvo que aquí haya cambios sin subir', () => {
    expect(datosAlEntrar(aqui, 'ana', false, 'ana', fila).apuntes.marcadas).toEqual(['m2']);
    expect(datosAlEntrar(aqui, 'ana', true, 'ana', fila).apuntes.marcadas).toEqual(['m2', 'm1']);
  });
  it('cuenta nueva, sin nada en la nube', () => {
    expect(datosAlEntrar(aqui, null, false, 'ana', null)).toEqual(aqui);
  });
});

describe('datos al salir y al subir', () => {
  it('al salir queda limpio y respeta claro/oscuro', () => {
    expect(datosAlSalir(aqui)).toEqual({ progreso: { ...estadoInicial(), tema: 'oscuro' }, apuntes: { marcadas: [], notas: {} } });
  });
  it('a la nube no se sube el tema ni el modo', () => {
    expect(Object.keys(paraNube(aqui).progreso)).toEqual(['version', 'vistos', 'notas']);
  });
  it('los errores salen en español', () => {
    expect(traducirError('Invalid login credentials')).toContain('contraseña');
    expect(traducirError('Signups not allowed for this instance')).toContain('sin cuenta');
    expect(traducirError('algo raro')).toContain('Prueba otra vez');
  });
});
