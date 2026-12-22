// Tarjeta grande de un examen del curso: cuántas preguntas tiene, tu mejor resultado y el botón para hacerlo.
import { Link } from 'react-router';
import { fichaCurso } from '../../../data/indice';
import type { Examen } from '../useRetos';
import EtiquetaMedalla from './EtiquetaMedalla';
import estilos from './TarjetaExamen.module.css';

const BOTON = { nueva: 'Empezar', repetir: 'Volver a intentarlo', aprobada: 'A por el perfecto', perfecta: 'Repasar' };

export default function TarjetaExamen({ examen }: { examen: Examen }) {
  // «Evaluación 2 · Técnicas de almacenaje (plataforma)» → nombre grande y tema debajo.
  const [nombre, ...resto] = examen.titulo.replace(' (plataforma)', '').split(' · ');
  const modulo = fichaCurso.modulos.find((m) => m.id === examen.moduloId);
  const emoji = modulo?.emoji ?? (examen.tipo === 'final' ? '🎓' : '🌱');
  return (
    <Link to={examen.to} className={`${estilos.examen} ${estilos[modulo?.id ?? examen.tipo]}`}>
      <span className={estilos.cabecera}>
        <span className={estilos.preguntas}><strong>{examen.total}</strong> preguntas</span>
        <span className={estilos.emoji} aria-hidden="true">{emoji}</span>
      </span>
      <span className={estilos.cuerpo}>
        <h3>{nombre}</h3>
        {resto.length ? <span className={estilos.tema}>{resto.join(' · ')}</span> : null}
        <span className={estilos.pie}>
          <EtiquetaMedalla medalla={examen.medalla} nota={examen.nota} total={examen.total} />
          <span className={estilos.boton}>{BOTON[examen.medalla]} <span aria-hidden="true">➜</span></span>
        </span>
      </span>
    </Link>
  );
}
