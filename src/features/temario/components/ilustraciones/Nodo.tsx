// Pieza básica de las ilustraciones: círculo de color con emoji, título y detalle.
import type { NodoIlustracion } from '../../../../types/ilustracion';
import { estiloColor } from './estiloColor';
import estilos from './Ilustracion.module.css';

export default function Nodo({ nodo }: { nodo: NodoIlustracion }) {
  return (
    <div className={estilos.nodo} style={estiloColor(nodo.color)}>
      <span className={estilos.circulo} aria-hidden="true">{nodo.emoji}</span>
      <strong className={estilos.nodoTexto}>{nodo.texto}</strong>
      {nodo.detalle ? <span className={estilos.nodoDetalle}>{nodo.detalle}</span> : null}
    </div>
  );
}
