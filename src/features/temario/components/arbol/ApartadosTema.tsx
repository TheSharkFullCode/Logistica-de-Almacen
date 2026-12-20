// Desplegable con los apartados de un tema (y dentro, sus secciones): el índice del curso a un clic desde el Temario.
import { Link } from 'react-router';
import type { Tema } from '../../../../types/curso';
import { useAcceso } from '../../hooks/useAcceso';
import { rutaApartado } from '../../rutas';
import SeccionesApartado from './SeccionesApartado';
import estilos from './Arbol.module.css';

export default function ApartadosTema({ tema }: { tema: Tema }) {
  const acceso = useAcceso();
  return (
    <details className={estilos.apartados}>
      <summary>📋 Ver sus {tema.apartados.length} {tema.apartados.length === 1 ? 'apartado' : 'apartados'}</summary>
      <ol>
        {tema.apartados.map((apartado) => {
          const permiso = acceso.apartado(tema, apartado.id);
          return (
            <li key={apartado.id}>
              {permiso.abierto ? (
                <>
                  <Link to={rutaApartado(tema.id, apartado.id)} className={estilos.apartado}>
                    {apartado.numero}. {apartado.emoji} {apartado.titulo}
                  </Link>
                  <SeccionesApartado temaId={tema.id} apartado={apartado} />
                </>
              ) : (
                <span className={estilos.cerrada} title={permiso.motivo}>🔒 {apartado.numero}. {apartado.titulo}</span>
              )}
            </li>
          );
        })}
        {tema.estado === 'parcial' ? <li className={estilos.preparacion}>🚧 Más apartados en preparación</li> : null}
      </ol>
    </details>
  );
}
