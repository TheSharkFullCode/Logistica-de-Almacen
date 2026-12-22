// Apuntes del alumno (marcadores y notas) guardados en el navegador, aparte del progreso.
import { useSyncExternalStore } from 'react';
import { guardar, leer } from './persistencia';
import { conMarcaAlternada, conNotaPropia, normalizarApuntes, type Apuntes } from './apuntesLogica';

let apuntes = normalizarApuntes(leer('apuntes'));
const oyentes = new Set<() => void>();

function actualizar(nuevo: Apuntes) {
  apuntes = nuevo;
  guardar('apuntes', apuntes);
  oyentes.forEach((avisar) => avisar());
}

export function suscribirApuntes(oyente: () => void): () => void {
  oyentes.add(oyente);
  return () => oyentes.delete(oyente);
}

export const leerApuntes = () => apuntes;
export const useApuntes = () => useSyncExternalStore(suscribirApuntes, leerApuntes);

export const accionesApuntes = {
  alternarMarca: (id: string) => actualizar(conMarcaAlternada(apuntes, id)),
  guardarNota: (id: string, texto: string) => actualizar(conNotaPropia(apuntes, id, texto)),
  reemplazar: actualizar,
};
