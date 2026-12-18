// ⚠️ Error típico o confusión frecuente.
import Pieza from './Pieza';
import ConSiglas from '../ConSiglas';

export default function Ojo({ texto }: { texto: string }) {
  return (
    <Pieza variante="ojo" emoji="⚠️" etiqueta="Ojo, error típico">
      <p><ConSiglas texto={texto} /></p>
    </Pieza>
  );
}
