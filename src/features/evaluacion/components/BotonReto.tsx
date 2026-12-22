// Botón «Tu siguiente reto»: el primer test abierto que falta por aprobar. Si no queda ninguno, lo celebra.
import { Link } from 'react-router';
import type { Reto } from '../useRetos';
import estilos from './BotonReto.module.css';

export default function BotonReto({ reto }: { reto?: Reto }) {
  if (!reto) return <p>🎉 ¡Lo tienes todo aprobado! Ahora, a por los perfectos.</p>;
  return (
    <Link to={reto.to} className={estilos.siguiente}>
      <span aria-hidden="true">🎯</span>
      <span><small>Tu siguiente reto</small><strong>{reto.titulo}</strong></span>
      <span className={estilos.flecha} aria-hidden="true">➜</span>
    </Link>
  );
}
