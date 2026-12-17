// Guarda y lee el progreso en el navegador (localStorage). Si el navegador no deja, se trabaja en memoria.
import { estadoInicial, normalizar, type EstadoProgreso } from './progresoLogica';

const CLAVE = 'logistica-de-almacen:progreso';

export function leerProgreso(): EstadoProgreso {
  try {
    const texto = window.localStorage.getItem(CLAVE);
    return texto ? normalizar(JSON.parse(texto)) : estadoInicial();
  } catch {
    return estadoInicial();
  }
}

export function guardarProgreso(estado: EstadoProgreso): void {
  try {
    window.localStorage.setItem(CLAVE, JSON.stringify(estado));
  } catch {
    // Sin almacenamiento disponible: el progreso dura hasta cerrar la pestaña.
  }
}
