// Tipos de la organización del curso: ficha general, evaluaciones, plan semanal, glosario y materiales extra.
import type { Bloque, EstadoContenido, Modulo, Pregunta } from './curso';

export interface PesoEvaluacion {
  id: string;
  porcentaje: number;
  titulo: string;
  incluye: string[];
  semanas: string;
}

export interface FichaCurso {
  codigo: string;
  nombre: string;
  horas: number;
  semanas: number;
  horasPorSemana: number;
  tutor: string;
  notaMinima: number;
  totalPruebas: number;
  resumen: string[];
  evaluacion: PesoEvaluacion[];
  criteriosParticipacion: string[];
  modulos: Modulo[];
}

export type TipoEvaluacion = 'inicial' | 'parcial' | 'final';

export interface IntentoRegistrado {
  fecha: string;
  nota: number;
  sobre: number;
  respuestasDadas: Record<string, string>;
}

export interface Evaluacion {
  id: string;
  tipo: TipoEvaluacion;
  titulo: string;
  moduloId: string | null;
  preguntas: Pregunta[];
  intentos: IntentoRegistrado[];
}

export interface TareaSemana {
  id: string;
  emoji: string;
  texto: string;
  fecha?: string;
  cuentaPara: string;
}

export interface Semana {
  numero: number;
  moduloId: string;
  tareas: TareaSemana[];
}

export interface Termino {
  id: string;
  termino: string;
  definicion: string;
  /** Id del tema o de la evaluación donde aparece el término. */
  apareceEn: string;
}

export interface MaterialExtra {
  id: string;
  titulo: string;
  emoji: string;
  origen: string;
  temaRelacionado: string;
  estado: EstadoContenido;
  nota?: string;
  bloques: Bloque[];
}

export interface Actividad {
  id: string;
  codigo: string;
  titulo: string;
  emoji: string;
  temaId: string;
  apartadoId?: string;
  resumen: string;
  respuesta: string[];
  preguntas: Pregunta[];
}
