// Solo si al registrarse faltó el código (o no valía): nombre y código de invitación.
import { useState, type FormEvent } from 'react';
import { accionesNube } from '../../store/nubeStore';
import CampoCodigo from './CampoCodigo';
import estilos from './CuentaPage.module.css';

export default function FormularioCodigo({ correo, nombre, aviso }: { correo: string; nombre: string; aviso: string | null }) {
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(aviso);

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    setEnviando(true);
    setError(await accionesNube.unirse(String(datos.get('codigo')), String(datos.get('nombre')).trim()));
    setEnviando(false);
  };

  return (
    <form className={estilos.formulario} onSubmit={enviar}>
      <p>Has entrado como <strong>{correo}</strong>.</p>
      <label>¿Cómo te llamas?<input name="nombre" defaultValue={nombre} autoComplete="given-name" maxLength={40} pattern=".*\S.*" required /></label>
      <CampoCodigo />
      {error ? <p role="alert" className={estilos.error}>{error}</p> : null}
      <button type="submit" className={estilos.principal} disabled={enviando}>{enviando ? 'Un momento…' : 'Empezar el curso ➜'}</button>
      <button type="button" className={estilos.secundario} onClick={() => void accionesNube.salir()}>Usar otra cuenta</button>
    </form>
  );
}
