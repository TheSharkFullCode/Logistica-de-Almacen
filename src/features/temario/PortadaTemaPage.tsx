// Portada de un tema: tiempo de estudio, objetivos, apartados con su estado y el mapa del tema.
import { Link, useParams } from 'react-router';
import Hero from '../../components/Hero';
import BarraProgreso from '../../components/BarraProgreso';
import Profesor from '../../components/Profesor';
import comun from '../../components/comun.module.css';
import { fichaCurso, temas } from '../../data/indice';
import { ESTADOS_AVANCE } from '../../data/estados';
import { buscarTema, moduloDeTema, seccionesApartado, seccionesTema } from '../../lib/curso';
import { estadoAvance, progresoApartado, progresoTema } from '../../lib/progreso';
import { minutosApartado, minutosTema } from '../../lib/tiempoLectura';
import { useProgreso } from '../../store/progresoStore';
import Ilustracion from './components/ilustraciones/Ilustracion';
import NoEncontradaPage from '../../app/NoEncontradaPage';
import { rutaApartado, rutaCierre } from './rutas';
import { useAcceso } from './hooks/useAcceso';
import SeccionesApartado from './components/arbol/SeccionesApartado';
import Bloqueado from './components/Bloqueado';
import estilos from './Tema.module.css';

export default function PortadaTemaPage() {
  const { temaId } = useParams();
  const { vistos } = useProgreso();
  const acceso = useAcceso();
  const tema = buscarTema(temas, temaId);
  if (!tema) return <NoEncontradaPage />;
  const permiso = acceso.tema(tema.id);
  if (!permiso.abierto) return <Bloqueado que={`El tema ${tema.codigo}`} motivo={permiso.motivo} volver={{ to: '/temario', texto: '← Volver al temario' }} />;

  const vistosSet = new Set(vistos);
  const progreso = progresoTema(tema, vistosSet);
  // Se sigue por el primer apartado sin aprobar; si están todos, al cierre del tema.
  const continuar = acceso.seguir(tema);
  const cierre = acceso.cierre(tema);
  const textoBoton = progreso === 0 ? 'Empezar' : continuar ? 'Seguir' : 'Ir al cierre del tema';

  return (
    <div data-unidad={tema.id}>
      <Hero
        compacto
        imagen={`/fotos/temas/tema-${tema.id}.png`}
        etiqueta={`Módulo ${moduloDeTema(fichaCurso, tema.id)?.numero ?? ''} · Tema ${tema.codigo}`}
        titulo={`${tema.emoji} ${tema.titulo}`}
        subtitulo={`⏱️ ${minutosTema(tema)} min de estudio · ${tema.apartados.length} ${tema.apartados.length === 1 ? 'apartado' : 'apartados'} · ${seccionesTema(tema)} secciones`}
      >
        <BarraProgreso valor={progreso} etiqueta="Visto de este tema" sobreDegradado />
        <Link to={continuar ? rutaApartado(tema.id, continuar.id) : rutaCierre(tema.id)} className={comun.botonSobreDegradado}>
          ▶️ {textoBoton}{continuar ? `: apartado ${continuar.numero}` : ''}
        </Link>
      </Hero>

      <section className={comun.seccion}>
        <Profesor pose="saluda" tamano="grande">
          <h2>🎯 Qué vas a aprender</h2>
          <ul className={estilos.objetivos}>
            {tema.objetivos.map((objetivo) => <li key={objetivo}>{objetivo}</li>)}
          </ul>
        </Profesor>
      </section>

      <section className={comun.seccion}>
        <h2>📋 Apartados</h2>
        <ol className={estilos.apartados}>
          {tema.apartados.map((apartado) => {
            const valor = progresoApartado(apartado, vistosSet);
            const estado = ESTADOS_AVANCE[estadoAvance(valor)];
            const abierto = acceso.apartado(tema, apartado.id);
            if (!abierto.abierto) {
              return (
                <li key={apartado.id}>
                  <div className={`${comun.tarjeta} ${estilos.apartado} ${estilos.apartadoCerrado}`}>
                    <span className={estilos.filaDatos}>
                      <span className={comun.insignia}>Apartado {apartado.numero}</span>
                      <span className={comun.tenue}>🔒 {abierto.motivo}</span>
                    </span>
                    <h3>{apartado.emoji} {apartado.titulo}</h3>
                  </div>
                </li>
              );
            }
            return (
              <li key={apartado.id} className={estilos.conSecciones}>
                <Link to={rutaApartado(tema.id, apartado.id)} className={`${comun.tarjeta} ${estilos.apartado} ${estilos.filaApartado}`}>
                  <span className={estilos.numeroApartado} aria-hidden="true">{apartado.numero}</span>
                  <span className={estilos.datosApartado}>
                    <h3>{apartado.emoji} {apartado.titulo}</h3>
                    <span className={estilos.filaDatos}>
                      <span className={comun.insignia}>{estado.emoji} {estado.texto}</span>
                      <span className={comun.tenue}>⏱️ {minutosApartado(apartado)} min · {seccionesApartado(apartado)} secciones</span>
                    </span>
                  </span>
                  <span className={estilos.porcentaje}><strong>{valor}%</strong> visto<span className={estilos.entrar}>Entrar →</span></span>
                </Link>
                <SeccionesApartado temaId={tema.id} apartado={apartado} />
              </li>
            );
          })}
          {tema.estado === 'parcial' ? (
            <li>
              <div className={`${comun.tarjeta} ${estilos.apartado} ${estilos.enPreparacion}`} role="note">
                <h3>🚧 Más apartados en preparación</h3>
                <span className={comun.tenue}>Este tema aún no está completo: los apartados que faltan se añaden cuando llegue su temario.</span>
              </div>
            </li>
          ) : null}
          <li>
            {cierre.abierto ? (
              <Link to={rutaCierre(tema.id)} className={`${comun.tarjeta} ${estilos.apartado}`}>
                <h3>🏁 Cierre del tema</h3>
                <span className={comun.tenue}>Resumen, mapa, tarjetas de repaso y test del tema.</span>
                <span className={estilos.entrar} style={{ marginTop: 'var(--espacio-2)' }}>Entrar →</span>
              </Link>
            ) : (
              <div className={`${comun.tarjeta} ${estilos.apartado} ${estilos.apartadoCerrado}`}>
                <h3>🔒 Cierre del tema</h3>
                <span className={comun.tenue}>{cierre.motivo}</span>
              </div>
            )}
          </li>
        </ol>
      </section>

      {tema.mapa ? (
        <section className={comun.seccion}>
          <h2>🗺️ El tema de un vistazo</h2>
          <Ilustracion id={tema.mapa} />
        </section>
      ) : null}

      <p className={comun.seccion}><Link to="/temario" className={comun.botonSecundario}>← Volver al temario</Link></p>
    </div>
  );
}
