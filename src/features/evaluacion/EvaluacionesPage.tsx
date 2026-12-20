// Evaluación: tests del curso, test de cada tema y repasos de cada apartado, con tu mejor resultado.
// Los tests de tema y los repasos siguen la cadena de desbloqueo (🔒 con lo que falta).
import { Link } from 'react-router';
import Hero from '../../components/Hero';
import Profesor from '../../components/Profesor';
import { rutaApartado, rutaCierre } from '../temario/rutas';
import { preguntasTema } from '../../lib/curso';
import comun from '../../components/comun.module.css';
import { evaluaciones, temas } from '../../data/indice';
import { useProgreso } from '../../store/progresoStore';
import { aciertosDeNota } from '../../lib/corregir';
import { useAcceso } from '../temario/hooks/useAcceso';
import { idRepaso, idTestTema } from '../../lib/desbloqueo';

export default function EvaluacionesPage() {
  const { notas } = useProgreso();
  const acceso = useAcceso();
  const nota = (id: string, total: number) => (notas[id] === undefined ? 'Sin hacer' : `Mejor resultado: ${aciertosDeNota(notas[id], total)} de ${total}`);

  return (
    <>
      <Hero titulo="📝 Evaluación" subtitulo="Practica los tests del curso todas las veces que quieras. Cuenta tu mejor nota." />
      <section className={comun.seccion}>
        <Profesor pose="explica" tamano="pequeno">
          <p><strong>Sin presión:</strong> aquí practicas a tu ritmo. Siempre se guarda tu mejor nota y puedes repetir cada test todas las veces que quieras.</p>
        </Profesor>
      </section>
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
          {temas.map((tema) => {
            const permiso = acceso.cierre(tema);
            const contenido = (
              <>
                <span className={comun.insignia}>Tema {tema.codigo}</span>
                <h3>{permiso.abierto ? '' : '🔒 '}{tema.emoji} {tema.titulo}</h3>
                <p className={comun.suave}>{permiso.abierto ? `${preguntasTema(tema).length} preguntas de todos sus apartados` : permiso.motivo}</p>
                {permiso.abierto ? <span className={comun.insignia}>{nota(idTestTema(tema.id), preguntasTema(tema).length)}</span> : null}
              </>
            );
            return permiso.abierto ? (
              <Link key={tema.id} to={{ pathname: rutaCierre(tema.id), hash: 'test' }} className={comun.tarjeta}>{contenido}</Link>
            ) : (
              <div key={tema.id} className={`${comun.tarjeta} ${comun.cerrada}`}>{contenido}</div>
            );
          })}
        </div>
      </section>
      <section className={comun.seccion}>
        <h2>🧩 Repasos por apartado</h2>
        <div className={comun.rejilla}>
          {temas.flatMap((tema) =>
            tema.apartados.filter((a) => a.repaso.length > 0).map((apartado) => {
              const permiso = acceso.apartado(tema, apartado.id);
              const contenido = (
                <>
                  <span className={comun.insignia}>Tema {tema.codigo} · Apartado {apartado.numero}</span>
                  <h3>{permiso.abierto ? '' : '🔒 '}{apartado.emoji} {apartado.titulo}</h3>
                  <p className={comun.tenue}>{permiso.abierto ? nota(idRepaso(apartado.id), apartado.repaso.length) : permiso.motivo}</p>
                </>
              );
              return permiso.abierto ? (
                <Link key={apartado.id} to={{ pathname: rutaApartado(tema.id, apartado.id), hash: 'repaso' }} className={comun.tarjeta}>{contenido}</Link>
              ) : (
                <div key={apartado.id} className={`${comun.tarjeta} ${comun.cerrada}`}>{contenido}</div>
              );
            }),
          )}
        </div>
      </section>
    </>
  );
}
