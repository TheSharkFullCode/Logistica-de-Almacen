// 🏭 Un caso real de almacén.
import Pieza from './Pieza';

export default function Ejemplo({ texto }: { texto: string }) {
  return (
    <Pieza variante="ejemplo" emoji="🏭" etiqueta="Ejemplo real">
      <p>{texto}</p>
    </Pieza>
  );
}
