// 🏭 Ejemplo y ⚠️ Ojo juntos en pestañas: la práctica a un clic, sin alargar la sección.
// Si solo hay uno de los dos, se enseña tal cual.
import { useState } from 'react';
import Ejemplo from './Ejemplo';
import Ojo from './Ojo';
import estilos from './Seccion.module.css';

type Pestana = 'ejemplo' | 'ojo';

export default function EjemploOjo({ ejemplo, ojo }: { ejemplo?: string; ojo?: string }) {
  const [activa, setActiva] = useState<Pestana>('ejemplo');
  if (!ejemplo || !ojo) {
    return ejemplo ? <Ejemplo texto={ejemplo} /> : ojo ? <Ojo texto={ojo} /> : null;
  }
  const boton = (id: Pestana, emoji: string, texto: string) => (
    <button type="button" role="tab" aria-selected={activa === id} className={activa === id ? estilos.pestanaActiva : estilos.pestana} onClick={() => setActiva(id)}>
      <span className={estilos.emojiTab} aria-hidden="true">{emoji}</span> {texto}
    </button>
  );
  return (
    <div className={estilos.practica}>
      <div role="tablist" aria-label="Ejemplo y error típico" className={estilos.pestanas}>
        {boton('ejemplo', '🏭', 'Ejemplo real')}
        {boton('ojo', '⚠️', 'Ojo, error típico')}
      </div>
      {/* La pestaña ya dice qué es: dentro, sin rótulo repetido. */}
      <div role="tabpanel">{activa === 'ejemplo' ? <Ejemplo texto={ejemplo} sinRotulo /> : <Ojo texto={ojo} sinRotulo />}</div>
    </div>
  );
}
