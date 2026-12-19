// 🔒 Pantalla de algo cerrado: dice qué es, qué falta para abrirlo y lleva a donde hay que ir.
import { Link } from 'react-router';
import comun from '../../../components/comun.module.css';
import estilos from './Bloqueado.module.css';

interface Props {
  que: string;
  motivo?: string;
  volver: { to: string; texto: string };
}

export default function Bloqueado({ que, motivo, volver }: Props) {
  return (
    <section className={estilos.bloqueado} role="status">
      <span className={estilos.icono} aria-hidden="true">🔒</span>
      <h1 className={estilos.titulo}>{que} todavía está cerrado</h1>
      <p className={estilos.motivo}>{motivo ?? 'Termina lo anterior para abrirlo.'}</p>
      <p className={estilos.pista}>En esta academia cada paso se abre al aprobar el anterior: así se aprende de verdad.</p>
      <Link to={volver.to} className={comun.boton}>{volver.texto}</Link>
    </section>
  );
}
