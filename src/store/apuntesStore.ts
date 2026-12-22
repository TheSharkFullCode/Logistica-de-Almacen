// Apuntes del alumno (marcadores y notas) guardados en el navegador, aparte del progreso.
import { useSyncExternalStore } from 'react';
import { apuntesVacios, conMarcaAlternada, conNotaPropia, normalizarApuntes, type Apuntes } from './apuntesLogica';

const CLAVE = 'logistica-de-almacen:apuntes';

function leer(): Apuntes {
  try {
    return normalizarApuntes(JSON.parse(window.localStorage.getItem(CLAVE) ?? 'null'));
  } catch {
    return apuntesVacios();
  }
}

let apuntes = leer();
const oyentes = new Set<() => void>();

function actualizar(nuevo: Apuntes) {
  apuntes = nuevo;
  try {
    window.localStorage.setItem(CLAVE, JSON.stringify(apuntes));
  } catch {
    // Sin almacenamiento: los apuntes duran hasta cerrar la pestaña.
  }
  oyentes.forEach((avisar) => avisar());
}

export const useApuntes = () =>
  useSyncExternalStore((avisar) => {
    oyentes.add(avisar);
    return () => oyentes.delete(avisar);
  }, () => apuntes);

export const accionesApuntes = {
  alternarMarca: (id: string) => actualizar(conMarcaAlternada(apuntes, id)),
  guardarNota: (id: string, texto: string) => actualizar(conNotaPropia(apuntes, id, texto)),
};
