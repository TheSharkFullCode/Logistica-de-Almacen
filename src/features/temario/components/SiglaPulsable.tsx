// Una sigla que se puede pulsar: abre y cierra una burbuja con su nombre original, traducción y qué es.
import { useState } from 'react';
import type { Sigla } from '../../../types/sigla';
import estilos from './ConSiglas.module.css';

export default function SiglaPulsable({ sigla }: { sigla: Sigla }) {
  const [abierta, setAbierta] = useState(false);
  return (
    <>
      <button
        type="button"
        className={estilos.sigla}
        aria-expanded={abierta}
        title="Pulsa para ver qué significa"
        onClick={() => setAbierta((prev) => !prev)}
        onBlur={() => setAbierta(false)}
      >
        {sigla.sigla}
      </button>
      {abierta ? (
        <span role="tooltip" className={estilos.burbuja}>
          <span className={estilos.cabeceraBurbuja}>
            <span>🔤 Sigla</span>
            <span aria-hidden="true">✕ pulsa para cerrar</span>
          </span>
          <strong className={estilos.nombreSigla}>{sigla.sigla} · {sigla.original}</strong>
          <span className={estilos.nombreSigla}>🇪🇸 {sigla.traduccion}</span>
          {sigla.queEs}
        </span>
      ) : null}
    </>
  );
}
