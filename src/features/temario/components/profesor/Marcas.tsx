// Marcas en la cabecera de una sección: 🎯 cae en el examen y ✅ visto.
import estilos from './Profesor.module.css';

export default function Marcas({ examen, visto }: { examen?: boolean; visto: boolean }) {
  if (!examen && !visto) return null;
  return (
    <div className={estilos.marcas}>
      {examen ? (
        <span className={estilos.marcaExamen}>
          <img className={estilos.marcaAvatar} src="/fotos/profesor/prof-examen.png" alt="" aria-hidden="true" />
          🎯 Cae en el examen
        </span>
      ) : null}
      {visto ? <span className={estilos.marcaVisto}>✅ Visto</span> : null}
    </div>
  );
}
