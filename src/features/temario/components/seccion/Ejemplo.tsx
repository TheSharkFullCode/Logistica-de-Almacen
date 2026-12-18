// 🏭 Un caso real de almacén.
import Pieza from './Pieza';
import ConSiglas from '../ConSiglas';

export default function Ejemplo({ texto }: { texto: string }) {
  return (
    <Pieza variante="ejemplo" emoji="🏭" etiqueta="Ejemplo real">
      <p><ConSiglas texto={texto} /></p>
    </Pieza>
  );
}
