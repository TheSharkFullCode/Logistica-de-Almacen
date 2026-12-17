// Evaluación: tests del curso y repasos de cada lección, con tu mejor nota.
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
        <h2>🧩 Repasos por lección</h2>
        <div className={comun.rejilla}>
          {temas.flatMap((tema) =>
            tema.lecciones.filter((l) => l.repaso.length > 0).map((leccion) => (
              <Link key={leccion.id} to={`/tema/${tema.id}#${leccion.id}`} className={comun.tarjeta}>
                <span className={comun.insignia}>Tema {tema.codigo} · Lección {leccion.numero}</span>
                <h3>{leccion.emoji} {leccion.titulo}</h3>
                <p className={comun.tenue}>{nota(`repaso-${leccion.id}`)}</p>
              </Link>
            )),
          )}
        </div>
      </section>
    </>
  );
}
