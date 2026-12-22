// Estado global del progreso: único sitio donde cambia. Los componentes lo leen con useProgreso().
import { useSyncExternalStore } from 'react';
import { guardar, leer } from './persistencia';
import { aplicarTema } from './aplicarTema';
import { conModoProfesor, conNota, conTemaAlternado, conVisto, normalizar, type EstadoProgreso } from './progresoLogica';

let estado: EstadoProgreso = normalizar(leer('progreso'));
// Se aplica al cargar (antes del primer pintado) para que el modo claro no parpadee.
aplicarTema(estado.tema);
const oyentes = new Set<() => void>();

function actualizar(cambio: (actual: EstadoProgreso) => EstadoProgreso): void {
  const nuevo = cambio(estado);
  if (nuevo === estado) return;
  estado = nuevo;
  guardar('progreso', estado);
  aplicarTema(estado.tema);
  oyentes.forEach((avisar) => avisar());
}

export function suscribirProgreso(oyente: () => void): () => void {
  oyentes.add(oyente);
  return () => oyentes.delete(oyente);
}

export const leerProgreso = () => estado;

export function useProgreso(): EstadoProgreso {
  return useSyncExternalStore(suscribirProgreso, leerProgreso);
}

export const acciones = {
  marcarVisto: (bloqueId: string) => actualizar((e) => conVisto(e, bloqueId)),
  guardarNota: (cuestionarioId: string, nota: number) => actualizar((e) => conNota(e, cuestionarioId, nota)),
  alternarTema: () => actualizar(conTemaAlternado),
  ponerModoProfesor: (activo: boolean) => actualizar((e) => conModoProfesor(e, activo)),
  reemplazar: (nuevo: EstadoProgreso) => actualizar(() => nuevo),
};
