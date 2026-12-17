// Índice de datos: carga todos los JSON del curso y los expone con su tipo.
// La forma de cada JSON la garantiza el test indice.test.ts (validarCurso), por eso aquí se tipan con "as".
import type { Leccion, Tema } from '../types/curso';
import type { Evaluacion, FichaCurso, MaterialExtra, Semana, Termino } from '../types/plataforma';
import type { Ilustracion } from '../types/ilustracion';

import cursoJson from './curso.json';
import planJson from './plan-semanal.json';
import glosarioJson from './glosario.json';
import evalInicialJson from './evaluaciones/inicial.json';
import tema11Json from './modulo-1/tema-1-1/tema.json';
import t11l1 from './modulo-1/tema-1-1/leccion-1.json';
import t11l2 from './modulo-1/tema-1-1/leccion-2.json';
import t11l3 from './modulo-1/tema-1-1/leccion-3.json';
import t11l4 from './modulo-1/tema-1-1/leccion-4.json';
import operacionesJson from './materiales/operaciones-almacen.json';
import sgaJson from './materiales/sga-datatec.json';
import manutencionJson from './materiales/equipos-manutencion.json';
import ilustracionesJson from './ilustraciones.json';

export const fichaCurso = cursoJson as FichaCurso;
export const planSemanal = planJson as Semana[];
export const glosario = glosarioJson as Termino[];

export const evaluaciones = [evalInicialJson] as Evaluacion[];

export const temas: Tema[] = [
  { ...(tema11Json as Omit<Tema, 'lecciones'>), lecciones: [t11l1, t11l2, t11l3, t11l4] as Leccion[] },
];

export const materiales = [operacionesJson, sgaJson, manutencionJson] as MaterialExtra[];

export const ilustraciones = ilustracionesJson as Ilustracion[];
