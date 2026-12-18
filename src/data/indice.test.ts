// Comprueba que TODOS los datos reales del curso son correctos y coherentes.
import { describe, expect, it } from 'vitest';
import { evaluaciones, fichaCurso, glosario, ilustraciones, materiales, planSemanal, temas } from './indice';
import { validarEvaluacion, validarFicha, validarGlosario, validarIdsUnicos, validarIlustraciones, validarMaterial } from '../lib/validarCurso';
import { validarTema } from '../lib/validarTema';

describe('datos del curso', () => {
  it('ficha del curso coherente', () => expect(validarFicha(fichaCurso, temas)).toEqual([]));
  temas.forEach((tema) => it(`tema ${tema.codigo} válido`, () => expect(validarTema(tema)).toEqual([])));
  evaluaciones.forEach((ev) => it(`evaluación ${ev.id} válida y su nota cuadra`, () => expect(validarEvaluacion(ev)).toEqual([])));
  materiales.forEach((m) => it(`material ${m.id} válido`, () => expect(validarMaterial(m)).toEqual([])));

  it('ningún id de bloque se repite en todo el curso', () => {
    const ids = [...temas.flatMap((t) => t.apartados.flatMap((a) => a.bloques.map((b) => b.id))), ...materiales.flatMap((m) => m.bloques.map((b) => b.id))];
    expect(validarIdsUnicos(ids)).toEqual([]);
  });

  it('glosario: sin repetidos, con definición y apuntando a temas o evaluaciones que existen', () => {
    const idsValidos = [...fichaCurso.modulos.flatMap((m) => m.temas.map((t) => t.id)), ...evaluaciones.map((e) => e.id)];
    expect(validarGlosario(glosario, idsValidos)).toEqual([]);
  });

  it('las tareas de test del plan semanal caen en semanas de test de su módulo', () => {
    planSemanal.forEach((semana) => {
      const modulo = fichaCurso.modulos.find((m) => m.id === semana.moduloId);
      const tieneTest = semana.tareas.some((t) => t.cuentaPara === 'parcial' && t.texto.includes('evaluación'));
      if (tieneTest) expect(modulo?.semanasTest).toContain(semana.numero);
    });
  });

  it('ilustraciones bien formadas y todas las que piden los bloques existen', () => {
    const bloques = [...temas.flatMap((t) => t.apartados.flatMap((a) => a.bloques)), ...materiales.flatMap((m) => m.bloques)];
    const mapas = temas.flatMap((t) => (t.mapa ? [t.mapa] : []));
    const pedidas = [...bloques.flatMap((b) => (b.ilustracion ? [b.ilustracion] : [])), ...mapas];
    expect(pedidas.length).toBeGreaterThan(0);
    expect(validarIlustraciones(ilustraciones, pedidas)).toEqual([]);
  });

  it('plan semanal apunta a módulos que existen', () => {
    const modulos = fichaCurso.modulos.map((m) => m.id);
    expect(planSemanal.every((s) => modulos.includes(s.moduloId))).toBe(true);
  });
});
