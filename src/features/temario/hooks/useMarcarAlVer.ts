// Marca un bloque como visto cuando se queda en pantalla un rato (así funciona el desbloqueo por scroll).
// Pasar de largo con un salto o un scroll rápido no cuenta: hace falta que esté visible TIEMPO_LECTURA.
import { useEffect, useRef } from 'react';
import { acciones } from '../../../store/progresoStore';

/** Zona que cuenta como «leyendo»: el 70 % superior de la pantalla (vale también para bloques muy altos). */
const MARGEN_INFERIOR = '0px 0px -30% 0px';
const TIEMPO_LECTURA_MS = 1000;

export function useMarcarAlVer<T extends HTMLElement>(bloqueId: string, yaVisto: boolean) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const elemento = ref.current;
    if (yaVisto || !elemento) return undefined;
    let temporizador: number | undefined;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        window.clearTimeout(temporizador);
        if (entrada?.isIntersecting) {
          temporizador = window.setTimeout(() => acciones.marcarVisto(bloqueId), TIEMPO_LECTURA_MS);
        }
      },
      { threshold: 0, rootMargin: MARGEN_INFERIOR },
    );
    observador.observe(elemento);
    return () => {
      window.clearTimeout(temporizador);
      observador.disconnect();
    };
  }, [bloqueId, yaVisto]);

  return ref;
}
