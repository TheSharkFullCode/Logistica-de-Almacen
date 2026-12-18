// Página de un tema: índice de apartados, secciones que se desbloquean al hacer scroll y repaso al final de cada apartado.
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
      >
        <BarraProgreso valor={progresoTema(tema, vistosSet)} etiqueta="Visto de este tema" sobreDegradado />
      </Hero>

      <nav className={estilos.indice} aria-label="Apartados del tema">
        {tema.apartados.map((apartado) => (
          <a key={apartado.id} href={`#${apartado.id}`} className={comun.botonSecundario}>
            {apartado.emoji} {apartado.numero}. {apartado.titulo}
          </a>
        ))}
      </nav>

      {tema.apartados.map((apartado) => (
        <section key={apartado.id} id={apartado.id} className={estilos.apartado}>
          <h2 className={estilos.tituloApartado}>
            <span className={comun.insignia}>Apartado {apartado.numero}</span> {apartado.emoji} {apartado.titulo}
          </h2>
          {apartado.bloques.map((bloque) => (
            <Bloque key={bloque.id} bloque={bloque} visto={vistosSet.has(bloque.id)} />
          ))}
          {apartado.repaso.length > 0 ? (
            <div className={estilos.repaso}>
              <h3>🧩 Repaso del apartado {apartado.numero}</h3>
              <p className={comun.tenue}>
                {notas[`repaso-${apartado.id}`] === undefined ? 'Aún no lo has hecho.' : `Tu mejor nota: ${notas[`repaso-${apartado.id}`]} / 10`}
              </p>
              <Cuestionario key={apartado.id} id={`repaso-${apartado.id}`} preguntas={apartado.repaso} />
            </div>
          ) : null}
        </section>
      ))}

      <Link to="/temario" className={comun.botonSecundario}>← Volver al temario</Link>
    </>
  );
}
