// Tarjeta de un módulo: ilustración, color propio, progreso y sus temas para entrar directo.
import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import BarraProgreso from '../../components/BarraProgreso';
import type { Modulo } from '../../types/curso';
import { temas } from '../../data/indice';
import { IMAGEN_MODULO } from '../../data/portada';
import { buscarTema } from '../../lib/curso';
import { estadoAvance, progresoCurso, progresoTema } from '../../lib/progreso';
import { useAcceso } from '../temario/hooks/useAcceso';
import { rutaTema } from '../temario/rutas';
import estilos from './Modulo.module.css';

interface Props {
  modulo: Modulo;
  vistos: ReadonlySet<string>;
}

const ESTADO = {
  hecho: { emoji: '✅', texto: 'Terminado' },
  empezado: { emoji: '🟡', texto: 'A medias' },
  nuevo: { emoji: '⚪', texto: 'Sin empezar' },
};

export default function TarjetaModulo({ modulo, vistos }: Props) {
  const acceso = useAcceso();
  const progreso = progresoCurso(modulo.temas.map((t) => t.id), temas, vistos);
  const color = { '--mod': `var(--color-m${modulo.numero})`, '--mod-texto': `var(--texto-m${modulo.numero})` } as CSSProperties;
  return (
    <article className={estilos.modulo} style={color}>
      <Link to={`/temario#${modulo.id}`} className={estilos.portada}>
        <span className={estilos.imagen}>
          <img src={IMAGEN_MODULO[modulo.id]} alt="" loading="lazy" />
          <span className={estilos.numero}>{modulo.emoji} Módulo {modulo.numero}</span>
        </span>
        <h3>{modulo.titulo}</h3>
        <span className={estilos.semanas}>🗓️ Semanas {modulo.semanas.join(' y ')}</span>
      </Link>
      <div className={estilos.barra}><BarraProgreso valor={progreso} etiqueta="Progreso" color="var(--mod)" /></div>
      <ul className={estilos.temas}>
        {modulo.temas.map((resumen) => {
          const tema = buscarTema(temas, resumen.id);
          const permiso = tema ? acceso.tema(tema.id) : undefined;
          if (!tema || !permiso?.abierto) {
            return (
              <li key={resumen.id} className={estilos.cerrado}>
                <span className={estilos.codigo}>{resumen.codigo}</span>
                <span>{resumen.titulo}<small>{permiso && !permiso.abierto ? permiso.motivo : 'Próximamente'}</small></span>
                <span role="img" aria-label="Cerrado">🔒</span>
              </li>
            );
          }
          const estado = ESTADO[estadoAvance(progresoTema(tema, vistos))];
          return (
            <li key={resumen.id}>
              <Link to={rutaTema(tema.id)}>
                <span className={estilos.codigo}>{resumen.codigo}</span>
                <span>{resumen.titulo}</span>
                <span role="img" aria-label={estado.texto} title={estado.texto}>{estado.emoji}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
