// Consultas sobre los datos del curso: buscar temas y apartados, su módulo, sus vecinos y por dónde seguir.
import type { Apartado, Modulo, Pregunta, ResumenTema, Tema } from '../types/curso';
import type { FichaCurso, Termino } from '../types/plataforma';
import { idsBloquesApartado, idsBloquesTema } from './progreso';

export function idsTemasCurso(ficha: FichaCurso): string[] {
  return ficha.modulos.flatMap((m) => m.temas.map((t) => t.id));
}

export function moduloDeTema(ficha: FichaCurso, temaId: string): Modulo | undefined {
  return ficha.modulos.find((m) => m.temas.some((t) => t.id === temaId));
}

export function buscarTema(temas: Tema[], temaId: string | undefined): Tema | undefined {
  return temas.find((t) => t.id === temaId);
}

/** Primer tema con contenido que aún tiene bloques sin ver; si está todo visto, el primero. */
export function temaParaContinuar(temas: Tema[], vistos: ReadonlySet<string>): Tema | undefined {
  return temas.find((t) => idsBloquesTema(t).some((id) => !vistos.has(id))) ?? temas[0];
}

export function buscarApartado(tema: Tema, apartadoId: string | undefined): Apartado | undefined {
  return tema.apartados.find((a) => a.id === apartadoId);
}

export interface Vecinos {
  /** Posición del apartado empezando en 1. */
  posicion: number;
  total: number;
  anterior?: Apartado;
  siguiente?: Apartado;
}

/** Dónde está un apartado dentro de su tema y cuáles tiene antes y después. */
export function vecinosApartado(tema: Tema, apartadoId: string): Vecinos {
  const indice = tema.apartados.findIndex((a) => a.id === apartadoId);
  return {
    posicion: indice + 1,
    total: tema.apartados.length,
    anterior: indice > 0 ? tema.apartados[indice - 1] : undefined,
    siguiente: tema.apartados[indice + 1],
  };
}

/** Todas las preguntas de repaso del tema: forman el test del tema. */
export function preguntasTema(tema: Tema): Pregunta[] {
  return tema.apartados.flatMap((a) => a.repaso);
}

/** Términos del glosario que pertenecen a un tema: son sus tarjetas de repaso. */
export function terminosTema(glosario: Termino[], temaId: string): Termino[] {
  return glosario.filter((t) => t.apareceEn === temaId);
}

/** Primer apartado del tema con secciones sin ver; undefined si ya está todo visto. */
export function apartadoParaContinuar(tema: Tema, vistos: ReadonlySet<string>): Apartado | undefined {
  return tema.apartados.find((a) => idsBloquesApartado(a).some((id) => !vistos.has(id)));
}

/** El tema que va después en el orden del curso (aunque aún no tenga contenido). */
export function siguienteTemaCurso(ficha: FichaCurso, temaId: string): ResumenTema | undefined {
  const orden = ficha.modulos.flatMap((m) => m.temas);
  const indice = orden.findIndex((t) => t.id === temaId);
  return indice >= 0 ? orden[indice + 1] : undefined;
}

/** Número de secciones (bloques) de un apartado. */
export function seccionesApartado(apartado: Apartado): number {
  return idsBloquesApartado(apartado).length;
}

/** Número de secciones (bloques) de todo el tema. */
export function seccionesTema(tema: Tema): number {
  return idsBloquesTema(tema).length;
}
