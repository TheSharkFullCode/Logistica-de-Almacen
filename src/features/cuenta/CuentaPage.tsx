// 👤 Cuenta: elegir con o sin cuenta, registrarse, entrar y salir.
import { useRef, useState } from 'react';
import CabeceraViva from '../../components/CabeceraViva';
import { useNube } from '../../store/nubeStore';
import ElegirCuenta from './ElegirCuenta';
import FormularioAcceso from './FormularioAcceso';
import FormularioCodigo from './FormularioCodigo';
import TuCuenta from './TuCuenta';
import estilos from './CuentaPage.module.css';

const TEXTOS = {
  cargando: 'Un momento, estoy buscando tu cuenta…',
  fuera: 'Haz el curso como prefieras: con tu cuenta gratis o sin registrarte.',
  'sin-codigo': 'Ya casi está: solo falta tu código de invitación.',
  dentro: 'Tu progreso y tus apuntes se guardan solos en tu cuenta.',
};

export default function CuentaPage() {
  const nube = useNube();
  const [nueva, setNueva] = useState(true);
  const registro = useRef<HTMLDivElement>(null);

  const irAlRegistro = () => {
    setNueva(true);
    registro.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    // Tras el cambio de pestaña, el cursor queda en el primer campo.
    setTimeout(() => registro.current?.querySelector('input')?.focus({ preventScroll: true }), 0);
  };

  return (
    <>
      <CabeceraViva titulo={nube.fase === 'dentro' ? `👋 Hola, ${nube.nombre}` : '👤 Tu cuenta'} texto={TEXTOS[nube.fase]} color="violeta" profesor="saluda" />
      {nube.fase === 'fuera' ? <ElegirCuenta alCrear={irAlRegistro} /> : null}
      <div className={estilos.panel} ref={registro}>
        {nube.fase === 'cargando' ? <p role="status">⏳ Cargando…</p> : null}
        {nube.fase === 'fuera' ? <FormularioAcceso nueva={nueva} setNueva={setNueva} /> : null}
        {nube.fase === 'sin-codigo' ? <FormularioCodigo correo={nube.correo} nombre={nube.nombre} aviso={nube.aviso} /> : null}
        {nube.fase === 'dentro' ? <TuCuenta nube={nube} /> : null}
      </div>
    </>
  );
}
