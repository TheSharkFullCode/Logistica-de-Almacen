// Barra fina del aula, siempre a la vista: dónde estás y los botones que despliegan debajo el índice, tu progreso y el menú.
import { useEffect, type MouseEvent, type ReactNode } from 'react';
import type { PanelAula } from '../../hooks/useModoAula';
import estilos from './Marco.module.css';

interface Props {
  donde: string;
  progreso: number;
  abierto: (panel: PanelAula) => boolean;
  alternar: (panel: PanelAula) => void;
  cerrar: () => void;
  desplegado: boolean;
  /** Panel que se despliega bajo la barra. */
  children: ReactNode;
}

export default function BarraAula({ donde, progreso, abierto, alternar, cerrar, desplegado, children }: Props) {
  useEffect(() => {
    const alPulsar = (e: KeyboardEvent) => { if (e.key === 'Escape') cerrar(); };
    window.addEventListener('keydown', alPulsar);
    return () => window.removeEventListener('keydown', alPulsar);
  });
  const boton = (panel: PanelAula, emoji: string, texto: string) => (
    <button type="button" aria-expanded={abierto(panel)} className={abierto(panel) ? `${estilos.boton} ${estilos.activo}` : estilos.boton} onClick={() => alternar(panel)}>
      <span aria-hidden="true">{emoji}</span> <span className={estilos.textoBoton}>{texto}</span>
    </button>
  );
  // Al elegir un enlace del panel, el panel se recoge.
  const alElegir = (e: MouseEvent) => { if ((e.target as Element).closest('a')) cerrar(); };
  return (
    <div className={estilos.barra}>
      {boton('indice', '☰', 'Índice')}
      <p className={estilos.donde}>📍 {donde}</p>
      {boton('progreso', '📊', `${progreso} %`)}
      {boton('menu', '🏠', 'Menú')}
      <span className={estilos.hilo} style={{ width: `${progreso}%` }} aria-hidden="true" />
      {desplegado ? <div className={estilos.panel} onClick={alElegir}>{children}</div> : null}
    </div>
  );
}
