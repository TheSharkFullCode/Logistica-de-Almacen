// Final de un apartado: marca de fin y botones al apartado anterior y al siguiente (o al cierre del tema).
import { Link } from 'react-router';
import type { Tema } from '../../../types/curso';
import type { Vecinos } from '../../../lib/curso';
import comun from '../../../components/comun.module.css';
import { rutaApartado, rutaCierre, rutaTema } from '../rutas';
import { useAcceso } from '../hooks/useAcceso';
import estilos from './Navegacion.module.css';

interface Props {
  tema: Tema;
  vecinos: Vecinos;
}

export default function NavApartados({ tema, vecinos }: Props) {
  const { anterior, siguiente, posicion, total } = vecinos;
  const acceso = useAcceso();
  const abierto = siguiente ? acceso.apartado(tema, siguiente.id).abierto : acceso.cierre(tema).abierto;
  return (
    <footer className={estilos.final}>
      <p className={estilos.marcaFin}>🏁 Fin del apartado {posicion} de {total}</p>
      <nav className={estilos.botones} aria-label="Cambiar de apartado">
        {anterior ? (
          <Link to={rutaApartado(tema.id, anterior.id)} className={comun.botonSecundario}>← {anterior.numero}. {anterior.titulo}</Link>
        ) : (
          <Link to={rutaTema(tema.id)} className={comun.botonSecundario}>← Inicio del tema</Link>
        )}
        {!abierto ? (
          <span className={`${comun.botonSecundario} ${estilos.botonCerrado}`} aria-disabled="true">
            🔒 Aprueba el test de arriba para {siguiente ? `abrir el apartado ${siguiente.numero}` : 'abrir el cierre del tema'}
          </span>
        ) : siguiente ? (
          <Link to={rutaApartado(tema.id, siguiente.id)} className={comun.boton}>Siguiente: {siguiente.numero}. {siguiente.titulo} →</Link>
        ) : (
          <Link to={rutaCierre(tema.id)} className={comun.boton}>🏁 Ir al cierre del tema →</Link>
        )}
      </nav>
    </footer>
  );
}
