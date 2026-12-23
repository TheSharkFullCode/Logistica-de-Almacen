import { describe, expect, it } from 'vitest';
import { evaluaciones } from '../data/indice';
import { bancoFinal, sacarExamen } from './examenFinal';

describe('examen final al azar', () => {
  const banco = bancoFinal(evaluaciones);
  it('junta los tres módulos y el final, sin enunciados repetidos', () => {
    expect(new Set(banco.map((p) => p.enunciado)).size).toBe(banco.length);
    const ids = banco.map((p) => p.id);
    ['tm1-p13', 'ev2-p11', 'ev3-p14', 'evf-p3'].forEach((id) => expect(ids).toContain(id));
    expect(banco).toHaveLength(46);
  });
  it('saca 15 distintas y cambia de un intento a otro', () => {
    const uno = sacarExamen(banco, 15).map((p) => p.id);
    expect(new Set(uno).size).toBe(15);
    const intentos = Array.from({ length: 5 }, () => sacarExamen(banco, 15).map((p) => p.id).join());
    expect(new Set(intentos).size).toBeGreaterThan(1);
  });
});
