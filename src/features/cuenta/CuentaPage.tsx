// 👤 Cuenta: entrar, crear cuenta, poner el código de invitación y salir.
import CabeceraViva from '../../components/CabeceraViva';
import { useNube } from '../../store/nubeStore';
import FormularioAcceso from './FormularioAcceso';
import FormularioCodigo from './FormularioCodigo';
import TuCuenta from './TuCuenta';
import estilos from './CuentaPage.module.css';

const TEXTOS = {
  cargando: 'Un momento, estoy buscando tu cuenta…',
  fuera: 'Entra para guardar tu progreso y seguir en cualquier móvil u ordenador.',
  'sin-codigo': 'Ya casi está: solo falta tu código de invitación.',
  dentro: 'Tu progreso y tus apuntes se guardan solos en tu cuenta.',
};

export default function CuentaPage() {
  const nube = useNube();
  return (
    <>
      <CabeceraViva titulo={nube.fase === 'dentro' ? `👋 Hola, ${nube.nombre}` : '👤 Tu cuenta'} texto={TEXTOS[nube.fase]} color="violeta" profesor="saluda" />
      <div className={estilos.panel}>
        {nube.fase === 'cargando' ? <p role="status">⏳ Cargando…</p> : null}
        {nube.fase === 'fuera' ? <FormularioAcceso /> : null}
        {nube.fase === 'sin-codigo' ? <FormularioCodigo correo={nube.correo} /> : null}
        {nube.fase === 'dentro' ? <TuCuenta nube={nube} /> : null}
      </div>
    </>
  );
}
