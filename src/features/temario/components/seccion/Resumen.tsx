// 📝 Las ideas que hay que llevarse de un apartado o un tema.
import Pieza from './Pieza';
import estilos from './Seccion.module.css';
import ConSiglas from '../ConSiglas';

interface Props {
  titulo: string;
  puntos: string[];
}

export default function Resumen({ titulo, puntos }: Props) {
  return (
    <Pieza variante="resumen" emoji="📝" etiqueta={titulo}>
      <ul className={estilos.puntos}>
        {puntos.map((punto) => <li key={punto}><ConSiglas texto={punto} /></li>)}
      </ul>
    </Pieza>
  );
}
