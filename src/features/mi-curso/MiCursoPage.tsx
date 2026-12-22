// Mi curso: el progreso real de quien estudia. Cuánto lleva, su camino por los temas, qué repasar y cómo estudiarlo.
import AnilloProgreso from '../../components/AnilloProgreso';
import CabeceraViva from '../../components/CabeceraViva';
import { fichaCurso, temas } from '../../data/indice';
import { TRUCO_MODULO, TRUCOS } from '../../data/trucos';
import { idsTemasCurso } from '../../lib/curso';
import { idsBloquesTema, progresoCurso } from '../../lib/progreso';
import { superada } from '../../lib/medallas';
import { useProgreso } from '../../store/progresoStore';
import BotonReto from '../evaluacion/components/BotonReto';
import { useRetos } from '../evaluacion/useRetos';
import CaminoModulo from './CaminoModulo';
import ParaRepasar from './ParaRepasar';
import estilos from './MiCursoPage.module.css';

export default function MiCursoPage() {
  const vistos = new Set(useProgreso().vistos);
  const retos = useRetos();
  const progreso = progresoCurso(idsTemasCurso(fichaCurso), temas, vistos);
  const secciones = temas.flatMap(idsBloquesTema);
  const cifras = [
    { emoji: '📖', numero: secciones.filter((id) => vistos.has(id)).length, total: secciones.length, texto: 'secciones estudiadas' },
    { emoji: '📝', numero: retos.superados, total: retos.total, texto: 'tests superados' },
    { emoji: '🏁', numero: retos.porTema.filter((t) => superada(t.final.medalla)).length, total: temas.length, texto: 'temas aprobados' },
    { emoji: '🏆', numero: retos.perfectos, total: retos.total, texto: 'tests perfectos' },
  ];

  return (
    <>
      <CabeceraViva titulo="📊 Mi curso" texto="Tu progreso de verdad: solo sube con lo que estudias y con los tests que apruebas." profesor={progreso === 100 ? 'celebra' : 'saluda'}>
        <div className={estilos.accion}>
          <AnilloProgreso valor={progreso} etiqueta="Del curso estudiado" />
          <BotonReto reto={retos.siguiente} />
        </div>
      </CabeceraViva>

      <ul className={estilos.cifras}>
        {cifras.map((c) => (
          <li key={c.texto}>
            <span className={estilos.cifraEmoji} aria-hidden="true">{c.emoji}</span>
            <strong>{c.numero}<small>/{c.total}</small></strong>
            <span>{c.texto}</span>
          </li>
        ))}
      </ul>

      <section className={estilos.seccion}>
        <h2>🗺️ Tu camino</h2>
        <div className={estilos.camino}>
          {fichaCurso.modulos.map((modulo) => (
            <CaminoModulo key={modulo.id} modulo={modulo} retos={retos.porTema} vistos={vistos} />
          ))}
        </div>
      </section>

      <ParaRepasar retos={retos.todos} />

      <section className={estilos.seccion}>
        <h2>🧠 Trucos para estudiarlo</h2>
        <ul className={estilos.trucos}>
          {TRUCOS.map((t) => (
            <li key={t.titulo}><span className={estilos.trucoEmoji} aria-hidden="true">{t.emoji}</span><h3>{t.titulo}</h3><p>{t.texto}</p></li>
          ))}
        </ul>
        <div className={estilos.porModulo}>
          {fichaCurso.modulos.map((m) => (
            <div key={m.id} style={{ background: `var(--degradado-m${m.numero})` }}>
              <h3>{m.emoji} Para el módulo {m.numero}</h3>
              <p>{TRUCO_MODULO[m.id]}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
