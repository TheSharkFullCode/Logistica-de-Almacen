// ⚠️ Error típico o confusión frecuente.
import Pieza from './Pieza';

export default function Ojo({ texto }: { texto: string }) {
  return (
    <Pieza variante="ojo" emoji="⚠️" etiqueta="Ojo, error típico">
      <p>{texto}</p>
    </Pieza>
  );
}
