// Cuenta abierta: estado del guardado y botón para salir.
import { useState } from 'react';
import { Link } from 'react-router';
import { accionesNube, type EstadoNube } from '../../store/nubeStore';
import estilos from './CuentaPage.module.css';

const GUARDADO = {
  'al-dia': '☁️ Todo guardado en tu cuenta.',
  subiendo: '⏳ Guardando tus cambios…',
  'sin-conexion': '📴 Sin conexión con la nube. Tus cambios están en este navegador y se subirán solos.',
};

export default function TuCuenta({ nube }: { nube: EstadoNube }) {
  const [saliendo, setSaliendo] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const salir = async () => {
    setSaliendo(true);
    setError(await accionesNube.salir());
    setSaliendo(false);
  };
  return (
    <div className={estilos.formulario}>
      <p>Correo: <strong>{nube.correo}</strong></p>
      <p role="status" className={nube.guardado === 'sin-conexion' ? estilos.error : estilos.bien}>{GUARDADO[nube.guardado]}</p>
      <Link to="/mi-curso" className={estilos.principal}>📊 Ver mi progreso ➜</Link>
      {error ? <p role="alert" className={estilos.error}>{error}</p> : null}
      <button type="button" className={estilos.secundario} disabled={saliendo} onClick={() => void salir()}>{saliendo ? 'Saliendo…' : 'Salir de la cuenta'}</button>
      <p className={estilos.ayuda}>Al salir, este navegador se queda vacío para la siguiente persona. Lo tuyo sigue en tu cuenta.</p>
    </div>
  );
}
