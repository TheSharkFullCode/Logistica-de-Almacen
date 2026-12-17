// Página de un tema: índice de lecciones, bloques que se desbloquean al hacer scroll y repaso al final de cada lección.
import { Link, useParams } from 'react-router';
import Hero from '../../components/Hero';
import BarraProgreso from '../../components/BarraProgreso';
import comun from '../../components/comun.module.css';
import { fichaCurso, temas } from '../../data/indice';
import { buscarTema, moduloDeTema } from '../../lib/curso';
import { progresoTema } from '../../lib/progreso';
import { useProgreso } from '../../store/progresoStore';
import Bloque from './components/Bloque';
import Cuestionario from '../evaluacion/components/Cuestionario';
import NoEncontradaPage from '../../app/NoEncontradaPage';
import estilos from './TemaPage.module.css';

export default function TemaPage() {
  const { temaId } = useParams();
  const { vistos, notas } = useProgreso();
  const tema = buscarTema(temas, temaId);
  if (!tema) return <NoEncontradaPage />;

  const vistosSet = new Set(vistos);
  const modulo = moduloDeTema(fichaCurso, tema.id);

  return (
    <>
      <Hero
        etiqueta={`Módulo ${modulo?.numero ?? ''} · Tema ${tema.codigo}`}
        titulo={`${tema.emoji} ${tema.titulo}`}
        degradado={modulo ? `m${modulo.numero}` : 'principal'}
      >
        <BarraProgreso valor={progresoTema(tema, vistosSet)} etiqueta="Visto de este tema" sobreDegradado />
      </Hero>

      <nav className={estilos.indice} aria-label="Lecciones del tema">
        {tema.lecciones.map((leccion) => (
          <a key={leccion.id} href={`#${leccion.id}`} className={comun.botonSecundario}>
            {leccion.emoji} {leccion.numero}. {leccion.titulo}
          </a>
        ))}
      </nav>

      {tema.lecciones.map((leccion) => (
        <section key={leccion.id} id={leccion.id} className={estilos.leccion}>
          <h2 className={estilos.tituloLeccion}>
            <span className={comun.insignia}>Lección {leccion.numero}</span> {leccion.emoji} {leccion.titulo}
          </h2>
          {leccion.bloques.map((bloque) => (
            <Bloque key={bloque.id} bloque={bloque} visto={vistosSet.has(bloque.id)} />
          ))}
          {leccion.repaso.length > 0 ? (
            <div className={estilos.repaso}>
              <h3>🧩 Repaso de la lección {leccion.numero}</h3>
              <p className={comun.tenue}>
                {notas[`repaso-${leccion.id}`] === undefined ? 'Aún no lo has hecho.' : `Tu mejor nota: ${notas[`repaso-${leccion.id}`]} / 10`}
              </p>
              <Cuestionario key={leccion.id} id={`repaso-${leccion.id}`} preguntas={leccion.repaso} />
            </div>
          ) : null}
        </section>
      ))}

      <Link to="/temario" className={comun.botonSecundario}>← Volver al temario</Link>
    </>
  );
}
