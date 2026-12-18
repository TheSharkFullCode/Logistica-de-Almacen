// 🃏 Tarjetas de repaso: se ve el concepto; al pulsar, aparece su definición debajo.
import { useState } from 'react';
import type { Termino } from '../../../types/plataforma';
import estilos from './TarjetasRepaso.module.css';

export default function TarjetasRepaso({ terminos }: { terminos: Termino[] }) {
  const [volteadas, setVolteadas] = useState<ReadonlySet<string>>(() => new Set());

  const alternar = (id: string) => {
    setVolteadas((prev) => {
      const nuevas = new Set(prev);
      if (nuevas.has(id)) nuevas.delete(id);
      else nuevas.add(id);
      return nuevas;
    });
  };

  return (
    <div className={estilos.rejilla}>
      {terminos.map((termino) => {
        const volteada = volteadas.has(termino.id);
        return (
          <button
            key={termino.id}
            type="button"
            aria-expanded={volteada}
            className={volteada ? estilos.tarjetaVolteada : estilos.tarjeta}
            onClick={() => alternar(termino.id)}
          >
            <span className={estilos.termino}>{termino.termino}</span>
            {volteada ? (
              <span className={estilos.definicion}>{termino.definicion}</span>
            ) : (
              <span className={estilos.pista}>Pulsa para ver la definición</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
