// Un material del tutor, pintado con los mismos bloques que el temario.
import { Link, useParams } from 'react-router';
import Hero from '../../components/Hero';
import comun from '../../components/comun.module.css';
import { materiales } from '../../data/indice';
import { useProgreso } from '../../store/progresoStore';
import Bloque from '../temario/components/Bloque';
import NoEncontradaPage from '../../app/NoEncontradaPage';

export default function MaterialPage() {
  const { materialId } = useParams();
  const vistos = new Set(useProgreso().vistos);
  const material = materiales.find((m) => m.id === materialId);
  if (!material) return <NoEncontradaPage />;

  return (
    <>
      <Hero titulo={`${material.emoji} ${material.titulo}`} subtitulo={material.origen} />
      {material.nota ? <p className={`${comun.tenue} ${comun.seccion}`}>ℹ️ {material.nota}</p> : null}
      <div className={comun.seccion}>
        {material.bloques.map((bloque) => <Bloque key={bloque.id} bloque={bloque} visto={vistos.has(bloque.id)} />)}
      </div>
      <Link to="/materiales" className={comun.botonSecundario}>← Volver a materiales</Link>
    </>
  );
}
