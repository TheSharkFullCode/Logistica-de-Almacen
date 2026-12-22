// Tests del modo desbloqueado: con él activo todo se abre; apagado, manda la cadena de desbloqueo.
import { describe, expect, it } from 'vitest';
import { accesoProfesor, misionesProfesor } from './modoProfesor';

describe('accesoProfesor', () => {
  const cerrado = { abierto: false, motivo: 'Aprueba el test del apartado 1.' };
  it('activo: lo cerrado se abre y no hay motivo', () => expect(accesoProfesor(cerrado, true)).toEqual({ abierto: true }));
  it('apagado: se respeta la cadena tal cual', () => expect(accesoProfesor(cerrado, false)).toBe(cerrado));
});

describe('misionesProfesor', () => {
  it('activo: todas las misiones abiertas', () => expect(misionesProfesor(1, 4, true)).toBe(4));
  it('apagado: las que abren las pausas aprobadas', () => expect(misionesProfesor(2, 4, false)).toBe(2));
});
