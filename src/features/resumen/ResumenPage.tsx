// 📄 Resumen del curso: lo que hay que saber para trabajar en un almacén, en fichas, y preguntas de entrevista para practicar.
import { useState } from 'react';
import { Link } from 'react-router';
import CabeceraViva from '../../components/CabeceraViva';
import TarjetaGiro from '../../components/TarjetaGiro';
import { fichaCurso } from '../../data/indice';
import { ENTREVISTA, RESUMEN } from '../../data/resumen';
import FichaTema from './FichaTema';
import estilos from './ResumenPage.module.css';

export default function ResumenPage() {
  const [giradas, setGiradas] = useState<ReadonlySet<number>>(new Set());
  const girar = (i: number) => {
    const nuevas = new Set(giradas);
    if (!nuevas.delete(i)) nuevas.add(i);
    setGiradas(nuevas);
  };

  return (
    <>
      <CabeceraViva titulo="📄 Lo que debes saber para trabajar en logística" texto="Todo el curso resumido: lo importante de los 8 temas, para repasar antes de un examen o de una entrevista." color="azul" profesor="explica">
        <Link to={{ hash: 'entrevista' }} className={estilos.boton}>🎤 Ir a las preguntas de entrevista</Link>
      </CabeceraViva>

      <nav className={estilos.indice} aria-label="Partes del resumen">
        {RESUMEN.map((f) => <Link key={f.id} to={{ hash: f.id }}>{f.emoji} {f.titulo}</Link>)}
      </nav>

      <div className={estilos.fichas}>
        {RESUMEN.map((ficha) => <FichaTema key={ficha.id} ficha={ficha} />)}
      </div>

      <section id="entrevista" className={estilos.seccion}>
        <h2>🎤 Preguntas de entrevista</h2>
        <p>Contesta en voz alta y gira la tarjeta para comparar con una buena respuesta.</p>
        <ul className={estilos.preguntas}>
          {ENTREVISTA.map((e, i) => (
            <li key={e.pregunta}>
              <TarjetaGiro volteada={giradas.has(i)} onVoltear={() => girar(i)} frente={<><strong className={estilos.pregunta}>{e.pregunta}</strong><small>↻ Toca para ver la respuesta</small></>} dorso={<span>{e.respuesta}</span>} />
            </li>
          ))}
        </ul>
      </section>

      <details className={estilos.oficial}>
        <summary>📜 Texto oficial del curso</summary>
        {fichaCurso.resumen.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
      </details>
    </>
  );
}
