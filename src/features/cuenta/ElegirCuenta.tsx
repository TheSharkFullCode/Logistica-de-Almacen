// Dos tarjetas: qué ganas con cuenta y qué puedes hacer sin ella.
import { Link } from 'react-router';
import { CON_CUENTA, SIN_CUENTA } from '../../data/cuenta';
import estilos from './CuentaPage.module.css';

export default function ElegirCuenta({ alCrear }: { alCrear: () => void }) {
  return (
    <>
      <div className={estilos.opciones}>
        <section className={`${estilos.opcion} ${estilos.destacada}`}>
          <h2>☁️ Con cuenta gratis</h2>
          <ul>{CON_CUENTA.map((texto) => <li key={texto}>{texto}</li>)}</ul>
          <button type="button" className={estilos.principal} onClick={alCrear}>Crear mi cuenta ➜</button>
        </section>
        <section className={estilos.opcion}>
          <h2>🎒 Sin cuenta</h2>
          <ul>{SIN_CUENTA.map((texto) => <li key={texto}>{texto}</li>)}</ul>
          <Link to="/temario" className={estilos.secundario}>Empezar sin cuenta</Link>
        </section>
      </div>
      <p className={estilos.despues}>💡 ¿Empiezas sin cuenta? Si te registras después en este navegador, lo que lleves hecho se suma a ella.</p>
    </>
  );
}
