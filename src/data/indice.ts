// Índice de datos: carga todos los JSON del curso y los expone con su tipo.
// La forma de cada JSON la garantiza el test indice.test.ts (validarCurso), por eso aquí se tipan con "as".
import type { Apartado, Tema } from '../types/curso';
import type { Actividad, Evaluacion, FichaCurso, MaterialExtra, Semana, Termino } from '../types/plataforma';
import type { Ilustracion } from '../types/ilustracion';
import type { Sigla } from '../types/sigla';

import cursoJson from './curso.json';
import planJson from './plan-semanal.json';
import glosarioJson from './glosario.json';
import evalInicialJson from './evaluaciones/inicial.json';
import evalPracticaM1Json from './evaluaciones/practica-modulo-1.json';
import eval2Json from './evaluaciones/evaluacion-2.json';
import eval3Json from './evaluaciones/evaluacion-3.json';
import evalFinalJson from './evaluaciones/evaluacion-final.json';
import tema11Json from './modulo-1/tema-1-1/tema.json';
import t11a1 from './modulo-1/tema-1-1/apartado-1.json';
import t11a2 from './modulo-1/tema-1-1/apartado-2.json';
import t11a3 from './modulo-1/tema-1-1/apartado-3.json';
import tema12Json from './modulo-1/tema-1-2/tema.json';
import t12a1 from './modulo-1/tema-1-2/apartado-1.json';
import t12a2 from './modulo-1/tema-1-2/apartado-2.json';
import t12a3 from './modulo-1/tema-1-2/apartado-3.json';
import tema13Json from './modulo-1/tema-1-3/tema.json';
import t13a1 from './modulo-1/tema-1-3/apartado-1.json';
import t13a2 from './modulo-1/tema-1-3/apartado-2.json';
import tema21Json from './modulo-2/tema-2-1/tema.json';
import t21a1 from './modulo-2/tema-2-1/apartado-1.json';
import t21a2 from './modulo-2/tema-2-1/apartado-2.json';
import tema22Json from './modulo-2/tema-2-2/tema.json';
import t22a1 from './modulo-2/tema-2-2/apartado-1.json';
import t22a2 from './modulo-2/tema-2-2/apartado-2.json';
import t22a3 from './modulo-2/tema-2-2/apartado-3.json';
import tema31Json from './modulo-3/tema-3-1/tema.json';
import t31a1 from './modulo-3/tema-3-1/apartado-1.json';
import t31a2 from './modulo-3/tema-3-1/apartado-2.json';
import t31a3 from './modulo-3/tema-3-1/apartado-3.json';
import t31a4 from './modulo-3/tema-3-1/apartado-4.json';
import t31a5 from './modulo-3/tema-3-1/apartado-5.json';
import tema32Json from './modulo-3/tema-3-2/tema.json';
import t32a1 from './modulo-3/tema-3-2/apartado-1.json';
import t32a2 from './modulo-3/tema-3-2/apartado-2.json';
import t32a3 from './modulo-3/tema-3-2/apartado-3.json';
import tema33Json from './modulo-3/tema-3-3/tema.json';
import t33a1 from './modulo-3/tema-3-3/apartado-1.json';
import t33a2 from './modulo-3/tema-3-3/apartado-2.json';
import t33a3 from './modulo-3/tema-3-3/apartado-3.json';
import t33a4 from './modulo-3/tema-3-3/apartado-4.json';
import operacionesJson from './materiales/operaciones-almacen.json';
import sgaJson from './materiales/sga-datatec.json';
import manutencionJson from './materiales/equipos-manutencion.json';
import codificacionJson from './materiales/codificacion-trazabilidad.json';
import ilustracionesJson from './ilustraciones.json';
import siglasJson from './siglas.json';
import actividadesJson from './actividades.json';

export const fichaCurso = cursoJson as FichaCurso;
export const planSemanal = planJson as Semana[];
export const glosario = glosarioJson as Termino[];

export const evaluaciones = [evalInicialJson, evalPracticaM1Json, eval2Json, eval3Json, evalFinalJson] as Evaluacion[];

export const temas: Tema[] = [
  { ...(tema11Json as Omit<Tema, 'apartados'>), apartados: [t11a1, t11a2, t11a3] as Apartado[] },
  { ...(tema12Json as Omit<Tema, 'apartados'>), apartados: [t12a1, t12a2, t12a3] as Apartado[] },
  { ...(tema13Json as Omit<Tema, 'apartados'>), apartados: [t13a1, t13a2] as Apartado[] },
  { ...(tema21Json as Omit<Tema, 'apartados'>), apartados: [t21a1, t21a2] as Apartado[] },
  { ...(tema22Json as Omit<Tema, 'apartados'>), apartados: [t22a1, t22a2, t22a3] as Apartado[] },
  { ...(tema31Json as Omit<Tema, 'apartados'>), apartados: [t31a1, t31a2, t31a3, t31a4, t31a5] as Apartado[] },
  { ...(tema32Json as Omit<Tema, 'apartados'>), apartados: [t32a1, t32a2, t32a3] as Apartado[] },
  { ...(tema33Json as Omit<Tema, 'apartados'>), apartados: [t33a1, t33a2, t33a3, t33a4] as Apartado[] },
];

export const materiales = [operacionesJson, sgaJson, manutencionJson, codificacionJson] as MaterialExtra[];

export const ilustraciones = ilustracionesJson as Ilustracion[];

export const siglas = siglasJson as Sigla[];

export const actividades = actividadesJson as Actividad[];
