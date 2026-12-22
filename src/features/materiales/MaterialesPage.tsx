// Materiales extra que ha subido el tutor al foro: una tarjeta grande por documento.
import { Link } from 'react-router';
import CabeceraViva from '../../components/CabeceraViva';
import { materiales } from '../../data/indice';
import estilos from './MaterialesPage.module.css';

export default function MaterialesPage() {
  return (
    <>
      <CabeceraViva titulo="📎 Materiales" texto="Documentos extra del foro, explicados igual que el temario." color="naranja" profesor="explica" />
      <div className={estilos.rejilla}>
        {materiales.map((m) => (
          <Link key={m.id} to={`/materiales/${m.id}`} className={estilos.material}>
            <span className={estilos.portada} aria-hidden="true">{m.emoji}</span>
            <span className={estilos.cuerpo}>
              <h2>{m.titulo}</h2>
              <span className={estilos.origen}>{m.origen}</span>
              <span className={estilos.pie}>
                <span>📑 {m.bloques.length} secciones</span>
                <span className={estilos.boton}>Abrir <span aria-hidden="true">➜</span></span>
              </span>
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
