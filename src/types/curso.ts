// Tipos del dominio: curso, módulos, temas, apartados, bloques (secciones) y preguntas.

/** Quién aporta el contenido: el temario oficial del curso o una explicación añadida. */
export type Origen = 'curso' | 'nexus';

/** Formas de pintar un bloque (copian las de la plataforma del curso). */
export const TIPOS_BLOQUE = [
  'texto', 'tarjetas', 'pestanas', 'lista', 'tabla', 'desplegable', 'audio', 'video', 'destacado', 'pasos',
] as const;
export type TipoBloque = (typeof TIPOS_BLOQUE)[number];

/** Cómo se colocan las tarjetas o pasos: «horizontal» = una por fila, con insignia (teoría completa); «resumen» = mini tarjetas en rejilla tipo infografía; «desplegable» = viñetas que se abren con un clic (módulos 2 y 3). */
export const DISPOSICIONES = ['horizontal', 'resumen', 'desplegable'] as const;
export type Disposicion = (typeof DISPOSICIONES)[number];

export const ESTADOS_CONTENIDO = ['completo', 'parcial', 'pendiente'] as const;
export type EstadoContenido = (typeof ESTADOS_CONTENIDO)[number];

/** Una tarjeta, pestaña, paso o elemento dentro de un bloque. */
export interface Item {
  id: string;
  emoji: string;
  titulo: string;
  textoOficial: string[];
  enCorto: string[];
  /** Imagen propia del item (p. ej. un paso de un esquema), con su explicación en enCorto. */
  foto?: Foto;
  /** Icono propio (public/fotos/iconos/…): sustituye al emoji en la tarjeta. */
  icono?: string;
  /** Fila de iconos con su nombre (p. ej. los 3 factores de un paso). */
  iconos?: IconoConTexto[];
  /** true = este paso va al lado del siguiente (dos cosas que se comparan). */
  pareja?: boolean;
  /** Escena propia del concepto (módulos 2 y 3): archivo dentro de public/fotos/. Si aún no existe, se ve su emoji. */
  escena?: string;
}

export interface IconoConTexto {
  src: string;
  texto: string;
}

export interface Foto {
  /** Ruta dentro de public/, p. ej. /fotos/pasillo.jpg */
  src: string;
  alt: string;
  ancho: number;
  alto: number;
  /** De quién es la imagen, si no es propia. */
  credito?: string;
  /** true = esquema con texto: se ve entero, a todo el ancho y se puede abrir en grande. */
  esquema?: boolean;
  /** true = foto de acompañamiento: se ve pequeña, solo para que no sea todo texto. */
  pequena?: boolean;
  /** Pie corto debajo de la imagen (p. ej. «Convencional»). */
  pie?: string;
}

/** Definición tal cual aparece en el temario oficial (el test comprueba que el texto está en el bloque). */
export interface Concepto {
  termino: string;
  definicion: string;
  /** 🔑 Palabras clave que se resaltan con subrayador (deben estar tal cual en la definición). */
  claves?: string[];
}

export interface Tabla {
  columnas: string[];
  filas: string[][];
  /** Icono pequeño (ruta en public/fotos) delante de cada fila; mismo orden que filas. */
  iconosFilas?: string[];
  /** Icono pequeño delante de cada cabecera; '' si esa columna no lleva. */
  iconosColumnas?: string[];
}

/** ⚡ Pregunta rápida de una sección: no da nota ni bloquea. Con varias correctas es de opción múltiple. */
export interface PreguntaRapida {
  pregunta: string;
  opciones: string[];
  /** Posiciones de las opciones correctas (empezando en 0). */
  correctas: number[];
  explicacion: string;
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
  /** Palabras clave de la definición que se desglosan en tarjetas (una por nodo de la ilustración, en orden). */
  desglose?: string[];
  fotos?: Foto[];
  items?: Item[];
  disposicion?: Disposicion;
  tabla?: Tabla;
  transcripcion?: string;
  estado: EstadoContenido;
  /** La frase esencial de la sección: si solo se lee esto, ya se queda lo importante. */
  ideaClave?: string;
  concepto?: Concepto;
  /** Error típico o confusión frecuente. */
  ojo?: string;
  /** Siglas que se usan en la sección: se explican en un recuadro corto al final (datos en siglas.json). */
  siglas?: string[];
  nota?: string;
  /** 🎯 Concepto que cae en el examen: se marca en la cabecera de la sección. */
  examen?: boolean;
  /** ➡️ Frase del profesor que enlaza esta sección con la siguiente. */
  puente?: string;
  /** Escena principal de la sección (módulos 2 y 3): archivo dentro de public/fotos/. */
  escena?: string;
  /** Páginas del PDF del curso donde está la definición oficial, si la sección está escrita con palabras propias. */
  paginas?: string;
  /** ⚡ Pregunta rápida (módulos 2 y 3). */
  rapida?: PreguntaRapida;
  /** ☕ Pausa al final de la sección: preguntas rápidas para comprobar que se ha entendido antes de seguir. */
  pausa?: Pregunta[];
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

/** Un apartado del tema: sus bloques son las secciones. */
export interface Apartado {
  id: string;
  numero: number;
  titulo: string;
  emoji: string;
  bloques: Bloque[];
  resumen: string[];
  repaso: Pregunta[];
  /** Guía del profesor al empezar el apartado. */
  guia?: GuiaEstudio;
  /** Chuleta para el examen al terminar el apartado (si existe, se enseña en lugar de la lista de resumen). */
  chuleta?: FilaChuleta[];
}

/** 🎯 Qué vas a aprender · 🧭 en qué orden · 📚 cómo estudiarlo. */
export interface GuiaEstudio {
  aprenderas: string[];
  orden: string[];
  comoEstudiar: string[];
}

export interface FilaChuleta {
  emoji: string;
  concepto: string;
  clave: string;
  /** Código de la actividad del curso que trabaja este punto (p. ej. "1.1"), si aplica. */
  actividad?: string;
  /** Id de la evaluación donde Oscar falló este punto (p. ej. "test-modulo1-practica"), si aplica. */
  test?: string;
}

/** Texto de la pantalla de fin de tema. */
export interface CierreTema {
  textoOficial: string[];
  enCorto: string[];
}

export interface Tema {
  id: string;
  codigo: string;
  titulo: string;
  emoji: string;
  estado: EstadoContenido;
  objetivos: string[];
  /** Id de la ilustración que hace de mapa conceptual del tema. */
  mapa?: string;
  cierre: CierreTema;
  apartados: Apartado[];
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
