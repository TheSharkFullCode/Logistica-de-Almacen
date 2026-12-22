// Comprueba que TODOS los datos reales del curso son correctos y coherentes.
/// <reference types="node" />
import { describe, expect, it } from 'vitest';
import { actividades, evaluaciones, fichaCurso, glosario, ilustraciones, materiales, planSemanal, siglas, temas } from './indice';
import { candidatasASigla } from '../lib/siglas';
import { validarActividades, validarEvaluacion, validarFicha, validarGlosario, validarIdsUnicos, validarIlustraciones, validarMaterial } from '../lib/validarCurso';
import { validarTema } from '../lib/validarTema';

/** Palabras normales escritas en mayúsculas para remarcar (no son siglas). Añadir aquí las nuevas. */
const PALABRAS_EN_MAYUSCULAS = new Set([
  'ABC', 'ENTRA', 'GUARDA', 'MUEVE', 'SALE', 'OTRAS', 'OTROS', 'NO', 'REVISA', 'TAL', 'CUAL', 'SOBRA', 'TODO', 'YA', 'ANTES',
  'DENTRO', 'VALOR', 'POCO', 'PARA', 'DE', 'PREPARA', 'GESTIONA', 'RECOGEN', 'CONTROLA',
  // Secuencias y rótulos en mayúsculas del tema 1.3 (no son siglas).
  'ABCD', 'DCBA', 'ABCD/DCBA', 'ABCD/ABCD', 'DRIVE', 'IN', 'THROUGH', 'OPERARIO', 'PRODUCTO', 'SOLO',
  // Trozo de «S&OP», que sí está explicada entera en siglas.json.
  'OP',
  // Parte del nombre comercial «Pocket PC».
  'PC',
  // Nombres de empresas (marcas), no siglas que haya que estudiar.
  'SEUR', 'DHL', 'SAP', 'LEGO',
]);

describe('datos del curso', () => {
  it('ficha del curso coherente', () => expect(validarFicha(fichaCurso, temas)).toEqual([]));
  temas.forEach((tema) => it(`tema ${tema.codigo} válido`, () => expect(validarTema(tema)).toEqual([])));
  evaluaciones.forEach((ev) => it(`evaluación ${ev.id} válida y su nota cuadra`, () => expect(validarEvaluacion(ev)).toEqual([])));
  materiales.forEach((m) => it(`material ${m.id} válido`, () => expect(validarMaterial(m)).toEqual([])));
  it('actividades válidas y referencias de chuleta coherentes', () => expect(validarActividades(actividades, temas)).toEqual([]));
  it('las marcas de test fallado en las chuletas apuntan a evaluaciones que existen', () => {
    const ids = new Set(evaluaciones.map((ev) => ev.id));
    const rotas = temas.flatMap((t) => t.apartados.flatMap((ap) => (ap.chuleta ?? []).filter((f) => f.test && !ids.has(f.test)).map((f) => `${ap.id}: ${f.concepto}`)));
    expect(rotas).toEqual([]);
  });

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

  it('toda sigla que aparece en el contenido está explicada en siglas.json', () => {
    const texto = JSON.stringify([temas, materiales, glosario, evaluaciones, ilustraciones, actividades]);
    const explicadas = new Set(siglas.map((s) => s.sigla));
    const sinExplicar = candidatasASigla(texto).filter((c) => !explicadas.has(c) && !PALABRAS_EN_MAYUSCULAS.has(c));
    expect(sinExplicar).toEqual([]);
    expect(siglas.every((s) => s.original && s.traduccion && s.queEs)).toBe(true);
    const pedidas = [...temas.flatMap((t) => t.apartados.flatMap((a) => a.bloques)), ...materiales.flatMap((m) => m.bloques)].flatMap((b) => b.siglas ?? []);
    expect(pedidas.filter((s) => !explicadas.has(s))).toEqual([]);
  });
});

describe('imágenes', () => {
  it('toda imagen que usan los datos existe en public/', async () => {
    const { existsSync } = await import('node:fs');
    const bloques = [...temas.flatMap((t) => t.apartados.flatMap((a) => a.bloques)), ...materiales.flatMap((m) => m.bloques)];
    const rutas = [
      ...bloques.flatMap((b) => (b.fotos ?? []).map((f) => f.src)),
      ...bloques.flatMap((b) => (b.items ?? []).flatMap((i) => [i.foto?.src, i.icono, ...(i.iconos ?? []).map((x) => x.src)])),
      ...ilustraciones.flatMap((il) => [il.centro?.imagen, ...il.nodos.map((n) => n.imagen)]),
    ].filter((r): r is string => Boolean(r));
    const faltan = [...new Set(rutas)].filter((r) => !existsSync(`public${r}`));
    expect(faltan).toEqual([]);
  });
});
