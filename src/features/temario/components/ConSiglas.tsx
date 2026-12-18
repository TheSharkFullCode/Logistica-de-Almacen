// Pinta un texto y marca cada sigla conocida (WMS, RFID…): al pasar el ratón se ve qué significa.
import { siglas } from '../../../data/indice';
import { partirPorSiglas } from '../../../lib/siglas';
import estilos from './ConSiglas.module.css';

const LISTA = siglas.map((s) => s.sigla);
const POR_SIGLA = new Map(siglas.map((s) => [s.sigla, s]));

export default function ConSiglas({ texto }: { texto: string }) {
  return (
    <>
      {partirPorSiglas(texto, LISTA).map((parte, i) => {
        const sigla = parte.sigla ? POR_SIGLA.get(parte.sigla) : undefined;
        return sigla ? (
          <abbr key={`${i}-${parte.texto}`} title={`${sigla.original}: ${sigla.traduccion}`} className={estilos.sigla}>{parte.texto}</abbr>
        ) : (
          <span key={`${i}-${parte.texto}`}>{parte.texto}</span>
        );
      })}
    </>
  );
}
