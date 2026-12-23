// Página de un test del curso: el cuestionario para practicar.
import { Link, useParams } from 'react-router';
import CabeceraViva from '../../components/CabeceraViva';
import comun from '../../components/comun.module.css';
import { evaluaciones } from '../../data/indice';
import { bancoFinal, sacarExamen } from '../../lib/examenFinal';
import Cuestionario from './components/Cuestionario';
import NoEncontradaPage from '../../app/NoEncontradaPage';

export default function CuestionarioPage() {
  const { cuestionarioId } = useParams();
  const evaluacion = evaluaciones.find((e) => e.id === cuestionarioId);
  if (!evaluacion) return <NoEncontradaPage />;
  const alAzar = evaluacion.tipo === 'final';
  const total = evaluacion.preguntas.length;

  return (
    <>
      <CabeceraViva
        titulo={`📝 ${evaluacion.titulo}`}
        texto={alAzar ? `${total} preguntas al azar de los tres módulos. En cada intento te salen otras, como en la plataforma.` : `${total} preguntas · las opciones salen en otro orden cada vez.`}
        color="violeta"
        profesor="examen"
        compacta
      />
      <section className={comun.seccion}>
        <Cuestionario key={evaluacion.id} id={evaluacion.id} preguntas={evaluacion.preguntas} grande sortear={alAzar ? () => sacarExamen(bancoFinal(evaluaciones), total) : undefined} />
      </section>
      <p className={comun.seccion}><Link to="/evaluacion" className={comun.botonSecundario}>← Volver a Evaluación</Link></p>
    </>
  );
}
