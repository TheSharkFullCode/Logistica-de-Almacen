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
          <strong>{sigla.sigla}</strong> = <em>{sigla.original}</em> ({sigla.traduccion}). {sigla.queEs}
        </span>
      ) : null}
    </>
  );
}
