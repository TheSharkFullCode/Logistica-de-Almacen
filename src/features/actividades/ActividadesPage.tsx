// ✍️ Actividades prácticas del curso, una misión por actividad (siempre desbloqueadas).
import { Link } from 'react-router';
import CabeceraViva from '../../components/CabeceraViva';
import { actividades } from '../../data/indice';
import TarjetaActividad from './TarjetaActividad';
import estilos from './ActividadesPage.module.css';

export default function ActividadesPage() {
  return (
    <>
      <CabeceraViva titulo="✍️ Actividades" texto="Casos prácticos del módulo 1: repasa lo esencial, mira una respuesta de ejemplo y practica con el test rápido." color="naranja" profesor="piensa">
        <nav className={estilos.saltos} aria-label="Ir a una actividad">
          {actividades.map((act) => <Link key={act.id} to={{ hash: act.id }} title={act.titulo}>{act.emoji} {act.codigo}</Link>)}
        </nav>
      </CabeceraViva>
      <div className={estilos.lista}>
        {actividades.map((act) => <TarjetaActividad key={act.id} actividad={act} />)}
      </div>
    </>
  );
}
