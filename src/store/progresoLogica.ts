// Lógica pura del progreso del alumno: forma del estado guardado y cómo cambia (sin React ni localStorage).

/** Versión 2 (19-12-2026): la academia empieza de cero con misiones y cadena de desbloqueo. */
export const VERSION_PROGRESO = 2;

export type Tema = 'oscuro' | 'claro';

export interface EstadoProgreso {
  version: typeof VERSION_PROGRESO;
  vistos: string[];
  tareas: string[];
  notas: Record<string, number>;
  tema: Tema;
  /** 👨‍🏫 Modo profesor: toda la web abierta para revisarla (no cambia notas ni vistos). */
  modoProfesor: boolean;
}

export function estadoInicial(): EstadoProgreso {
  return { version: VERSION_PROGRESO, vistos: [], tareas: [], notas: {}, tema: 'claro', modoProfesor: false };
}

function esListaDeTextos(valor: unknown): valor is string[] {
  return Array.isArray(valor) && valor.every((v) => typeof v === 'string');
}

function esMapaDeNotas(valor: unknown): valor is Record<string, number> {
  if (typeof valor !== 'object' || valor === null || Array.isArray(valor)) return false;
  return Object.values(valor).every((v) => typeof v === 'number');
}

/** Convierte lo leído del almacenamiento en un estado válido. Lo que no cuadra se descarta sin romper. */
export function normalizar(datos: unknown): EstadoProgreso {
  const base = estadoInicial();
  if (typeof datos !== 'object' || datos === null) return base;
  const d = datos as Record<string, unknown>;
  const tema: Tema = d.tema === 'oscuro' ? 'oscuro' : 'claro';
  // Otra versión: se empieza de cero, pero se respeta si usaba el modo oscuro.
  if (d.version !== VERSION_PROGRESO) return { ...base, tema: d.version === 1 ? tema : base.tema };
  return {
    version: VERSION_PROGRESO,
    vistos: esListaDeTextos(d.vistos) ? d.vistos : base.vistos,
    tareas: esListaDeTextos(d.tareas) ? d.tareas : base.tareas,
    notas: esMapaDeNotas(d.notas) ? d.notas : base.notas,
    tema,
    modoProfesor: d.modoProfesor === true,
  };
}

export function conVisto(estado: EstadoProgreso, bloqueId: string): EstadoProgreso {
  if (estado.vistos.includes(bloqueId)) return estado;
  return { ...estado, vistos: [...estado.vistos, bloqueId] };
}

export function conTareaAlternada(estado: EstadoProgreso, tareaId: string): EstadoProgreso {
  const tareas = estado.tareas.includes(tareaId)
    ? estado.tareas.filter((t) => t !== tareaId)
    : [...estado.tareas, tareaId];
  return { ...estado, tareas };
}

/** Guarda la nota solo si mejora la anterior (cuenta el mejor intento). */
export function conNota(estado: EstadoProgreso, cuestionarioId: string, nota: number): EstadoProgreso {
  const anterior = estado.notas[cuestionarioId];
  if (anterior !== undefined && anterior >= nota) return estado;
  return { ...estado, notas: { ...estado.notas, [cuestionarioId]: nota } };
}

export function conTemaAlternado(estado: EstadoProgreso): EstadoProgreso {
  return { ...estado, tema: estado.tema === 'oscuro' ? 'claro' : 'oscuro' };
}

export function conModoProfesorAlternado(estado: EstadoProgreso): EstadoProgreso {
  return { ...estado, modoProfesor: !estado.modoProfesor };
}
