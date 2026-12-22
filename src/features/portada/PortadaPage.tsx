// Portada: cabecera con el progreso, datos del curso, los 3 módulos con sus temas y cómo funciona.
import { fichaCurso, temas } from '../../data/indice';
import { idsTemasCurso } from '../../lib/curso';
import { apartadoParaSeguir } from '../../lib/desbloqueo';
import { progresoCurso } from '../../lib/progreso';
import { useProgreso } from '../../store/progresoStore';
import { useAcceso } from '../temario/hooks/useAcceso';
import CabeceraPortada from './CabeceraPortada';
import PasosCurso from './PasosCurso';
import TarjetaModulo from './TarjetaModulo';
import estilos from './PortadaPage.module.css';

const DATOS = [
  { emoji: '⏱️', numero: fichaCurso.horas, texto: 'horas en total' },
  { emoji: '📅', numero: fichaCurso.semanas, texto: `semanas · ${fichaCurso.horasPorSemana.toLocaleString('es')} h/semana` },
  { emoji: '🎯', numero: fichaCurso.notaMinima, texto: 'o más para aprobar' },
];

export default function PortadaPage() {
  const { vistos, notas } = useProgreso();
  const vistosSet = new Set(vistos);
  const progreso = progresoCurso(idsTemasCurso(fichaCurso), temas, vistosSet);
  // Se sigue por el último tema abierto y, dentro, por el primer apartado sin aprobar.
  const acceso = useAcceso();
  const siguiente = temas.filter((t) => acceso.tema(t.id).abierto).at(-1);
  const apartado = siguiente ? apartadoParaSeguir(siguiente, notas, fichaCurso.notaMinima) : undefined;

  return (
    <>
      <CabeceraPortada progreso={progreso} tema={siguiente} apartado={apartado} />

      <ul className={estilos.datos}>
        {DATOS.map((dato) => (
          <li key={dato.texto}>
            <span className={estilos.datoEmoji} aria-hidden="true">{dato.emoji}</span>
            <strong>{dato.numero}</strong>
            <span>{dato.texto}</span>
          </li>
        ))}
      </ul>

      <section className={estilos.seccion}>
        <h2>🗂️ Los 3 módulos</h2>
        <div className={estilos.modulos}>
          {fichaCurso.modulos.map((modulo) => (
            <TarjetaModulo key={modulo.id} modulo={modulo} vistos={vistosSet} />
          ))}
        </div>
      </section>

      <section className={estilos.seccion}>
        <h2>🚀 Cómo funciona</h2>
        <PasosCurso />
      </section>

      <details className={estilos.resumen}>
        <summary>📄 Resumen oficial del curso<span aria-hidden="true">›</span></summary>
        {fichaCurso.resumen.map((parrafo) => (
          <p key={parrafo.slice(0, 40)}>{parrafo}</p>
        ))}
      </details>
    </>
  );
}
