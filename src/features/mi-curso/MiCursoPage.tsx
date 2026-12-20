// Mi curso: cómo se aprueba, plan semanal con casillas y tus notas.
import Hero from '../../components/Hero';
import BarraProgreso from '../../components/BarraProgreso';
import comun from '../../components/comun.module.css';
import { evaluaciones, fichaCurso, planSemanal, temas } from '../../data/indice';
import { idsTemasCurso } from '../../lib/curso';
import { progresoCurso } from '../../lib/progreso';
import { acciones, useProgreso } from '../../store/progresoStore';
import estilos from './MiCursoPage.module.css';
import { aciertosDeNota } from '../../lib/corregir';

function formatearFecha(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
}

export default function MiCursoPage() {
  const { tareas, notas, vistos } = useProgreso();
  const progreso = progresoCurso(idsTemasCurso(fichaCurso), temas, new Set(vistos));
  const totalApartados = temas.reduce((acc, t) => acc + t.apartados.length, 0);

  return (
    <>
      <Hero titulo="📊 Mi curso" subtitulo={`Tutor: ${fichaCurso.tutor} · Apruebas con ${fichaCurso.notaMinima} sobre 10`}>
        <BarraProgreso valor={progreso} etiqueta={`Avance global (${temas.length} temas disponibles · ${totalApartados} apartados)`} sobreDegradado />
      </Hero>

      <section className={comun.seccion}>
        <h2>✅ Cómo se aprueba</h2>
        <div className={comun.rejilla}>
          {fichaCurso.evaluacion.map((peso) => (
            <div key={peso.id} className={comun.tarjeta}>
              <p className={estilos.porcentaje}>{peso.porcentaje}%</p>
              <h3>{peso.titulo}</h3>
              <p className={comun.tenue}>{peso.semanas}</p>
              <ul className={estilos.lista}>
                {peso.incluye.map((linea) => <li key={linea}>{linea}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className={`${comun.tarjeta} ${estilos.criterios}`}>
          <h3>💬 Qué mira el tutor en la participación</h3>
          <ul className={estilos.lista}>
            {fichaCurso.criteriosParticipacion.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </section>

      <section className={comun.seccion}>
        <h2>📅 Plan semanal</h2>
        {planSemanal.map((semana) => (
          <div key={semana.numero} className={comun.tarjeta}>
            <h3>Semana {semana.numero}</h3>
            <ul className={estilos.tareas}>
              {semana.tareas.map((tarea) => (
                <li key={tarea.id}>
                  <label className={estilos.tarea}>
                    <input type="checkbox" checked={tareas.includes(tarea.id)} onChange={() => acciones.alternarTarea(tarea.id)} />
                    <span className={tareas.includes(tarea.id) ? estilos.hecha : undefined}>
                      {tarea.emoji} {tarea.texto}
                      {tarea.fecha ? <span className={comun.tenue}> · {formatearFecha(tarea.fecha)}</span> : null}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className={comun.seccion}>
        <h2>🏅 Tus notas</h2>
        <div className={comun.rejilla}>
          {evaluaciones.map((ev) => {
            const plataforma = ev.intentos.at(-1);
            const practica = notas[ev.id];
            return (
              <div key={ev.id} className={comun.tarjeta}>
                <h3>{ev.titulo}</h3>
                <p>En la plataforma: <strong>{plataforma ? `${plataforma.nota} / ${plataforma.sobre}` : '—'}</strong></p>
                <p>Mejor práctica aquí: <strong>{practica === undefined ? '—' : `${aciertosDeNota(practica, ev.preguntas.length)} de ${ev.preguntas.length}`}</strong></p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
