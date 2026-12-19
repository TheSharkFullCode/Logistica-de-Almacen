// Filas o columnas según lo largo que sea el texto: lo largo va en filas a todo el ancho (no se estira hacia abajo)
// y lo corto en columnas (se lee de un vistazo).

/** Media de caracteres por tarjeta a partir de la cual se pasa a filas. */
export const UMBRAL_MEDIA = 150;
/** Con una sola tarjeta así de larga ya se pasa a filas. */
export const UMBRAL_MAXIMO = 220;

export function esLargo(textos: string[]): boolean {
  if (textos.length === 0) return false;
  const largos = textos.map((t) => t.length);
  const media = largos.reduce((a, b) => a + b, 0) / largos.length;
  return media > UMBRAL_MEDIA || Math.max(...largos) > UMBRAL_MAXIMO;
}

/** Columnas de una rejilla de tarjetas para que nunca quede una suelta: 2 → 2 · 3 → 3 · 4 → 2×2 · 5 o más → 3. */
export function columnasRejilla(cuantas: number): number {
  if (cuantas <= 3) return Math.max(cuantas, 1);
  return cuantas === 4 ? 2 : 3;
}
