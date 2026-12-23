// Lógica pura de la nube: con qué datos se queda un alumno al entrar, según de quién sean los de este navegador.
import { apuntesVacios, fusionarApuntes, normalizarApuntes, type Apuntes } from './apuntesLogica';
import { estadoInicial, fusionarProgreso, normalizar, type EstadoProgreso } from './progresoLogica';

export interface Datos {
  progreso: EstadoProgreso;
  apuntes: Apuntes;
}

/** Lo que se guarda en la nube: el tema claro/oscuro y el modo son de cada aparato. */
export function paraNube({ progreso, apuntes }: Datos) {
  return { progreso: { version: progreso.version, vistos: progreso.vistos, notas: progreso.notas }, apuntes };
}

/**
 * - Sin dueño (estudió antes de entrar): se suma a su cuenta.
 * - Del mismo alumno: se junta el progreso; los apuntes de aquí solo cuentan si quedaron sin subir.
 * - De otra persona (ordenador compartido): no se mezcla nada, manda la nube.
 */
export function datosAlEntrar(aqui: Datos, dueno: string | null, pendiente: boolean, alumno: string, fila: { progreso?: unknown; apuntes?: unknown } | null): Datos {
  const nube = { progreso: normalizar(fila?.progreso), apuntes: normalizarApuntes(fila?.apuntes) };
  const { tema, modoProfesor } = aqui.progreso;
  if (dueno !== null && dueno !== alumno) return { progreso: { ...nube.progreso, tema }, apuntes: nube.apuntes };
  return {
    progreso: { ...fusionarProgreso(aqui.progreso, nube.progreso), tema, modoProfesor },
    apuntes: dueno === null || pendiente ? fusionarApuntes(aqui.apuntes, nube.apuntes) : nube.apuntes,
  };
}

/** Al salir, este navegador queda limpio para el siguiente. */
export const datosAlSalir = ({ progreso }: Datos): Datos => ({ progreso: { ...estadoInicial(), tema: progreso.tema }, apuntes: apuntesVacios() });

const ERRORES: [RegExp, string][] = [
  [/invalid login credentials/i, 'El correo o la contraseña no son correctos.'],
  [/email not confirmed/i, 'Falta confirmar tu correo: abre el mensaje que te ha llegado y vuelve a entrar.'],
  [/already registered/i, 'Ese correo ya tiene cuenta. Pulsa «Ya tengo cuenta».'],
  [/signups? not allowed|signup.*disabled/i, 'Ahora mismo no se admiten cuentas nuevas. Puedes hacer el curso sin cuenta.'],
  [/password should be|weak password/i, 'Esa contraseña es demasiado fácil. Pon al menos 8 caracteres, con letras y números.'],
  [/rate limit|too many/i, 'Demasiados intentos seguidos. Espera un rato y vuelve a probar.'],
  [/invalid format|email address .* invalid/i, 'Ese correo no es válido.'],
  [/failed to fetch|network/i, 'No hay conexión. Tu progreso sigue guardado en este navegador.'],
];

export const traducirError = (mensaje: string): string => ERRORES.find(([patron]) => patron.test(mensaje))?.[1] ?? 'No se ha podido completar. Prueba otra vez en un momento.';
