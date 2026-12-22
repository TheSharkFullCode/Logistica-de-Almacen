// 🔖 Marcador y ✍️ nota propia de una sección (se guardan en el navegador).
import { useState } from 'react';
import { accionesApuntes, useApuntes } from '../../../../store/apuntesStore';
import estilos from './Aula.module.css';

export default function HerramientasSeccion({ bloqueId }: { bloqueId: string }) {
  const { marcadas, notas } = useApuntes();
  const nota = notas[bloqueId] ?? '';
  const [abierta, setAbierta] = useState(Boolean(nota));
  const marcada = marcadas.includes(bloqueId);
  return (
    <div className={estilos.herramientas}>
      <button type="button" aria-pressed={marcada} className={marcada ? `${estilos.util} ${estilos.utilActiva}` : estilos.util} onClick={() => accionesApuntes.alternarMarca(bloqueId)}>
        🔖 {marcada ? 'Marcada' : 'Marcar'}
      </button>
      <button type="button" aria-expanded={abierta} className={nota ? `${estilos.util} ${estilos.utilActiva}` : estilos.util} onClick={() => setAbierta(!abierta)}>✍️ Mi nota</button>
      {abierta ? (
        <label className={estilos.notaPropia}>
          <span className="sr-only">Mi nota de esta sección</span>
          <textarea rows={3} value={nota} placeholder="Escribe aquí lo que quieras recordar…" onChange={(e) => accionesApuntes.guardarNota(bloqueId, e.target.value)} />
        </label>
      ) : null}
    </div>
  );
}
