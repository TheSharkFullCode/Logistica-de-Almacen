// Evaluación: tu siguiente reto, los exámenes del curso y los tests de cada tema (sus repasos y el final) con su medalla.
// Los tests de tema y los repasos siguen la cadena de desbloqueo (🔒 con lo que falta).
import { Link } from 'react-router';
import CabeceraViva from '../../components/CabeceraViva';
import { fichaCurso } from '../../data/indice';
import { MEDALLAS } from '../../data/medallas';
import TarjetaExamen from './components/TarjetaExamen';
import TarjetaRetosTema from './components/TarjetaRetosTema';
import { useRetos } from './useRetos';
import estilos from './EvaluacionesPage.module.css';

export default function EvaluacionesPage() {
  const { porTema, examenes, total, superados, perfectos, siguiente } = useRetos();
  return (
    <>
      <CabeceraViva titulo="📝 Evaluación" texto="Practica sin presión: repite cada test cuantas veces quieras. Siempre cuenta tu mejor nota." color="violeta" profesor="examen">
        <ul className={estilos.marcadores}>
          <li><strong>{superados}<small>/{total}</small></strong> tests superados</li>
          <li><strong>{perfectos}</strong> 🏆 perfectos</li>
        </ul>
        {siguiente ? (
          <Link to={siguiente.to} className={estilos.siguiente}>
            <span aria-hidden="true">🎯</span>
            <span><small>Tu siguiente reto</small><strong>{siguiente.titulo}</strong></span>
            <span className={estilos.flecha} aria-hidden="true">➜</span>
          </Link>
        ) : <p>🎉 ¡Lo tienes todo aprobado! Ahora, a por los perfectos.</p>}
      </CabeceraViva>

      <ul className={estilos.leyenda} aria-label="Qué significa cada medalla">
        {Object.values(MEDALLAS).map((m) => <li key={m.texto}>{m.emoji} {m.texto}</li>)}
      </ul>

      <section className={estilos.seccion}>
        <h2>🎯 Exámenes del curso</h2>
        <p>Los mismos tests que en la plataforma.</p>
        <div className={estilos.examenes}>
          {examenes.map((examen) => <TarjetaExamen key={examen.id} examen={examen} />)}
        </div>
      </section>

      <section className={estilos.seccion}>
        <h2>🧩 Tests de cada tema</h2>
        <p>Haz el repaso de cada apartado y remata con el ★ test del tema.</p>
        {fichaCurso.modulos.map((modulo) => (
          <div key={modulo.id} className={estilos.modulo}>
            <h3 style={{ background: `var(--degradado-m${modulo.numero})` }}>{modulo.emoji} Módulo {modulo.numero} · {modulo.titulo}</h3>
            <div className={estilos.temas}>
              {porTema.filter((t) => modulo.temas.some((m) => m.id === t.tema.id)).map((t) => <TarjetaRetosTema key={t.tema.id} {...t} />)}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
