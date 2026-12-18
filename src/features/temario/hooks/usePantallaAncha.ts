// Dice si la pantalla es ancha (PC) al abrir la página: el índice empieza abierto en PC y cerrado en el móvil.
import { useState } from 'react';

/** Mismo corte que el @media de Tema.module.css. */
const CONSULTA_ANCHA = '(min-width: 60rem)';

export function usePantallaAncha(): boolean {
  const [ancha] = useState(() => typeof window !== 'undefined' && window.matchMedia(CONSULTA_ANCHA).matches);
  return ancha;
}
