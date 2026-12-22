// ⬅️➡️ Flechas grandes para pasar de sección: una luz las recorre.
import { Link, type To } from 'react-router';
import ConSiglas from '../ConSiglas';
import estilos from './Aula.module.css';

export interface DestinoSeccion {
  titulo: string;
  to: To;
}

const Luces = ({ signo }: { signo: string }) => <span className={estilos.luces} aria-hidden="true"><i>{signo}</i><i>{signo}</i><i>{signo}</i></span>;

export default function FlechasSeccion({ anterior, siguiente, puente }: { anterior?: DestinoSeccion; siguiente?: DestinoSeccion; puente?: string }) {
  if (!anterior && !siguiente) return null;
  return (
    <nav className={estilos.flechas} aria-label="Pasar de sección">
      {anterior ? (
        <Link to={anterior.to} className={`${estilos.flecha} ${estilos.atras}`}><Luces signo="‹" /><span><small>Atrás</small><strong>{anterior.titulo}</strong></span></Link>
      ) : <span />}
      {siguiente ? (
        <Link to={siguiente.to} className={`${estilos.flecha} ${estilos.adelante}`}>
          <span><small>Siguiente</small><strong>{siguiente.titulo}</strong></span><Luces signo="›" />
        </Link>
      ) : null}
      {puente && siguiente ? <p className={estilos.puente}><ConSiglas texto={puente} /></p> : null}
    </nav>
  );
}
