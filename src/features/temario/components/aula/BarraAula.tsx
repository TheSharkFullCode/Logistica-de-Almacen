// Barra fina del aula: dónde estás y los botones que despliegan el índice, tu progreso y el menú de la web.
import type { PanelAula } from '../../hooks/useModoAula';
import estilos from './Marco.module.css';

interface Props {
  donde: string;
  progreso: number;
  paneles: Record<PanelAula, boolean>;
  alternar: (panel: PanelAula) => void;
}

export default function BarraAula({ donde, progreso, paneles, alternar }: Props) {
  const boton = (panel: PanelAula, emoji: string, texto: string, controla?: string) => (
    <button type="button" aria-expanded={paneles[panel]} aria-controls={controla} className={paneles[panel] ? `${estilos.boton} ${estilos.activo}` : estilos.boton} onClick={() => alternar(panel)}>
      <span aria-hidden="true">{emoji}</span> <span className={estilos.textoBoton}>{texto}</span>
    </button>
  );
  return (
    <div className={estilos.barra}>
      {boton('indice', '☰', 'Índice', 'aula-indice')}
      <p className={estilos.donde}>📍 {donde}</p>
      {boton('progreso', '📊', `${progreso} %`, 'aula-progreso')}
      {boton('menu', '🏠', 'Menú')}
      <span className={estilos.hilo} style={{ width: `${progreso}%` }} aria-hidden="true" />
    </div>
  );
}
