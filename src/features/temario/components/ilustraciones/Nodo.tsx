// Pieza básica de las ilustraciones: círculo de color con emoji (o dibujo propio), título y detalle.
import type { NodoIlustracion } from '../../../../types/ilustracion';
import { estiloColor } from './estiloColor';
import estilos from './Ilustracion.module.css';

export default function Nodo({ nodo }: { nodo: NodoIlustracion }) {
  return (
    <div className={estilos.nodo} style={estiloColor(nodo.color)}>
      <span className={nodo.imagen ? `${estilos.circulo} ${estilos.circuloImagen}` : estilos.circulo} aria-hidden="true">
        {nodo.imagen ? <img src={nodo.imagen} alt="" loading="lazy" /> : nodo.letra ? <span className={estilos.letra}>{nodo.letra}</span> : nodo.emoji}
      </span>
      <strong className={estilos.nodoTexto}>{nodo.texto}</strong>
      {nodo.detalle ? <span className={estilos.nodoDetalle}>{nodo.detalle}</span> : null}
    </div>
  );
}
