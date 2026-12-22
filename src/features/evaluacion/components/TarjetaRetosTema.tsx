// Los tests de un tema juntos: primero el repaso de cada apartado y, al final, el test del tema.
import { Link } from 'react-router';
import { superada } from '../../../lib/medallas';
import ImagenTema from '../../temario/components/indice/ImagenTema';
import type { Reto, RetosTema } from '../useRetos';
import EtiquetaMedalla from './EtiquetaMedalla';
import estilos from './TarjetaRetosTema.module.css';

function Fila({ reto, marca, motivo }: { reto: Reto; marca: string; motivo: boolean }) {
  const contenido = (
    <>
      <span className={estilos.marca} aria-hidden="true">{marca}</span>
      <span className={estilos.titulo}>{reto.titulo}<small>{reto.acceso.abierto || !motivo ? `${reto.total} preguntas` : reto.acceso.motivo}</small></span>
      {reto.acceso.abierto ? <EtiquetaMedalla medalla={reto.medalla} nota={reto.nota} total={reto.total} /> : <span role="img" aria-label="Cerrado">🔒</span>}
    </>
  );
  return reto.acceso.abierto ? <Link to={reto.to} className={estilos.fila}>{contenido}</Link> : <div className={`${estilos.fila} ${estilos.cerrada}`}>{contenido}</div>;
}

export default function TarjetaRetosTema({ tema, acceso, repasos, final }: RetosTema) {
  const todos = [...repasos, final];
  const hechos = todos.filter((r) => superada(r.medalla)).length;
  return (
    <article className={estilos.tarjeta} data-unidad={tema.id}>
      <header className={estilos.cabecera}>
        <span className={estilos.imagen}><ImagenTema temaId={tema.id} /></span>
        <div>
          <span className={estilos.codigo}>Tema {tema.codigo}</span>
          <h3>{tema.titulo}</h3>
          <span className={estilos.avance}>
            <span className={estilos.pista} aria-hidden="true"><span style={{ width: `${(hechos / todos.length) * 100}%` }} /></span>
            {hechos} de {todos.length} superados
          </span>
        </div>
      </header>
      {acceso.abierto ? null : <p className={estilos.motivo}>🔒 {acceso.motivo}</p>}
      <ol className={estilos.filas}>
        {repasos.map((reto, i) => <li key={reto.id}><Fila reto={reto} marca={String(i + 1)} motivo={acceso.abierto} /></li>)}
        <li className={estilos.final}><Fila reto={final} marca="★" motivo={acceso.abierto} /></li>
      </ol>
    </article>
  );
}
