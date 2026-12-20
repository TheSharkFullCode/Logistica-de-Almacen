// Portada: bienvenida, progreso total, botón para continuar y los 3 módulos.
import { Link } from 'react-router';
import Hero from '../../components/Hero';
import BarraProgreso from '../../components/BarraProgreso';
import Profesor from '../../components/Profesor';
import comun from '../../components/comun.module.css';
import { fichaCurso, temas } from '../../data/indice';
import { PORTADA } from '../../data/portada';
import { idsTemasCurso } from '../../lib/curso';
import { apartadoParaSeguir } from '../../lib/desbloqueo';
import { useAcceso } from '../temario/hooks/useAcceso';
import { rutaApartado, rutaTema } from '../temario/rutas';
import { progresoCurso } from '../../lib/progreso';
import { useProgreso } from '../../store/progresoStore';
import TarjetaModulo from './TarjetaModulo';
import estilos from './PortadaPage.module.css';

export default function PortadaPage() {
  const { vistos, notas } = useProgreso();
  const vistosSet = new Set(vistos);
  const progreso = progresoCurso(idsTemasCurso(fichaCurso), temas, vistosSet);
  // Se sigue por el último tema abierto y, dentro, por el primer apartado sin aprobar.
  const acceso = useAcceso();
  const siguiente = temas.filter((t) => acceso.tema(t.id).abierto).at(-1);
  const apartado = siguiente ? apartadoParaSeguir(siguiente, notas, fichaCurso.notaMinima) : undefined;

  return (
    <>
      <Hero etiqueta={fichaCurso.codigo} titulo={fichaCurso.nombre} subtitulo={PORTADA.bienvenida}>
        <BarraProgreso valor={progreso} etiqueta="Tu progreso en el curso" sobreDegradado />
        {siguiente ? (
          <Link to={apartado ? rutaApartado(siguiente.id, apartado.id) : rutaTema(siguiente.id)} className={comun.botonSobreDegradado}>
            ▶️ {progreso === 0 ? 'Empezar' : 'Seguir donde lo dejaste'} → tema {siguiente.codigo}{apartado ? ` · apartado ${apartado.numero}` : ''}
          </Link>
        ) : null}
      </Hero>

      <section className={comun.seccion}>
        <Profesor pose="saluda" tamano="grande">
          {progreso === 0 ? (
            <>
              <h2>👋 ¡Bienvenido al curso! Qué aprenderás hoy · Paso 1</h2>
              <p className={comun.suave}>Soy tu profesor de almacén. Entra en el Tema 1.1 y avanza misión a misión con pausas cortas: no hace falta memorizar de golpe.</p>
            </>
          ) : (
            <>
              <h2>👋 ¡Hola de nuevo!</h2>
              <p className={comun.suave}>Llevas un <strong>{progreso}%</strong> del curso visto. Pulsa arriba en «Seguir donde lo dejaste» para retomar justo tu siguiente apartado.</p>
            </>
          )}
        </Profesor>
      </section>

      <div className={`${comun.rejilla} ${estilos.datos}`}>
        <div className={comun.tarjeta}>⏱️ <strong>{fichaCurso.horas} horas</strong> en total</div>
        <div className={comun.tarjeta}>📅 <strong>{fichaCurso.semanas} semanas</strong> · {fichaCurso.horasPorSemana} h/semana</div>
        <div className={comun.tarjeta}>🎯 Apruebas con <strong>{fichaCurso.notaMinima} o más</strong></div>
      </div>

      <section className={comun.seccion}>
        <h2>🗂️ Los 3 módulos</h2>
        <div className={comun.rejilla}>
          {fichaCurso.modulos.map((modulo) => (
            <TarjetaModulo key={modulo.id} modulo={modulo} vistos={vistosSet} />
          ))}
        </div>
      </section>

      <section className={comun.seccion}>
        <h2>🚀 Cómo funciona</h2>
        <div className={comun.rejilla}>
          {PORTADA.pasos.map((paso) => (
            <div key={paso.titulo} className={comun.tarjeta}>
              <h3>{paso.emoji} {paso.titulo}</h3>
              <p className={comun.suave}>{paso.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <details className={`${comun.tarjeta} ${comun.seccion}`}>
        <summary className={estilos.resumenTitulo}>📄 Resumen oficial del curso</summary>
        {fichaCurso.resumen.map((parrafo) => (
          <p key={parrafo.slice(0, 40)} className={comun.suave}>{parrafo}</p>
        ))}
      </details>
    </>
  );
}
