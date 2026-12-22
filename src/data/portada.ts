// Textos e imágenes de la portada.
export const PORTADA = {
  bienvenida: 'Aprende a organizar un almacén paso a paso: explicado fácil, con ejemplos, repasos y tu progreso real.',
  /** Foto de fondo de la cabecera. */
  fondo: '/fotos/muelles-de-carga.jpg',
  pasos: [
    { emoji: '📚', titulo: 'Estudia', texto: 'Cada tema explicado en corto, con el texto oficial a un clic.', pose: 'explica' },
    { emoji: '🧩', titulo: 'Repasa', texto: 'Al final de cada apartado, preguntas para comprobar que lo has entendido.', pose: 'piensa' },
    { emoji: '📝', titulo: 'Evalúate', texto: 'Practica los tests del curso con la corrección explicada.', pose: 'examen' },
  ],
} as const;

/** Ilustración de cada módulo en su tarjeta. */
export const IMAGEN_MODULO: Record<string, string> = {
  m1: '/fotos/temas/tema-t1-1.png',
  m2: '/fotos/escenas/esc-por-que-revisar-estanteria.jpg',
  m3: '/fotos/t1-2/beneficio-menos-papeleo.jpg',
};
