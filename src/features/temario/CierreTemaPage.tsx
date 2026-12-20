// Cierre de un tema: resumen de todos los apartados, mapa, tarjetas de repaso, test del tema y siguiente tema.
import { Link, useParams } from 'react-router';
import Hero from '../../components/Hero';
import Profesor from '../../components/Profesor';
import comun from '../../components/comun.module.css';
import { fichaCurso, glosario, temas } from '../../data/indice';
import { buscarTema, preguntasTema, siguienteTemaCurso, terminosTema } from '../../lib/curso';
import { useProgreso } from '../../store/progresoStore';
import IndiceLateral from './components/IndiceLateral';
import Resumen from './components/seccion/Resumen';
import TarjetasRepaso from './components/TarjetasRepaso';
import Ilustracion from './components/ilustraciones/Ilustracion';
import Cuestionario from '../evaluacion/components/Cuestionario';
import NoEncontradaPage from '../../app/NoEncontradaPage';
import { rutaTema } from './rutas';
import { useAcceso } from './hooks/useAcceso';
import Bloqueado from './components/Bloqueado';
import { idTestTema } from '../../lib/desbloqueo';
import estilos from './Tema.module.css';

export default function CierreTemaPage() {
  const { temaId } = useParams();
  const { vistos } = useProgreso();
  const acceso = useAcceso();
  const tema = buscarTema(temas, temaId);
  if (!tema) return <NoEncontradaPage />;
  const permiso = acceso.cierre(tema);
  if (!permiso.abierto) {
    return <Bloqueado que={`El cierre del tema ${tema.codigo}`} motivo={permiso.motivo} volver={{ to: rutaTema(tema.id), texto: `← Ir al tema ${tema.codigo}` }} />;
  }

  const preguntas = preguntasTema(tema);
  const terminos = terminosTema(glosario, tema.id);
  const idTest = idTestTema(tema.id);
  const siguiente = siguienteTemaCurso(fichaCurso, tema.id);
  const siguienteConContenido = siguiente ? buscarTema(temas, siguiente.id) : undefined;

  return (
    <div data-unidad={tema.id}>
      <Hero compacto imagen={`/fotos/temas/tema-${tema.id}.png`} etiqueta={`Tema ${tema.codigo} · Cierre`} titulo={`🏁 Fin del tema ${tema.codigo}`} subtitulo={tema.cierre.enCorto.join(' ') || tema.cierre.textoOficial.join(' ')} />

      <div className={estilos.conIndice}>
        <IndiceLateral key="cierre" tema={tema} vistos={new Set(vistos)} />
        <div>
          <Profesor pose="celebra" tamano="grande">
            <h2>🏁 ¡Has completado todos los apartados del tema {tema.codigo}!</h2>
            <p className={comun.suave}>Sigue este orden: <strong>1️⃣ Repasa el resumen → 2️⃣ Practica las tarjetas → 3️⃣ Supera el test del tema</strong>.</p>
          </Profesor>
          <section className={comun.seccion}>
            <h2>📝 1. Resumen del tema</h2>
            {tema.apartados.map((apartado) => (
              <Resumen key={apartado.id} titulo={`Apartado ${apartado.numero} · ${apartado.titulo}`} puntos={apartado.resumen} />
            ))}
          </section>

          {tema.mapa ? (
            <section className={comun.seccion}>
              <h2>🗺️ Mapa del tema</h2>
              <Ilustracion id={tema.mapa} />
            </section>
          ) : null}

          {terminos.length > 0 ? (
            <section className={comun.seccion}>
              <h2>🃏 2. Tarjetas de repaso</h2>
              <p className={comun.tenue}>Di la definición en voz alta y luego pulsa la tarjeta para comprobarla.</p>
              <TarjetasRepaso terminos={terminos} />
            </section>
          ) : null}

          {preguntas.length > 0 ? (
            <section id="test" className={estilos.repaso}>
              <h2>📝 3. Test del tema {tema.codigo}</h2>
              <p className={comun.tenue}>{preguntas.length} preguntas de todos los apartados. Apruébalo para abrir el siguiente tema.</p>
              <Cuestionario key={tema.id} id={idTest} preguntas={preguntas} alAprobar="¡Tema superado! Ya puedes pasar al siguiente tema 👇" />
            </section>
          ) : null}

          <section className={comun.seccion}>
            <h2>➡️ Y ahora</h2>
            {siguienteConContenido && acceso.tema(siguienteConContenido.id).abierto ? (
              <Link to={rutaTema(siguienteConContenido.id)} className={comun.boton}>Empezar el tema {siguienteConContenido.codigo} →</Link>
            ) : siguienteConContenido ? (
              <p className={comun.tenue}>🔒 Aprueba el test de arriba para abrir el tema {siguienteConContenido.codigo}.</p>
            ) : (
              <p className={comun.tenue}>{siguiente ? `🔒 El tema ${siguiente.codigo} llegará cuando avances en el curso.` : '🎓 Es el último tema del curso.'}</p>
            )}
            <p><Link to="/temario" className={comun.botonSecundario}>← Volver al temario</Link></p>
          </section>
        </div>
      </div>
    </div>
  );
}
