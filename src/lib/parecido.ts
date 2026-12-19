// Cuánto se parecen dos frases (0 = nada, 1 = las mismas palabras): sirve para avisar
// cuando el «en corto» repite la idea clave con otras palabras en vez de añadir algo nuevo.

const palabras = (texto: string) =>
  new Set(
    texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9ñ\s]/g, ' ')
      .split(/\s+/)
      .filter(Boolean),
  );

/** Palabras en común / palabras en total (índice de Jaccard). */
export function parecido(a: string, b: string): number {
  const pa = palabras(a);
  const pb = palabras(b);
  if (pa.size === 0 || pb.size === 0) return 0;
  const comunes = [...pa].filter((p) => pb.has(p)).length;
  return comunes / (pa.size + pb.size - comunes);
}

/** A partir de aquí, una línea del «en corto» se considera la idea clave repetida. */
export const UMBRAL_REPETIDA = 0.68;
