// Página de un test del curso: tu intento en la plataforma y el cuestionario para practicar.
import { Link, useParams } from 'react-router';
import Hero from '../../components/Hero';
import comun from '../../components/comun.module.css';
import { evaluaciones } from '../../data/indice';
import Cuestionario from './components/Cuestionario';
import NoEncontradaPage from '../../app/NoEncontradaPage';

export default function CuestionarioPage() {
  const { cuestionarioId } = useParams();
  const evaluacion = evaluaciones.find((e) => e.id === cuestionarioId);
  if (!evaluacion) return <NoEncontradaPage />;
  const intento = evaluacion.intentos.at(-1);

  return (
    <>
      <Hero titulo={`📝 ${evaluacion.titulo}`} subtitulo={`${evaluacion.preguntas.length} preguntas · las opciones salen en otro orden cada vez`}>
        {intento ? <p>En la plataforma sacaste <strong>{intento.nota} / {intento.sobre}</strong>.</p> : null}
      </Hero>
      <section className={comun.seccion}>
        <Cuestionario key={evaluacion.id} id={evaluacion.id} preguntas={evaluacion.preguntas} />
      </section>
      <p className={comun.seccion}><Link to="/evaluacion" className={comun.botonSecundario}>← Volver a Evaluación</Link></p>
    </>
  );
}
