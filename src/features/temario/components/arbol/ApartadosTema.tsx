// Desplegable con los apartados de un tema (y dentro, sus secciones): el índice del curso a un clic desde el Temario.
import { Link } from 'react-router';
import type { Tema } from '../../../../types/curso';
import { ESTADOS_AVANCE } from '../../../../data/estados';
import { estadoAvance, progresoApartado } from '../../../../lib/progreso';
import { useProgreso } from '../../../../store/progresoStore';
import { useAcceso } from '../../hooks/useAcceso';
import { rutaApartado } from '../../rutas';
import SeccionesApartado from './SeccionesApartado';
import estilos from './Arbol.module.css';

export default function ApartadosTema({ tema }: { tema: Tema }) {
  const acceso = useAcceso();
  const vistos = new Set(useProgreso().vistos);
  return (
    <details className={estilos.apartados}>
      <summary>📋 Ver sus {tema.apartados.length} {tema.apartados.length === 1 ? 'apartado' : 'apartados'}<span className={estilos.flecha} aria-hidden="true">›</span></summary>
      <ol>
        {tema.apartados.map((apartado) => {
          const permiso = acceso.apartado(tema, apartado.id);
          const estado = ESTADOS_AVANCE[estadoAvance(progresoApartado(apartado, vistos))];
          return (
            <li key={apartado.id}>
              {permiso.abierto ? (
                <>
                  <Link to={rutaApartado(tema.id, apartado.id)} className={estilos.apartado}>
                    <span className={estilos.numero}>{apartado.numero}</span>
                    <span>{apartado.emoji} {apartado.titulo}</span>
                    <span role="img" aria-label={estado.texto} title={estado.texto}>{estado.emoji}</span>
                  </Link>
                  <SeccionesApartado temaId={tema.id} apartado={apartado} />
                </>
              ) : (
                <span className={`${estilos.apartado} ${estilos.cerrada}`} title={permiso.motivo}>
                  <span className={estilos.numero}>{apartado.numero}</span>
                  <span>{apartado.titulo}</span>
                  <span role="img" aria-label="Cerrado">🔒</span>
                </span>
              )}
            </li>
          );
        })}
        {tema.estado === 'parcial' ? <li className={estilos.preparacion}>🚧 Más apartados en preparación</li> : null}
      </ol>
    </details>
  );
}
