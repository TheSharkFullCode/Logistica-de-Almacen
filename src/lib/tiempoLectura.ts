// Tiempo de estudio estimado de un apartado o un tema, a partir de las palabras que hay que leer.
import type { Apartado, Bloque, Tema } from '../types/curso';

/** Ritmo de estudio (más lento que leer por encima). */
export const PALABRAS_POR_MINUTO = 120;
const MINUTOS_MINIMOS = 1;

export function contarPalabras(texto: string): number {
  return texto.split(/\s+/).filter(Boolean).length;
}

function textosBloque(bloque: Bloque): string[] {
  return [
    bloque.ideaClave ?? '',
    bloque.concepto?.definicion ?? '',
    ...bloque.enCorto,
    bloque.ejemplo ?? '',
    bloque.ojo ?? '',
    bloque.transcripcion ?? '',
    ...(bloque.items ?? []).flatMap((item) => item.enCorto),
  ];
}

export function minutosApartado(apartado: Apartado): number {
  const textos = [...apartado.bloques.flatMap(textosBloque), ...apartado.resumen];
  const palabras = textos.reduce((total, texto) => total + contarPalabras(texto), 0);
  return Math.max(MINUTOS_MINIMOS, Math.ceil(palabras / PALABRAS_POR_MINUTO));
}

/** Suma de sus apartados, para que cuadre con lo que se ve en la lista. */
export function minutosTema(tema: Tema): number {
  return tema.apartados.reduce((total, apartado) => total + minutosApartado(apartado), 0);
}
