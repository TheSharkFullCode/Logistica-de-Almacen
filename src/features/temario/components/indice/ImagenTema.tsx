// Ilustración de un tema: la suya y, mientras no exista, la provisional.
import { useState } from 'react';
import { IMAGEN_PROVISIONAL } from '../../../../data/temario';
import { imagenTema } from '../../rutas';

export default function ImagenTema({ temaId }: { temaId: string }) {
  const [falta, setFalta] = useState(false);
  const src = falta ? IMAGEN_PROVISIONAL[temaId] : imagenTema(temaId);
  return src ? <img src={src} alt="" onError={() => setFalta(true)} /> : null;
}
