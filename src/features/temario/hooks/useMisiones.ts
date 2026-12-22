// Misiones del apartado abierto: cuáles están abiertas (según las pausas aprobadas) y cuál se enseña (según el #destino).
// Con el 🔓 modo desbloqueado todas están abiertas y se empieza por la 1.
// Al entrar se enseña la última abierta y se queda fija: aprobar una pausa no cambia de misión hasta que pulsas «Siguiente».
import { useState } from 'react';
import { useLocation } from 'react-router';
import type { Apartado } from '../../../types/curso';
import { fichaCurso } from '../../../data/indice';
import { misionVisible, misionesAbiertas, partirEnMisiones } from '../../../lib/misiones';
import { misionesProfesor } from '../../../lib/modoProfesor';
import { useProgreso } from '../../../store/progresoStore';

export function useMisiones(apartado: Apartado | undefined, notas: Record<string, number>) {
  const { hash } = useLocation();
  const lista = apartado ? partirEnMisiones(apartado.bloques) : [];
  const { modoProfesor } = useProgreso();
  const abiertas = misionesProfesor(misionesAbiertas(lista, notas, fichaCurso.notaMinima), lista.length, modoProfesor);
  const destino = hash ? decodeURIComponent(hash.slice(1)) : undefined;

  // La misión «en curso» se recuerda por apartado: se fija al entrar y se actualiza con cada destino (#seccion).
  const [enCurso, setEnCurso] = useState<{ apartadoId?: string; indice: number }>({ indice: -1 });
  const previa = enCurso.apartadoId === apartado?.id ? enCurso.indice : modoProfesor ? 0 : undefined;
  const visible = lista.length ? misionVisible(lista, abiertas, destino, previa) : 0;
  if (apartado && (enCurso.apartadoId !== apartado.id || enCurso.indice !== visible)) {
    setEnCurso({ apartadoId: apartado.id, indice: visible });
  }

  const bloqueadas = new Set(lista.slice(abiertas).flatMap((m) => m.bloques.map((b) => b.id)));
  return { lista, abiertas, visible, bloqueadas };
}
