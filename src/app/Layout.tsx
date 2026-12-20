// Marco común de todas las páginas: menú, botón 👨‍🏫 modo profesor, botón claro/oscuro, contenido y pie con la firma.
import { useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import { acciones, useProgreso } from '../store/progresoStore';
import { MENU } from '../data/menu';
import estilos from './Layout.module.css';

export default function Layout() {
  const { tema, modoProfesor } = useProgreso();
  const { pathname, hash, key } = useLocation();

  // Al cambiar de página: arriba del todo, o a la sección del enlace (#apartado, #modulo).
  useEffect(() => {
    const destino = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (destino) destino.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    // key cambia en cada clic, aunque la dirección sea la misma: así se vuelve a saltar a la sección.
  }, [pathname, hash, key]);

  return (
    <div className={estilos.marco}>
      <header className={estilos.cabecera}>
        <NavLink to="/" className={estilos.marca}>📦 Almacén & Logística</NavLink>
        <nav className={estilos.menu} aria-label="Principal">
          {MENU.map((item) => (
            <NavLink
              key={item.ruta}
              to={item.ruta}
              end={item.ruta === '/'}
              className={({ isActive }) => (isActive ? `${estilos.enlace} ${estilos.activo}` : estilos.enlace)}
            >
              <span className={estilos.emojiNav} aria-hidden="true">{item.emoji}</span> {item.texto}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          className={modoProfesor ? `${estilos.botonProfesor} ${estilos.profesorActivo}` : estilos.botonProfesor}
          onClick={acciones.alternarModoProfesor}
          aria-pressed={modoProfesor}
          aria-label="Modo profesor"
          title="Abre toda la web para revisarla sin hacer los ejercicios. Tu progreso no cambia."
        >
          <span aria-hidden="true">👨‍🏫</span> <span className={estilos.textoProfesor}>Modo profesor</span>
        </button>
        <button
          type="button"
          className={estilos.botonTema}
          onClick={acciones.alternarTema}
          aria-label={tema === 'oscuro' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        >
          {tema === 'oscuro' ? '☀️' : '🌙'}
        </button>
      </header>
      {modoProfesor && (
        <p className={estilos.avisoProfesor} role="status">
          👨‍🏫 <strong>Modo profesor activo:</strong> todo está abierto para revisar. Tu progreso no cambia; al apagarlo vuelven los 🔒.
        </p>
      )}
      <main className={estilos.contenido}>
        <Outlet />
      </main>
      <footer className={estilos.pie}>Hecho por <strong>Oscar Rodríguez</strong></footer>
    </div>
  );
}
