// Tipos de las ilustraciones propias (diagramas y dibujos que explican los conceptos).

export const COLORES_ILUSTRACION = ['azul', 'cian', 'verde', 'ambar', 'naranja', 'rojo', 'rosa', 'morado'] as const;
export type ColorIlustracion = (typeof COLORES_ILUSTRACION)[number];

export const TIPOS_ILUSTRACION = ['flujo', 'rueda', 'comparar', 'dibujo'] as const;
export type TipoIlustracion = (typeof TIPOS_ILUSTRACION)[number];

export const DIBUJOS = ['paleta', 'alturas'] as const;
export type Dibujo = (typeof DIBUJOS)[number];

export interface NodoIlustracion {
  emoji: string;
  /** Dibujo propio (ruta en public/fotos) que sustituye al emoji. */
  imagen?: string;
  /** Letra grande (p. ej. A, B, C) que sustituye al emoji. */
  letra?: string;
  texto: string;
  detalle?: string;
  color: ColorIlustracion;
}

export interface Ilustracion {
  id: string;
  tipo: TipoIlustracion;
  titulo: string;
  centro?: { emoji: string; texto: string; imagen?: string };
  nodos: NodoIlustracion[];
  dibujo?: Dibujo;
  pie?: string;
}
