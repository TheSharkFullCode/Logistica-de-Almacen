// Qué sección estás leyendo: la última cuyo principio ya ha cruzado la línea de lectura de la pantalla.

export interface PosicionSeccion {
  id: string;
  /** Distancia en píxeles desde el borde superior de la pantalla (negativa si ya ha subido). */
  top: number;
}

export function seccionActual(posiciones: PosicionSeccion[], lineaLectura: number): string | undefined {
  let actual = posiciones[0]?.id;
  for (const p of posiciones) if (p.top <= lineaLectura) actual = p.id;
  return actual;
}
