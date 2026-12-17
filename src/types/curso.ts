// Tipos del dominio: curso, módulos, temas, lecciones, bloques de contenido y preguntas.

/** Quién aporta el contenido: el temario oficial del curso o una explicación añadida. */
export type Origen = 'curso' | 'nexus';

/** Formas de pintar un bloque (copian las de la plataforma del curso). */
export const TIPOS_BLOQUE = [
  'texto', 'tarjetas', 'pestanas', 'lista', 'tabla', 'desplegable', 'audio', 'video', 'destacado', 'pasos',
] as const;
export type TipoBloque = (typeof TIPOS_BLOQUE)[number];

export const ESTADOS_CONTENIDO = ['completo', 'parcial', 'pendiente'] as const;
export type EstadoContenido = (typeof ESTADOS_CONTENIDO)[number];

/** Una tarjeta, pestaña, paso o elemento dentro de un bloque. */
export interface Item {
  id: string;
  emoji: string;
  titulo: string;
  textoOficial: string[];
  enCorto: string[];
}

export interface Foto {
  /** Ruta dentro de public/, p. ej. /fotos/pasillo.jpg */
  src: string;
  alt: string;
  ancho: number;
  alto: number;
}

export interface Tabla {
  columnas: string[];
  filas: string[][];
}

export interface Bloque {
  id: string;
  tipo: TipoBloque;
  titulo: string;
  emoji: string;
  textoOficial: string[];
  enCorto: string[];
  ejemplo?: string;
  ilustracion?: string;
  fotos?: Foto[];
  items?: Item[];
  tabla?: Tabla;
  transcripcion?: string;
  estado: EstadoContenido;
  nota?: string;
}

export type TipoPregunta = 'test' | 'verdaderoFalso';

export interface Opcion {
  id: string;
  texto: string;
}

export interface Pregunta {
  id: string;
  tipo: TipoPregunta;
  enunciado: string;
  opciones: Opcion[];
  correcta: string;
  explicacion: string;
  origen: Origen;
}

export interface Leccion {
  id: string;
  numero: number;
  titulo: string;
  emoji: string;
  bloques: Bloque[];
  repaso: Pregunta[];
}

export interface Tema {
  id: string;
  codigo: string;
  titulo: string;
  emoji: string;
  estado: EstadoContenido;
  lecciones: Leccion[];
}

export interface ResumenTema {
  id: string;
  codigo: string;
  titulo: string;
  estado: EstadoContenido;
}

export interface Modulo {
  id: string;
  numero: number;
  titulo: string;
  emoji: string;
  semanas: number[];
  semanasTest: number[];
  temas: ResumenTema[];
}
