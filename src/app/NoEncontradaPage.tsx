// Página para rutas que no existen.
import { Link } from 'react-router';

export default function NoEncontradaPage() {
  return (
    <section>
      <h1>🚧 Esta página no existe</h1>
      <p>Puede que el tema aún no tenga contenido.</p>
      <Link to="/">Volver al inicio</Link>
    </section>
  );
}
