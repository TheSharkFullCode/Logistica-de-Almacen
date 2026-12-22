// Una ficha del resumen: para qué sirve, sus puntos (o su tabla), la frase clave y el enlace al tema completo.
import { Link } from 'react-router';
import type { FichaResumen } from '../../data/resumen';
import { temas } from '../../data/indice';
import { useAcceso } from '../temario/hooks/useAcceso';
import ConSiglas from '../temario/components/ConSiglas';
import { estiloColor } from '../temario/components/ilustraciones/estiloColor';
import { rutaTema } from '../temario/rutas';
import estilos from './FichaTema.module.css';

export default function FichaTema({ ficha }: { ficha: FichaResumen }) {
  const tema = temas.find((t) => t.id === ficha.temaId);
  const abierto = useAcceso().tema(ficha.temaId).abierto;
  const Lista = ficha.pasos ? 'ol' : 'ul';
  return (
    <section id={ficha.id} className={estilos.ficha} style={estiloColor(ficha.color)}>
      <header>
        <span className={estilos.emoji} aria-hidden="true">{ficha.emoji}</span>
        <div><h2>{ficha.titulo}</h2><p><ConSiglas texto={ficha.paraQue} /></p></div>
      </header>
      {ficha.tabla ? (
        <div className={estilos.tabla} tabIndex={0} role="region" aria-label={ficha.titulo}>
          <table>
            <thead><tr>{ficha.tabla.columnas.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {ficha.tabla.filas.map((fila) => (
                <tr key={fila[0]}>{fila.map((celda, i) => (i === 0 ? <th key={celda} scope="row"><ConSiglas texto={celda} /></th> : <td key={celda}><ConSiglas texto={celda} /></td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {ficha.puntos ? (
        <Lista className={ficha.pasos ? `${estilos.puntos} ${estilos.pasos}` : estilos.puntos}>
          {ficha.puntos.map((p) => <li key={p.titulo}><strong><ConSiglas texto={p.titulo} /></strong><span><ConSiglas texto={p.texto} /></span></li>)}
        </Lista>
      ) : null}
      <footer>
        <p>🔑 <ConSiglas texto={ficha.clave} /></p>
        {tema && abierto ? <Link to={rutaTema(tema.id)}>Tema {tema.codigo} completo ➜</Link> : tema ? <span>🔒 Tema {tema.codigo}</span> : null}
      </footer>
    </section>
  );
}
