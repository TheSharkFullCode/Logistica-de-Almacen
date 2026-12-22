// Página de un test del curso: tu intento en la plataforma y el cuestionario para practicar.
import { Link, useParams } from 'react-router';
import CabeceraViva from '../../components/CabeceraViva';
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
      <CabeceraViva
        titulo={`📝 ${evaluacion.titulo}`}
        texto={<>{evaluacion.preguntas.length} preguntas · las opciones salen en otro orden cada vez.{intento ? <> En la plataforma sacaste <strong>{intento.nota} / {intento.sobre}</strong>.</> : null}</>}
        color="violeta"
        profesor="examen"
        compacta
      />
      <section className={comun.seccion}>
        <Cuestionario key={evaluacion.id} id={evaluacion.id} preguntas={evaluacion.preguntas} grande />
      </section>
      <p className={comun.seccion}><Link to="/evaluacion" className={comun.botonSecundario}>← Volver a Evaluación</Link></p>
    </>
  );
}
