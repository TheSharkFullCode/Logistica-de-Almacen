// Consultas sobre los datos del curso: buscar temas, su módulo y por dónde seguir.
import type { Modulo, Tema } from '../types/curso';
import type { FichaCurso } from '../types/plataforma';
import { idsBloquesTema } from './progreso';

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
