// Portada: cabecera con el progreso, accesos rápidos, los 3 módulos con sus temas y cómo funciona.
import { Link } from 'react-router';
import { fichaCurso, temas } from '../../data/indice';
import { idsTemasCurso } from '../../lib/curso';
import { apartadoParaSeguir } from '../../lib/desbloqueo';
import { progresoCurso } from '../../lib/progreso';
import { useProgreso } from '../../store/progresoStore';
import { useRetos } from '../evaluacion/useRetos';
import { useAcceso } from '../temario/hooks/useAcceso';
import CabeceraPortada from './CabeceraPortada';
import PasosCurso from './PasosCurso';
import TarjetaModulo from './TarjetaModulo';
import estilos from './PortadaPage.module.css';

export default function PortadaPage() {
  const { vistos, notas } = useProgreso();
  const vistosSet = new Set(vistos);
  const progreso = progresoCurso(idsTemasCurso(fichaCurso), temas, vistosSet);
  // Se sigue por el último tema abierto y, dentro, por el primer apartado sin aprobar.
  const acceso = useAcceso();
  const siguiente = temas.filter((t) => acceso.tema(t.id).abierto).at(-1);
  const apartado = siguiente ? apartadoParaSeguir(siguiente, notas, fichaCurso.notaMinima) : undefined;

  const reto = useRetos().siguiente;
  const accesos = [
    { emoji: '🎯', titulo: 'Tu siguiente reto', texto: reto?.titulo ?? '¡Todo aprobado! 🎉', to: reto?.to ?? '/evaluacion' },
    { emoji: '🎮', titulo: 'Modo estudio', texto: 'Tarjetas que giran: palabra delante, definición detrás', to: '/glosario#estudio' },
    { emoji: '📄', titulo: 'Resumen del curso', texto: 'Lo que debes saber para trabajar en logística', to: '/resumen' },
  ];

  return (
    <>
      <CabeceraPortada progreso={progreso} tema={siguiente} apartado={apartado} />

      <ul className={estilos.accesos}>
        {accesos.map((a) => (
          <li key={a.titulo}>
            <Link to={a.to}><span className={estilos.accesoEmoji} aria-hidden="true">{a.emoji}</span><strong>{a.titulo}</strong><span>{a.texto}</span></Link>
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
    </>
  );
}
