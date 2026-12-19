// Cadena de desbloqueo de la academia: Misión → Apartado → Cierre del tema → Tema siguiente.
// Cada paso se abre al APROBAR el anterior (nota mínima del curso). Lo cerrado dice qué falta.
import type { Apartado, Tema } from '../types/curso';
import { aprobado } from './corregir';

type Notas = Record<string, number>;

export interface Acceso {
  abierto: boolean;
  /** Qué falta para abrirlo (solo si está cerrado). */
  motivo?: string;
}

export const idRepaso = (apartadoId: string) => `repaso-${apartadoId}`;
export const idTestTema = (temaId: string) => `test-${temaId}`;

const ABIERTO: Acceso = { abierto: true };
const superado = (notas: Notas, id: string, min: number) => notas[id] !== undefined && aprobado(notas[id], min);

/** Un apartado sin test no puede bloquear lo siguiente. */
export function apartadoAprobado(apartado: Apartado, notas: Notas, min: number): boolean {
  return apartado.repaso.length === 0 || superado(notas, idRepaso(apartado.id), min);
}

function temaAprobado(tema: Tema, notas: Notas, min: number): boolean {
  const tieneTest = tema.apartados.some((a) => a.repaso.length > 0);
  return tieneTest ? superado(notas, idTestTema(tema.id), min) : tema.apartados.every((a) => apartadoAprobado(a, notas, min));
}

export function accesoTema(temas: Tema[], temaId: string, notas: Notas, min: number): Acceso {
  const i = temas.findIndex((t) => t.id === temaId);
  if (i <= 0) return { abierto: i === 0 };
  const previo = temas[i - 1];
  return temaAprobado(previo, notas, min) ? ABIERTO : { abierto: false, motivo: `Aprueba el test del tema ${previo.codigo} para abrirlo.` };
}

export function accesoApartado(temas: Tema[], tema: Tema, apartadoId: string, notas: Notas, min: number): Acceso {
  const delTema = accesoTema(temas, tema.id, notas, min);
  if (!delTema.abierto) return delTema;
  const i = tema.apartados.findIndex((a) => a.id === apartadoId);
  if (i <= 0) return { abierto: i === 0 };
  const previo = tema.apartados[i - 1];
  return apartadoAprobado(previo, notas, min)
    ? ABIERTO
    : { abierto: false, motivo: `Aprueba el test del apartado ${previo.numero} («Comprueba lo aprendido») para abrirlo.` };
}

export function accesoCierre(temas: Tema[], tema: Tema, notas: Notas, min: number): Acceso {
  const delTema = accesoTema(temas, tema.id, notas, min);
  if (!delTema.abierto) return delTema;
  const pendiente = tema.apartados.find((a) => !apartadoAprobado(a, notas, min));
  return pendiente
    ? { abierto: false, motivo: `Aprueba el test del apartado ${pendiente.numero} para abrir el cierre del tema.` }
    : ABIERTO;
}

/** El primer apartado del tema que falta por aprobar (por donde seguir). */
export function apartadoParaSeguir(tema: Tema, notas: Notas, min: number): Apartado | undefined {
  return tema.apartados.find((a) => !apartadoAprobado(a, notas, min));
}
