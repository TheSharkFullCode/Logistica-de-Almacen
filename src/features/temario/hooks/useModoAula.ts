// Modo aula: esconde el menú de la web para aprovechar la pantalla y recuerda qué paneles dejaste abiertos.
import { useLayoutEffect, useState } from 'react';

const CLAVE = 'logistica-de-almacen:aula';
export type PanelAula = 'menu' | 'indice' | 'progreso';
type Paneles = Record<PanelAula, boolean>;
const CERRADOS: Paneles = { menu: false, indice: false, progreso: false };

function leer(): Paneles {
  try {
    const d = JSON.parse(window.localStorage.getItem(CLAVE) ?? '{}') as Partial<Paneles>;
    return { menu: d.menu === true, indice: d.indice === true, progreso: d.progreso === true };
  } catch {
    return CERRADOS;
  }
}

export function useModoAula() {
  const [paneles, setPaneles] = useState<Paneles>(leer);

  // El menú vive en Layout: se avisa con un atributo en <html> y se quita al salir del aula.
  useLayoutEffect(() => {
    document.documentElement.dataset.aula = paneles.menu ? 'menu' : 'limpia';
    return () => { delete document.documentElement.dataset.aula; };
  }, [paneles.menu]);

  const alternar = (panel: PanelAula) => {
    const nuevo = { ...paneles, [panel]: !paneles[panel] };
    setPaneles(nuevo);
    try {
      window.localStorage.setItem(CLAVE, JSON.stringify(nuevo));
    } catch {
      // Sin almacenamiento: se recuerda solo mientras la página está abierta.
    }
  };
  return { paneles, alternar };
}
