// Todos los tests de la web como «retos»: los repasos y el test de cada tema (con su candado) y los exámenes del curso.
import type { To } from 'react-router';
import type { Tema } from '../../types/curso';
import { evaluaciones, fichaCurso, temas } from '../../data/indice';
import { preguntasTema } from '../../lib/curso';
import { idRepaso, idTestTema, type Acceso } from '../../lib/desbloqueo';
import { medallaDe, superada, type Medalla } from '../../lib/medallas';
import { useProgreso } from '../../store/progresoStore';
import { useAcceso } from '../temario/hooks/useAcceso';
import { rutaApartado, rutaCierre } from '../temario/rutas';

export interface Reto {
  id: string;
  titulo: string;
  to: To;
  total: number;
  nota?: number;
  medalla: Medalla;
  acceso: Acceso;
}

export interface RetosTema {
  tema: Tema;
  acceso: Acceso;
  repasos: Reto[];
  final: Reto;
}

export function useRetos() {
  const { notas } = useProgreso();
  const acceso = useAcceso();
  const reto = (id: string, titulo: string, to: To, total: number, permiso: Acceso = { abierto: true }): Reto =>
    ({ id, titulo, to, total, nota: notas[id], medalla: medallaDe(notas[id], fichaCurso.notaMinima), acceso: permiso });

  const porTema: RetosTema[] = temas.map((tema) => ({
    tema,
    acceso: acceso.tema(tema.id),
    repasos: tema.apartados.filter((a) => a.repaso.length > 0).map((a) =>
      reto(idRepaso(a.id), `${a.emoji} ${a.titulo}`, { pathname: rutaApartado(tema.id, a.id), hash: 'repaso' }, a.repaso.length, acceso.apartado(tema, a.id))),
    final: reto(idTestTema(tema.id), '🏁 Test del tema', { pathname: rutaCierre(tema.id), hash: 'test' }, preguntasTema(tema).length, acceso.cierre(tema)),
  }));
  const examenes = evaluaciones.map((ev) => ({ ...reto(ev.id, ev.titulo, `/evaluacion/${ev.id}`, ev.preguntas.length), tipo: ev.tipo, moduloId: ev.moduloId }));
  const todos = [...porTema.flatMap((t) => [...t.repasos, t.final]), ...examenes];

  return {
    porTema,
    examenes,
    todos: todos as Reto[],
    total: todos.length,
    superados: todos.filter((r) => superada(r.medalla)).length,
    perfectos: todos.filter((r) => r.medalla === 'perfecta').length,
    /** El primero abierto que aún no has aprobado. */
    siguiente: todos.find((r) => r.acceso.abierto && !superada(r.medalla)),
  };
}

export type Examen = ReturnType<typeof useRetos>['examenes'][number];
