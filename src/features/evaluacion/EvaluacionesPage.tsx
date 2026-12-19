// Evaluación: tests del curso, test de cada tema y repasos de cada apartado, con tu mejor nota.
import { Link } from 'react-router';
import Hero from '../../components/Hero';
import { rutaApartado, rutaCierre } from '../temario/rutas';
import { preguntasTema } from '../../lib/curso';
import comun from '../../components/comun.module.css';
import { evaluaciones, temas } from '../../data/indice';
import { useProgreso } from '../../store/progresoStore';
import { aciertosDeNota } from '../../lib/corregir';

export default function EvaluacionesPage() {
  const { notas } = useProgreso();
  const nota = (id: string, total: number) => (notas[id] === undefined ? 'Sin hacer' : `Mejor resultado: ${aciertosDeNota(notas[id], total)} de ${total}`);

  return (
    <>
      <Hero titulo="📝 Evaluación" subtitulo="Practica los tests del curso todas las veces que quieras. Cuenta tu mejor nota." />
      <section className={comun.seccion}>
        <h2>🎯 Tests del curso</h2>
        <div className={comun.rejilla}>
          {evaluaciones.map((ev) => (
            <Link key={ev.id} to={`/evaluacion/${ev.id}`} className={comun.tarjeta}>
              <h3>{ev.titulo}</h3>
              <p className={comun.suave}>{ev.preguntas.length} preguntas</p>
              <span className={comun.insignia}>{nota(ev.id, ev.preguntas.length)}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className={comun.seccion}>
        <h2>🏁 Tests de tema</h2>
        <div className={comun.rejilla}>
          {temas.map((tema) => (
            <Link key={tema.id} to={{ pathname: rutaCierre(tema.id), hash: 'test' }} className={comun.tarjeta}>
              <span className={comun.insignia}>Tema {tema.codigo}</span>
              <h3>{tema.emoji} {tema.titulo}</h3>
              <p className={comun.suave}>{preguntasTema(tema).length} preguntas de todos sus apartados</p>
              <span className={comun.insignia}>{nota(`test-${tema.id}`, preguntasTema(tema).length)}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className={comun.seccion}>
        <h2>🧩 Repasos por apartado</h2>
        <div className={comun.rejilla}>
          {temas.flatMap((tema) =>
            tema.apartados.filter((a) => a.repaso.length > 0).map((apartado) => (
              <Link key={apartado.id} to={{ pathname: rutaApartado(tema.id, apartado.id), hash: 'repaso' }} className={comun.tarjeta}>
                <span className={comun.insignia}>Tema {tema.codigo} · Apartado {apartado.numero}</span>
                <h3>{apartado.emoji} {apartado.titulo}</h3>
                <p className={comun.tenue}>{nota(`repaso-${apartado.id}`, apartado.repaso.length)}</p>
              </Link>
            )),
          )}
        </div>
      </section>
    </>
  );
}
