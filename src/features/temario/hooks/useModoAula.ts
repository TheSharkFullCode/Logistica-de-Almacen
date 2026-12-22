// Modo aula: ensancha el contenido y controla qué panel está desplegado bajo la barra.
// En pantalla ancha el índice es una columna fija y se recuerda si la dejaste abierta; lo demás se abre y se cierra al momento.
import { useLayoutEffect, useState } from 'react';
import { usePantallaAncha } from './usePantallaAncha';

const CLAVE = 'logistica-de-almacen:aula';
export type PanelAula = 'indice' | 'progreso';

function leerIndice(): boolean {
  try {
    return (JSON.parse(window.localStorage.getItem(CLAVE) ?? '{}') as { indice?: unknown }).indice === true;
  } catch {
    return false;
  }
}

export function useModoAula() {
  const ancha = usePantallaAncha();
  const [indiceFijo, setIndiceFijo] = useState(() => ancha && leerIndice());
  const [desplegado, setDesplegado] = useState<PanelAula | null>(null);

  // El ancho lo pone Layout: se avisa con un atributo en <html> y se quita al salir del aula.
  useLayoutEffect(() => {
    const raiz = document.documentElement;
    raiz.dataset.aula = 'ancha';
    // El menú ocupa una o dos filas según el ancho, y en el móvil no es fijo: la barra se pega justo debajo.
    const menu = document.querySelector('header:has(nav)');
    const medir = () => {
      const fijo = menu && getComputedStyle(menu).position === 'sticky';
      raiz.style.setProperty('--alto-menu', `${fijo ? menu.getBoundingClientRect().height : 0}px`);
    };
    medir();
    window.addEventListener('resize', medir);
    return () => {
      window.removeEventListener('resize', medir);
      raiz.style.removeProperty('--alto-menu');
      delete raiz.dataset.aula;
    };
  }, []);

  const alternar = (panel: PanelAula) => {
    if (panel !== 'indice' || !ancha) return setDesplegado(desplegado === panel ? null : panel);
    setIndiceFijo(!indiceFijo);
    try {
      window.localStorage.setItem(CLAVE, JSON.stringify({ indice: !indiceFijo }));
    } catch {
      // Sin almacenamiento: se recuerda solo mientras la página está abierta.
    }
  };
  const abierto = (panel: PanelAula) => desplegado === panel || (panel === 'indice' && indiceFijo);
  return { indiceFijo, desplegado, abierto, alternar, cerrar: () => setDesplegado(null) };
}
