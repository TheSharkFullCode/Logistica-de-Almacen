// ✍️ Actividades prácticas del curso: repaso, mi respuesta entregada y test rápido (siempre desbloqueadas).
import { Link } from 'react-router';
import Hero from '../../components/Hero';
import comun from '../../components/comun.module.css';
import { actividades, temas } from '../../data/indice';
import Cuestionario from '../evaluacion/components/Cuestionario';
import ConSiglas from '../temario/components/ConSiglas';
import estilos from './ActividadesPage.module.css';

export default function ActividadesPage() {
  return (
    <>
      <Hero
        titulo="✍️ Actividades del curso"
        subtitulo="Casos prácticos del módulo 1: consulta tu respuesta entregada, repasa la teoría y practica con el test rápido."
      />
      <div className={`${estilos.lista} ${comun.seccion}`}>
        {actividades.map((act) => {
          const tema = temas.find((t) => t.id === act.temaId);
          const enlaceTeoria = act.apartadoId ? `/tema/${act.temaId}/${act.apartadoId}` : `/tema/${act.temaId}`;
          return (
            <article key={act.id} id={act.id} className={`${comun.caja} ${estilos.tarjeta}`}>
              <header className={estilos.cabecera}>
                <span className={estilos.codigo}>Actividad {act.codigo}</span>
                {tema ? <span className={estilos.temaTag}>Tema {tema.codigo}</span> : null}
              </header>
              <h2 className={estilos.titulo}>{act.emoji} {act.titulo}</h2>
              <p className={estilos.resumen}><ConSiglas texto={act.resumen} /></p>

              <div className={estilos.acciones}>
                <Link to={enlaceTeoria} className={comun.botonSecundario}>
                  📖 Repasar la teoría
                </Link>
              </div>

              <details className={estilos.desplegable}>
                <summary className={estilos.resumenDesplegable}>📄 Ver mi respuesta entregada</summary>
                <div className={estilos.respuesta}>
                  {act.respuesta.map((parrafo, i) => (
                    <p key={i}><ConSiglas texto={parrafo} /></p>
                  ))}
                  <p className={estilos.firma}>— Oscar Rodríguez</p>
                </div>
              </details>

              <div className={estilos.test}>
                <Cuestionario
                  id={act.id}
                  preguntas={act.preguntas}
                  titulo={`📝 Practica la actividad ${act.codigo}`}
                  alAprobar="¡Actividad dominada! 🎉"
                />
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
