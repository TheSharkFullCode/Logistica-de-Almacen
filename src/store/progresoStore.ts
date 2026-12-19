// Estado global del progreso: único sitio donde cambia. Los componentes lo leen con useProgreso().
import { useSyncExternalStore } from 'react';
import { guardarProgreso, leerProgreso } from './persistencia';
import { aplicarTema } from './aplicarTema';
import {
  conModoProfesorAlternado,
  conNota,
  conTareaAlternada,
  conTemaAlternado,
  conVisto,
  type EstadoProgreso,
} from './progresoLogica';

let estado: EstadoProgreso = leerProgreso();
// Se aplica al cargar (antes del primer pintado) para que el modo claro no parpadee.
aplicarTema(estado.tema);
const oyentes = new Set<() => void>();

function actualizar(cambio: (actual: EstadoProgreso) => EstadoProgreso): void {
  const nuevo = cambio(estado);
  if (nuevo === estado) return;
  estado = nuevo;
  guardarProgreso(estado);
  aplicarTema(estado.tema);
  oyentes.forEach((avisar) => avisar());
}

function suscribir(oyente: () => void): () => void {
  oyentes.add(oyente);
  return () => oyentes.delete(oyente);
}

export function useProgreso(): EstadoProgreso {
  return useSyncExternalStore(suscribir, () => estado);
}

export const acciones = {
  marcarVisto: (bloqueId: string) => actualizar((e) => conVisto(e, bloqueId)),
  alternarTarea: (tareaId: string) => actualizar((e) => conTareaAlternada(e, tareaId)),
  guardarNota: (cuestionarioId: string, nota: number) => actualizar((e) => conNota(e, cuestionarioId, nota)),
  alternarTema: () => actualizar(conTemaAlternado),
  alternarModoProfesor: () => actualizar(conModoProfesorAlternado),
};
