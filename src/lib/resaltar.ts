// Subrayador: parte un texto en trozos normales y palabras clave, para resaltarlas en la definición de un concepto.

export interface Trozo {
  texto: string;
  clave?: boolean;
}

const escapar = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function partirPorClaves(texto: string, claves: readonly string[]): Trozo[] {
  const validas = claves.filter((c) => c.trim());
  if (validas.length === 0) return [{ texto }];
  // Las más largas primero: «nivel de demanda» gana a «demanda».
  const patron = new RegExp(`(${[...validas].sort((a, b) => b.length - a.length).map(escapar).join('|')})`, 'g');
  return texto
    .split(patron)
    .filter((t) => t !== '')
    .map((t) => (validas.includes(t) ? { texto: t, clave: true } : { texto: t }));
}
