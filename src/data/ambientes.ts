// Ambiente de cada módulo con aula nueva: su fondo para el profesor. El módulo 1 no está aquí: conserva su diseño.
export interface Ambiente {
  moduloId: string;
  /** Imagen de fondo del profesor (public/fotos/…). Mientras no exista, se ve el degradado del módulo. */
  fondo: string;
}

const AMBIENTES: Ambiente[] = [
  { moduloId: 'm2', fondo: '/fotos/t2-1/fondo-modulo-2.jpg' },
  { moduloId: 'm3', fondo: '/fotos/t3-1/fondo-modulo-3.jpg' },
];

export function ambienteDe(moduloId: string | undefined): Ambiente | undefined {
  return AMBIENTES.find((a) => a.moduloId === moduloId);
}
