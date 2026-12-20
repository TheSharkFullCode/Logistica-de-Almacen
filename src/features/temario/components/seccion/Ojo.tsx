// ⚠️ Error típico o confusión frecuente.
import Pieza from './Pieza';
import ConSiglas from '../ConSiglas';

export default function Ojo({ texto, sinRotulo = false }: { texto: string; sinRotulo?: boolean }) {
  return (
    <Pieza variante="ojo" avatar="/fotos/profesor/prof-avisa.png" emoji={sinRotulo ? undefined : '⚠️'} etiqueta={sinRotulo ? undefined : 'Ojo, error típico'}>
      <p><ConSiglas texto={texto} /></p>
    </Pieza>
  );
}
