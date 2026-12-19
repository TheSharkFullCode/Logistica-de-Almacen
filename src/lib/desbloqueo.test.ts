// Tests de la cadena de desbloqueo: apartado → cierre del tema → tema siguiente.
import { describe, expect, it } from 'vitest';
import type { Pregunta, Tema } from '../types/curso';
import { temaPrueba } from './datosPrueba';
import { accesoApartado, accesoCierre, accesoTema, apartadoParaSeguir, idRepaso, idTestTema } from './desbloqueo';

const pregunta = { id: 'q' } as Pregunta;
const conRepaso = (t: Tema, sufijo = ''): Tema => ({
  ...t,
  id: t.id + sufijo,
  codigo: sufijo ? '1.2' : t.codigo,
  apartados: t.apartados.map((a) => ({ ...a, id: a.id + sufijo, repaso: [pregunta] })),
});
const t1 = conRepaso(temaPrueba);
const t2 = conRepaso(temaPrueba, 'b');
const temas = [t1, t2];
const MIN = 5;

describe('accesoApartado', () => {
  it('el primer apartado siempre está abierto', () => expect(accesoApartado(temas, t1, 'a1', {}, MIN).abierto).toBe(true));
  it('el segundo se abre al aprobar el test del primero', () => {
    expect(accesoApartado(temas, t1, 'a2', {}, MIN)).toMatchObject({ abierto: false });
    expect(accesoApartado(temas, t1, 'a2', {}, MIN).motivo).toContain('apartado 1');
    expect(accesoApartado(temas, t1, 'a2', { [idRepaso('a1')]: 6 }, MIN).abierto).toBe(true);
  });
  it('suspender no abre', () => expect(accesoApartado(temas, t1, 'a2', { [idRepaso('a1')]: 4 }, MIN).abierto).toBe(false));
});

describe('accesoCierre', () => {
  it('se abre con todos los tests de apartado aprobados', () => {
    expect(accesoCierre(temas, t1, { [idRepaso('a1')]: 10 }, MIN).abierto).toBe(false);
    expect(accesoCierre(temas, t1, { [idRepaso('a1')]: 10, [idRepaso('a2')]: 5 }, MIN).abierto).toBe(true);
  });
});

describe('accesoTema', () => {
  it('el primer tema siempre; el siguiente al aprobar el test del anterior', () => {
    expect(accesoTema(temas, 't', {}, MIN).abierto).toBe(true);
    expect(accesoTema(temas, 'tb', {}, MIN).motivo).toContain('tema 1.1');
    expect(accesoTema(temas, 'tb', { [idTestTema('t')]: 7 }, MIN).abierto).toBe(true);
  });
  it('un tema cerrado cierra también sus apartados', () => expect(accesoApartado(temas, t2, 'a1b', {}, MIN).abierto).toBe(false));
});

describe('apartadoParaSeguir', () => {
  it('el primero sin aprobar; ninguno si están todos', () => {
    expect(apartadoParaSeguir(t1, {}, MIN)?.id).toBe('a1');
    expect(apartadoParaSeguir(t1, { [idRepaso('a1')]: 10 }, MIN)?.id).toBe('a2');
    expect(apartadoParaSeguir(t1, { [idRepaso('a1')]: 10, [idRepaso('a2')]: 10 }, MIN)).toBeUndefined();
  });
});
