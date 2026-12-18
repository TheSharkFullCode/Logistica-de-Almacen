// 🔤 Recuadro corto con las siglas de una sección: sigla, nombre original y traducción.
import { siglas } from '../../../../data/indice';
import Pieza from './Pieza';
import estilos from './Seccion.module.css';

export default function SiglasSeccion({ lista }: { lista: string[] }) {
  const datos = lista.flatMap((sigla) => siglas.filter((s) => s.sigla === sigla));
  return (
    <Pieza variante="siglas" emoji="🔤" etiqueta="Siglas de esta sección">
      <dl className={estilos.siglas}>
        {datos.map((s) => (
          <div key={s.sigla} className={estilos.sigla}>
            <dt>{s.sigla}</dt>
            <dd><em>{s.original}</em> · {s.traduccion}</dd>
          </div>
        ))}
      </dl>
    </Pieza>
  );
}
