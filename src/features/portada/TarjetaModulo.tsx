// Tarjeta de un módulo con su degradado, semanas y progreso.
import { Link } from 'react-router';
import BarraProgreso from '../../components/BarraProgreso';
import type { Modulo } from '../../types/curso';
import { temas } from '../../data/indice';
import { progresoCurso } from '../../lib/progreso';
import estilos from './PortadaPage.module.css';

interface Props {
  modulo: Modulo;
  vistos: ReadonlySet<string>;
}

export default function TarjetaModulo({ modulo, vistos }: Props) {
  const progreso = progresoCurso(modulo.temas.map((t) => t.id), temas, vistos);
  return (
    <Link to={`/temario#${modulo.id}`} className={estilos.modulo} style={{ borderTopColor: `var(--color-m${modulo.numero})` }}>
      <span className={estilos.moduloNumero} style={{ color: `var(--texto-m${modulo.numero})` }}>{modulo.emoji} Módulo {modulo.numero}</span>
      <strong>{modulo.titulo}</strong>
      <span className={estilos.moduloSemanas}>Semanas {modulo.semanas.join(' y ')}</span>
      <BarraProgreso valor={progreso} etiqueta="Progreso" color={`var(--color-m${modulo.numero})`} />
    </Link>
  );
}
