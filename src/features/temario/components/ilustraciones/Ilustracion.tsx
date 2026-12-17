// Muestra la ilustración propia de un bloque (si existe) con su título y pie.
import { ilustraciones } from '../../../../data/indice';
import { Comparar, Flujo, Rueda } from './Diagramas';
import { DibujoIlustracion } from './Dibujos';
import estilos from './Ilustracion.module.css';

export default function Ilustracion({ id }: { id: string }) {
  const ilustracion = ilustraciones.find((i) => i.id === id);
  if (!ilustracion) return null;

  const cuerpo = {
    flujo: <Flujo ilustracion={ilustracion} />,
    rueda: <Rueda ilustracion={ilustracion} />,
    comparar: <Comparar ilustracion={ilustracion} />,
    dibujo: <DibujoIlustracion ilustracion={ilustracion} />,
  }[ilustracion.tipo];

  return (
    <figure className={estilos.figura} aria-label={ilustracion.titulo}>
      <figcaption className={estilos.titulo}>🖼️ {ilustracion.titulo}</figcaption>
      {cuerpo}
      {ilustracion.pie ? <p className={estilos.pie}>{ilustracion.pie}</p> : null}
    </figure>
  );
}
