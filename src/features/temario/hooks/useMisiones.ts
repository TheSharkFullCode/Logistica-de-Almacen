// Misiones del apartado abierto: cuáles están abiertas (según las pausas aprobadas) y cuál se enseña (según el #destino).
// Al entrar se enseña la última abierta y se queda fija: aprobar una pausa no cambia de misión hasta que pulsas «Siguiente».
import { useState } from 'react';
import { useLocation } from 'react-router';
import type { Apartado } from '../../../types/curso';
import { fichaCurso } from '../../../data/indice';
import { misionVisible, misionesAbiertas, partirEnMisiones } from '../../../lib/misiones';

export function useMisiones(apartado: Apartado | undefined, notas: Record<string, number>) {
  const { hash } = useLocation();
  const lista = apartado ? partirEnMisiones(apartado.bloques) : [];
  const abiertas = misionesAbiertas(lista, notas, fichaCurso.notaMinima);
  const destino = hash ? decodeURIComponent(hash.slice(1)) : undefined;

  // La misión «en curso» se recuerda por apartado: se fija al entrar y se actualiza con cada destino (#seccion).
  const [enCurso, setEnCurso] = useState<{ apartadoId?: string; indice: number }>({ indice: -1 });
  const previa = enCurso.apartadoId === apartado?.id ? enCurso.indice : undefined;
  const visible = lista.length ? misionVisible(lista, abiertas, destino, previa) : 0;
  if (apartado && (enCurso.apartadoId !== apartado.id || enCurso.indice !== visible)) {
    setEnCurso({ apartadoId: apartado.id, indice: visible });
  }

  const bloqueadas = new Set(lista.slice(abiertas).flatMap((m) => m.bloques.map((b) => b.id)));
  return { lista, abiertas, visible, bloqueadas };
}
