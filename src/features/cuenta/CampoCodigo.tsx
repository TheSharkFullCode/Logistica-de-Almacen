// Campo del código de invitación, con una ayuda discreta que lo enseña y lo rellena.
import { useState } from 'react';
import { CODIGO_INVITACION } from '../../data/cuenta';
import estilos from './CuentaPage.module.css';

export default function CampoCodigo() {
  const [codigo, setCodigo] = useState('');
  const [visible, setVisible] = useState(false);
  const activado = codigo.trim().toUpperCase() === CODIGO_INVITACION;

  return (
    <div className={estilos.campoCodigo}>
      <label>Código de invitación<input name="codigo" value={codigo} onChange={(e) => setCodigo(e.target.value)} autoComplete="off" placeholder="ALMACEN-XXXX-XXXX-XXXX" required /></label>
      <div className={estilos.ayudaCodigo} role="status">
        {activado ? <span>✅ Código activado</span> : visible ? (
          <>
            <code>{CODIGO_INVITACION}</code>
            <button type="button" onClick={() => setCodigo(CODIGO_INVITACION)}>Activar</button>
          </>
        ) : (
          <>
            <span>🔑 ¿No tienes código?</span>
            <button type="button" onClick={() => setVisible(true)}>Ver código</button>
          </>
        )}
      </div>
    </div>
  );
}
