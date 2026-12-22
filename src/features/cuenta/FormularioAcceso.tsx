// Entrar o crear cuenta, con correo y contraseña.
import { useState, type FormEvent } from 'react';
import { accionesNube } from '../../store/nubeStore';
import estilos from './CuentaPage.module.css';

export default function FormularioAcceso() {
  const [nueva, setNueva] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState<{ mal: boolean; texto: string } | null>(null);

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const correo = String(datos.get('correo')).trim();
    const clave = String(datos.get('clave'));
    setEnviando(true);
    setAviso(null);
    if (nueva) {
      const { error, confirmar } = await accionesNube.crearCuenta(correo, clave);
      if (error) setAviso({ mal: true, texto: error });
      else if (confirmar) {
        setNueva(false);
        setAviso({ mal: false, texto: `📬 Te he mandado un correo a ${correo}. Ábrelo, confirma y vuelve aquí para entrar.` });
      }
    } else {
      const error = await accionesNube.entrar(correo, clave);
      if (error) setAviso({ mal: true, texto: error });
    }
    setEnviando(false);
  };
  const cambiar = (valor: boolean) => {
    setNueva(valor);
    setAviso(null);
  };

  return (
    <form className={estilos.formulario} onSubmit={enviar}>
      <div className={estilos.pestanas} role="group" aria-label="Qué quieres hacer">
        <button type="button" aria-pressed={!nueva} onClick={() => cambiar(false)}>Entrar</button>
        <button type="button" aria-pressed={nueva} onClick={() => cambiar(true)}>Crear cuenta</button>
      </div>
      <label>Correo<input name="correo" type="email" autoComplete="email" required /></label>
      <label>Contraseña<input name="clave" type="password" autoComplete={nueva ? 'new-password' : 'current-password'} minLength={nueva ? 8 : undefined} required /></label>
      {nueva ? <p className={estilos.ayuda}>Mínimo 8 caracteres. Después te pediré el código de invitación.</p> : null}
      {aviso ? <p role="alert" className={aviso.mal ? estilos.error : estilos.bien}>{aviso.texto}</p> : null}
      <button type="submit" className={estilos.principal} disabled={enviando}>{enviando ? 'Un momento…' : nueva ? 'Crear mi cuenta ➜' : 'Entrar ➜'}</button>
      <p className={estilos.ayuda}>También puedes estudiar sin cuenta: tu progreso se queda en este navegador y se suma a tu cuenta cuando entres.</p>
    </form>
  );
}
