// Desplegable con las secciones de un apartado: un clic lleva a cada una. Las de misiones cerradas salen con 🔒.
import { Link } from 'react-router';
import type { Apartado } from '../../../../types/curso';
import { fichaCurso } from '../../../../data/indice';
import { bloquesAbiertos } from '../../../../lib/misiones';
import { useProgreso } from '../../../../store/progresoStore';
import { rutaApartado } from '../../rutas';
import estilos from './Arbol.module.css';

export default function SeccionesApartado({ temaId, apartado }: { temaId: string; apartado: Apartado }) {
  const { notas, modoProfesor, vistos } = useProgreso();
  const abiertas = bloquesAbiertos(apartado.bloques, notas, fichaCurso.notaMinima, modoProfesor);
  return (
    <details className={estilos.secciones}>
      <summary>📑 Ver sus {apartado.bloques.length} secciones<span className={estilos.flecha} aria-hidden="true">›</span></summary>
      <ol>
        {apartado.bloques.map((bloque) => (
          <li key={bloque.id}>
            {abiertas.has(bloque.id) ? (
              <Link to={{ pathname: rutaApartado(temaId, apartado.id), hash: bloque.id }}>
                <span aria-hidden="true">{vistos.includes(bloque.id) ? '✅' : bloque.emoji}</span> {bloque.titulo}
              </Link>
            ) : (
              <span className={estilos.cerrada} title="Se abre al aprobar la pausa anterior">🔒 {bloque.titulo}</span>
            )}
          </li>
        ))}
      </ol>
    </details>
  );
}
