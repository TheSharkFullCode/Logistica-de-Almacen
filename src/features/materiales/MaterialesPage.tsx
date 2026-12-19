// Materiales extra que ha subido el tutor al foro.
import { Link } from 'react-router';
import Hero from '../../components/Hero';
import comun from '../../components/comun.module.css';
import { materiales } from '../../data/indice';

export default function MaterialesPage() {
  return (
    <>
      <Hero titulo="📎 Materiales del tutor" subtitulo="Documentos extra del foro, explicados igual que el temario." />
      <div className={`${comun.rejilla} ${comun.seccion}`}>
        {materiales.map((m) => (
          <Link key={m.id} to={`/materiales/${m.id}`} className={comun.tarjeta}>
            <h3>{m.emoji} {m.titulo}</h3>
            <p className={comun.tenue}>{m.origen}</p>
            <span className={comun.entrar}>Entrar →</span>
          </Link>
        ))}
      </div>
    </>
  );
}
