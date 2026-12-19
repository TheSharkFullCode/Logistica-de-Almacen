// 🏭 Un caso real de almacén.
import Pieza from './Pieza';
import ConSiglas from '../ConSiglas';

export default function Ejemplo({ texto, sinRotulo = false }: { texto: string; sinRotulo?: boolean }) {
  return (
    <Pieza variante="ejemplo" emoji={sinRotulo ? undefined : '🏭'} etiqueta={sinRotulo ? undefined : 'Ejemplo real'}>
      <p><ConSiglas texto={texto} /></p>
    </Pieza>
  );
}
