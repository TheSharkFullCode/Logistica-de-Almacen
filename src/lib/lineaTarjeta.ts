// Clasifica una línea «En corto» de una tarjeta: ejemplo aparte, o texto con su palabra clave resaltada.

export interface LineaTarjeta {
  tipo: 'normal' | 'ejemplo';
  /** Palabra clave del principio («Consolidar =», «Resultado:»), si la hay. */
  etiqueta?: string;
  texto: string;
}

// Una etiqueta es corta: como mucho 3 palabras antes de «=» o «:».
const MAX_PALABRAS_ETIQUETA = 3;
const ETIQUETA = /^([^:=]+?)\s*([=:])\s+(.+)$/;

export function clasificarLinea(linea: string): LineaTarjeta {
  const ejemplo = /^Ejemplo:\s*(.+)$/i.exec(linea);
  if (ejemplo) return { tipo: 'ejemplo', texto: ejemplo[1].charAt(0).toUpperCase() + ejemplo[1].slice(1) };
  const partes = ETIQUETA.exec(linea);
  if (partes && partes[1].trim().split(/\s+/).length <= MAX_PALABRAS_ETIQUETA) {
    return { tipo: 'normal', etiqueta: `${partes[1].trim()} ${partes[2]}`.replace(' :', ':'), texto: partes[3] };
  }
  return { tipo: 'normal', texto: linea };
}
