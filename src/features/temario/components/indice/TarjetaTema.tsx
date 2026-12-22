// Tarjeta de un tema en el Temario: ilustración, estado, progreso, botón para entrar y sus apartados. Cerrada, dice qué falta para abrirla.
import { Link } from 'react-router';
import BarraProgreso from '../../../../components/BarraProgreso';
import { ESTADOS_AVANCE } from '../../../../data/estados';
import { temas } from '../../../../data/indice';
import { buscarTema } from '../../../../lib/curso';
import { estadoAvance, progresoTema } from '../../../../lib/progreso';
import { minutosTema } from '../../../../lib/tiempoLectura';
import type { ResumenTema } from '../../../../types/curso';
import { useAcceso } from '../../hooks/useAcceso';
import { rutaTema } from '../../rutas';
import ApartadosTema from '../arbol/ApartadosTema';
import ImagenTema from './ImagenTema';
import estilos from './TarjetaTema.module.css';

export default function TarjetaTema({ resumen, vistos }: { resumen: ResumenTema; vistos: ReadonlySet<string> }) {
  const acceso = useAcceso();
  const tema = buscarTema(temas, resumen.id);
  const permiso = tema ? acceso.tema(tema.id) : undefined;
  const codigo = <span className={estilos.codigo}>Tema {resumen.codigo}</span>;

  if (!tema || !permiso?.abierto) {
    return (
      <article className={`${estilos.tema} ${estilos.cerrado}`} data-unidad={resumen.id}>
        <div>
          <div className={estilos.imagen}><ImagenTema temaId={resumen.id} />{codigo}<span className={estilos.candado} aria-hidden="true">🔒</span></div>
          <h3>{resumen.titulo}</h3>
        </div>
        <p className={estilos.motivo}>🔒 {permiso && !permiso.abierto ? permiso.motivo : 'Próximamente'}</p>
      </article>
    );
  }

  const progreso = progresoTema(tema, vistos);
  const estado = ESTADOS_AVANCE[estadoAvance(progreso)];
  return (
    <article className={estilos.tema} data-unidad={tema.id}>
      <Link to={rutaTema(tema.id)} className={estilos.enlace}>
        <div className={estilos.imagen}><ImagenTema temaId={tema.id} />{codigo}<span className={estilos.estado}>{estado.emoji} {estado.texto}</span></div>
        <h3>{tema.emoji} {resumen.titulo}</h3>
        <p className={estilos.datos}>
          <span>📋 {tema.apartados.length} {tema.apartados.length === 1 ? 'apartado' : 'apartados'}</span>
          <span>⏱️ {minutosTema(tema)} min</span>
          {tema.estado === 'parcial' ? <span className={estilos.preparacion}>🚧 Faltan apartados por llegar</span> : null}
        </p>
      </Link>
      <div className={estilos.avance}>
        <BarraProgreso valor={progreso} etiqueta="Visto" />
        <Link to={rutaTema(tema.id)} className={estilos.entrar} aria-label={`Entrar en el tema ${resumen.codigo}`}>Entrar <span aria-hidden="true">➜</span></Link>
      </div>
      <ApartadosTema tema={tema} />
    </article>
  );
}
