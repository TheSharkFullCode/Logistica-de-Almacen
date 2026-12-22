// Cabecera de la portada: título, anillo de progreso, botón para seguir y el profesor con su bocadillo.
import { Link } from 'react-router';
import AnilloProgreso from '../../components/AnilloProgreso';
import type { Apartado, Tema } from '../../types/curso';
import { fichaCurso } from '../../data/indice';
import { PORTADA } from '../../data/portada';
import { rutaApartado, rutaTema } from '../temario/rutas';
import estilos from './Cabecera.module.css';

interface Props {
  progreso: number;
  /** Tema y apartado por los que se sigue. */
  tema?: Tema;
  apartado?: Apartado;
}

export default function CabeceraPortada({ progreso, tema, apartado }: Props) {
  const nuevo = progreso === 0;
  return (
    <header className={estilos.cabecera}>
      <img className={estilos.fondo} src={PORTADA.fondo} alt="" aria-hidden="true" />
      <div className={estilos.texto}>
        <span className={estilos.codigo}>{fichaCurso.codigo}</span>
        <h1>{fichaCurso.nombre}</h1>
        <p className={estilos.bienvenida}>{PORTADA.bienvenida}</p>
        <div className={estilos.accion}>
          <AnilloProgreso valor={progreso} etiqueta="Tu progreso en el curso" />
          {tema ? (
            <Link to={apartado ? rutaApartado(tema.id, apartado.id) : rutaTema(tema.id)} className={estilos.boton}>
              <span className={estilos.play} aria-hidden="true">▶</span>
              <span>
                <strong>{nuevo ? 'Empezar' : 'Seguir donde lo dejaste'}</strong>
                <small>Tema {tema.codigo}{apartado ? ` · apartado ${apartado.numero}` : ''}</small>
              </span>
              <span className={estilos.flecha} aria-hidden="true">➜</span>
            </Link>
          ) : null}
        </div>
      </div>
      <div className={estilos.profesor}>
        <div className={estilos.bocadillo}>
          {nuevo ? (
            <>
              <h2>👋 ¡Bienvenido al curso!</h2>
              <p>Soy tu profesor de almacén. Entra en el Tema 1.1 y avanza misión a misión con pausas cortas: no hace falta memorizar de golpe.</p>
            </>
          ) : (
            <>
              <h2>👋 ¡Hola de nuevo!</h2>
              <p>Llevas un <strong>{progreso}%</strong> del curso visto. Pulsa «Seguir donde lo dejaste» para retomar justo tu siguiente apartado.</p>
            </>
          )}
        </div>
        <img src="/fotos/profesor/prof-saluda.png" alt="" aria-hidden="true" />
      </div>
    </header>
  );
}
