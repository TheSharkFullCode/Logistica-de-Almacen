// Evaluación: tests del curso y repasos de cada apartado, con tu mejor nota.
import { Link } from 'react-router';
import Hero from '../../components/Hero';
import comun from '../../components/comun.module.css';
import { evaluaciones, temas } from '../../data/indice';
import { useProgreso } from '../../store/progresoStore';

export default function EvaluacionesPage() {
  const { notas } = useProgreso();
  const nota = (id: string) => (notas[id] === undefined ? 'Sin hacer' : `Mejor nota: ${notas[id]} / 10`);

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
              <span className={comun.insignia}>{nota(ev.id)}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className={comun.seccion}>
        <h2>🧩 Repasos por apartado</h2>
        <div className={comun.rejilla}>
          {temas.flatMap((tema) =>
            tema.apartados.filter((a) => a.repaso.length > 0).map((apartado) => (
              <Link key={apartado.id} to={`/tema/${tema.id}#${apartado.id}`} className={comun.tarjeta}>
                <span className={comun.insignia}>Tema {tema.codigo} · Apartado {apartado.numero}</span>
                <h3>{apartado.emoji} {apartado.titulo}</h3>
                <p className={comun.tenue}>{nota(`repaso-${apartado.id}`)}</p>
              </Link>
            )),
          )}
        </div>
      </section>
    </>
  );
}
