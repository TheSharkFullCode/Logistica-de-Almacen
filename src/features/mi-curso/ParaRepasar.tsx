// Qué repasar: los tests que aún no salen y las secciones que el alumno ha marcado 🔖.
import { Link } from 'react-router';
import { temas } from '../../data/indice';
import { useApuntes } from '../../store/apuntesStore';
import EtiquetaMedalla from '../evaluacion/components/EtiquetaMedalla';
import type { Reto } from '../evaluacion/useRetos';
import { rutaApartado } from '../temario/rutas';
import estilos from './MiCursoPage.module.css';

export default function ParaRepasar({ retos }: { retos: Reto[] }) {
  const { marcadas } = useApuntes();
  const flojos = retos.filter((r) => r.medalla === 'repetir' && r.acceso.abierto);
  const marcadores = temas.flatMap((tema) => tema.apartados.flatMap((a) => a.bloques.filter((b) => marcadas.includes(b.id)).map((b) => ({ tema, apartado: a, bloque: b }))));
  return (
    <section className={estilos.seccion}>
      <h2>📌 Para repasar</h2>
      {flojos.length + marcadores.length === 0 ? (
        <p className={estilos.vacio}>🌟 Nada pendiente. Aquí saldrán los tests que no apruebes y las secciones que marques con 🔖.</p>
      ) : (
        <ul className={estilos.repasar}>
          {flojos.map((r) => <li key={r.id}><Link to={r.to}><span>{r.titulo}</span><EtiquetaMedalla medalla={r.medalla} nota={r.nota} total={r.total} /></Link></li>)}
          {marcadores.map(({ tema, apartado, bloque }) => (
            <li key={bloque.id}><Link to={{ pathname: rutaApartado(tema.id, apartado.id), hash: bloque.id }}><span>{bloque.emoji} {bloque.titulo}</span><span className={estilos.marcador}>🔖 Tema {tema.codigo}</span></Link></li>
          ))}
        </ul>
      )}
    </section>
  );
}
