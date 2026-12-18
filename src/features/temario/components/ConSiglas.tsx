// Pinta un texto y marca cada sigla conocida (WMS, RFID…): al pulsarla se abre una burbuja con su significado.
import { siglas } from '../../../data/indice';
import { partirPorSiglas } from '../../../lib/siglas';
import SiglaPulsable from './SiglaPulsable';

const LISTA = siglas.map((s) => s.sigla);
const POR_SIGLA = new Map(siglas.map((s) => [s.sigla, s]));

export default function ConSiglas({ texto }: { texto: string }) {
  return (
    <>
      {partirPorSiglas(texto, LISTA).map((parte, i) => {
        const sigla = parte.sigla ? POR_SIGLA.get(parte.sigla) : undefined;
        return sigla ? (
          <SiglaPulsable key={`${i}-${parte.texto}`} sigla={sigla} />
        ) : (
          <span key={`${i}-${parte.texto}`}>{parte.texto}</span>
        );
      })}
    </>
  );
}
