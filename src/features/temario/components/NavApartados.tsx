// Final de un apartado: marca de fin y botones al apartado anterior y al siguiente (o al cierre del tema).
import { Link } from 'react-router';
import type { Tema } from '../../../types/curso';
import type { Vecinos } from '../../../lib/curso';
import comun from '../../../components/comun.module.css';
import { rutaApartado, rutaCierre, rutaTema } from '../rutas';
import estilos from './Navegacion.module.css';

interface Props {
  tema: Tema;
  vecinos: Vecinos;
}

export default function NavApartados({ tema, vecinos }: Props) {
  const { anterior, siguiente, posicion, total } = vecinos;
  return (
    <footer className={estilos.final}>
      <p className={estilos.marcaFin}>🏁 Fin del apartado {posicion} de {total}</p>
      <nav className={estilos.botones} aria-label="Cambiar de apartado">
        {anterior ? (
          <Link to={rutaApartado(tema.id, anterior.id)} className={comun.botonSecundario}>← {anterior.numero}. {anterior.titulo}</Link>
        ) : (
          <Link to={rutaTema(tema.id)} className={comun.botonSecundario}>← Inicio del tema</Link>
        )}
        {siguiente ? (
          <Link to={rutaApartado(tema.id, siguiente.id)} className={comun.boton}>Siguiente: {siguiente.numero}. {siguiente.titulo} →</Link>
        ) : (
          <Link to={rutaCierre(tema.id)} className={comun.boton}>🏁 Ir al cierre del tema →</Link>
        )}
      </nav>
    </footer>
  );
}
