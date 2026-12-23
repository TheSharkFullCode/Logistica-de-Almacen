// ☁️ Cuenta y nube: al entrar baja el progreso del alumno, lo junta con el de aquí y sube cada cambio.
// La web funciona igual sin cuenta: entonces todo se queda en este navegador.
import { useSyncExternalStore } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { guardar, leer } from './persistencia';
import { acciones, leerProgreso, suscribirProgreso } from './progresoStore';
import { accionesApuntes, leerApuntes, suscribirApuntes } from './apuntesStore';
import { fusionarProgreso, normalizar } from './progresoLogica';
import { datosAlEntrar, datosAlSalir, paraNube, traducirError, type Datos } from './nubeLogica';

const ESPERA_SUBIR = 1500;

export interface EstadoNube {
  /** cargando · fuera (sin sesión) · sin-codigo (con sesión, falta la invitación) · dentro */
  fase: 'cargando' | 'fuera' | 'sin-codigo' | 'dentro';
  nombre: string;
  correo: string;
  guardado: 'al-dia' | 'subiendo' | 'sin-conexion';
  /** Por qué no se pudo completar el registro (se enseña al pedir otra vez el código). */
  aviso: string | null;
}

const FUERA: EstadoNube = { fase: 'fuera', nombre: '', correo: '', guardado: 'al-dia', aviso: null };
let estado: EstadoNube = { ...FUERA, fase: 'cargando' };
let alumno: string | null = null;
let temporizador: ReturnType<typeof setTimeout> | undefined;
let aplicando = false;
let registrando = false;
let version = 0;
const oyentes = new Set<() => void>();

function poner(cambio: Partial<EstadoNube>) {
  estado = { ...estado, ...cambio };
  oyentes.forEach((avisar) => avisar());
}

const datosDeAqui = (): Datos => ({ progreso: leerProgreso(), apuntes: leerApuntes() });

/** Cambia los datos de aquí sin que cuente como un cambio nuevo del alumno. */
function aplicar({ progreso, apuntes }: Datos) {
  aplicando = true;
  acciones.reemplazar(progreso);
  accionesApuntes.reemplazar(apuntes);
  aplicando = false;
}

const leerFila = (id: string) => supabase.from('almacen_progreso').select('progreso, apuntes').eq('user_id', id).maybeSingle();

/** Sube los cambios. Antes junta el progreso con lo que haya en la nube, por si ha estudiado en otro aparato. */
async function subir(): Promise<boolean> {
  clearTimeout(temporizador);
  const id = alumno;
  if (!id || leer('pendiente') !== true) return true;
  poner({ guardado: 'subiendo' });
  const nube = await leerFila(id);
  if (nube.error || alumno !== id) {
    poner({ guardado: 'sin-conexion' });
    return false;
  }
  if (nube.data) aplicar({ progreso: fusionarProgreso(leerProgreso(), normalizar(nube.data.progreso)), apuntes: leerApuntes() });
  const enviada = version;
  const { error } = await supabase.from('almacen_progreso').upsert({ user_id: id, ...paraNube(datosDeAqui()), actualizado: new Date().toISOString() });
  if (error) {
    poner({ guardado: 'sin-conexion' });
    return false;
  }
  // Si ha cambiado algo mientras se subía, queda pendiente para la siguiente.
  if (enviada === version) {
    guardar('pendiente', null);
    poner({ guardado: 'al-dia' });
  } else programarSubida();
  return true;
}

function programarSubida() {
  clearTimeout(temporizador);
  temporizador = setTimeout(() => void subir(), ESPERA_SUBIR);
}

function alCambiarDatos() {
  if (aplicando || leer('alumno') === null) return;
  version += 1;
  guardar('pendiente', true);
  if (alumno) programarSubida();
}

async function cargarAlumno(sesion: Session) {
  const { id, email } = sesion.user;
  const ficha = await supabase.from('almacen_alumnos').select('nombre').eq('user_id', id).maybeSingle();
  if (ficha.error) return poner({ fase: 'dentro', nombre: email ?? '', correo: email ?? '', guardado: 'sin-conexion' });
  if (!ficha.data) return poner({ fase: 'sin-codigo', nombre: '', correo: email ?? '' });
  const fila = await leerFila(id);
  if (fila.error) return poner({ fase: 'dentro', nombre: ficha.data.nombre, correo: email ?? '', guardado: 'sin-conexion' });
  const dueno = leer('alumno');
  aplicar(datosAlEntrar(datosDeAqui(), typeof dueno === 'string' ? dueno : null, leer('pendiente') === true, id, fila.data));
  guardar('alumno', id);
  alumno = id;
  poner({ fase: 'dentro', nombre: ficha.data.nombre, correo: email ?? '', guardado: 'al-dia' });
  guardar('pendiente', true);
  await subir();
}

let sesionActual: Session | null = null;

async function alCambiarSesion(sesion: Session | null) {
  const mismo = sesion?.user.id === sesionActual?.user.id;
  sesionActual = sesion;
  if (!sesion) {
    alumno = null;
    return poner(FUERA);
  }
  // Mientras se registra, crearCuenta pone el código y carga al alumno ella misma.
  if (registrando) return;
  if (!mismo || estado.fase === 'cargando') await cargarAlumno(sesion);
}

/** Se llama una vez, al arrancar la web. */
export function iniciarNube() {
  suscribirProgreso(alCambiarDatos);
  suscribirApuntes(alCambiarDatos);
  // Fuera del aviso de Supabase: dentro no se pueden hacer consultas.
  supabase.auth.onAuthStateChange((_evento, sesion) => { setTimeout(() => void alCambiarSesion(sesion), 0); });
  window.addEventListener('online', () => {
    if (alumno) void subir();
    else if (sesionActual) void cargarAlumno(sesionActual);
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') void subir(); });
}

export const useNube = () =>
  useSyncExternalStore((avisar) => {
    oyentes.add(avisar);
    return () => oyentes.delete(avisar);
  }, () => estado);

/** Crea la cuenta y, en el mismo paso, pone el nombre y el código. */
async function registrar(correo: string, clave: string, nombre: string, codigo: string) {
  const { data, error } = await supabase.auth.signUp({ email: correo, password: clave, options: { emailRedirectTo: `${window.location.origin}/cuenta` } });
  if (error) return { error: traducirError(error.message), confirmar: false };
  if (data.user?.identities?.length === 0) return { error: traducirError('already registered'), confirmar: false };
  if (!data.session) return { error: null, confirmar: true };
  sesionActual = data.session;
  const aviso = await accionesNube.unirse(codigo, nombre);
  // La cuenta ya existe: si el código falla, solo queda volver a ponerlo.
  if (aviso) poner({ fase: 'sin-codigo', nombre, correo, aviso });
  return { error: null, confirmar: false };
}

/** Cada acción devuelve el mensaje de error, o null si ha ido bien. */
export const accionesNube = {
  async entrar(correo: string, clave: string): Promise<string | null> {
    const { error } = await supabase.auth.signInWithPassword({ email: correo, password: clave });
    return error ? traducirError(error.message) : null;
  },
  /** confirmar = true si Supabase ha mandado un correo que hay que abrir antes de entrar. */
  async crearCuenta(correo: string, clave: string, nombre: string, codigo: string): Promise<{ error: string | null; confirmar: boolean }> {
    registrando = true;
    try {
      return await registrar(correo, clave, nombre, codigo);
    } finally {
      registrando = false;
    }
  },
  async unirse(codigo: string, nombre: string): Promise<string | null> {
    const { data, error } = await supabase.rpc('almacen_unirse', { p_codigo: codigo, p_nombre: nombre });
    if (error) return traducirError(error.message);
    if (data !== true) return 'Ese código de invitación no es válido.';
    if (sesionActual) await cargarAlumno(sesionActual);
    return null;
  },
  async salir(): Promise<string | null> {
    const sinCargar = estado.fase === 'dentro' && !alumno;
    if (sinCargar || !(await subir())) return 'No he podido guardar tus últimos cambios en la nube. Comprueba la conexión y vuelve a salir.';
    // Se apunta antes: al cerrar, el aviso de Supabase puede llegar primero y dejar «alumno» vacío.
    const habiaAlumno = alumno !== null;
    const { error } = await supabase.auth.signOut({ scope: 'local' });
    if (error) return traducirError(error.message);
    // Quien no llegó a poner el código no tiene nada en la nube: lo suyo se queda en este navegador.
    if (!habiaAlumno) return null;
    alumno = null;
    aplicar(datosAlSalir(datosDeAqui()));
    guardar('alumno', null);
    guardar('pendiente', null);
    return null;
  },
};
