// Encuentra las siglas conocidas dentro de un texto, para poder explicarlas donde aparecen.
export interface Parte {
  texto: string;
  /** La sigla, si este trozo es una. */
  sigla?: string;
}

const escapar = (texto: string) => texto.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');

/** Parte el texto en trozos normales y trozos que son siglas de la lista (palabra entera, en mayúsculas). */
export function partirPorSiglas(texto: string, siglas: readonly string[]): Parte[] {
  if (siglas.length === 0) return [{ texto }];
  const ordenadas = [...siglas].sort((a, b) => b.length - a.length).map(escapar);
  const patron = new RegExp(`(?<![\\p{L}\\d/])(${ordenadas.join('|')})(?![\\p{L}\\d/])`, 'gu');
  const partes: Parte[] = [];
  let ultimo = 0;
  for (const coincidencia of texto.matchAll(patron)) {
    const inicio = coincidencia.index;
    if (inicio > ultimo) partes.push({ texto: texto.slice(ultimo, inicio) });
    partes.push({ texto: coincidencia[0], sigla: coincidencia[0] });
    ultimo = inicio + coincidencia[0].length;
  }
  if (ultimo < texto.length) partes.push({ texto: texto.slice(ultimo) });
  return partes;
}

/** Palabras de 2 a 5 letras en mayúsculas (o con barra, como AS/RS) que parecen siglas. */
export function candidatasASigla(texto: string): string[] {
  // Sin \b: con letras acentuadas (ENVÍA) cortaría la palabra en trozos.
  return [...new Set(texto.match(/(?<![\p{L}\d])[A-Z]{2,5}(?:\/[A-Z]{2,5})?(?![\p{L}\d])/gu) ?? [])];
}
