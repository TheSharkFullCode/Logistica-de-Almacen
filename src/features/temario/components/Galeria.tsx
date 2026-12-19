// Galería de imágenes de un bloque: fotos de almacén y esquemas (enteros, con clic para verlos en grande), con su autor si no son propias.
import type { Foto } from '../../../types/curso';
import estilos from './Galeria.module.css';

function Imagen({ foto }: { foto: Foto }) {
  const img = <img src={foto.src} alt={foto.alt} width={foto.ancho} height={foto.alto} loading="lazy" className={foto.esquema ? estilos.esquema : estilos.foto} />;
  return foto.esquema ? (
    <a href={foto.src} target="_blank" rel="noreferrer" title="Abrir en grande" className={estilos.ampliable}>
      {img}
      <span className={estilos.lupa} aria-hidden="true">🔍</span>
    </a>
  ) : img;
}

export default function Galeria({ fotos }: { fotos: Foto[] }) {
  return (
    <div className={fotos.length === 1 ? `${estilos.galeria} ${estilos.una}` : estilos.galeria}>
      {fotos.map((foto) => (
        <figure key={foto.src} className={foto.esquema ? estilos.figuraEsquema : foto.pequena ? estilos.figuraPequena : estilos.figura}>
          <Imagen foto={foto} />
          {foto.pie || foto.credito ? (
            <figcaption className={estilos.pie}>
              {foto.pie ? <strong>{foto.pie}</strong> : null}{foto.pie && foto.credito ? ' · ' : ''}{foto.credito ?? ''}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}
