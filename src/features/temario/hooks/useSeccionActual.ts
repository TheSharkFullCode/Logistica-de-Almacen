// Sigue el scroll y devuelve la sección que se está leyendo, para resaltarla en el índice.
// Al pulsar una sección del índice, `elegir` la selecciona al momento (aunque no pueda subir hasta arriba).
import { useCallback, useEffect, useRef, useState } from 'react';
import { seccionActual } from '../../../lib/seccionActual';

/** Línea de lectura: a un 35 % de la altura de la pantalla. */
const PROPORCION_LINEA = 0.35;
/** Tras pulsar en el índice, el salto de scroll no debe cambiar la elección. */
const PAUSA_TRAS_ELEGIR_MS = 400;

export function useSeccionActual(ids: string[]) {
  const [actual, setActual] = useState<string | undefined>(ids[0]);
  const pausaHasta = useRef(0);
  const clave = ids.join('|');

  useEffect(() => {
    const lista = clave.split('|');
    let marco = 0;
    const calcular = () => {
      marco = 0;
      if (Date.now() < pausaHasta.current) return;
      const posiciones = lista.flatMap((id) => {
        const el = document.getElementById(id);
        return el ? [{ id, top: el.getBoundingClientRect().top }] : [];
      });
      setActual(seccionActual(posiciones, window.innerHeight * PROPORCION_LINEA));
    };
    const alMover = () => {
      if (!marco) marco = requestAnimationFrame(calcular);
    };
    marco = requestAnimationFrame(calcular);
    window.addEventListener('scroll', alMover, { passive: true });
    window.addEventListener('resize', alMover);
    return () => {
      cancelAnimationFrame(marco);
      window.removeEventListener('scroll', alMover);
      window.removeEventListener('resize', alMover);
    };
  }, [clave]);

  const elegir = useCallback((id: string) => {
    pausaHasta.current = Date.now() + PAUSA_TRAS_ELEGIR_MS;
    setActual(id);
  }, []);

  return { actual, elegir };
}
