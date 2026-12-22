// Guarda y lee en el navegador (localStorage) los datos de la academia. Si el navegador no deja, se trabaja en memoria.
const PREFIJO = 'almacen:';
const PREFIJO_VIEJO = 'logistica-de-almacen:';

export type Cajon = 'progreso' | 'apuntes' | 'alumno';

/** Borra lo guardado por versiones anteriores de esta web. Las demás webs del mismo navegador no se tocan. */
function limpiarViejo(): void {
  Object.keys(window.localStorage).filter((c) => c.startsWith(PREFIJO_VIEJO)).forEach((c) => window.localStorage.removeItem(c));
}

try {
  limpiarViejo();
} catch {
  // Sin almacenamiento no hay nada que limpiar.
}

export function leer(cajon: Cajon): unknown {
  try {
    return JSON.parse(window.localStorage.getItem(PREFIJO + cajon) ?? 'null');
  } catch {
    return null;
  }
}

/** Con null, borra el cajón. */
export function guardar(cajon: Cajon, valor: unknown): void {
  try {
    if (valor === null) window.localStorage.removeItem(PREFIJO + cajon);
    else window.localStorage.setItem(PREFIJO + cajon, JSON.stringify(valor));
  } catch {
    // Sin almacenamiento disponible: los datos duran hasta cerrar la pestaña.
  }
}
