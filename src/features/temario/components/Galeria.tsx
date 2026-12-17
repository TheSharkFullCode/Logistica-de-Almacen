// Galería de fotos de un bloque (fotos reales de almacenes que ilustran el tema).
import type { Foto } from '../../../types/curso';
import estilos from './Galeria.module.css';

export default function Galeria({ fotos }: { fotos: Foto[] }) {
  return (
    <div className={fotos.length === 1 ? `${estilos.galeria} ${estilos.una}` : estilos.galeria}>
      {fotos.map((foto) => (
        <img key={foto.src} src={foto.src} alt={foto.alt} width={foto.ancho} height={foto.alto} loading="lazy" className={estilos.foto} />
      ))}
    </div>
  );
}
