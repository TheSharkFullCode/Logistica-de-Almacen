// Lógica pura del progreso del alumno: forma del estado guardado y cómo cambia (sin React ni localStorage).

/** Versión 3 (22-12-2026): el curso empieza de cero para cualquier alumno; fuera el plan semanal. */
export const VERSION_PROGRESO = 3;

export type Tema = 'oscuro' | 'claro';

export interface EstadoProgreso {
  version: typeof VERSION_PROGRESO;
  vistos: string[];
  notas: Record<string, number>;
  tema: Tema;
  /** 🔓 Modo desbloqueado: toda la web abierta. En false, 🎓 modo alumno (se avanza aprobando). */
  modoProfesor: boolean;
}

export function estadoInicial(): EstadoProgreso {
  return { version: VERSION_PROGRESO, vistos: [], notas: {}, tema: 'claro', modoProfesor: false };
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
  // Otra versión: se empieza de cero.
  if (d.version !== VERSION_PROGRESO) return base;
  return {
    version: VERSION_PROGRESO,
    vistos: esListaDeTextos(d.vistos) ? d.vistos : base.vistos,
    notas: esMapaDeNotas(d.notas) ? d.notas : base.notas,
    tema,
    modoProfesor: d.modoProfesor === true,
  };
}

export function conVisto(estado: EstadoProgreso, bloqueId: string): EstadoProgreso {
  if (estado.vistos.includes(bloqueId)) return estado;
  return { ...estado, vistos: [...estado.vistos, bloqueId] };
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

export function conModoProfesor(estado: EstadoProgreso, activo: boolean): EstadoProgreso {
  return estado.modoProfesor === activo ? estado : { ...estado, modoProfesor: activo };
}

/** Junta lo hecho en este navegador con lo guardado en la nube: lo visto en cualquiera y la mejor nota. Tema y modo, los de aquí. */
export function fusionarProgreso(aqui: EstadoProgreso, nube: EstadoProgreso): EstadoProgreso {
  const notas = { ...nube.notas };
  Object.entries(aqui.notas).forEach(([id, nota]) => { notas[id] = Math.max(nota, notas[id] ?? 0); });
  return { ...aqui, vistos: [...new Set([...nube.vistos, ...aqui.vistos])], notas };
}
